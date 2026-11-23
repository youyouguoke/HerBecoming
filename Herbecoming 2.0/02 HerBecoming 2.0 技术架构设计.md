接下来进入 **HerBecoming 2.0 工程落地阶段**。

按照上一版 PRD 的实施顺序，先完成工程设计，再进入数据库设计和开发任务拆解。这里延续已经确定的产品方向：

- 产品主体：Knowledge Magazine（知识杂志型女性成长平台）。
- 服务对象：所有女性，覆盖不同年龄和人生阶段。
- A Mentor：平台内的智能服务，不再作为产品核心。
- 内容基础：以《女性成长导师·知识蒸馏全档》为核心知识资产。
- 技术原则：尽量复用现有项目，不为了架构升级而推倒重建。

# **HerBecoming 2.0 技术架构设计**

## **一、总体技术方案**

建议采用模块化单体架构（Modular Monolith），暂不拆分微服务。

原因是当前产品仍处于重构和内容体系建设阶段。模块化单体可以降低部署、调试和维护成本，同时保留未来独立拆分 AI 服务、搜索服务的空间。

| 层级    | 技术方案                         | 主要职责             |
| ----- | ---------------------------- | ---------------- |
| 前端    | Next.js                      | 页面渲染、交互、SEO      |
| UI    | React + Tailwind CSS         | 组件与视觉系统          |
| 后端    | Next.js API / Server Actions | 业务逻辑             |
| 数据库   | PostgreSQL 16                | 用户、内容、行为数据       |
| ORM   | Prisma                       | 数据访问与迁移          |
| 向量检索  | pgvector                     | 知识库语义检索          |
| 身份认证  | Auth.js                      | Google OAuth 等登录 |
| AI 服务 | 现有 Mentor Engine + MiMo API  | 智能问答、内容辅助        |
| 文件存储  | 对象存储                         | 图片、封面及附件         |
| 部署    | 现有部署环境                       | 应用运行与发布          |

**核心原则：保留现有 PostgreSQL、Prisma、Auth.js 和 Mentor Engine，不另建一套独立技术栈。**

## **二、系统模块划分**

**HerBecoming Web**

首页 · 内容栏目 · 文章 · Toolkit · A Mentor · My Growth

**内容管理模块**

文章、分类、标签、专题、审核

**用户模块**

账号、资料、收藏、阅读记录

**知识服务模块**

知识条目、关联、向量检索

**智能服务模块**

A Mentor、RAG、对话、安全

**成长工具模块**

话术、练习、决策记录

**运营模块**

SEO、推荐、统计、配置

**基础设施层**

PostgreSQL · pgvector · Prisma · Auth.js · MiMo API · 对象存储

### **2.1 内容管理模块（核心）**

这是 2.0 最重要的模块。

负责将原有知识库转化为用户可以浏览、搜索、阅读和使用的内容资产。

主要子模块：

- 内容分类：Relationships、Career、Personal Growth 等。
- 文章管理：创建、编辑、发布、下架。
- 知识条目管理：观点、方法、案例、金句、话术。
- 内容关联：文章与知识条目、专题、标签之间的关系。
- 内容审核：事实准确性、表达质量、伦理风险。
- SEO 管理：Slug、Meta Title、Meta Description、OG Image。

特别注意：原始知识资产不应该直接等同于网站文章。

建议保留两层结构：

1. Knowledge Asset：原始知识资产，尽量保留来源和原始含义。
2. Published Content：经过编辑加工、面向用户发布的内容。

这样可以避免在编辑过程中破坏原始知识库。

### **2.2 知识服务模块**

将原有的知识库从单纯服务于 AI 问答，升级为整个平台的知识基础设施。

主要职责：

- 知识条目的存储与管理。
- 知识条目之间的关联。
- 内容与知识条目的关联。
- 知识向量化。
- 语义搜索。
- 为 A Mentor 提供可信知识检索。

知识结构建议：

**Knowledge Domain**

Relationships / Career / Personal Growth

**Knowledge Topic**

主题与具体议题

观点 Insight

方法 Method

案例 Case

话术 Script

金句 Quote

原则 Principle

**Published Content / A Mentor Retrieval**

知识内容展示与 AI 检索复用

### **2.3 A Mentor 智能服务模块**

保留原有 Mentor Engine 的核心能力，但调整它在整个产品中的位置。

