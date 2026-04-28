// Runs before each test file. Sets env vars that session.ts/db.ts
// read at module-load time, so static imports of those modules don't blow up.
process.env.SESSION_SECRET ??= "test-secret-do-not-use-in-prod";
process.env.NODE_ENV ??= "test";
