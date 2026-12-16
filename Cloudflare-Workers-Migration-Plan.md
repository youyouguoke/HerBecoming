# HerBecoming → Cloudflare Workers 迁移与回滚方案

> 状态：方案设计（未执行任何线上变更）
> 目标：前端继续留在 CF Pages（`herbecoming.app`），后端 `api.herbecoming.app` 从本机 PM2/nginx 迁移到 Cloudflare Worker，数据库迁到 Neon Postgres（保留 `pgvector`），最终可关闭本机 PM2、nginx 与 Postgres。

## 一、现状与目标架构

| 层级 | 当前 | 迁移后 |
| --- | --- | --- |
| 前端 | CF Pages `herbecoming`（Next 14 静态导出，调用 `https://api.herbecoming.app`） | 不变，零重建或仅核对环境变量 |
| API | 本机 A 记录 → nginx:443 → PM2 `next start -p 3000` | CF Worker `herbecoming-api` 绑定自定义域 `api.herbecoming.app` |
| 认证 | NextAuth 4.24.11（JWT cookie，domain `.herbecoming.app`） | Worker 内复用同一 `authOptions` + `NEXTAUTH_SECRET`，cookie 与 Google OAuth 回调不变 |
| 数据库 | 本机 PostgreSQL 15+（Prisma 5.22，含 `pgvector`） | Neon Postgres（serverless driver + pgvector） |
| Kimi 配置 | 每请求 `fs.readFileSync("/root/.openclaw/openclaw.json")` | Worker Secrets：`KIMI_BASE_URL` / `KIMI_API_KEY` / `KIMI_MODEL` |
| 后台任务 | `/api/chat` 未 await 的 `extractMemoryWithLLM → persistMemory` | 包入 Worker `ctx.waitUntil()`，防止响应返回后被终止 |

**推荐路线**：用 Hono 写轻量 Worker 只承载现有 5 个 API 路由（比 `@opennextjs/cloudflare` 跑整个 Next server 更轻、更可控，也绕开 `build-pages.sh` 双模式构建的坑）。其中 NextAuth 的 App Router handler（`NextAuth(authOptions)` 返回的 `{ GET, POST }`）可直接在 Worker 中复用。

## 二、实施步骤

### Phase 0：备份与盘点（本机，低风险）
1. 导出本机 Postgres 全量备份（含 schema + data）：
   ```bash
   pg_dump -Fc herbecoming > /root/backups/herbecoming-pre-workers-$(date +%Y%m%d).dump
   ```
2. 记录当前 DNS：`api.herbecoming.app` 的 A 记录 IP 与代理状态（当前为非 CF 灰云直连本机）。
3. 确认 Google Cloud Console 中 OAuth 回调 URI 仍为 `https://api.herbecoming.app/api/auth/callback/google`。
4. 备份 `/root/.openclaw/openclaw.json` 中的 Kimi 凭据（仅本地保存，不写入仓库）。

### Phase 1：托管数据库（Neon Postgres）
1. 在 Cloudflare 同账号或 Neon 控制台创建 Postgres 项目（区域选美西，贴近 Worker 与现有用户）。
2. 启用 `pgvector` 扩展：`CREATE EXTENSION IF NOT EXISTS vector;`（与 `schema.prisma` 的 `extensions = [pgvector]` 对齐）。
3. 用 `pg_restore` 将 Phase 0 的 dump 导入 Neon，并跑 `npx prisma migrate deploy` 校验 schema 一致。
4. 获取两条连接串：
   - **Pooled connection**（`-pooler` 后缀，带 `pgbouncer=true`）：给 Worker 运行时 + `@prisma/adapter-neon` 使用。
   - **Direct connection**：给本地 `prisma migrate` / `pg_restore` 使用。
5. 在 Neon 执行只读校验：`users`、`conversations`、`messages`、`knowledge_nodes`、`knowledge_embeddings` 行数与本机一致。

### Phase 2：代码改造（独立分支 `feat/workers-api`）
1. **Kimi 配置去文件化**
   - 修改 `apps/web/lib/mentor/llm/provider.ts`：`loadKimiConfig()` 优先读 `process.env.KIMI_BASE_URL / KIMI_API_KEY / KIMI_MODEL`；仅在未提供 env 时才回退读 `openclaw.json`（保持本机旧后端在切换前仍能工作）。
   - 同步检查 `apps/web/lib/mentor/safety/safety.ts` 是否直接调用 `loadKimiConfig()`。
2. **Prisma 适配 serverless 连接**
   - 新增依赖：`@prisma/adapter-neon`、`@neondatabase/serverless`、`hono`。
   - 将 `lib/db/prisma.ts` 改为工厂函数：Worker 环境用 `PrismaNeon` adapter + `neon()` HTTP/WebSocket 驱动；保留现有 `Unsupported("vector(1536)")` 原生 SQL 查询路径（adapter 支持 `$queryRawUnsafe`）。