建议继续沿用原有处理流程：

`Safety → Understanding → Memory → Knowledge Graph → Reasoning → LLM → Output Safety`

主要调整：

- 知识检索优先使用新的 Knowledge Asset。
- 可以引用平台已发布文章作为回答依据。
- 支持从文章、话术和案例页面进入相关提问。
- 保留原有用户上下文和 Decision Journal 能力。
- AI 回答不能取代平台的编辑内容，也不能将未经审核的 AI 输出直接发布为正式知识文章。

**A Mentor 应当是知识平台的智能入口，而不是知识平台本身。**

## **三、核心业务流程**

### **3.1 内容发布流程**

\#chatgpt-mermaid-\_r_12l\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_12l\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_12l\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_12l\_ .error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_12l\_ .error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_12l\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_12l\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_12l\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_12l\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_12l\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_12l\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_12l\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_12l\_ .marker.cross{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_12l\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_12l\_ p{margin:0;}#chatgpt-mermaid-\_r_12l\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_12l\_ .cluster-label text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_12l\_ .cluster-label span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_12l\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_12l\_ .label text,#chatgpt-mermaid-\_r_12l\_ span{fill:rgb(13, 13, 13);color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_12l\_ .node rect,#chatgpt-mermaid-\_r_12l\_ .node circle,#chatgpt-mermaid-\_r_12l\_ .node ellipse,#chatgpt-mermaid-\_r_12l\_ .node polygon,#chatgpt-mermaid-\_r_12l\_ .node path{fill:rgb(222, 234, 251);stroke:rgb(83, 154, 248);stroke-width:1px;}#chatgpt-mermaid-\_r_12l\_ .rough-node .label text,#chatgpt-mermaid-\_r_12l\_ .node .label text,#chatgpt-mermaid-\_r_12l\_ .image-shape .label,#chatgpt-mermaid-\_r_12l\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_12l\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_12l\_ .rough-node .label,#chatgpt-mermaid-\_r_12l\_ .node .label,#chatgpt-mermaid-\_r_12l\_ .image-shape .label,#chatgpt-mermaid-\_r_12l\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_12l\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_12l\_ .root .anchor path{fill:rgb(143, 143, 143)!important;stroke-width:0;stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_12l\_ .arrowheadPath{fill:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_12l\_ .edgePath .path{stroke:rgb(143, 143, 143);stroke-width:1px;}#chatgpt-mermaid-\_r_12l\_ .flowchart-link{stroke:rgb(143, 143, 143);fill:none;}#chatgpt-mermaid-\_r_12l\_ .edgeLabel{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_12l\_ .edgeLabel p{background-color:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_12l\_ .edgeLabel rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_12l\_ .labelBkg{background-color:rgba(252, 252, 252, 0.5);}#chatgpt-mermaid-\_r_12l\_ .cluster rect{fill:rgb(243, 243, 243);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_12l\_ .cluster text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_12l\_ .cluster span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_12l\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(243, 243, 243);border:1px solid rgba(0, 0, 0, 0.1);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_12l\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_12l\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_12l\_ .icon-shape,#chatgpt-mermaid-\_r_12l\_ .image-shape{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_12l\_ .icon-shape p,#chatgpt-mermaid-\_r_12l\_ .image-shape p{background-color:rgb(252, 252, 252);padding:2px;}#chatgpt-mermaid-\_r_12l\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_12l\_ .image-shape .label rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_12l\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_12l\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_12l\_ .node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_12l\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_12l\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_12l\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_12l\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_12l\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_12l\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_12l\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_12l\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_12l\_ [data-look="neo"].node .neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_12l\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_12l\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_12l\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_12l\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_12l\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_12l\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_12l\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_12l\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_12l\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_12l\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_12l\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_12l\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-width:1px;}#chatgpt-mermaid-\_r_12l\_ .node rect,#chatgpt-mermaid-\_r_12l\_ .node circle,#chatgpt-mermaid-\_r_12l\_ .node ellipse,#chatgpt-mermaid-\_r_12l\_ .node polygon,#chatgpt-mermaid-\_r_12l\_ .node path{fill:rgb(229, 243, 255);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_12l\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_12l\_ .mermaid-decision .label-container{fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_12l\_ .edgePaths .flowchart-link{stroke:rgb(143, 143, 143);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_12l\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_12l\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}原始知识资产知识条目整理编辑加工内容审核审核通过？发布文章或工具内容SEO 页面生成知识关联更新向量索引同步A Mentor 可检索否是

