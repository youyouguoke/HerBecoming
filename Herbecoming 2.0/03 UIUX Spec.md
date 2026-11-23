这次直接按 **HerBecoming 2.0 的正式产品方向**制定完整 UI/UX Spec，而不是沿用旧版“A Mentor 聊天机器人”式设计。

设计核心是：**一个有编辑品位、有系统知识、有实用工具的女性成长知识杂志。**

A Mentor 是平台内的智能服务入口；真正的首页主角应该是内容、观点、专题和用户的探索体验。

本版还会特别处理原始知识库的内容转化问题：原始资料中存在一些较强势、绝对化或带有关系博弈色彩的观点，不能未经编辑就直接作为平台的普遍建议展示。界面需要通过内容标签、背景说明、适用场景和风险提示，让用户能够理解、判断，而不是被动接受。

# HerBecoming 2.0

# UI/UX Design Specification

**产品定位：Knowledge Magazine · 女性成长知识平台**\
**版本：UI/UX Spec 2.0**\
**适用范围：Desktop / Tablet / Mobile Web**\
**设计目标：Editorial Quality + Knowledge Discovery + Practical Growth**

---

# 1. 产品设计方向

## 1.1 核心定位

HerBecoming 不是一个以 AI 聊天为中心的应用，也不是传统的女性情感资讯网站。

它是一个面向不同年龄、不同人生阶段女性的成长知识平台。

用户来到平台，可以：

- 阅读有深度、有启发的成长文章。
- 探索认知、关系、事业等主题。
- 学习具体的沟通方法和实用技巧。
- 通过真实案例理解复杂的人际关系。
- 使用话术模板、思考工具和成长练习。
- 通过 A Mentor 获得基于平台知识体系的个性化辅助。

## 1.2 设计理念

**核心设计关键词：**

| 关键词         | 设计要求           |
| ----------- | -------------- |
| Editorial   | 像一本高品质女性成长杂志   |
| Elegant     | 优雅、克制、有审美      |
| Empowering  | 强调自主、选择与成长     |
| Intelligent | 理性、清晰、有思考深度    |
| Warm        | 温暖但不甜腻         |
| Practical   | 不止提供观点，也提供行动方法 |

设计要避免：

- 粉色过度使用。
- 传统女性情感公众号风格。
- 过度使用卡片和圆角容器。
- 大量渐变、玻璃拟态和装饰性图标。
- 将所有内容做成 AI 对话入口。
- 过于年轻化、少女化的视觉表达。
- 使用“女人必须”“高价值女人都应该”等绝对化表达。

## 1.3 品牌核心表达

品牌名称：

**HerBecoming**

品牌主张：

**Become More of Yourself.**

辅助表达：

*Think clearly. Grow intentionally. Live on your terms.*

中文理解：

清醒思考，主动成长，按照自己的方式生活。

---

# 2. 视觉设计系统（Design System）

## 2.1 整体视觉风格

采用：

**Modern Editorial + Warm Minimalism**

参考方向：

- 高品质生活方式杂志。
- 现代独立出版物。
- 女性成长类精品刊物。
- 极简主义知识产品。

视觉不是传统科技产品的冷色科技风，也不是女性社区的粉色可爱风。

应该更接近一本具有现代审美的国际女性生活与思想杂志。

## 2.2 色彩系统

以暖白、深墨色、柔和中性色为基础，辅以低饱和紫红色作为品牌识别色。

| Token        | 色值        | 用途      |
| ------------ | --------- | ------- |
| Background   | `#FAF9F6` | 页面背景    |
| Surface      | `#FFFFFF` | 卡片、内容区域 |
| Surface Warm | `#F3F0EA` | 次级背景    |
| Primary      | `#292625` | 主文字     |
| Secondary    | `#77716D` | 次级文字    |
| Muted        | `#A8A19B` | 辅助文字    |
| Border       | `#E9E5DF` | 分割线     |
| Accent       | `#8B5268` | 品牌强调色   |
| Accent Soft  | `#F3E9ED` | 强调背景    |
| Success      | `#587C68` | 成功状态    |
| Warning      | `#B1814F` | 提示状态    |

