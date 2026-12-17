#!/usr/bin/env python3
"""One-shot migration: local Postgres (HerBecoming) -> Cloudflare D1 + Vectorize NDJSON."""
import csv
import io
import json
import os
import re
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT_DIR = Path("/tmp/hb_d1_migration")
OUT_DIR.mkdir(parents=True, exist_ok=True)

# table: (columns in camelCase for SELECT, target columns in snake_case, array_cols, json_cols, bool_cols, date_cols)
TABLES = {
    "users": (
        ["id", "email", "name", "avatarUrl", "locale", "createdAt", "updatedAt", "lastActiveAt"],
        ["id", "email", "name", "avatar_url", "locale", "created_at", "updated_at", "last_active_at"],
        [], [], [], ["createdAt", "updatedAt", "lastActiveAt"],
    ),
    "accounts": (
        ["id", "userId", "type", "provider", "providerAccountId", "refreshToken", "accessToken", "expiresAt", "tokenType", "scope", "idToken", "sessionState"],
        ["id", "user_id", "type", "provider", "provider_account_id", "refresh_token", "access_token", "expires_at", "token_type", "scope", "id_token", "session_state"],
        [], [], [], [],
    ),
    "anonymous_sessions": (
        ["id", "fingerprintId", "dailyQuotaReset", "createdAt", "lastActiveAt", "migratedToUserId"],
        ["id", "fingerprint_id", "daily_quota_reset", "created_at", "last_active_at", "migrated_to_user_id"],
        [], [], [], ["dailyQuotaReset", "createdAt", "lastActiveAt"],
    ),
    "conversations": (
        ["id", "title", "createdAt", "updatedAt", "userId", "anonymousSessionId"],
        ["id", "title", "created_at", "updated_at", "user_id", "anonymous_session_id"],
        [], [], [], ["createdAt", "updatedAt"],
    ),
    "messages": (
        ["id", "conversationId", "role", "content", "metadata", "createdAt", "intent", "primaryDomain", "domains", "riskLevel", "retrievedKnowledgeIds", "memoryIds", "model", "tokensUsed", "latencyMs", "safetyChecked", "outputSafety"],
        ["id", "conversation_id", "role", "content", "metadata", "created_at", "intent", "primary_domain", "domains", "risk_level", "retrieved_knowledge_ids", "memory_ids", "model", "tokens_used", "latency_ms", "safety_checked", "output_safety"],
        ["domains", "retrievedKnowledgeIds", "memoryIds"], ["metadata", "outputSafety"], ["safetyChecked"], ["createdAt"],
    ),
    "conversation_states": (
        ["id", "conversationId", "mainProblem", "userPosition", "unresolved", "mentorFocus", "lastQuestion", "emotionalState", "decisionStage", "summary", "summaryUpdatedAt"],
        ["id", "conversation_id", "main_problem", "user_position", "unresolved", "mentor_focus", "last_question", "emotional_state", "decision_stage", "summary", "summary_updated_at"],
        ["unresolved"], [], [], ["summaryUpdatedAt"],
    ),
    "knowledge_nodes": (
        ["id", "domain", "category", "title", "titleEn", "coreIdea", "coreIdeaEn", "mentorInterpretation", "mentorInterpretationEn", "counterpoints", "applicationContexts", "reflectionQuestions", "examples", "knowledgeType", "safetyClass", "evidenceLevel", "sourceReference", "sourceType", "retrievalCount", "lastRetrievedAt", "createdAt", "updatedAt"],
        ["id", "domain", "category", "title", "title_en", "core_idea", "core_idea_en", "mentor_interpretation", "mentor_interpretation_en", "counterpoints", "application_contexts", "reflection_questions", "examples", "knowledge_type", "safety_class", "evidence_level", "source_reference", "source_type", "retrieval_count", "last_retrieved_at", "created_at", "updated_at"],
        ["counterpoints", "applicationContexts", "reflectionQuestions", "examples"], [], [], ["lastRetrievedAt", "createdAt", "updatedAt"],
    ),
    "knowledge_relations": (
        ["id", "sourceNodeId", "targetNodeId", "relationType", "weight"],
        ["id", "source_node_id", "target_node_id", "relation_type", "weight"],
        [], [], [], [],
    ),
    "mentor_personas": (
        ["id", "version", "isActive", "identity", "philosophy", "communication", "decisionPhilosophy", "systemPrompt", "reasoningRules", "createdAt", "updatedAt"],
        ["id", "version", "is_active", "identity", "philosophy", "communication", "decision_philosophy", "system_prompt", "reasoning_rules", "created_at", "updated_at"],
        [], ["identity", "philosophy", "communication", "decisionPhilosophy", "reasoningRules"], ["isActive"], ["createdAt", "updatedAt"],
    ),
    "memories": (
        ["id", "userId", "type", "content", "contentEn", "sourceMessageId", "sourceConversationId", "isArchived", "isDeleted", "createdAt", "updatedAt"],
        ["id", "user_id", "type", "content", "content_en", "source_message_id", "source_conversation_id", "is_archived", "is_deleted", "created_at", "updated_at"],
        [], [], ["isArchived", "isDeleted"], ["createdAt", "updatedAt"],
    ),
    "decisions": (
        ["id", "userId", "title", "topic", "context", "whatIWant", "whatIFear", "options", "tradeoffs", "currentThinking", "nextAction", "reviewDate", "outcome", "status", "conversationId", "messageId", "createdAt", "updatedAt"],
        ["id", "user_id", "title", "topic", "context", "what_i_want", "what_i_fear", "options", "tradeoffs", "current_thinking", "next_action", "review_date", "outcome", "status", "conversation_id", "message_id", "created_at", "updated_at"],
        [], ["options"], [], ["reviewDate", "createdAt", "updatedAt"],
    ),
    "reflections": (
        ["id", "userId", "question", "context", "userInsight", "aiInsight", "keyRealization", "conversationId", "messageId", "createdAt", "updatedAt"],
        ["id", "user_id", "question", "context", "user_insight", "ai_insight", "key_realization", "conversation_id", "message_id", "created_at", "updated_at"],
        [], [], [], ["createdAt", "updatedAt"],
    ),
    "safety_logs": (
        ["id", "userId", "anonymousSessionId", "conversationId", "messageId", "riskLevel", "riskCategory", "confidence", "userMessage", "recommendedAction", "responseGiven", "resources", "createdAt"],
        ["id", "user_id", "anonymous_session_id", "conversation_id", "message_id", "risk_level", "risk_category", "confidence", "user_message", "recommended_action", "response_given", "resources", "created_at"],
        [], ["resources"], [], ["createdAt"],
    ),
    "usage_records": (
        ["id", "userId", "anonymousSessionId", "date", "usedCount", "lastUsedAt"],
        ["id", "user_id", "anonymous_session_id", "date", "used_count", "last_used_at"],
        [], [], [], ["date", "lastUsedAt"],
    ),
    "feedbacks": (
        ["id", "userId", "messageId", "conversationId", "helpful", "helpedSeeDifferently", "wouldReturn", "rating", "comment", "createdAt", "updatedAt"],
        ["id", "user_id", "message_id", "conversation_id", "helpful", "helped_see_differently", "would_return", "rating", "comment", "created_at", "updated_at"],
        [], [], ["helpful"], ["createdAt", "updatedAt"],
    ),
    "analytics_events": (
        ["id", "eventType", "userId", "anonymousSessionId", "conversationId", "messageId", "metadata", "createdAt"],
        ["id", "event_type", "user_id", "anonymous_session_id", "conversation_id", "message_id", "metadata", "created_at"],
        [], ["metadata"], [], ["createdAt"],
    ),
}