3. **新增 `apps/api-worker/`（或 `workers/api/`）**
   - `wrangler.toml`：`compatibility_flags = ["nodejs_compat"]`，`main = "src/index.ts"`，自定义域 `api.herbecoming.app`（先注释，Phase 4 才启用）。
   - 路由：
     - `ALL /api/auth/*` → 复用 `apps/web/lib/auth.ts` 的 `NextAuth(authOptions)` handler（设置 `NEXTAUTH_URL=https://api.herbecoming.app`）。
     - `POST /api/chat`、`GET /api/chat/history`、`POST /api/chat/feedback`、`POST /api/journal/decisions` → 直接复用 `apps/web/app/api/*` 里的 handler 逻辑；把 `getServerSession` 替换为 `getToken({ req, secret: env.NEXTAUTH_SECRET })`（读取同一个 `next-auth.session-token` JWT cookie）。
   - **关键修复**：`/api/chat` 的记忆提取改为：
     ```ts
     ctx.waitUntil(
       extractMemoryWithLLM({ ... }).then((memory) => memory?.shouldSave ? persistMemory(...) : null)
     );
     ```
   - CORS 沿用 `lib/cors.ts`，确认允许 `https://herbecoming.app` 且 `credentials: true`。

### Phase 3：并行部署与预验证（不切流量）
1. 配置 Worker Secrets（不打印明文）：
   ```bash
   wrangler secret put DATABASE_URL        # Neon pooled URL
   wrangler secret put NEXTAUTH_SECRET     # 与本机 .env.local 完全一致，保证已登录用户不掉线
   wrangler secret put NEXTAUTH_URL        # https://api.herbecoming.app
   wrangler secret put GOOGLE_CLIENT_ID
   wrangler secret put GOOGLE_CLIENT_SECRET
   wrangler secret put KIMI_BASE_URL
   wrangler secret put KIMI_API_KEY
   wrangler secret put KIMI_MODEL          # kimi-for-coding
   ```
2. 用预览域 `<version>.herbecoming-api.<subdomain>.workers.dev` 部署测试版本。
3. 验证门禁（全部通过才切域名）：
   - `GET /api/auth/session` 带线上 cookie 返回 200 且用户 ID 一致。
   - Google OAuth 登录回跳 `https://herbecoming.app/chat` 正常。
   - 匿名会话 `POST /api/chat`：返回结构化 mentor 回复（非 MockLLMProvider 模板——检查 DB 中 `messages.model` 字段），且 Neon 中新增会话/用量记录。
   - 登录用户 `POST /api/chat`：10–30 秒后检查 `memories` 表，确认 `waitUntil` 后台提取成功落库。
   - `GET /api/chat/history` 与 `POST /api/journal/decisions` 正常读写。

### Phase 4：切换线上流量
1. 在 Cloudflare DNS 将 `api.herbecoming.app` 从本机 A 记录改为 Worker 自定义域（橙云代理）。
2. 观察 Worker 日志（`wrangler tail herbecoming-api`）15–30 分钟，重点看：Prisma 连接错误、NextAuth JWT 解密失败、Kimi 超时/降级。
3. 确认稳定后，本机 PM2 `herbecoming-api` 保持运行 24 小时作为热备，之后再 `pm2 stop herbecoming-api`（先不 `pm2 delete`）。

## 三、回滚方案（5 分钟内恢复）

| 故障场景 | 回滚动作 |
| --- | --- |
| Worker 报错 / 502 / 登录态失效 | 将 `api.herbecoming.app` DNS 从 Worker 自定义域切回本机原 A 记录（灰云）。本机 PM2/nginx 未停，立即恢复服务。 |
| 切换后 Neon 出现新写入数据 | 回滚前先用反向同步脚本把 Neon 新增/变更行导回本机 Postgres（或切换窗口内短暂将本机 DB 置为维护模式，避免双写分叉）。 |
| 数据库本身异常 | 本机 Phase 0 的 `pg_dump` 完整备份 + Neon 自带 PITR（时间点恢复）双保险。 |
| 需回退代码 | 仓库独立分支 `feat/workers-api`，主分支与本机 `.env.local` 未被污染。 |

## 四、长期运维变化（迁移后需知）
- **换 Kimi key**：从「改 `openclaw.json` 即时生效」变为 `wrangler secret put KIMI_API_KEY`（即时下发新版本，无需重新部署代码）。静默降级到 MockLLMProvider 的风险仍在，换 key 后仍需直接 curl Kimi API 验证。
- **本机依赖**：确认稳定 24–48 小时后，可停止本机 `herbecoming-api`、nginx 站点配置和 Postgres 实例；代码仓库保留在本机用于开发与部署。