设计要求：

- 页面大面积使用暖白色。
- 深色文字提供足够对比度。
- Accent 只用于少量关键交互和视觉强调。
- 不要将每个栏目设置成不同的鲜艳颜色。
- 不使用高饱和粉色作为页面主色。

## 2.3 字体系统

优先使用现代无衬线字体作为界面字体，标题可使用有编辑感的衬线字体。

建议：

- 英文标题：DM Serif Display / Playfair Display。
- 英文正文：Inter / Manrope。
- 中文标题：Noto Serif SC。
- 中文正文：Noto Sans SC。

中文环境下应保证字体加载失败时有合理的系统字体回退。

字体层级：

| 类型              | Desktop | Mobile  |
| --------------- | ------- | ------- |
| Hero Heading    | 60–72px | 38–44px |
| Page Heading    | 44–52px | 32–36px |
| Section Heading | 28–32px | 24–28px |
| Article Heading | 40–48px | 30–34px |
| Card Heading    | 20–24px | 18–20px |
| Body            | 16–18px | 16px    |
| Caption         | 13–14px | 12–13px |

行高建议：

- 标题：1.15–1.3。
- 正文：1.65–1.85。
- Caption：1.4–1.5。

## 2.4 布局系统

Desktop：

- 最大内容宽度：1280px。
- 页面左右留白：48–64px。
- 内容阅读宽度：720–780px。
- 文章正文最大宽度：720px。
- 栅格：12 columns。
- 常规卡片间距：24px。

Tablet：

- 左右留白：32px。
- 两列内容布局。
- 导航保持简洁。

Mobile：

- 左右留白：20px。
- 单列布局。
- 卡片间距：16px。
- 页面不允许横向溢出。
- 文章正文保持舒适阅读宽度。

## 2.5 图片风格

采用 Editorial Photography。

图片应具有：

- 自然光。
- 真实人物与真实场景。
- 电影感构图。
- 柔和色调。
- 适当留白。
- 不刻意摆拍。

内容图片方向：

| 内容                  | 图片方向            |
| ------------------- | --------------- |
| Personal Growth     | 女性阅读、独处、思考、自然场景 |
| Relationships       | 真实交流、人物互动、情绪表达  |
| Career              | 工作场景、创业、创作、独立办公 |
| Emotional Wellbeing | 自然、安静空间、生活细节    |
| Toolkit             | 简洁图形、文字卡片、工具界面  |

避免：

- 过度性感化的女性照片。
- 夸张奢侈品和财富炫耀。
- 过度网红化的摆拍。
- 低质量 AI 人像。
- 与文章主题不相关的装饰图片。

---

# 3. 信息架构（Information Architecture）

## 3.1 主导航

Desktop：

**HerBecoming Logo**

Home | Growth | Relationships | Career | Toolkit

右侧：

Search | A Mentor | Profile

导航说明：

| 导航            | 功能            |
| ------------- | ------------- |
| Home          | 内容首页          |
| Growth        | 认知、情绪、自我成长    |
| Relationships | 亲密关系、人际关系、沟通  |
| Career        | 事业、财富、个人价值    |
| Toolkit       | 话术、案例、练习、实用工具 |
| A Mentor      | 智能成长辅助        |
| Profile       | 个人成长空间        |

A Mentor 使用轻量的品牌强调按钮，但不应比主导航更突出。

## 3.2 内容分类结构

根据现有知识蒸馏资料建立内容映射。