这里有一个重要设计：内容发布和向量索引同步应当解耦。

即使向量索引暂时失败，已经审核通过的文章也应该正常发布。系统可以通过后台任务重试索引同步。

### **3.2 A Mentor 问答流程**

\#chatgpt-mermaid-\_r_12s\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_12s\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_12s\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_12s\_ .error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_12s\_ .error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_12s\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_12s\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_12s\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_12s\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_12s\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_12s\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_12s\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_12s\_ .marker.cross{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_12s\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_12s\_ p{margin:0;}#chatgpt-mermaid-\_r_12s\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_12s\_ .cluster-label text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_12s\_ .cluster-label span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_12s\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_12s\_ .label text,#chatgpt-mermaid-\_r_12s\_ span{fill:rgb(13, 13, 13);color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_12s\_ .node rect,#chatgpt-mermaid-\_r_12s\_ .node circle,#chatgpt-mermaid-\_r_12s\_ .node ellipse,#chatgpt-mermaid-\_r_12s\_ .node polygon,#chatgpt-mermaid-\_r_12s\_ .node path{fill:rgb(222, 234, 251);stroke:rgb(83, 154, 248);stroke-width:1px;}#chatgpt-mermaid-\_r_12s\_ .rough-node .label text,#chatgpt-mermaid-\_r_12s\_ .node .label text,#chatgpt-mermaid-\_r_12s\_ .image-shape .label,#chatgpt-mermaid-\_r_12s\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_12s\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_12s\_ .rough-node .label,#chatgpt-mermaid-\_r_12s\_ .node .label,#chatgpt-mermaid-\_r_12s\_ .image-shape .label,#chatgpt-mermaid-\_r_12s\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_12s\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_12s\_ .root .anchor path{fill:rgb(143, 143, 143)!important;stroke-width:0;stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_12s\_ .arrowheadPath{fill:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_12s\_ .edgePath .path{stroke:rgb(143, 143, 143);stroke-width:1px;}#chatgpt-mermaid-\_r_12s\_ .flowchart-link{stroke:rgb(143, 143, 143);fill:none;}#chatgpt-mermaid-\_r_12s\_ .edgeLabel{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_12s\_ .edgeLabel p{background-color:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_12s\_ .edgeLabel rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_12s\_ .labelBkg{background-color:rgba(252, 252, 252, 0.5);}#chatgpt-mermaid-\_r_12s\_ .cluster rect{fill:rgb(243, 243, 243);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_12s\_ .cluster text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_12s\_ .cluster span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_12s\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(243, 243, 243);border:1px solid rgba(0, 0, 0, 0.1);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_12s\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_12s\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_12s\_ .icon-shape,#chatgpt-mermaid-\_r_12s\_ .image-shape{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_12s\_ .icon-shape p,#chatgpt-mermaid-\_r_12s\_ .image-shape p{background-color:rgb(252, 252, 252);padding:2px;}#chatgpt-mermaid-\_r_12s\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_12s\_ .image-shape .label rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_12s\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_12s\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_12s\_ .node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_12s\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_12s\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_12s\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_12s\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_12s\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_12s\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_12s\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_12s\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_12s\_ [data-look="neo"].node .neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_12s\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_12s\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_12s\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_12s\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_12s\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_12s\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_12s\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_12s\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_12s\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_12s\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_12s\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_12s\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-width:1px;}#chatgpt-mermaid-\_r_12s\_ .node rect,#chatgpt-mermaid-\_r_12s\_ .node circle,#chatgpt-mermaid-\_r_12s\_ .node ellipse,#chatgpt-mermaid-\_r_12s\_ .node polygon,#chatgpt-mermaid-\_r_12s\_ .node path{fill:rgb(229, 243, 255);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_12s\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_12s\_ .mermaid-decision .label-container{fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_12s\_ .edgePaths .flowchart-link{stroke:rgb(143, 143, 143);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_12s\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_12s\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}用户提问安全检查识别问题主题检索 Knowledge Asset检索相关 Published Content整合用户上下文LLM 生成回答输出安全检查回答 + 相关内容推荐

建议在回答中区分：

