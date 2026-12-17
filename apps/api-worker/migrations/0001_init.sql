PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE,
  name TEXT,
  avatar_url TEXT,
  locale TEXT NOT NULL DEFAULT 'en',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  last_active_at TEXT
);

CREATE TABLE IF NOT EXISTS accounts (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  provider TEXT NOT NULL,
  provider_account_id TEXT NOT NULL,
  refresh_token TEXT,
  access_token TEXT,
  expires_at INTEGER,
  token_type TEXT,
  scope TEXT,
  id_token TEXT,
  session_state TEXT,
  UNIQUE(provider, provider_account_id)
);

CREATE TABLE IF NOT EXISTS anonymous_sessions (
  id TEXT PRIMARY KEY,
  fingerprint_id TEXT NOT NULL UNIQUE,
  daily_quota_reset TEXT NOT NULL,
  created_at TEXT NOT NULL,
  last_active_at TEXT,
  migrated_to_user_id TEXT
);

CREATE TABLE IF NOT EXISTS conversations (
  id TEXT PRIMARY KEY,
  title TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
  anonymous_session_id TEXT REFERENCES anonymous_sessions(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_conversations_user_id ON conversations(user_id);
CREATE INDEX IF NOT EXISTS idx_conversations_anon_id ON conversations(anonymous_session_id);

CREATE TABLE IF NOT EXISTS messages (
  id TEXT PRIMARY KEY,
  conversation_id TEXT NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  role TEXT NOT NULL,
  content TEXT NOT NULL,
  metadata TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL,
  intent TEXT,
  primary_domain TEXT,
  domains TEXT NOT NULL DEFAULT '[]',
  risk_level TEXT,
  retrieved_knowledge_ids TEXT NOT NULL DEFAULT '[]',
  memory_ids TEXT NOT NULL DEFAULT '[]',
  model TEXT,
  tokens_used INTEGER,
  latency_ms INTEGER,
  safety_checked INTEGER NOT NULL DEFAULT 0,
  output_safety TEXT
);
CREATE INDEX IF NOT EXISTS idx_messages_conversation ON messages(conversation_id, created_at);

CREATE TABLE IF NOT EXISTS conversation_states (
  id TEXT PRIMARY KEY,
  conversation_id TEXT NOT NULL UNIQUE REFERENCES conversations(id) ON DELETE CASCADE,
  main_problem TEXT,
  user_position TEXT,
  unresolved TEXT NOT NULL DEFAULT '[]',
  mentor_focus TEXT,
  last_question TEXT,
  emotional_state TEXT,
  decision_stage TEXT,
  summary TEXT,
  summary_updated_at TEXT
);

CREATE TABLE IF NOT EXISTS knowledge_nodes (
  id TEXT PRIMARY KEY,
  domain TEXT NOT NULL,
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  title_en TEXT,
  core_idea TEXT NOT NULL,
  core_idea_en TEXT,
  mentor_interpretation TEXT,
  mentor_interpretation_en TEXT,
  counterpoints TEXT NOT NULL DEFAULT '[]',
  application_contexts TEXT NOT NULL DEFAULT '[]',
  reflection_questions TEXT NOT NULL DEFAULT '[]',
  examples TEXT NOT NULL DEFAULT '[]',
  knowledge_type TEXT NOT NULL,
  safety_class TEXT NOT NULL,
  evidence_level TEXT NOT NULL,
  source_reference TEXT,
  source_type TEXT,
  retrieval_count INTEGER NOT NULL DEFAULT 0,
  last_retrieved_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_knowledge_domain ON knowledge_nodes(domain, category);
CREATE INDEX IF NOT EXISTS idx_knowledge_type ON knowledge_nodes(knowledge_type);
CREATE INDEX IF NOT EXISTS idx_knowledge_safety ON knowledge_nodes(safety_class);

CREATE TABLE IF NOT EXISTS knowledge_relations (
  id TEXT PRIMARY KEY,
  source_node_id TEXT NOT NULL REFERENCES knowledge_nodes(id) ON DELETE CASCADE,
  target_node_id TEXT NOT NULL REFERENCES knowledge_nodes(id) ON DELETE CASCADE,
  relation_type TEXT NOT NULL,
  weight REAL NOT NULL DEFAULT 1.0,
  UNIQUE(source_node_id, target_node_id, relation_type)
);
CREATE INDEX IF NOT EXISTS idx_relations_source ON knowledge_relations(source_node_id);
CREATE INDEX IF NOT EXISTS idx_relations_target ON knowledge_relations(target_node_id);

CREATE TABLE IF NOT EXISTS knowledge_embeddings (
  id TEXT PRIMARY KEY,
  knowledge_node_id TEXT NOT NULL UNIQUE REFERENCES knowledge_nodes(id) ON DELETE CASCADE,
  vector TEXT,
  embedding_lang TEXT NOT NULL DEFAULT 'zh',
  model TEXT NOT NULL DEFAULT 'text-embedding-3-small'
);

CREATE TABLE IF NOT EXISTS mentor_personas (
  id TEXT PRIMARY KEY,
  version TEXT NOT NULL UNIQUE,
  is_active INTEGER NOT NULL DEFAULT 0,
  identity TEXT NOT NULL,
  philosophy TEXT NOT NULL,
  communication TEXT NOT NULL,
  decision_philosophy TEXT NOT NULL,
  system_prompt TEXT NOT NULL,
  reasoning_rules TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS memories (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  content TEXT NOT NULL,
  content_en TEXT,
  source_message_id TEXT,
  source_conversation_id TEXT,
  is_archived INTEGER NOT NULL DEFAULT 0,
  is_deleted INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_memories_user ON memories(user_id, type);
CREATE INDEX IF NOT EXISTS idx_memories_deleted ON memories(user_id, is_deleted);

CREATE TABLE IF NOT EXISTS decisions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  topic TEXT,
  context TEXT,
  what_i_want TEXT,
  what_i_fear TEXT,
  options TEXT,
  tradeoffs TEXT,
  current_thinking TEXT,
  next_action TEXT,
  review_date TEXT,
  outcome TEXT,
  status TEXT NOT NULL DEFAULT 'ACTIVE',
  conversation_id TEXT,
  message_id TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_decisions_user ON decisions(user_id, status);

CREATE TABLE IF NOT EXISTS reflections (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  question TEXT,
  context TEXT,
  user_insight TEXT,
  ai_insight TEXT,
  key_realization TEXT,
  conversation_id TEXT,
  message_id TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_reflections_user ON reflections(user_id);

CREATE TABLE IF NOT EXISTS safety_logs (
  id TEXT PRIMARY KEY,
  user_id TEXT,
  anonymous_session_id TEXT,
  conversation_id TEXT,
  message_id TEXT,
  risk_level TEXT NOT NULL,
  risk_category TEXT,
  confidence REAL,
  user_message TEXT NOT NULL,
  recommended_action TEXT,
  response_given TEXT,
  resources TEXT,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_safety_risk ON safety_logs(risk_level, created_at);
CREATE INDEX IF NOT EXISTS idx_safety_anon ON safety_logs(anonymous_session_id);
CREATE INDEX IF NOT EXISTS idx_safety_user ON safety_logs(user_id);

CREATE TABLE IF NOT EXISTS usage_records (
  id TEXT PRIMARY KEY,
  user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
  anonymous_session_id TEXT REFERENCES anonymous_sessions(id) ON DELETE CASCADE,
  date TEXT NOT NULL,
  used_count INTEGER NOT NULL DEFAULT 0,
  last_used_at TEXT NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_usage_user_date ON usage_records(user_id, date) WHERE user_id IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS idx_usage_anon_date ON usage_records(anonymous_session_id, date) WHERE anonymous_session_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS feedbacks (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  message_id TEXT NOT NULL UNIQUE,
  conversation_id TEXT,
  helpful INTEGER,
  helped_see_differently TEXT,
  would_return TEXT,
  rating INTEGER,
  comment TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_feedbacks_user ON feedbacks(user_id);

CREATE TABLE IF NOT EXISTS analytics_events (
  id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL,
  user_id TEXT,
  anonymous_session_id TEXT,
  conversation_id TEXT,
  message_id TEXT,
  metadata TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS verification_tokens (
  identifier TEXT NOT NULL,
  token TEXT NOT NULL UNIQUE,
  expires TEXT NOT NULL,
  PRIMARY KEY(identifier, token)
);