| 一级栏目          | 二级主题                   | 对应知识资产 |
| ------------- | ---------------------- | ------ |
| Growth        | Self Awareness         | 认知觉醒   |
| Growth        | Mindset                | 思维转变   |
| Growth        | Emotional Wellbeing    | 情绪管理   |
| Growth        | Self Worth             | 自我价值   |
| Relationships | Intimate Relationships | 关系智慧   |
| Relationships | Boundaries             | 关系边界   |
| Relationships | Communication          | 社交话术   |
| Relationships | Relationship Decisions | 关系选择   |
| Career        | Career Growth          | 事业成长   |
| Career        | Money & Wealth         | 财富认知   |
| Career        | Personal Brand         | 个人品牌   |
| Career        | Productivity           | 精力与效率  |
| Toolkit       | Conversation Scripts   | 话术模板   |
| Toolkit       | Real-life Cases        | 实战案例   |
| Toolkit       | Thinking Frameworks    | 思考模型   |
| Toolkit       | Quotes & Insights      | 金句与观点  |
| Toolkit       | Growth Exercises       | 成长练习   |

注意：

原始知识文档中的“男性分类学”“引导付出”“博弈”等属于特定资料中的观点体系，不应直接变成面向所有女性的一级产品分类。

它们应经过编辑后归入具体场景，例如关系识别、沟通策略、边界与关系决策，并提供适用条件和反面风险。

## 3.3 Sitemap

```
HerBecoming
│
├── Home
│   ├── Hero
│   ├── Editor's Picks
│   ├── Explore Topics
│   ├── Latest Insights
│   ├── Popular Reads
│   ├── Practical Toolkit
│   └── A Mentor Entry
│
├── Growth
│   ├── Self Awareness
│   ├── Mindset
│   ├── Emotional Wellbeing
│   └── Self Worth
│
├── Relationships
│   ├── Intimate Relationships
│   ├── Boundaries
│   ├── Communication
│   └── Relationship Decisions
│
├── Career
│   ├── Career Growth
│   ├── Money & Wealth
│   ├── Personal Brand
│   └── Productivity
│
├── Toolkit
│   ├── Conversation Scripts
│   ├── Real-life Cases
│   ├── Thinking Frameworks
│   ├── Quotes & Insights
│   └── Growth Exercises
│
├── Search
│
├── Article Detail
│
├── A Mentor
│
└── My Growth
    ├── Saved Articles
    ├── Reading History
    ├── My Notes
    ├── Decision Journal
    └── Account Settings
```

---

# 4. 核心页面设计

# 4.1 Home — 首页

**页面目标：建立品牌印象，引导用户发现值得阅读的内容。**

首页不能像传统博客一样只展示文章列表。

它应该具有杂志封面的编辑感。

### 模块一：Header

Desktop：

- 左侧 Logo。
- 中间主导航。
- 右侧搜索、A Mentor、用户头像。

Header 高度：76px。

背景：暖白色。

默认不使用厚重阴影，使用细边框或轻微背景区分。

滚动时 Header 可 sticky。

Mobile：

- 左侧 Logo。
- 右侧搜索图标、菜单按钮。
- 主导航通过移动端菜单展开。
- A Mentor 作为菜单中的明确入口。

### 模块二：Hero

采用左右分栏布局。

左侧约 55%：

Eyebrow：

`A SPACE FOR WOMEN BECOMING`

主标题：

**Become More of Yourself.**

副标题：

*Ideas, perspectives and practical tools for a more intentional life.*

CTA：

- Explore Ideas
- Discover Your Path

右侧约 45%：

一张高品质 Editorial Photography。

图片建议：

一位女性在自然光环境中阅读或独处，画面温暖、克制、有空间感。

Desktop Hero 高度约 560px。

Mobile：

- 先标题、后图片。
- 标题 38–44px。
- CTA 横向排列或上下排列。
- 图片采用 4:3 比例。

### 模块三：Editor's Picks

标题：

**Editor's Picks**

副标题：

*Ideas worth your time.*

布局：

Desktop 使用 1 大 + 2 小的杂志式布局。

- 左侧大文章：大图 + 分类 + 标题 + 摘要。
- 右侧上下两篇：小图 + 标题 + 阅读时间。

文章卡片信息：

- Category。
- Title。
- Excerpt。
- Reading Time。

不需要在首页展示过多标签、作者信息和装饰性按钮。

