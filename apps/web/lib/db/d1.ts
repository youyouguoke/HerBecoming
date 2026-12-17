import { nanoid } from "nanoid";

/** Minimal structural types so apps/web does not depend on worker runtime globals. */
export interface D1PreparedStatement {
  bind(...values: any[]): D1PreparedStatement;
  first<T = any>(colName?: string): Promise<T | null>;
  all<T = any>(): Promise<{ results: T[]; success: boolean }>;
  run(): Promise<{ success: boolean; meta?: any }>;
}

export interface D1DatabaseBinding {
  prepare(sql: string): D1PreparedStatement;
  batch(stmts: D1PreparedStatement[]): Promise<any[]>;
}

export interface VectorizeMatch {
  id: string;
  score: number;
  metadata?: Record<string, any>;
}

export interface VectorizeIndexBinding {
  query(
    vector: number[],
    options?: { topK?: number; filter?: Record<string, any>; returnMetadata?: "all" | "indexed" | "none" }
  ): Promise<{ matches: VectorizeMatch[] }>;
  insert(vectors: Array<{ id: string; values: number[]; metadata?: Record<string, any> }>): Promise<any>;
}

export interface CloudBindings {
  DB?: D1DatabaseBinding;
  VECTORIZE?: VectorizeIndexBinding;
}

let cloudBindings: CloudBindings = {};

export function setCloudBindings(env: CloudBindings) {
  cloudBindings = env;
}

export function getCloudBindings(): CloudBindings {
  return cloudBindings;
}

function newId(): string {
  return `c${nanoid(24)}`;
}

function nowIso(): string {
  return new Date().toISOString();
}

function toIso(val: any): string | null {
  if (val == null) return null;
  if (val instanceof Date) return val.toISOString();
  return new Date(val).toISOString();
}

function asDate(val: any): Date | null {
  return val ? new Date(val) : null;
}

function asBool(val: any): boolean {
  return val === 1 || val === true || val === "1";
}

function fromBool(val: any): number {
  return val ? 1 : 0;
}

