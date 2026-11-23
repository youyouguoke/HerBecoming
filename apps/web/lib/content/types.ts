// HerBecoming 2.0 content model (knowledge magazine layer)
// Source: 女性成长导师·知识蒸馏全档 (00 女性成长导师·知识蒸馏.md)
// Editorial rules per 03 UIUX Spec §7.2: keep the original viewpoint and its
// attribution, contextualize absolute claims, separate opinion from fact,
// never fabricate data. Cases are de-identified and framed as analysis.

import type { CoverKey } from "./images";

export type CategoryKey = "growth" | "relationships" | "career" | "toolkit";

/** Unified editorial standard for all Toolkit content (user-specified, 2026-11):
 *  original view / when it applies / limits & risks / a healthier practice. */
export interface EditorialFrame {
  /** 原始观点 — the archive's viewpoint, faithfully presented and attributed. */
  original: string;
  /** 适用场景 — the situations where this has genuine reference value. */
  appliesWhen: string;
  /** 局限与风险 — where the framing breaks or is commonly misused. */
  limits: string;
  /** 更健康的实践 — an alternative that respects both parties' agency. */
  healthierPractice: string;
}


export interface ContentMeta {
  slug: string;
  title: string;
  summary: string; // 1–2 sentence editorial summary
  category: CategoryKey;
  /** subtopic slug, e.g. "self-worth", "boundaries", "wealth-mindset" */
  topic: string;
  tags: string[]; // Perspective / Framework / Practical Guide / Case Study / Conversation Script / Reflection
}

export interface ArticleSection {
  heading: string;
  body: string; // markdown
  /** optional pull-quote / insight block rendered as editorial aside */
  insight?: string;
}

export interface Article extends ContentMeta {
  kind: "article";
  subtitle: string;
  cover: CoverKey; // image key from lib/content/images.ts
  author: { name: string; role: string };
  publishedAt: string; // ISO date
  readingTime: number; // minutes
  takeaways: string[]; // 3–5 bullets
  sections: ArticleSection[];
  practicalApplication: string; // markdown
  reflectionQuestions: string[];
  relatedScripts: string[]; // script slugs
  relatedCases: string[]; // case slugs
  relatedInsights: string[]; // insight slugs
  relatedArticles: string[]; // article slugs
}

export interface Insight extends ContentMeta {
  kind: "insight";
  /** the core viewpoint, 1–3 sentences */
  statement: string;
  /** editorial contextualization per §7.2 (perspective, not universal law) */
  perspective: string;
  sourceNote: string; // attribution to the source material
}

export interface ScriptExpression {
  label: string; // e.g. "Gentle", "Firm", "Brief"
  text: string;
}

export interface Script extends ContentMeta {
  kind: "script";
  scriptCategory:
    | "Expressing Needs"
    | "Setting Boundaries"
    | "Saying No"
    | "Difficult Conversations"
    | "Workplace Communication";
  scenario: string;
  problem: string;
  objective: string;
  expressions: ScriptExpression[];
  explanation: string; // why this works
  cautions: string[];
  /** Unified editorial standard (原始观点/适用场景/局限与风险/更健康的实践). */
  editorialFrame: EditorialFrame;
}

export interface CaseStudy extends ContentMeta {
  kind: "case";
  scenario: string; // one-line case theme
  background: string;
  problem: string;
  actions: string;
  outcome: string;
  analysis: string;
  lessons: string[];
  limitations: string; // applicability boundary, de-identified disclaimer
  readingTime: number;
  /** Unified editorial standard (原始观点/适用场景/局限与风险/更健康的实践). */
  editorialFrame: EditorialFrame;
}

export interface Quote extends ContentMeta {
  kind: "quote";
  text: string;
  attribution: string; // e.g. "HerBecoming Editorial, distilled from the mentor archive"
}

export interface MethodStep {
  title: string;
  detail: string;
}

export interface Method extends ContentMeta {
  kind: "method";
  /** Decision Making / Boundary Setting / Opportunity Evaluation / Relationship Reflection / Personal Growth Planning */
  framework: string;
  intro: string;
  whenToUse: string;
  steps: MethodStep[];
  example: string;
  practice: string; // self-exercise
  /** Unified editorial standard (原始观点/适用场景/局限与风险/更健康的实践). */
  editorialFrame: EditorialFrame;
}
