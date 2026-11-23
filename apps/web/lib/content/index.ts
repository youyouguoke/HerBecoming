import type { Article, CategoryKey, ContentMeta, Insight, Script, CaseStudy, Quote, Method } from "./types";
import { ARTICLES } from "./articles";
import { INSIGHTS } from "./insights";
import { SCRIPTS } from "./scripts";
import { CASES } from "./cases";
import { QUOTES } from "./quotes";
import { METHODS } from "./methods";

export * from "./types";
export { ARTICLES } from "./articles";
export { INSIGHTS } from "./insights";
export { SCRIPTS } from "./scripts";
export { CASES } from "./cases";
export { QUOTES } from "./quotes";
export { METHODS } from "./methods";

// ———————————————————————————— Topics registry ————————————————————————————
// Subtopic slugs per Spec §4.2 (Growth 8 / Relationships 9 / Career 9).
// URL shape per Spec §8: /<category>/<topic>/

export interface Topic {
  slug: string;
  label: string;
  description: string;
}

export const CATEGORY_TOPICS: Record<Extract<CategoryKey, "growth" | "relationships" | "career">, Topic[]> = {
  growth: [
    { slug: "fundamental-cognition", label: "Fundamental Cognition", description: "The underlying logic of how you see yourself and the world." },
    { slug: "mindset-shift", label: "Mindset Shift", description: "From passive reaction to active authorship of your life." },
    { slug: "strong-weak-mindset", label: "Strength vs. Weakness Mindset", description: "Recognizing scarcity thinking and building an abundance posture." },
    { slug: "self-awareness", label: "Self-Awareness", description: "Knowing your patterns, triggers, and real motivations." },
    { slug: "self-worth", label: "Self-Worth", description: "Where confidence actually comes from — and how it compounds." },
    { slug: "emotional-wellbeing", label: "Emotional Wellbeing", description: "Working with emotion instead of being run by it." },
    { slug: "environment-circle", label: "Environment & Circle", description: "The people and places around you quietly shape your ceiling." },
    { slug: "self-improvement", label: "Self-Improvement Methods", description: "Practical, repeatable methods that hold up in real life." },
  ],
  relationships: [
    { slug: "relationship-fundamentals", label: "Relationship Fundamentals", description: "What relationships actually run on — honestly observed." },
    { slug: "value-reciprocity", label: "Value & Reciprocity", description: "Giving and receiving without scorekeeping or self-erasure." },
    { slug: "dating", label: "Dating & Partner Choice", description: "Choosing with clarity instead of anxiety." },
    { slug: "marriage", label: "Marriage & Long-Term", description: "Sustaining a long relationship without losing yourself." },
    { slug: "reading-behavior", label: "Reading Behavior", description: "Learning to see what people do, not what they say." },
    { slug: "communication", label: "Relationship Communication", description: "Saying the true thing in a way that can be heard." },
    { slug: "boundaries", label: "Personal Boundaries", description: "Where you end and others begin — and how to hold the line." },
    { slug: "conflict", label: "Conflict", description: "Fighting without destroying; disagreeing without disappearing." },
    { slug: "crisis-stop-loss", label: "Crisis & Stop-Loss", description: "Knowing when to repair, and when to leave." },
  ],
  career: [
    { slug: "wealth-mindset", label: "Wealth Mindset", description: "How you think about money decides what it does for you." },
    { slug: "value-exchange", label: "Earning & Value Exchange", description: "Income follows the value you can reliably deliver." },
    { slug: "career-growth", label: "Career Growth", description: "Moving up by building rare, visible capability." },
    { slug: "business", label: "Business & Entrepreneurship", description: "From idea to first revenue without fantasy accounting." },
    { slug: "upward-networking", label: "Upward Networking", description: "Building a network as a giver, not a collector." },
    { slug: "personal-brand", label: "Personal Brand", description: "Letting your work be findable, credible, and memorable." },
    { slug: "resource-integration", label: "Resource Integration", description: "Combining what you have into more than the parts." },
    { slug: "energy-management", label: "Time & Energy", description: "Managing the real constraint: sustained attention." },
    { slug: "long-termism", label: "Long-Termism", description: "Small advantages, compounded deliberately for years." },
  ],
};

export const CATEGORIES: { key: CategoryKey; href: string; label: string; short: string; description: string }[] = [
  { key: "growth", href: "/growth", label: "Growth & Inquiry", short: "Growth", description: "Cognition, self-worth, emotional wellbeing, and the steady work of becoming." },
  { key: "relationships", href: "/relationships", label: "Relationships", short: "Relationships", description: "Boundaries, communication, dating, marriage, and reading people honestly." },
  { key: "career", href: "/career", label: "Career & Purpose", short: "Career", description: "Wealth mindset, career growth, business, and personal brand." },
  { key: "toolkit", href: "/toolkit", label: "Toolkit", short: "Toolkit", description: "Conversation scripts, real-life cases, frameworks and quotes for immediate use." },
];