### 模块四：Explore Topics

标题：

**Explore What Matters to You**

三个主栏目：

1. Growth
2. Relationships
3. Career

采用三列图片卡片。

每个栏目展示：

- 一张主题图片。
- 栏目名称。
- 一句栏目介绍。
- 进入栏目链接。

栏目介绍示例：

Growth：

*Understand yourself. Build a stronger inner foundation.*

Relationships：

*Navigate relationships with clarity and confidence.*

Career：

*Create value, grow your capabilities and shape your future.*

### 模块五：Latest Insights

标题：

**Fresh Perspectives**

布局：三列文章卡片。

每张卡片：

- 封面图。
- 分类。
- 标题。
- 摘要。
- 阅读时间。

展示最新发布的内容。

### 模块六：Practical Toolkit

标题：

**Knowledge You Can Put Into Practice**

横向展示四个工具入口：

- Conversation Scripts
- Real-life Cases
- Thinking Frameworks
- Growth Exercises

每个入口使用简洁图形或排版，不要全部使用普通文章卡片。

### 模块七：A Mentor

采用独立的浅暖色背景区域。

标题：

**A Thoughtful Companion for Your Journey.**

正文：

*Have a question? Explore your thoughts with A Mentor, an AI-powered service grounded in HerBecoming's knowledge library.*

CTA：

`Talk to A Mentor`

设计原则：

A Mentor 作为辅助服务出现，不占据首页 Hero。

### 模块八：Newsletter

标题：

**A Little More Clarity, Every Week.**

输入邮箱 + Subscribe。

该模块可以先预留，V1 未接入邮件系统时不显示无效订阅入口。

### 模块九：Footer

包含：

- Brand Introduction。
- Explore。
- About。
- Editorial Policy。
- Privacy Policy。
- Terms。
- Contact。
- Social Links。

---

# 4.2 Growth / Relationships / Career — 栏目首页

**页面目标：帮助用户系统探索某一领域的内容。**

页面结构：

1. 栏目 Hero。
2. Featured Article。
3. Explore Subtopics。
4. Latest Articles。
5. Popular Articles。
6. Related Toolkit。
7. A Mentor 引导。

以 Relationships 为例：

Hero：

**Relationships, With Clarity.**

描述：

*Understand connection, communication and boundaries. Build relationships without losing yourself.*

二级主题：

- Intimate Relationships
- Communication
- Boundaries
- Relationship Decisions

Featured Article：

采用大图和文字左右布局。

Latest Articles：

两列或三列文章网格。

栏目页面必须有足够的独立内容，不能只做一个标题加文章列表。

---

# 4.3 Article Detail — 文章详情页

**这是整个产品最重要的阅读页面。**

设计目标：

让用户获得沉浸式阅读体验，同时方便收藏、记录和探索关联知识。

### 页面结构

1. Breadcrumb。
2. Category。
3. Article Title。
4. Subtitle / Excerpt。
5. Author / Published Date / Reading Time。
6. Cover Image。
7. Article Body。
8. Key Takeaways。
9. Related Knowledge。
10. Related Articles。
11. A Mentor CTA。

### 标题区域

示例：

Relationships / Boundaries

**The Art of Setting Boundaries Without Losing Connection**

*Understanding where your responsibility ends and another person's begins.*

Author · 8 min read · Updated date

标题使用衬线字体。

标题区域最大宽度约 900px。

### 正文布局

Desktop：

- 主内容宽度：720px。
- 右侧可选目录：200px。
- 两侧留白充分。

目录：

- Overview。
- Section 1。
- Section 2。
- Section 3。
- Key Takeaways。

滚动时当前章节高亮。

Mobile：

- 隐藏固定侧边目录。
- 提供文章顶部目录折叠按钮。
- 正文宽度自适应。
- 字号不低于 16px。

### 正文组件

需要支持以下组件：

**1. 普通正文**

适合连续阅读。

**2. Section Heading**

分隔不同主题。

**3. Key Insight**

