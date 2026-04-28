CREATE TABLE IF NOT EXISTS "session" (
    "sid"    varchar       NOT NULL COLLATE "default",
    "sess"   json          NOT NULL,
    "expire" timestamp(6)  NOT NULL,
    CONSTRAINT "session_pkey" PRIMARY KEY ("sid")
);

CREATE INDEX IF NOT EXISTS "IDX_session_expire" ON "session" ("expire");

CREATE TABLE IF NOT EXISTS session_pollen (
    session_id  TEXT NOT NULL REFERENCES session(sid) ON DELETE CASCADE,
    pollen_type TEXT NOT NULL CHECK (pollen_type IN
                  ('bomen','grassen','kruiden')),
    PRIMARY KEY (session_id, pollen_type)
);

CREATE TABLE IF NOT EXISTS session_severity (
    session_id TEXT PRIMARY KEY REFERENCES session(sid) ON DELETE CASCADE,
    level      TEXT NOT NULL CHECK (level IN ('mild','matig','ernstig'))
);