export function topicsFor(category: string): Topic[] {
  return (CATEGORY_TOPICS as Record<string, Topic[]>)[category] ?? [];
}

export function topicBySlug(category: string, slug: string): Topic | undefined {
  return topicsFor(category).find((t) => t.slug === slug);
}

// ———————————————————————————— Queries ————————————————————————————

export function articlesByCategory(category: CategoryKey, limit?: number): Article[] {
  const list = ARTICLES.filter((a) => a.category === category);
  return limit ? list.slice(0, limit) : list;
}

export function articlesByTopic(topic: string): Article[] {
  return ARTICLES.filter((a) => a.topic === topic);
}

export function articleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function latestArticles(limit = 6): Article[] {
  return [...ARTICLES].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, limit);
}

export function insightsByCategory(category: CategoryKey, limit?: number): Insight[] {
  const list = INSIGHTS.filter((i) => i.category === category);
  return limit ? list.slice(0, limit) : list;
}

export function insightBySlug(slug: string): Insight | undefined {
  return INSIGHTS.find((i) => i.slug === slug);
}

export function scriptsByCategory(scriptCategory: Script["scriptCategory"]): Script[] {
  return SCRIPTS.filter((s) => s.scriptCategory === scriptCategory);
}

export function scriptBySlug(slug: string): Script | undefined {
  return SCRIPTS.find((s) => s.slug === slug);
}

export function caseBySlug(slug: string): CaseStudy | undefined {
  return CASES.find((c) => c.slug === slug);
}

export function methodBySlug(slug: string): Method | undefined {
  return METHODS.find((m) => m.slug === slug);
}

// ———————————————————————————— Search ————————————————————————————
// V1 in-memory search over the content layer (PRD §5.4: Postgres FTS later).

export interface SearchHit {
  type: "article" | "insight" | "script" | "case" | "quote" | "method";
  slug: string;
  href: string;
  title: string;
  summary: string;
  category: CategoryKey;
  topic: string;
  readingTime?: number;
}

export function searchContent(query: string, type?: string): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const hits: (SearchHit & { score: number })[] = [];

  const score = (title: string, hay: string) => {
    const t = title.toLowerCase();
    let s = 0;
    if (t.includes(q)) s += 5;
    if (t.split(/\s+/).some((w) => w.startsWith(q))) s += 3;
    if (hay.toLowerCase().includes(q)) s += 1;
    return s;
  };

  for (const a of ARTICLES) {
    const s = score(a.title, `${a.subtitle} ${a.summary} ${a.tags.join(" ")}`);
    if (s > 0) hits.push({ type: "article", slug: a.slug, href: `/articles/${a.slug}`, title: a.title, summary: a.summary, category: a.category, topic: a.topic, readingTime: a.readingTime, score: s });
  }
  for (const i of INSIGHTS) {
    const s = score(i.title, `${i.statement} ${i.summary}`);
    if (s > 0) hits.push({ type: "insight", slug: i.slug, href: `/insights/${i.slug}`, title: i.title, summary: i.summary, category: i.category, topic: i.topic, score: s });
  }
  for (const sc of SCRIPTS) {
    const s = score(sc.title, `${sc.scenario} ${sc.problem} ${sc.objective}`);
    if (s > 0) hits.push({ type: "script", slug: sc.slug, href: `/toolkit/scripts/${sc.slug}`, title: sc.title, summary: sc.summary, category: sc.category, topic: sc.topic, score: s });
  }
  for (const c of CASES) {
    const s = score(c.title, `${c.scenario} ${c.problem} ${c.analysis}`);
    if (s > 0) hits.push({ type: "case", slug: c.slug, href: `/toolkit/cases/${c.slug}`, title: c.title, summary: c.summary, category: c.category, topic: c.topic, readingTime: c.readingTime, score: s });
  }
  for (const qu of QUOTES) {
    const s = score(qu.title, qu.text);
    if (s > 0) hits.push({ type: "quote", slug: qu.slug, href: `/toolkit/quotes`, title: qu.title, summary: qu.text.slice(0, 140), category: qu.category, topic: qu.topic, score: s });
  }
  for (const m of METHODS) {
    const s = score(m.title, `${m.intro} ${m.summary}`);
    if (s > 0) hits.push({ type: "method", slug: m.slug, href: `/toolkit/methods/${m.slug}`, title: m.title, summary: m.summary, category: m.category, topic: m.topic, score: s });
  }

  let out = hits.sort((a, b) => b.score - a.score);
  if (type && type !== "all") out = out.filter((h) => h.type === type);
  return out.slice(0, 40).map(({ score: _s, ...rest }) => rest);
}

export function allTopics(): ContentMeta["topic"][] {
  return Array.from(new Set([...ARTICLES, ...INSIGHTS].map((c) => c.topic)));
}