突出重要观点。

**4. Practical Example**

展示实际场景和案例。

**5. Conversation Script**

展示具体沟通话术。

**6. Reflection Question**

引导用户思考。

**7. Caution / Context Note**

说明适用范围、限制条件或潜在风险。

**8. Key Takeaways**

文章结尾总结。

**9. Related Knowledge**

关联平台知识资产。

### 收藏与记录

文章顶部或底部提供：

- Bookmark。
- Copy Link。
- Share。

My Growth 中可以查看收藏和阅读历史。

不要在文章正文中插入过多 CTA，避免破坏阅读节奏。

---

# 4.4 Toolkit — 实用工具中心

**页面目标：把知识转化为可以立即使用的工具。**

页面采用工具目录式布局，而不是传统文章列表。

顶部：

**Practical Tools for Real Life**

*Turn ideas into thoughtful actions.*

工具分类：

### A. Conversation Scripts

提供场景化话术模板。

分类示例：

- Expressing Needs
- Setting Boundaries
- Difficult Conversations
- Saying No
- Workplace Communication

工具详情页：

- 使用场景。
- 沟通目标。
- 推荐表达。
- 可替换表达。
- 注意事项。
- Copy 按钮。

示例：

场景：拒绝不合理请求。

推荐表达：

“I understand this matters to you, but I won't be able to take this on right now.”

提供：

- 温和版本。
- 坚定版本。
- 简短版本。

设计重点：用户能快速找到、理解和复制，而不是阅读冗长理论。

### B. Real-life Cases

采用案例目录。

案例卡片显示：

- 案例主题。
- 主要矛盾。
- 涉及的成长领域。
- 阅读时间。

详情结构：

- Situation。
- Key Challenges。
- Different Perspectives。
- Possible Responses。
- Lessons Learned。

案例必须去标识化，并说明属于案例分析，不代表普遍规律。

### C. Thinking Frameworks

展示可视化思考模型。

示例：

- Decision Making。
- Boundary Setting。
- Opportunity Evaluation。
- Relationship Reflection。
- Personal Growth Planning。

每个模型包含：

- 模型介绍。
- 适用场景。
- 步骤。
- 示例。
- 自我练习。

### D. Quotes & Insights

金句和观点库。

支持：

- 分类浏览。
- 搜索。
- 收藏。
- 复制。
- 分享。

视觉采用 Editorial Quote Card。

---

# 4.5 Search — 搜索页面

搜索入口位于 Header。

搜索结果需要覆盖：

- Articles。
- Topics。
- Conversation Scripts。
- Real-life Cases。
- Thinking Frameworks。

搜索页面：

顶部搜索框。

下方：

- 推荐关键词。
- 最近搜索。
- 搜索结果分类。

筛选条件：

- Content Type。
- Topic。
- Latest / Relevance。

搜索结果卡片：

标题、摘要、分类、阅读时间。

无结果状态：

**No results found.**

*Try another keyword or explore a topic.*

同时提供栏目入口。

---

# 4.6 A Mentor — AI 智能服务页面

A Mentor 是平台子功能，不应成为整个产品的主视觉中心。

页面视觉需要与主站保持一致，但可采用更加专注的对话界面。

### 首屏

标题：

**Let's Think It Through.**

副标题：

*Explore a question, untangle a situation, or consider your next step.*

推荐问题：

- How can I set healthier boundaries?
- I'm feeling stuck in my career. Where should I start?
- How do I make a difficult decision?
- How can I communicate what I really need?

### 对话界面

Desktop：

左侧可选历史对话栏，右侧对话主区域。

Mobile：

默认只显示对话主区域，历史记录通过抽屉展开。

### 消息卡片

AI 回答应当有清晰结构：

- Understanding the situation。
- Relevant Perspectives。
- Possible Approaches。
- Questions to Consider。

相关知识展示：

**Explore Related Knowledge**

列出平台相关文章、案例和方法。

### 交互要求