def get_db_url() -> str:
    m = re.search(r'DATABASE_URL=["\']?([^"\'\n]+)', (ROOT / "apps/web/.env.local").read_text())
    return m.group(1).split("?")[0] + "?connect_timeout=5"


def parse_pg_array(val: str) -> list:
    if val == "" or val is None:
        return []
    assert val.startswith("{") and val.endswith("}"), f"Not a pg array: {val[:60]}"
    inner = val[1:-1]
    if inner == "":
        return []
    items, cur, in_quotes, i = [], [], False, 0
    while i < len(inner):
        ch = inner[i]
        if ch == "\\" and i + 1 < len(inner):
            cur.append(inner[i + 1])
            i += 2
            continue
        if ch == '"':
            in_quotes = not in_quotes
        elif ch == "," and not in_quotes:
            items.append("".join(cur))
            cur = []
        else:
            cur.append(ch)
        i += 1
    items.append("".join(cur))
    return [None if x == "NULL" else x for x in items]


def to_iso(val: str, date_only: bool = False) -> str | None:
    if val is None or val == "":
        return None
    if date_only:
        return val[:10]
    dt = datetime.fromisoformat(val)
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    return dt.astimezone(timezone.utc).isoformat()


def sql_literal(v) -> str:
    if v is None:
        return "NULL"
    if isinstance(v, bool):
        return "1" if v else "0"
    if isinstance(v, (int, float)):
        return str(v)
    s = str(v)
    return "'" + s.replace("'", "''") + "'"


