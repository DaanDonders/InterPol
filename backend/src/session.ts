import session, { Store } from "express-session";
import connectPgSimple from "connect-pg-simple";
import { pool } from "./db";

const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

// Factory exists so tests can inject a MemoryStore (or any Store)
// instead of the production PgStore. Production code uses the
// default singleton `sessionMiddleware` exported below.
export function createSessionMiddleware(store?: Store) {
    const secret = process.env.SESSION_SECRET;
    if (!secret) {
        throw new Error("SESSION_SECRET is required");
    }

    const resolvedStore =
        store ??
        new (connectPgSimple(session))({
            pool,
            createTableIfMissing: false,
        });

    return session({
        name: "interpol.sid",
        store: resolvedStore,
        secret,
        resave: false,
        rolling: true,
        saveUninitialized: true,
        cookie: {
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
            maxAge: THIRTY_DAYS_MS,
        },
    });
}

export const sessionMiddleware = createSessionMiddleware();