- 支持多轮对话。
- 支持停止生成。
- 支持重新生成。
- 支持复制回答。
- 支持清除或删除对话。
- 支持反馈回答质量。
- 明确标注 AI 服务身份。
- 不将 AI 内容伪装成编辑审核过的正式文章。

AI 应避免强迫性建议、情感操纵和替用户作决定。

对于涉及人身安全、暴力、控制、诈骗等高风险场景，应优先提供安全导向的信息，而不是简单套用普通关系话术。

---

# 4.7 My Growth — 个人成长空间

这是轻量的个人中心，不是社交社区。

页面包含：

### Overview

- Saved Articles。
- Reading History。
- My Notes。
- Decision Journal。

### Saved Articles

用户收藏的文章、工具和知识卡片。

### Reading History

按时间查看阅读记录。

### My Notes

用户针对文章和知识条目保存的个人笔记。

### Decision Journal

帮助用户记录重要决定。

字段：

- Situation。
- What Matters to Me。
- Available Options。
- Possible Consequences。
- My Decision。
- Review Date。
- What I Learned。

强调用户自主决策，不让 AI 代替用户选择。

---

# 5. 关键交互规范

## 5.1 通用交互

| 元素           | 交互要求              |
| ------------ | ----------------- |
| Navigation   | Hover / Active 状态 |
| Article Card | 整卡可点击             |
| Bookmark     | 即时反馈              |
| Search       | 支持 Enter 搜索       |
| Filter       | 明确显示当前筛选条件        |
| Copy         | 复制成功提示            |
| Share        | 使用系统分享或复制链接       |
| Modal        | 支持 ESC 和点击关闭      |
| Dropdown     | 支持键盘操作            |
| Form         | 显示校验及错误信息         |

## 5.2 动效

动效应克制。

建议：

- Hover：150–200ms。
- Modal：200ms。
- Drawer：200–250ms。
- 页面过渡：200ms。

允许：

- 图片轻微缩放。
- 文字颜色变化。
- 卡片轻微上移。
- 导航状态过渡。

避免：

- 大面积视差。
- 自动播放视频。
- 无限循环动画。
- 过度弹跳。
- 影响阅读的滚动动画。

支持 `prefers-reduced-motion`。

## 5.3 Loading / Empty / Error

每个核心页面都需要完整状态设计。

例如：

文章加载：

使用 Skeleton。

收藏为空：

**Your reading list starts here.**

*Save articles and ideas you'd like to revisit.*

搜索为空：

**Nothing here yet.**

*Try a different keyword or explore our topics.*

服务错误：

提供明确的错误提示和重试入口，不要只显示空白页面。

---

# 6. 响应式设计

## 6.1 断点

| 设备            | 宽度          | 布局     |
| ------------- | ----------- | ------ |
| Mobile        | < 640px     | 单列     |
| Tablet        | 640–1023px  | 1–2列   |
| Desktop       | 1024–1439px | 2–3列   |
| Large Desktop | ≥ 1440px    | 最大宽度限制 |

## 6.2 移动端设计原则

Mobile 不是 Desktop 的简单缩小版。

必须单独考虑：

- 单列阅读体验。
- 触控尺寸。
- 导航折叠。
- 图片比例。
- 目录交互。
- 表单输入。
- AI 对话输入区域。
- 工具复制操作。

触控区域建议至少 44×44px。

移动端底部不建议长期放置五个主导航按钮，以免压缩内容空间。优先采用顶部简洁导航与抽屉式菜单。

---

# 7. 内容设计与编辑规范

UI/UX 必须服务于知识内容，而不是仅仅追求视觉效果。

原始知识蒸馏资料包含：

- 认知觉醒。
- 关系智慧。
- 事业成长。
- 社交话术。
- 金句精华库。
- 150 个实战案例提炼出的规律。

平台需要把这些内容转化成适合阅读和使用的结构。

## 7.1 内容展示类型

