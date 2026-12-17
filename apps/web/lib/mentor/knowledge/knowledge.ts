import { prisma } from "@/lib/db/prisma";
import { KnowledgeNode, RetrievedKnowledge } from "@/lib/mentor/types";
import {
  EmbeddingProvider,
  getEmbeddingProvider,
} from "@/lib/mentor/llm/embeddings";
import { searchKnowledgeVectors } from "@/lib/mentor/vector-search";

export interface KnowledgeRetrievalInput {
  userMessage: string;
  primaryDomain: string;
  secondaryDomains: string[];
  topK?: number;
}

export interface VectorRetrievalInput {
  userMessage: string;
  domains: string[];
  topK?: number;
  provider?: EmbeddingProvider;
}

/**
 * MVP knowledge retrieval.
 *
 * 1. Try vector search via pgvector when a non-fallback embedding provider is
 *    available and the table already has vectors.
 * 2. Fall back to keyword/graph retrieval when no vector provider is healthy.
 * 3. Expand via knowledge_relations (graph neighbors up to depth 2).
 * 4. Exclude DO_NOT_GENERATE nodes from generation context (they can still be
 *    used for risk recognition).
 * 5. Return ranked list with relation depth.
 */
export async function retrieveKnowledge(
  input: KnowledgeRetrievalInput
): Promise<RetrievedKnowledge[]> {
  const { userMessage, primaryDomain, secondaryDomains, topK = 8 } = input;
  const domains = [primaryDomain, ...secondaryDomains];

  const provider = getEmbeddingProvider();
  const useVectorSearch = provider.name !== "keyword-fallback";

  if (useVectorSearch) {
    try {
      return await retrieveKnowledgeByVector(userMessage, domains, topK, provider);
    } catch (err) {
      console.warn(
        "[retrieveKnowledge] Vector retrieval failed, falling back to keyword retrieval:",
        err
      );
    }
  }

  return retrieveKnowledgeByKeyword(userMessage, domains, topK, primaryDomain);
}

/**
 * Keyword + graph fallback retrieval.
 */
export async function retrieveKnowledgeByKeyword(
  userMessage: string,
  domains: string[],
  topK: number,
  primaryDomain?: string
): Promise<RetrievedKnowledge[]> {
  // 1. Direct domain match
  const directNodes = await prisma.knowledgeNode.findMany({
    where: {
      domain: { in: domains as any },
      safetyClass: { not: "DO_NOT_GENERATE" },
    },
    orderBy: { retrievalCount: "desc" },
    take: 40,
  });

  // 2. Simple keyword boost
  const keywords = extractKeywords(userMessage);
  const scoredDirect = directNodes.map((node) => {
    const keywordScore = keywords.some((kw) =>
      `${node.title} ${node.coreIdea} ${node.category}`.toLowerCase().includes(kw)
    )
      ? 0.3
      : 0;
    const domainScore = node.domain === primaryDomain ? 0.5 : 0.2;
    return { node, score: domainScore + keywordScore, depth: 0 };
  });

  // 3. Graph expansion
  const directIds = scoredDirect.map((s) => s.node.id);
  const expanded = await expandGraph(directIds);

  // 4. Merge and rerank
  const map = new Map<string, RetrievedKnowledge>();
  for (const { node, score, depth } of scoredDirect) {
    map.set(node.id, { ...node, score, relationDepth: depth });
  }
  for (const item of expanded) {
    const existing = map.get(item.id);
    if (existing) {
      existing.score += item.score * 0.25; // small boost for graph relation
      existing.relationDepth = Math.min(existing.relationDepth, item.relationDepth);
    } else if (!map.has(item.id) && map.size < topK + 6) {
      map.set(item.id, item);
    }
  }

  const result = Array.from(map.values())
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);

  // Update retrieval stats
  await bumpRetrievalStats(result);

  return result;
}

/**
 * Vector retrieval using raw pgvector SQL.
 *
 * Converts the user message to an embedding, then queries the
 * knowledge_embeddings table for nearest neighbours restricted to the
 * requested domains. Results are merged with graph expansion and reranked.
 */
export async function retrieveKnowledgeByVector(
  userMessage: string,
  domains: string[],
  topK = 8,
  provider: EmbeddingProvider = getEmbeddingProvider()
): Promise<RetrievedKnowledge[]> {
  const embedding = await provider.embed(userMessage);
  const vectorResults = await searchKnowledgeVectors(embedding, domains, topK);

  // Graph expansion starting from vector results
  const sourceIds = vectorResults.map((r) => r.id);
  const expanded = await expandGraph(sourceIds);

  const map = new Map<string, RetrievedKnowledge>();
  for (const item of vectorResults) {
    map.set(item.id, item);
  }
  for (const item of expanded) {
    const existing = map.get(item.id);
    if (existing) {
      existing.score += item.score * 0.25;
      existing.relationDepth = Math.min(existing.relationDepth, item.relationDepth);
    } else if (!map.has(item.id) && map.size < topK + 6) {
      map.set(item.id, item);
    }
  }

  const result = Array.from(map.values())
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);

  await bumpRetrievalStats(result);

  return result;
}

async function bumpRetrievalStats(result: RetrievedKnowledge[]): Promise<void> {
  if (result.length === 0) return;

  await prisma.knowledgeNode.updateMany({
    where: { id: { in: result.map((r) => r.id) } },
    data: {
      retrievalCount: { increment: 1 },
      lastRetrievedAt: new Date(),
    },
  });
}

async function expandGraph(
  sourceIds: string[],
  depth = 1,
  maxDepth = 2
): Promise<RetrievedKnowledge[]> {
  if (depth > maxDepth || sourceIds.length === 0) return [];

  const relations = await prisma.knowledgeRelation.findMany({
    where: {
      sourceNodeId: { in: sourceIds },
      relationType: { in: ["SUPPORTS", "RELATED", "APPLIES_TO", "REFRAMES", "CONTRASTS"] },
    },
    include: { targetNode: true },
    take: 60,
  });

  const targetIds = relations.map((r) => r.targetNodeId);
  const nextExpanded = await expandGraph(targetIds, depth + 1, maxDepth);

  const result: RetrievedKnowledge[] = relations
    .filter((r) => r.targetNode.safetyClass !== "DO_NOT_GENERATE")
    .map((r) => ({
      ...r.targetNode,
      score: r.relationType === "CONTRASTS" ? 0.4 : 0.5,
      relationDepth: depth,
    }));

  return [...result, ...nextExpanded];
}

function extractKeywords(text: string): string[] {
  const normalized = text
    .toLowerCase()
    .replace(/[^\u4e00-\u9fa5a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 2 || /[\u4e00-\u9fa5]{2,}/.test(w));

  // Add compound Chinese keywords
  const compounds: string[] = [];
  for (let i = 0; i < normalized.length - 1; i++) {
    const char = normalized[i];
    if (/[\u4e00-\u9fa5]/.test(char)) {
      compounds.push(char + normalized[i + 1]);
    }
  }

  const unique = new Set<string>([...normalized, ...compounds]);
  return Array.from(unique);
}