export function parseStrArray(val: any): string[] {
  if (!val) return [];
  if (Array.isArray(val)) return val;
  try {
    const parsed = JSON.parse(val);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function parseJsonObj(val: any, fallback: any = null): any {
  if (val == null || val === "") return fallback;
  if (typeof val === "object") return val;
  try {
    return JSON.parse(val);
  } catch {
    return fallback;
  }
}

function toJsonStr(val: any): string | null {
  if (val == null) return null;
  return typeof val === "string" ? val : JSON.stringify(val);
}

function mapUser(r: any) {
  return {
    id: r.id,
    email: r.email,
    name: r.name,
    image: r.avatar_url,
    avatarUrl: r.avatar_url,
    emailVerified: r.email_verified ? asDate(r.email_verified) : null,
    locale: r.locale,
    createdAt: asDate(r.created_at),
    updatedAt: asDate(r.updated_at),
    lastActiveAt: asDate(r.last_active_at),
  };
}

function mapAccount(r: any) {
  return {
    id: r.id,
    userId: r.user_id,
    type: r.type,
    provider: r.provider,
    providerAccountId: r.provider_account_id,
    refresh_token: r.refresh_token,
    access_token: r.access_token,
    expires_at: r.expires_at,
    token_type: r.token_type,
    scope: r.scope,
    id_token: r.id_token,
    session_state: r.session_state,
  };
}

function mapAnonSession(r: any) {
  return {
    id: r.id,
    fingerprintId: r.fingerprint_id,
    dailyQuotaReset: asDate(r.daily_quota_reset),
    createdAt: asDate(r.created_at),
    lastActiveAt: asDate(r.last_active_at),
    migratedToUserId: r.migrated_to_user_id,
  };
}

function mapConversation(r: any) {
  return {
    id: r.id,
    title: r.title,
    createdAt: asDate(r.created_at),
    updatedAt: asDate(r.updated_at),
    userId: r.user_id,
    anonymousSessionId: r.anonymous_session_id,
  };
}

function mapMessage(r: any) {
  return {
    id: r.id,
    conversationId: r.conversation_id,
    role: r.role,
    content: r.content,
    metadata: parseJsonObj(r.metadata, {}),
    createdAt: asDate(r.created_at),
    intent: r.intent,
    primaryDomain: r.primary_domain,
    domains: parseStrArray(r.domains),
    riskLevel: r.risk_level,
    retrievedKnowledgeIds: parseStrArray(r.retrieved_knowledge_ids),
    memoryIds: parseStrArray(r.memory_ids),
    model: r.model,
    tokensUsed: r.tokens_used,
    latencyMs: r.latency_ms,
    safetyChecked: asBool(r.safety_checked),
    outputSafety: parseJsonObj(r.output_safety, null),
  };
}

export function mapKnowledgeNode(r: any) {
  return {
    id: r.id,
    domain: r.domain,
    category: r.category,
    title: r.title,
    titleEn: r.title_en,
    coreIdea: r.core_idea,
    coreIdeaEn: r.core_idea_en,
    mentorInterpretation: r.mentor_interpretation,
    mentorInterpretationEn: r.mentor_interpretation_en,
    counterpoints: parseStrArray(r.counterpoints),
    applicationContexts: parseStrArray(r.application_contexts),
    reflectionQuestions: parseStrArray(r.reflection_questions),
    examples: parseStrArray(r.examples),
    knowledgeType: r.knowledge_type,
    safetyClass: r.safety_class,
    evidenceLevel: r.evidence_level,
    sourceReference: r.source_reference,
    sourceType: r.source_type,
    retrievalCount: r.retrieval_count ?? 0,
    lastRetrievedAt: asDate(r.last_retrieved_at),
    createdAt: asDate(r.created_at),
    updatedAt: asDate(r.updated_at),
  };
}

function mapUsage(r: any) {
  return {
    id: r.id,
    userId: r.user_id,
    anonymousSessionId: r.anonymous_session_id,
    date: asDate(r.date),
    usedCount: r.used_count,
    lastUsedAt: asDate(r.last_used_at),
  };
}

function mapMemory(r: any) {
  return {
    id: r.id,
    userId: r.user_id,
    type: r.type,
    content: r.content,
    contentEn: r.content_en,
    sourceMessageId: r.source_message_id,
    sourceConversationId: r.source_conversation_id,
    isArchived: asBool(r.is_archived),
    isDeleted: asBool(r.is_deleted),
    createdAt: asDate(r.created_at),
    updatedAt: asDate(r.updated_at),
  };
}

function mapDecision(r: any) {
  return {
    id: r.id,
    userId: r.user_id,
    title: r.title,
    topic: r.topic,
    context: r.context,
    whatIWant: r.what_i_want,
    whatIFear: r.what_i_fear,
    options: parseJsonObj(r.options, null),
    tradeoffs: r.tradeoffs,
    currentThinking: r.current_thinking,
    nextAction: r.next_action,
    reviewDate: asDate(r.review_date),
    outcome: r.outcome,
    status: r.status,
    conversationId: r.conversation_id,
    messageId: r.message_id,
    createdAt: asDate(r.created_at),
    updatedAt: asDate(r.updated_at),
  };
}

function mapFeedback(r: any) {
  return {
    id: r.id,
    userId: r.user_id,
    messageId: r.message_id,
    conversationId: r.conversation_id,
    helpful: r.helpful == null ? null : asBool(r.helpful),
    helpedSeeDifferently: r.helped_see_differently,
    wouldReturn: r.would_return,
    rating: r.rating,
    comment: r.comment,
    createdAt: asDate(r.created_at),
    updatedAt: asDate(r.updated_at),
  };
}

function pickSelect(row: any, select?: Record<string, boolean>) {
  if (!select) return row;
  const out: Record<string, any> = {};
  for (const [k, v] of Object.entries(select)) {
    if (v) out[k] = row[k];
  }
  return out;
}

function inClause(ids: string[], prefix = "id"): string {
  if (ids.length === 0) return "0=1";
  return `${prefix} IN (${ids.map((_, i) => `?${i + 1}`).join(",")})`;
}

export function createD1Client(db: D1DatabaseBinding) {
  const user = {
    async findUnique({ where }: any) {
      const r = await db.prepare("SELECT * FROM users WHERE id = ? OR email = ? LIMIT 1").bind(where.id ?? "", where.email ?? "").first();
      return r ? mapUser(r) : null;
    },
    async create({ data }: any) {
      const id = data.id || newId();
      const ts = nowIso();
      await db
        .prepare("INSERT INTO users (id, email, name, avatar_url, locale, created_at, updated_at, last_active_at) VALUES (?,?,?,?,?,?,?,?)")
        .bind(id, data.email ?? null, data.name ?? null, data.image ?? data.avatarUrl ?? null, data.locale ?? "en", ts, ts, null)
        .run();
      return user.findUnique({ where: { id } });
    },
    async update({ where, data }: any) {
      const sets = ["updated_at = ?"];
      const vals: any[] = [nowIso()];
      if (data.name !== undefined) { sets.push("name = ?"); vals.push(data.name); }
      if (data.image !== undefined || data.avatarUrl !== undefined) { sets.push("avatar_url = ?"); vals.push(data.image ?? data.avatarUrl); }
      if (data.email !== undefined) { sets.push("email = ?"); vals.push(data.email); }
      if (data.emailVerified !== undefined) { sets.push("email_verified = ?"); vals.push(toIso(data.emailVerified)); }
      vals.push(where.id);
      await db.prepare(`UPDATE users SET ${sets.join(", ")} WHERE id = ?`).bind(...vals).run();
      return user.findUnique({ where });
    },
    async delete({ where }: any) {
      await db.prepare("DELETE FROM users WHERE id = ?").bind(where.id).run();
    },
  };

  const account = {
    async create({ data }: any) {
      const id = data.id || newId();
      await db
        .prepare("INSERT INTO accounts (id, user_id, type, provider, provider_account_id, refresh_token, access_token, expires_at, token_type, scope, id_token, session_state) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)")
        .bind(id, data.userId, data.type, data.provider, data.providerAccountId, data.refresh_token ?? null, data.access_token ?? null, data.expires_at ?? null, data.token_type ?? null, data.scope ?? null, data.id_token ?? null, data.session_state ?? null)
        .run();
      const r = await db.prepare("SELECT * FROM accounts WHERE id = ?").bind(id).first();
      return mapAccount(r);
    },
    async findUnique({ where }: any) {
      const { provider, providerAccountId } = where.provider_providerAccountId;
      const r = await db.prepare("SELECT * FROM accounts WHERE provider = ? AND provider_account_id = ? LIMIT 1").bind(provider, providerAccountId).first();
      return r ? mapAccount(r) : null;
    },
    async findFirst({ where }: any) {
      const r = await db
        .prepare("SELECT * FROM accounts WHERE provider_account_id = ? AND (? IS NULL OR provider = ?) LIMIT 1")
        .bind(where.providerAccountId ?? "", where.provider ?? null, where.provider ?? null)
        .first();
      return r ? mapAccount(r) : null;
    },
    async delete({ where }: any) {
      await db.prepare("DELETE FROM accounts WHERE id = ?").bind(where.id).run();
    },
  };

  const verificationToken = {
    async create({ data }: any) {
      await db.prepare("INSERT INTO verification_tokens (identifier, token, expires) VALUES (?,?,?)").bind(data.identifier, data.token, toIso(data.expires)).run();
      return data;
    },
    async delete({ where }: any) {
      const { identifier, token } = where.identifier_token;
      await db.prepare("DELETE FROM verification_tokens WHERE identifier = ? AND token = ?").bind(identifier, token).run();
      return { identifier, token };
    },
  };

  const anonymousSession = {
    async findUnique({ where }: any) {
      const r = where.id
        ? await db.prepare("SELECT * FROM anonymous_sessions WHERE id = ? LIMIT 1").bind(where.id).first()
        : await db.prepare("SELECT * FROM anonymous_sessions WHERE fingerprint_id = ? LIMIT 1").bind(where.fingerprintId).first();
      return r ? mapAnonSession(r) : null;
    },
    async create({ data }: any) {
      const id = data.id || newId();
      const ts = nowIso();
      await db
        .prepare("INSERT INTO anonymous_sessions (id, fingerprint_id, daily_quota_reset, created_at, last_active_at, migrated_to_user_id) VALUES (?,?,?,?,?,?)")
        .bind(id, data.fingerprintId, toIso(data.dailyQuotaReset) ?? ts, toIso(data.createdAt) ?? ts, toIso(data.lastActiveAt), data.migratedToUserId ?? null)
        .run();
      return anonymousSession.findUnique({ where: { id } });
    },
    async update({ where, data }: any) {
      await db.prepare("UPDATE anonymous_sessions SET migrated_to_user_id = COALESCE(?, migrated_to_user_id), last_active_at = COALESCE(?, last_active_at) WHERE id = ?")
        .bind(data.migratedToUserId ?? null, toIso(data.lastActiveAt), where.id)
        .run();
      return anonymousSession.findUnique({ where });
    },
  };

  const conversation = {
    async findUnique({ where }: any) {
      const r = await db.prepare("SELECT * FROM conversations WHERE id = ? LIMIT 1").bind(where.id).first();
      return r ? mapConversation(r) : null;
    },
    async findMany({ where, select, take }: any) {
      const limit = take ?? 50;
      const rows = (await db.prepare("SELECT * FROM conversations WHERE user_id = ? ORDER BY updated_at DESC LIMIT ?").bind(where.userId, limit).all()).results;
      return rows.map((r: any) => pickSelect(mapConversation(r), select));
    },
    async create({ data }: any) {
      const id = data.id || newId();
      const ts = nowIso();
      await db
        .prepare("INSERT INTO conversations (id, title, created_at, updated_at, user_id, anonymous_session_id) VALUES (?,?,?,?,?,?)")
        .bind(id, data.title ?? null, ts, ts, data.userId ?? null, data.anonymousSessionId ?? null)
        .run();
      return conversation.findUnique({ where: { id } });
    },
    async updateMany({ where, data }: any) {
      await db.prepare("UPDATE conversations SET user_id = ?, anonymous_session_id = ?, updated_at = ? WHERE anonymous_session_id = ?")
        .bind(data.userId ?? null, data.anonymousSessionId ?? null, nowIso(), where.anonymousSessionId)
        .run();
    },
  };

  const message = {
    async findUnique({ where, include }: any) {
      const r = await db.prepare("SELECT * FROM messages WHERE id = ? LIMIT 1").bind(where.id).first();
      if (!r) return null;
      const mapped: any = mapMessage(r);
      if (include?.conversation) {
        mapped.conversation = await conversation.findUnique({ where: { id: mapped.conversationId } });
      }
      return mapped;
    },
    async findMany({ where, orderBy, take, select }: any) {
      const dir = orderBy?.createdAt === "desc" ? "DESC" : "ASC";
      const limit = take ?? 500;
      const rows = (await db.prepare(`SELECT * FROM messages WHERE conversation_id = ? ORDER BY created_at ${dir} LIMIT ?`).bind(where.conversationId, limit).all()).results;
      return rows.map((r: any) => pickSelect(mapMessage(r), select));
    },
    async create({ data }: any) {
      const id = data.id || newId();
      await db
        .prepare(`INSERT INTO messages (id, conversation_id, role, content, metadata, created_at, intent, primary_domain, domains, risk_level, retrieved_knowledge_ids, memory_ids, model, tokens_used, latency_ms, safety_checked, output_safety)
                  VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`)
        .bind(
          id,
          data.conversationId,
          data.role,
          data.content ?? "",
          toJsonStr(data.metadata ?? {}) ?? "{}",
          nowIso(),
          data.intent ?? null,
          data.primaryDomain ?? null,
          JSON.stringify(data.domains ?? []),
          data.riskLevel ?? null,
          JSON.stringify(data.retrievedKnowledgeIds ?? []),
          JSON.stringify(data.memoryIds ?? []),
          data.model ?? null,
          data.tokensUsed ?? null,
          data.latencyMs ?? null,
          fromBool(data.safetyChecked),
          toJsonStr(data.outputSafety)
        )
        .run();
      return message.findUnique({ where: { id } });
    },
  };

  const usageRecord = {
    async findUnique({ where }: any) {
      let r;
      if (where.userId_date) {
        r = await db.prepare("SELECT * FROM usage_records WHERE user_id = ? AND date = ? LIMIT 1").bind(where.userId_date.userId, toIso(where.userId_date.date)?.slice(0, 10)).first();
      } else {
        r = await db.prepare("SELECT * FROM usage_records WHERE anonymous_session_id = ? AND date = ? LIMIT 1").bind(where.anonymousSessionId_date.anonymousSessionId, toIso(where.anonymousSessionId_date.date)?.slice(0, 10)).first();
      }
      return r ? mapUsage(r) : null;
    },
    async findMany({ where }: any) {
      const rows = (await db.prepare("SELECT * FROM usage_records WHERE anonymous_session_id = ?").bind(where.anonymousSessionId).all()).results;
      return rows.map(mapUsage);
    },
    async upsert({ where, update, create }: any) {
      const existing = await usageRecord.findUnique({ where });
      if (existing) {
        const inc = update.usedCount?.increment ?? 0;
        await db.prepare("UPDATE usage_records SET used_count = used_count + ?, last_used_at = ? WHERE id = ?").bind(inc, nowIso(), existing.id).run();
        return usageRecord.findUnique({ where });
      }
      const id = create.id || newId();
      await db
        .prepare("INSERT INTO usage_records (id, user_id, anonymous_session_id, date, used_count, last_used_at) VALUES (?,?,?,?,?,?)")
        .bind(id, create.userId ?? null, create.anonymousSessionId ?? null, toIso(create.date)?.slice(0, 10), create.usedCount ?? 0, nowIso())
        .run();
      return usageRecord.findUnique({ where });
    },
    async update({ where, data }: any) {
      await db.prepare("UPDATE usage_records SET user_id = COALESCE(?, user_id), anonymous_session_id = ?, used_count = COALESCE(?, used_count), last_used_at = COALESCE(?, last_used_at) WHERE id = ?")
        .bind(data.userId ?? null, data.anonymousSessionId ?? null, data.usedCount ?? null, toIso(data.lastUsedAt), where.id)
        .run();
      const r = await db.prepare("SELECT * FROM usage_records WHERE id = ?").bind(where.id).first();
      return mapUsage(r);
    },
    async delete({ where }: any) {
      await db.prepare("DELETE FROM usage_records WHERE id = ?").bind(where.id).run();
    },
  };

  const knowledgeNode = {
    async findMany({ where, orderBy, take }: any) {
      const domains: string[] = where?.domain?.in ?? [];
      if (domains.length === 0) return [];
      const placeholders = domains.map((_, i) => `?${i + 1}`).join(",");
      const excludeBlocked = where?.safetyClass?.not === "DO_NOT_GENERATE";
      const limitIdx = domains.length + (excludeBlocked ? 2 : 1);
      const sql = `SELECT * FROM knowledge_nodes WHERE domain IN (${placeholders}) ${excludeBlocked ? "AND safety_class != ?" + (domains.length + 1) : ""} ORDER BY retrieval_count DESC LIMIT ?${limitIdx}`;
      const params = [...domains, ...(excludeBlocked ? ["DO_NOT_GENERATE"] : []), take ?? 40];
      const rows = (await db.prepare(sql).bind(...params).all()).results;
      return rows.map(mapKnowledgeNode);
    },
    async updateMany({ where, data }: any) {
      const ids: string[] = where.id?.in ?? [];
      if (ids.length === 0) return;
      const idStart = 3;
      const idList = ids.map((_, i) => `?${idStart + i}`).join(",");
      await db
        .prepare(`UPDATE knowledge_nodes SET retrieval_count = retrieval_count + ?1, last_retrieved_at = ?2 WHERE id IN (${idList})`)
        .bind(data.retrievalCount?.increment ?? 1, toIso(data.lastRetrievedAt) ?? nowIso(), ...ids)
        .run();
    },
  };

  const knowledgeRelation = {
    async findMany({ where, include, take }: any) {
      const ids: string[] = where.sourceNodeId?.in ?? [];
      const types: string[] = where.relationType?.in ?? [];
      if (ids.length === 0 || types.length === 0) return [];
      const idStart = 1;
      const typeStart = ids.length + 1;
      const typeIn = types.map((_, i) => `?${typeStart + i}`).join(",");
      const limitIdx = ids.length + types.length + 1;
      const rows = (
        await db
          .prepare(`SELECT * FROM knowledge_relations WHERE source_node_id IN (${inClause(ids)}) AND relation_type IN (${typeIn}) LIMIT ?${limitIdx}`)
          .bind(...ids, ...types, take ?? 60)
          .all()
      ).results;
      const out = [];
      for (const rel of rows) {
        const item: any = {
          id: rel.id,
          sourceNodeId: rel.source_node_id,
          targetNodeId: rel.target_node_id,
          relationType: rel.relation_type,
          weight: rel.weight,
        };
        if (include?.targetNode) {
          const node = await db.prepare("SELECT * FROM knowledge_nodes WHERE id = ? LIMIT 1").bind(rel.target_node_id).first();
          item.targetNode = node ? mapKnowledgeNode(node) : null;
        }
        out.push(item);
      }
      return out;
    },
  };

  const memory = {
    async findMany({ where, orderBy, take }: any) {
      const dir = orderBy?.updatedAt === "desc" || Array.isArray(orderBy) ? "DESC" : "ASC";
      const limit = take ?? 50;
      const rows = (await db.prepare(`SELECT * FROM memories WHERE user_id = ? AND is_deleted = 0 ORDER BY updated_at ${dir} LIMIT ?`).bind(where.userId, limit).all()).results;
      return rows.map(mapMemory);
    },
    async create({ data }: any) {
      const id = data.id || newId();
      const ts = nowIso();
      await db
        .prepare("INSERT INTO memories (id, user_id, type, content, content_en, source_message_id, source_conversation_id, is_archived, is_deleted, created_at, updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)")
        .bind(id, data.userId, data.type, data.content, data.contentEn ?? null, data.sourceMessageId ?? null, data.sourceConversationId ?? null, 0, 0, ts, ts)
        .run();
      const r = await db.prepare("SELECT * FROM memories WHERE id = ?").bind(id).first();
      return mapMemory(r);
    },
  };

  const decision = {
    async findMany({ where, take }: any) {
      const limit = take ?? 50;
      const rows = where.status
        ? (await db.prepare("SELECT * FROM decisions WHERE user_id = ? AND status = ? ORDER BY updated_at DESC LIMIT ?").bind(where.userId, where.status, limit).all()).results
        : (await db.prepare("SELECT * FROM decisions WHERE user_id = ? ORDER BY updated_at DESC LIMIT ?").bind(where.userId, limit).all()).results;
      return rows.map(mapDecision);
    },
    async create({ data }: any) {
      const id = data.id || newId();
      const ts = nowIso();
      await db
        .prepare("INSERT INTO decisions (id, user_id, title, topic, context, what_i_want, what_i_fear, options, tradeoffs, current_thinking, next_action, review_date, outcome, status, conversation_id, message_id, created_at, updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
        .bind(id, data.userId, data.title, data.topic ?? null, data.context ?? null, data.whatIWant ?? null, data.whatIFear ?? null, toJsonStr(data.options), data.tradeoffs ?? null, data.currentThinking ?? null, data.nextAction ?? null, toIso(data.reviewDate), data.outcome ?? null, data.status ?? "ACTIVE", data.conversationId ?? null, data.messageId ?? null, ts, ts)
        .run();
      const r = await db.prepare("SELECT * FROM decisions WHERE id = ?").bind(id).first();
      return mapDecision(r);
    },
    async updateMany({ where, data }: any) {
      if (where.userId === null && Array.isArray(where.conversationId?.in) && where.conversationId.in.length === 0) return;
    },
  };

  const feedback = {
    async upsert({ where, create, update }: any) {
      const existing = await db.prepare("SELECT id FROM feedbacks WHERE message_id = ?").bind(where.messageId).first();
      if (existing) {
        await db.prepare("UPDATE feedbacks SET helpful = COALESCE(?, helpful), comment = ?, updated_at = ? WHERE id = ?")
          .bind(update.helpful === undefined ? null : fromBool(update.helpful), update.comment ?? null, nowIso(), existing.id)
          .run();
      } else {
        await db.prepare("INSERT INTO feedbacks (id, user_id, message_id, conversation_id, helpful, comment, created_at, updated_at) VALUES (?,?,?,?,?,?,?,?)")
          .bind(create.id || newId(), create.userId, create.messageId, create.conversationId ?? null, create.helpful == null ? null : fromBool(create.helpful), create.comment ?? null, nowIso(), nowIso())
          .run();
      }
      const r = await db.prepare("SELECT * FROM feedbacks WHERE message_id = ?").bind(where.messageId).first();
      return mapFeedback(r);
    },
  };

  const safetyLog = {
    async create({ data }: any) {
      const id = data.id || newId();
      await db
        .prepare("INSERT INTO safety_logs (id, user_id, anonymous_session_id, conversation_id, message_id, risk_level, risk_category, confidence, user_message, recommended_action, response_given, resources, created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)")
        .bind(id, data.userId ?? null, data.anonymousSessionId ?? null, data.conversationId ?? null, data.messageId ?? null, data.riskLevel, data.riskCategory ?? null, data.confidence ?? null, data.userMessage ?? "", data.recommendedAction ?? null, data.responseGiven ?? null, toJsonStr(data.resources), nowIso())
        .run();
      return { id };
    },
  };

  const analyticsEvent = {
    async create({ data }: any) {
      const id = data.id || newId();
      await db
        .prepare("INSERT INTO analytics_events (id, event_type, user_id, anonymous_session_id, conversation_id, message_id, metadata, created_at) VALUES (?,?,?,?,?,?,?,?)")
        .bind(id, data.eventType, data.userId ?? null, data.anonymousSessionId ?? null, data.conversationId ?? null, data.messageId ?? null, toJsonStr(data.metadata ?? {}) ?? "{}", nowIso())
        .run();
      return { id };
    },
  };

  const reflection = {
    async updateMany() {},
  };

  return {
    user,
    account,
    verificationToken,
    anonymousSession,
    conversation,
    message,
    usageRecord,
    knowledgeNode,
    knowledgeRelation,
    memory,
    decision,
    feedback,
    safetyLog,
    analyticsEvent,
    reflection,
    async $transaction<T>(fn: (tx: any) => Promise<T>): Promise<T> {
      return fn(createD1Client(db));
    },
  };
}

export type D1Client = ReturnType<typeof createD1Client>;
