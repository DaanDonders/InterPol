import { describe, it, expect, beforeAll, afterAll } from "vitest";
import {
    PostgreSqlContainer,
    StartedPostgreSqlContainer,
} from "@testcontainers/postgresql";
import request from "supertest";
import type { Express } from "express";
import type { Pool } from "pg";
import { readFileSync } from "fs";
import { join } from "path";

let container: StartedPostgreSqlContainer;
let app: Express;
let pool: Pool;

beforeAll(async () => {
    container = await new PostgreSqlContainer("postgres:16-alpine").start();
    process.env.DATABASE_URL = container.getConnectionUri();

    const dbModule = await import("../../src/db");
    const appModule = await import("../../src/app");
    pool = dbModule.pool;
    app = appModule.app;

    const sql = readFileSync(
        join(__dirname, "..", "..", "src", "schema.sql"),
        "utf-8",
    );
    await pool.query(sql);
});

afterAll(async () => {
    await pool?.end();
    await container?.stop();
});

function extractSid(setCookie: string | string[] | undefined): string {
    const header = Array.isArray(setCookie) ? setCookie[0] : setCookie;
    if (!header) throw new Error("no Set-Cookie header on response");
    // express-session cookie: interpol.sid=s%3A<sid>.<sig>; ...
    const match = header.match(/interpol\.sid=s%3A([^.;]+)\./);
    if (!match) throw new Error(`could not parse sid from cookie: ${header}`);
    return decodeURIComponent(match[1]);
}

describe("session persistence (integration)", () => {
    it("persists the session.id to the session table and the table only contains express-session columns", async () => {
        const res = await request(app).get("/api/health").expect(200);
        const sid = extractSid(res.headers["set-cookie"]);

        const sessRes = await pool.query(
            "SELECT sid, sess, expire FROM session WHERE sid = $1",
            [sid],
        );
        expect(sessRes.rows).toHaveLength(1);
        expect(sessRes.rows[0].sid).toBe(sid);
        expect(sessRes.rows[0].expire).toBeInstanceOf(Date);

        const colsRes = await pool.query(
            `SELECT column_name FROM information_schema.columns
             WHERE table_schema = 'public' AND table_name = 'session'`,
        );
        const columns = colsRes.rows.map((r: { column_name: string }) => r.column_name).sort();
        expect(columns).toEqual(["expire", "sess", "sid"]);
    });
});
