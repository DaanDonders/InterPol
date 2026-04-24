import session from "express-session";
import connectPgSimple from "connect-pg-simple";
import { pool } from "./db";

const secret = process.env.SESSION_SECRET;
if (!secret) {
    throw new Error("SESSION_SECRET is required");
}

const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

const PgStore = connectPgSimple(session);

export const sessionMiddleware = session({
    name: "interpol.sid",
    store: new PgStore({
        pool,
        createTableIfMissing: false,
    }),
    secret, //shorthand property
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
