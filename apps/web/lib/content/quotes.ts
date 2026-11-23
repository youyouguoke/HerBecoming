// HerBecoming 2.0 — Quote library (knowledge magazine layer)
// Source: 00 女性成长导师·知识蒸馏.md (第五板块：金句精华库 + 核心信条)
// Editorial rules per 03 UIUX Spec §7.2: original viewpoints preserved with
// attribution; absolute claims are contextualized, not endorsed as universal law.
import type { Quote } from "./types";

const ATTRIBUTION = "HerBecoming Editorial — distilled from the mentor archive";

export const QUOTES: Quote[] = [
  {
    kind: "quote",
    slug: "the-source-of-everything",
    title: "The Source of Everything",
    summary: "The mentor's first creed: self-mastery begins with owning your own life.",
    category: "growth",
    topic: "self-worth",
    tags: ["Perspective"],
    text: "I am the source of everything.",
    attribution: ATTRIBUTION,
    // source: 五句核心信条 #1
  },
  {
    kind: "quote",
    slug: "certainty-against-uncertainty",
    title: "Your Certainty Against the Future's",
    summary: "Building value is how you convert powerlessness into control.",
    category: "growth",
    topic: "self-worth",
    tags: ["Perspective"],
    text: "Raise your own value and you gain a sense of control over your life — meet every uncertainty of the future with your own certainty.",
    attribution: ATTRIBUTION,
    // source: 金句精华库·自我认知与自我价值 #4
  },
  {
    kind: "quote",
    slug: "financial-independence-first-step",
    title: "Financial Independence Comes First",
    summary: "Money as the foundation of an independent character.",
    category: "career",
    topic: "wealth-mindset",
    tags: ["Perspective"],
    text: "Financial independence is the first step toward independence of character.",
    attribution: ATTRIBUTION,
    // source: 金句精华库·自我认知与自我价值 #8
  },
  {
    kind: "quote",
    slug: "money-buys-the-right-to-say-no",
    title: "The Right to Say No",
    summary: "Wealth, in the mentor's framing, is voice — and refusal is what money purchases.",
    category: "career",
    topic: "wealth-mindset",
    tags: ["Perspective"],
    text: "Wealth means having a voice — money buys you the right to say no.",
    attribution: ATTRIBUTION,
    // source: 金句精华库·自我认知与自我价值 #7
  },
  {
    kind: "quote",
    slug: "money-is-attracted-not-chased",
    title: "Attract, Don't Chase",
    summary: "On money as an outcome of value rather than a target of pursuit.",
    category: "career",
    topic: "wealth-mindset",
    tags: ["Perspective"],
    text: "Money is not something you chase — it is something you attract.",
    attribution: ATTRIBUTION,
    // source: 金句精华库·搞钱与事业成长 #1
  },
  {
    kind: "quote",
    slug: "words-are-intent-actions-are-attitude",
    title: "Words Are Intent; Actions Are Attitude",
    summary: "Judge people by behavior, not by what they say — the mentor's core test of sincerity.",
    category: "relationships",
    topic: "dating",
    tags: ["Perspective"],
    text: "Words state the intention; actions reveal the attitude.",
    attribution: ATTRIBUTION,
    // source: 金句精华库·关系经营与男性思维 #1
  },
  {
    kind: "quote",
    slug: "relationships-are-exchange",
    title: "Relationships as Exchange",
    summary: "A deliberately stark framing of relationships — read as one lens, not a universal law.",
    category: "relationships",
    topic: "dating",
    tags: ["Perspective"],
    text: "At bottom, relationships are an exchange.",
    attribution: ATTRIBUTION,
    // source: 金句精华库·关系经营与男性思维 #3 + 关系核心认知铁律 #1
    // §7.2 note: the archive states this absolutely; it is preserved as the
    // mentor's viewpoint, contextualized in insights.ts ("relationships-run-on-exchange").
  },
  {
    kind: "quote",
    slug: "no-absolute-loyalty",
    title: "No Absolute Loyalty",
    summary: "The mentor's warning against building expectations on guaranteed fidelity.",
    category: "relationships",
    topic: "dating",
    tags: ["Perspective"],
    text: "There is no absolute loyalty — don't hold an expectation of it.",
    attribution: ATTRIBUTION,
    // source: 金句精华库·关系经营与男性思维 #6
    // §7.2 note: a pessimistic generalization presented as the mentor's stance;
    // healthy relationships are built on chosen commitment, not guaranteed.
  },
  {
    kind: "quote",
    slug: "you-allow-how-others-treat-you",
    title: "You Allow How Others Treat You",
    summary: "On boundaries: the treatment you accept is the treatment you teach.",
    category: "relationships",
    topic: "boundaries",
    tags: ["Perspective"],
    text: "However anyone treats you, you have allowed it.",
    attribution: ATTRIBUTION,
    // source: 金句精华库·关系经营与男性思维 #4
  },
  {
    kind: "quote",
    slug: "the-opposite-of-anxiety-is-specific",
    title: "The Opposite of Anxiety Is Specific",
    summary: "One concrete question dissolves more dread than any amount of rumination.",
    category: "growth",
    topic: "emotional-wellbeing",
    tags: ["Practical Guide"],
    text: "The opposite of anxiety is specificity.",
    attribution: ATTRIBUTION,
    // source: 金句精华库·搞钱与事业成长 #10
  },
  {
    kind: "quote",
    slug: "no-debating-no-agonizing",
    title: "What Not to Waste Energy On",
    summary: "A filter for where attention should go: verifiable, changeable things only.",
    category: "growth",
    topic: "emotional-wellbeing",
    tags: ["Reflection"],
    text: "Don't argue over what cannot be verified; don't agonize over what cannot be changed.",
    attribution: ATTRIBUTION,
    // source: 金句精华库·情绪管理与心态 #1
  },
  {
    kind: "quote",
    slug: "inner-friction-is-thinking-about-love",
    title: "Friction Comes From the Wrong Object of Thought",
    summary: "Burnout, reframed: rumination on feeling instead of work on goals.",
    category: "growth",
    topic: "emotional-wellbeing",
    tags: ["Reflection"],
    text: "The essence of inner friction is this: you are not thinking about your goals — you are thinking about love.",
    attribution: ATTRIBUTION,
    // source: 金句精华库·情绪管理与心态 #3
  },
  {
    kind: "quote",
    slug: "own-nothing-use-everything",
    title: "Use Everything, Own Nothing",
    summary: "A release from possession-as-security toward resourcefulness.",
    category: "growth",
    topic: "self-worth",
    tags: ["Reflection"],
    text: "Own nothing, yet let everything serve you.",
    attribution: ATTRIBUTION,
    // source: 金句精华库·人生智慧与格局 #1
  },
  {
    kind: "quote",
    slug: "life-is-a-grand-disillusionment",
    title: "A Grand Disillusionment",
    summary: "Growth as the steady, unglamorous work of seeing things as they are.",
    category: "growth",
    topic: "self-worth",
    tags: ["Reflection"],
    text: "Life is a grand process of disillusionment.",
    attribution: ATTRIBUTION,
    // source: 金句精华库·人生智慧与格局 #4
  },
];