- 来自平台知识库的观点和方法。
- 来自已发布文章的相关内容。
- AI 根据当前对话进行的分析和推理。

不要让用户误以为所有 AI 生成的内容都是平台已经审核过的观点。

## **四、核心数据模型规划**

数据库设计分为五组。

| 数据域  | 核心实体                             | 说明        |
| ---- | -------------------------------- | --------- |
| 内容   | Content、Category、Tag、Topic       | 网站内容体系    |
| 知识   | KnowledgeAsset、KnowledgeRelation | 原始知识资产及关联 |
| 用户   | User、UserProfile、UserBookmark    | 用户及个人数据   |
| 智能服务 | MentorConversation、MentorMessage | AI 对话     |
| 成长工具 | DecisionJournal、ToolUsage        | 用户成长记录    |

重点是将 `KnowledgeAsset` 与 `Content` 分开。

例如：

一条原始观点可以被多个文章引用；一篇文章也可以引用多条观点、案例和方法。二者之间应该是多对多关系，而不是直接把知识条目作为文章字段。

## **五、页面与接口的对应关系**

| 页面        | 核心接口                        | 依赖模块      |
| --------- | --------------------------- | --------- |
| 首页        | `GET /api/home`             | 内容、推荐     |
| 栏目页       | `GET /api/categories/:slug` | 内容        |
| 文章页       | `GET /api/content/:slug`    | 内容、知识     |
| 搜索页       | `GET /api/search`           | 内容、知识     |
| Toolkit   | `GET /api/tools`            | 成长工具      |
| A Mentor  | `POST /api/mentor/chat`     | 智能服务      |
| My Growth | `GET /api/me/growth`        | 用户、成长工具   |
| CMS       | `/admin/*`                  | 内容管理、知识管理 |

接口路径是建议方案，实施前应与现有 API 路由核对，避免无意义地修改已有接口。

## **六、旧项目迁移策略**

不建议直接重写 HerBecoming。

建议采用渐进式改造：

| 现有资产          | 处理方式                |
| ------------- | ------------------- |
| Next.js 项目    | 保留                  |
| PostgreSQL 16 | 保留                  |
| Prisma        | 保留并渐进式扩展            |
| Auth.js       | 保留                  |
| pgvector      | 保留                  |
| Mentor Engine | 保留核心流程，调整知识检索       |
| MiMo API      | 保留现有调用封装            |
| 原知识库          | 迁移为 Knowledge Asset |
| 原 Mentor 页面   | 调整为平台智能服务入口         |

### **迁移实施顺序**

1. 审计当前代码、数据库和 API。
2. 确认旧知识库的数据结构及迁移映射。
3. 建立新的内容和知识数据模型。
4. 建立 CMS 与内容发布能力。
5. 完成前台导航和内容页面。
6. 将原知识库接入新的 Knowledge Service。
7. 将 A Mentor 接入新检索体系。
8. 最后实现 My Growth。

## **七、下一阶段开发顺序**

1. **阶段 1：Legacy 项目审计**

   梳理现有目录、数据库、API、认证、AI Engine 和知识库，形成复用与改造清单。

   优先执行
2. **阶段 2：数据库 Schema 设计**

   输出完整 Prisma Schema、关系设计、索引、迁移策略。
3. **阶段 3：开发任务拆解**

   拆分前端、后端、CMS、知识服务、AI 集成任务，形成可交给代码 Agent 执行的任务清单。
4. **阶段 4：UI/UX 与页面实现**

   基于新版信息架构，设计首页、栏目页、文章页、Toolkit、A Mentor 等核心页面。

## **八、当前最重要的工程原则**

我建议先不要急着写新功能代码。HerBecoming 2.0 的主要风险不是技术实现，而是新旧数据模型和业务逻辑之间的衔接。

尤其需要确认三个问题：

1. 原知识库的 200+ 知识点、100+ 金句、50+ 话术模板和案例规律，能否完整迁移并保留来源关系？
2. 现有 Mentor Engine 是否已经将知识检索、用户记忆、推理逻辑解耦？
3. 现有 Prisma Schema 是否存在与新内容系统冲突的表结构？

**下一步建议：先做 Legacy 项目审计，然后输出完整的 Prisma Schema 2.0。**

这样后续开发任务就能直接对应真实代码结构，而不是建立在假设之上的新架构。