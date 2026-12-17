import { prisma, getCloudBindings } from "@/lib/db/prisma";
import { mapKnowledgeNode } from "@/lib/db/d1";
import type { RetrievedKnowledge } from "@/lib/mentor/types";
import type { Memory } from "@prisma/client";

function cosineScore(distance: number): number {
  return 1 - Math.min(Math.max(distance, 0), 2);
}

/**
 * Knowledge vector search: Cloudflare Vectorize when bound, otherwise pgvector raw SQL.
 */
export async function searchKnowledgeVectors(
  embedding: number[],
  domains: string[],
  topK: number
): Promise<RetrievedKnowledge[]> {
  const { DB, VECTORIZE } = getCloudBindings();
  if (DB) {
    if (!VECTORIZE) return [];
    const res = await VECTORIZE.query(embedding, {
      topK: Math.min(topK * 2, 20),
      filter: { kind: "knowledge" },
      returnMetadata: "all",
    });
    const matches = res.matches ?? [];
    if (matches.length === 0) return [];
    const ids = matches.map((m) => m.id);
    const scoreById = new Map(matches.map((m) => [m.id, m.score]));
    const placeholders = ids.map((_, i) => `?${i + 1}`).join(",");
    const rows = (
      await DB.prepare(`SELECT * FROM knowledge_nodes WHERE id IN (${placeholders})`).bind(...ids).all()
    ).results;
    return rows
      .map(mapKnowledgeNode)
      .filter((n) => domains.includes(n.domain) && n.safetyClass !== "DO_NOT_GENERATE")
      .map((n) => ({
        ...n,
        score: scoreById.get(n.id) ?? 0,
        relationDepth: 0,
      }))
      .sort((a, b) => b.score - a.score);
  }

  const vectorLiteral = `[${embedding.join(", ")}]`;
  const rawNodes = await (prisma as any).$queryRawUnsafe(
    `
    SELECT kn.id, kn.domain, kn.category, kn.title, kn.title_en, kn.core_idea, kn.core_idea_en,
           kn.mentor_interpretation, kn.mentor_interpretation_en, kn.counterpoints, kn.application_contexts,
           kn.reflection_questions, kn.examples, kn.knowledge_type, kn.safety_class, kn.evidence_level,
           kn.source_reference, kn.source_type, kn.retrieval_count, kn.last_retrieved_at, kn.created_at, kn.updated_at,
           ke.embedding <-> $1::vector AS distance
    FROM knowledge_embeddings ke
    JOIN knowledge_nodes kn ON kn.id = ke.knowledge_node_id
    WHERE kn.domain::text = ANY($2::text[]) AND kn.safety_class <> 'DO_NOT_GENERATE'
    ORDER BY distance ASC
    LIMIT $3
    `,
    vectorLiteral,
    domains,
    topK * 2
  );
  return rawNodes.map((n: any) => ({
    id: n.id,
    domain: n.domain,
    category: n.category,
    title: n.title,
    titleEn: n.title_en,
    coreIdea: n.core_idea,
    coreIdeaEn: n.core_idea_en,
    mentorInterpretation: n.mentor_interpretation,
    mentorInterpretationEn: n.mentor_interpretation_en,
    counterpoints: n.counterpoints ?? [],
    applicationContexts: n.application_contexts ?? [],
    reflectionQuestions: n.reflection_questions ?? [],
    examples: n.examples ?? [],
    knowledgeType: n.knowledge_type,
    safetyClass: n.safety_class,
    evidenceLevel: n.evidence_level,
    sourceReference: n.source_reference,
    sourceType: n.source_type,
    retrievalCount: n.retrieval_count ?? 0,
    lastRetrievedAt: n.last_retrieved_at,
    createdAt: n.created_at,
    updatedAt: n.updated_at,
    score: cosineScore(n.distance),
    relationDepth: 0,
  }));
}

export async function searchMemoryVectors(
  userId: string,
  embedding: number[],
  topK: number
): Promise<Memory[]> {
  const { DB, VECTORIZE } = getCloudBindings();
  if (DB) {
    if (!VECTORIZE) return [];
    const res = await VECTORIZE.query(embedding, {
      topK,
      filter: { kind: "memory", userId },
      returnMetadata: "all",
    });
    const matches = res.matches ?? [];
    if (matches.length === 0) return [];
    const placeholders = matches.map((_, i) => `?${i + 1}`).join(",");
    const rows = (
      await DB.prepare(`SELECT * FROM memories WHERE user_id = ? AND is_deleted = 0 AND id IN (${placeholders})`)
        .bind(userId, ...matches.map((m) => m.id))
        .all()
    ).results;
    const byId = new Map(rows.map((r: any) => [r.id, r]));
    return matches
      .map((m) => byId.get(m.id))
      .filter(Boolean)
      .map((r: any) => ({
        id: r.id,
        userId: r.user_id,
        type: r.type,
        content: r.content,
        contentEn: r.content_en,
        sourceMessageId: r.source_message_id,
        sourceConversationId: r.source_conversation_id,
        isArchived: r.is_archived === 1,
        isDeleted: r.is_deleted === 1,
        createdAt: new Date(r.created_at),
        updatedAt: new Date(r.updated_at),
      }));
  }

  const vectorLiteral = `[${embedding.join(", ")}]`;
  return (prisma as any).$queryRawUnsafe(
    `
    SELECT m.id, m."userId", m.type, m.content, m."contentEn", m."sourceMessageId", m."sourceConversationId",
           m."isArchived", m."isDeleted", m."createdAt", m."updatedAt"
    FROM memories m
    WHERE m."userId" = $1 AND m."isDeleted" = false AND m.embedding IS NOT NULL
    ORDER BY m.embedding <-> $2::vector ASC
    LIMIT $3
    `,
    userId,
    vectorLiteral,
    topK
  );
}

export async function storeMemoryVector(id: string, userId: string, embedding: number[]): Promise<void> {
  const { VECTORIZE } = getCloudBindings();
  if (VECTORIZE) {
    await VECTORIZE.insert([{ id, values: embedding, metadata: { kind: "memory", userId } }]);
    return;
  }
  const vectorLiteral = `[${embedding.join(", ")}]`;
  await (prisma as any).$executeRawUnsafe(`UPDATE memories SET embedding = $1::vector WHERE id = $2`, vectorLiteral, id);
}
