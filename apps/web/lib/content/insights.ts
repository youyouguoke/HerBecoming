// HerBecoming 2.0 — Insight cards (knowledge magazine layer)
// Source: 00 女性成长导师·知识蒸馏.md (认知觉醒 / 关系智慧 / 事业成长)
// Editorial rules per 03 UIUX Spec §7.2: statements preserve the mentor's
// original viewpoint; the perspective field supplies the editorial balance —
// each claim is a lens, not a law. Manipulation-adjacent material from the
// archive is presented objectively and bounded, never encouraged.
import type { Insight } from "./types";

export const INSIGHTS: Insight[] = [
  {
    kind: "insight",
    slug: "value-is-signaled-not-self-declared",
    title: "Value Is Signaled, Not Self-Declared",
    summary: "The mentor's first rule of perception: how others price you is set by everything around you.",
    category: "growth",
    topic: "self-worth",
    tags: ["Perspective"],
    statement:
      "Your value in others' eyes is never decided by you alone; it is signaled by everything attached to you — where you live, how you present yourself, and who stands beside you. Environment is leverage, and environment shapes outcomes.",
    perspective:
      "This is the archive's account of social perception, not a claim about human worth. Signaling explains first impressions, but it says little about long-term trust, which is built on competence and consistency. Read it as a reminder to curate your context — not as a verdict on anyone's intrinsic value.",
    sourceNote: "Source: 知识蒸馏·认知觉醒（底层认知 #1）",
    // source: 第一板块·一、底层认知 #1 价值不由自己决定
  },
  {
    kind: "insight",
    slug: "relationships-run-on-exchange",
    title: "Relationships Run on Exchange",
    summary: "The archive's most absolute claim — exchange as the engine of all relationships, contextualized.",
    category: "relationships",
    topic: "dating",
    tags: ["Framework"],
    statement:
      "All relationships, the mentor argues, ultimately rest on exchange: interest is the underlying currency, and any bond with persistently mismatched value is headed for rupture. Lasting relationships are those where both sides keep receiving something.",
    perspective:
      "Exchange is a useful lens for spotting imbalance and entitlement, but it is not a complete account of human connection. Relationships differ widely in their structure of affection, duty, and resources — parent-child, friendship, and partnership cannot all be read through one transactional logic. Treat this as a diagnostic tool for imbalance, not as permission to treat people as instruments.",
    sourceNote: "Source: 知识蒸馏·关系智慧（关系核心认知 #1/#4/#10）",
    // source: 第二板块·一、关系核心认知 铁律 1/4/10 + 金句库·关系 #3
    // §7.2: the archive's absolute phrasing ("一切感情的本质都是为了利益") is
    // preserved as attribution and balanced in perspective above.
  },
  {
    kind: "insight",
    slug: "attitude-follows-perceived-strength",
    title: "Attitude Follows Perceived Strength",
    summary: "Why the same sentence lands as wisdom from the strong and as error from the weak.",
    category: "relationships",
    topic: "boundaries",
    tags: ["Perspective"],
    statement:
      "How people treat you tracks your perceived strength and value. The mentor's version: when you are strong, even casual remarks pass as wisdom; when you are weak, even correct ones get picked apart. People admire the strong and press the weak.",
    perspective:
      "Status does shape how messages are received, and building capability is a real defense against being dismissed. But making this a life rule breeds a self-fulfilling cynicism in which every disagreement becomes a power audit. Relationships worth keeping — at work or at home — survive moments when the weaker party is right.",
    sourceNote: "Source: 知识蒸馏·关系智慧（关系核心认知 #6）",
    // source: 第二板块·一、关系核心认知 铁律 6
  },
  {
    kind: "insight",
    slug: "earn-by-solving-sell-time-once",
    title: "Earn by Solving; Sell Your Time Once",
    summary: "The archive's two-part money logic: value creation first, leverage second.",
    category: "career",
    topic: "wealth-mindset",
    tags: ["Framework"],
    statement:
      "Earning is exchange: you are paid for solving problems and delivering value, so those who stare at money miss it while those who do the work attract it. The next move is leverage — converting time sold once into assets that can be sold many times, and positioning yourself where your value is priced highest.",
    perspective:
      "The value-and-leverage frame is sound and widely shared beyond this archive. The companion claim that 'the hardest-working people earn the least' overgeneralizes — pay also reflects skill scarcity, institutions, and luck. Use the framework to audit where your effort converts into value; don't use it to dismiss effort itself.",
    sourceNote: "Source: 知识蒸馏·事业成长（搞钱思维 #1/#3）",
    // source: 第三板块·一、搞钱思维的核心认知 #1 #2 #3
  },
  {
    kind: "insight",
    slug: "anxiety-dissolves-into-specifics",
    title: "Anxiety Dissolves Into Specifics",
    summary: "A practical reframe: vague dread becomes manageable the moment it becomes concrete.",
    category: "growth",
    topic: "emotional-wellbeing",
    tags: ["Practical Guide"],
    statement:
      "Anxiety is the absence of concreteness. Make the problem specific — is it unfixable, unsolvable, or solvable? — then work backward from the goal so that actions stay tied to objectives, with emotions never driving the motion.",
    perspective:
      "This is one of the archive's most transferable tools: specificity converts rumination into a task list. Its limit is real too — anxiety that persists after concrete problem-solving is not a planning failure, and may warrant rest, support, or professional care rather than more optimization.",
    sourceNote: "Source: 知识蒸馏·事业成长（精力管理 #2）+ 金句精华库",
    // source: 第三板块·五、精力管理与效率 #2 + 金句库·搞钱 #10
  },
  {
    kind: "insight",
    slug: "emotional-stability-as-discipline",
    title: "Emotional Stability as Discipline",
    summary: "The archive's ideal of the composed self — held high, held steady.",
    category: "growth",
    topic: "emotional-wellbeing",
    tags: ["Reflection"],
    statement:
      "Emotional stability is top-tier self-cultivation: hold things inside, hold words back, and stay level — unmoved at the highs, unbroken at the lows. Decisions should be weighed by consequence, not made by mood.",
    perspective:
      "Composure under pressure is genuinely valuable, and the archive is right that decisions made in heat are usually regretted. But stability is not the same as suppression: emotions are information, and a self that never expresses them pays elsewhere. The workable version is 'feel everything, decide calmly.'",
    sourceNote: "Source: 知识蒸馏·认知觉醒（情绪管理方法）",
    // source: 第一板块·五、情绪管理方法
  },
  {
    kind: "insight",
    slug: "know-when-to-cut-losses",
    title: "Know When to Cut Losses",
    summary: "The archive's exit criteria: a relationship that shrinks both people has ended in all but name.",
    category: "relationships",
    topic: "boundaries",
    tags: ["Practical Guide"],
    statement:
      "The archive lists the stop-loss signals: rising irritability and anxiety, a worsening state, shrinking value, broken trust, lost security, mutual suspicion. A good relationship builds both people up — when it drags both down, end it.",
    perspective:
      "These signals are worth taking seriously as data about a relationship's health. They are evidence, not a verdict: some rough patches respond to honest conversation and repair, and treating every low as a stop-loss turns commitment into a trade. Use the signals to start the hard talk, not only the exit.",
    sourceNote: "Source: 知识蒸馏·关系智慧（关系危机处理·及时止损）",
    // source: 第二板块·四、关系危机处理 — 及时止损的信号
  },
  {
    kind: "insight",
    slug: "give-first-in-upward-relationships",
    title: "Give First in Upward Relationships",
    summary: "The archive's etiquette for dealing with people ahead of you: contribute before you ask.",
    category: "career",
    topic: "career-growth",
    tags: ["Practical Guide"],
    statement:
      "With people ahead of you, give before you ask: find a way to be useful first, never poach their relationships, never take generosity for granted, and let gratitude show in your language.",
    perspective:
      "Reciprocity before request is durable advice in any mentor relationship, and it works because it is genuine rather than tactical. The boundary matters: performed generosity aimed at extraction is quickly seen through, and 'adding value' should never mean enduring mistreatment or unpaid exploitation. Give because you can, not as a debt trap in reverse.",
    sourceNote: "Source: 知识蒸馏·事业成长（向上社交策略 #2/#3）",
    // source: 第三板块·三、向上社交策略 #2 贵人相处之道 / #3 去功利化的无痕社交
  },
];