def norm(name: str) -> str:
    return re.sub(r"_", "", name).lower()


def main():
    db_url = get_db_url()
    export_vectors = "--vectors-only" in sys.argv
    if not export_vectors:
        total_rows = 0
        for table, (cols, target_cols, arr_cols, json_cols, bool_cols, date_cols) in TABLES.items():
            actual_csv = subprocess.check_output(
                ["psql", db_url, "-tAc", f"SELECT column_name FROM information_schema.columns WHERE table_schema='public' AND table_name='{table}';"],
                timeout=15,
            ).decode()
            actual_map = {norm(c.strip()): c.strip() for c in actual_csv.splitlines() if c.strip()}
            resolved_cols = [actual_map[norm(c)] for c in cols]
            select_list = ", ".join(f'"{c}"' for c in resolved_cols)
            csv_text = subprocess.check_output(
                ["psql", db_url, "--csv", "-c", f"SELECT {select_list} FROM {table};"],
                timeout=30,
            ).decode()
            rows = list(csv.DictReader(io.StringIO(csv_text)))
            col_list = ", ".join(target_cols)
            # One INSERT per row: Wrangler's SQL splitter can split on ';' inside string literals.
            for idx, r in enumerate(rows):
                converted = []
                for col_idx, c in enumerate(cols):
                    raw = r[resolved_cols[col_idx]] if r[resolved_cols[col_idx]] != "" else None
                    if raw is None:
                        if c in arr_cols:
                            converted.append("[]")
                        elif c in ("content", "userMessage", "systemPrompt", "identity", "philosophy", "communication", "decisionPhilosophy", "reasoningRules", "metadata"):
                            converted.append("{}" if c in json_cols else "")
                        else:
                            converted.append(None)
                    elif c in arr_cols:
                        converted.append(json.dumps(parse_pg_array(raw), ensure_ascii=False))
                    elif c in bool_cols:
                        converted.append(1 if raw in ("t", "true", "1") else 0)
                    elif c in date_cols:
                        converted.append(to_iso(raw, date_only=(c == "date")))
                    else:
                        converted.append(raw)
                values_sql = "(" + ", ".join(sql_literal(v) for v in converted) + ")"
                sql = f"INSERT OR IGNORE INTO {table} ({col_list}) VALUES {values_sql};\n"
                out_file = OUT_DIR / f"{table}_{idx:04d}.sql"
                out_file.write_text(sql)
            print(f"OK {table}: {len(rows)} rows")
        print(f"Total exported: {total_rows} rows")

    # Export knowledge vectors to NDJSON for Vectorize
    vec_csv = subprocess.check_output(
        ["psql", db_url, "--csv", "-c", 'SELECT "knowledgeNodeId", embedding::text FROM knowledge_embeddings WHERE embedding IS NOT NULL;'],
        timeout=30,
    ).decode()
    vec_lines = []
    for r in csv.DictReader(io.StringIO(vec_csv)):
        values = json.loads(r["embedding"])
        vec_lines.append(json.dumps({"id": r["knowledgeNodeId"], "values": values, "metadata": {"kind": "knowledge"}}))
    vec_path = OUT_DIR / "knowledge_vectors.ndjson"
    vec_path.write_text("\n".join(vec_lines) + ("\n" if vec_lines else ""))
    print(f"Exported {len(vec_lines)} knowledge vectors -> {vec_path}")


if __name__ == "__main__":
    main()
