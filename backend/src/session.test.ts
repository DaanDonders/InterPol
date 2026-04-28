import { describe, it, expect } from "vitest";
import express from "express";
import session from "express-session";
import request from "supertest";
import { createSessionMiddleware } from "./session";

describe("session middleware (unit)", () => {
    it("creates a new session.id and sets the interpol.sid cookie when no cookie is sent", async () => {
        const store = new session.MemoryStore();
        const app = express();
        app.use(createSessionMiddleware(store));
        app.get("/whoami", (req, res) => res.json({ sid: req.sessionID }));

        const res = await request(app).get("/whoami").expect(200);

        expect(res.body.sid).toEqual(expect.any(String));
        expect(res.body.sid.length).toBeGreaterThan(0);

        const setCookie = res.headers["set-cookie"];
        const cookieHeader = Array.isArray(setCookie) ? setCookie[0] : setCookie;
        expect(cookieHeader).toMatch(/^interpol\.sid=/);

        await new Promise<void>((resolve, reject) =>
            store.all((err, sessions) => {
                if (err) return reject(err);
                expect(Object.keys(sessions ?? {})).toContain(res.body.sid);
                resolve();
            }),
        );
    });
});