| 内容类型 | UI 组件             |
| ---- | ----------------- |
| 认知观点 | Insight Block     |
| 思维模型 | Framework Diagram |
| 实操方法 | Step-by-step      |
| 沟通话术 | Script Card       |
| 案例规律 | Case Study        |
| 金句   | Quote Card        |
| 情绪练习 | Reflection Card   |

## 7.2 编辑原则

原始资料是知识资产，不等于平台的最终编辑立场。

内容发布需要：

1. 保留原始观点及其来源信息。
2. 对绝对化判断进行语境化处理。
3. 区分经验观点、案例观察和可验证事实。
4. 对可能造成关系伤害或经济风险的建议增加适用条件。
5. 提供不同视角，避免将单一策略包装成万能方法。
6. 避免对女性年龄、婚姻状态和人生选择施加刻板压力。
7. 不以操控、欺骗、利用他人作为平台推荐的成长目标。

例如：

原始观点：

“关系的本质是交换。”

平台编辑呈现可以是：

**Understanding Reciprocity in Relationships**

说明：

关系中的互惠、责任和投入值得被认真讨论。但不同关系存在不同的情感、责任与资源结构，不能简单用交易逻辑解释所有关系。

这样的处理既保留知识来源，也符合面向广泛女性用户的长期品牌定位。

## 7.3 内容标签

建议提供：

- Perspective：观点。
- Framework：方法论。
- Practical Guide：实用指南。
- Case Study：案例。
- Conversation Script：沟通模板。
- Reflection：思考练习。

标签需要在文章页面和 Toolkit 中保持一致。

---

# 8. SEO 与内容发现设计

作为知识杂志，SEO 是重要的增长渠道。

每篇文章需要：

- 唯一 URL Slug。
- Meta Title。
- Meta Description。
- Open Graph Image。
- Canonical URL。
- Article Schema。
- Breadcrumb Schema。

页面结构：

```
/
├── /growth/
│   ├── /growth/self-awareness/
│   └── /growth/emotional-wellbeing/
│
├── /relationships/
│   ├── /relationships/boundaries/
│   └── /relationships/communication/
│
├── /career/
│   ├── /career/career-growth/
│   └── /career/money-wealth/
│
├── /toolkit/
│   ├── /toolkit/conversation-scripts/
│   ├── /toolkit/real-life-cases/
│   └── /toolkit/thinking-frameworks/
│
└── /articles/{slug}/
```

文章必须有真实内容价值，不应为了 SEO 将知识点拆成大量低质量页面。

---

# 9. Accessibility

必须满足基本 WCAG 2.2 AA 设计要求。

重点：

- 文字与背景有足够对比度。
- 图片具有合理 Alt。
- 所有交互元素可键盘访问。
- Focus 状态清晰。
- 表单有明确 Label。
- 不仅依赖颜色表达状态。
- 支持屏幕阅读器。
- 图片不应承载唯一的重要信息。
- 支持系统减少动效设置。

---

# 10. 核心页面优先级

## V1 必须完成

| 页面             | 优先级 |
| -------------- | --- |
| Home           | P0  |
| Growth         | P0  |
| Relationships  | P0  |
| Career         | P0  |
| Article Detail | P0  |
| Toolkit        | P0  |
| Search         | P1  |
| A Mentor       | P1  |
| My Growth      | P1  |

## V1.1 优化

- Newsletter。
- 更完善的个性化推荐。
- Reading Progress。
- 文章目录增强。
- 成长练习交互。
- 个性化内容探索。

不建议 V1 就做复杂社区、用户动态、关注关系、评论体系和积分排行。

---

# 11. UI 组件清单

前端建议建立统一组件库。

```
components/
├── layout/
│   ├── Header
│   ├── MobileNavigation
│   ├── Footer
│   └── Container
│
├── home/
│   ├── HeroSection
│   ├── EditorsPicks
│   ├── TopicExplorer
│   ├── LatestInsights
│   ├── ToolkitPreview
│   └── MentorBanner
│
├── content/
│   ├── ArticleCard
│   ├── FeaturedArticle
│   ├── ArticleHeader
│   ├── ArticleBody
│   ├── ArticleTOC
│   ├── InsightBlock
│   ├── QuoteCard
│   ├── ScriptCard
│   ├── CaseStudyCard
│   └── RelatedContent
│
├── toolkit/
│   ├── ToolkitCategory
│   ├── ScriptTemplate
│   ├── FrameworkCard
│   └── ReflectionCard
│
├── mentor/
│   ├── ChatLayout
│   ├── MessageBubble
│   ├── ChatInput
│   ├── SuggestedQuestions
│   └── RelatedKnowledge
│
└── common/
    ├── Button
    ├── Badge
    ├── SearchInput
    ├── Breadcrumb
    ├── EmptyState
    ├── Skeleton
    └── Modal
```

组件需要统一尺寸、间距、字体、颜色和交互状态。

---

# 12. UI/UX 验收标准

## 视觉

- 整体具有一致的 Editorial 风格。
- 视觉优雅、温暖、现代。
- 不呈现传统女性情感网站的廉价感。
- 具有清晰的品牌识别。
- 页面留白和排版质量达到精品内容网站标准。

## 信息架构

- 用户可以快速理解五个主导航的区别。
- A Mentor 是辅助入口。
- 内容分类清晰。
- 用户能够从文章跳转到相关工具和知识。

## 阅读体验

- 文章阅读区域宽度合理。
- 字号和行距舒适。
- 目录工作正常。
- 图片不影响正文阅读。
- 移动端阅读体验完整。

## 功能体验

- 收藏、搜索、分享、复制功能正常。
- Toolkit 可以快速找到目标工具。
- A Mentor 能引用相关平台内容。
- My Growth 能展示个人阅读和记录。

## 移动端

- 页面无横向溢出。
- 导航易于使用。
- 按钮可触控。
- 文章和工具布局适配。
- AI 对话输入不被键盘遮挡。

---

# 13. 最终页面设计交付清单

建议使用 Stitch 按以下顺序制作原型。

| 序号 | 页面                    | 设计重点           |
| -- | --------------------- | -------------- |
| 01 | Homepage              | 品牌视觉、编辑精选、主题探索 |
| 02 | Growth Landing        | 栏目结构、文章发现      |
| 03 | Relationships Landing | 主题分类、精选文章      |
| 04 | Career Landing        | 事业与财富内容        |
| 05 | Article Detail        | 沉浸式阅读          |
| 06 | Toolkit               | 工具目录、模板和案例     |
| 07 | Search                | 搜索与筛选          |
| 08 | A Mentor              | 智能服务对话         |
| 09 | My Growth             | 收藏、阅读、成长记录     |
| 10 | Mobile Homepage       | 移动端首页          |
| 11 | Mobile Article        | 移动端文章阅读        |
| 12 | Mobile Mentor         | 移动端 AI 对话      |

---

# 14. 最终设计方向总结

HerBecoming 2.0 不应该让用户第一眼觉得：

“这是一个 AI 女性情感聊天网站。”

而应该让用户第一眼觉得：

“这是一个值得收藏、值得阅读、值得长期探索的女性成长知识平台。”

设计优先级：

1. 内容的编辑品质。
2. 品牌视觉与审美。
3. 知识发现和阅读体验。
4. 实用工具的可用性。
5. AI 智能服务体验。
6. 个人成长记录。

**A Mentor 是平台的智能能力，Knowledge Magazine 才是 HerBecoming 的产品身份。**

## **设计落地建议**

我建议不要一次性让 Stitch 生成全部 12 个页面。这样容易造成页面风格不一致，也难以先确定品牌视觉。

推荐按三个阶段推进：

1. **先定视觉基准**：Homepage、Article Detail、Toolkit，确定品牌字体、色彩、图片风格和组件规范。
2. **再定信息架构**：Growth、Relationships、Career、Search，确保栏目和内容发现逻辑统一。
3. **最后做功能页面**：A Mentor、My Growth 以及移动端适配。
