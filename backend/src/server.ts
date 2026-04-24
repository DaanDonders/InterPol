import "dotenv/config";
import express, { Request, Response } from "express";
import cors from "cors";
import { sessionMiddleware } from "./session";
import { pool, initDb } from "./db";

const POLLEN_TYPES = ["bomen", "grassen", "kruiden"] as const;
const SEVERITIES = ["mild", "matig", "ernstig"] as const;
type PollenType = typeof POLLEN_TYPES[number];
type Severity = typeof SEVERITIES[number];

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_ORIGIN ?? "http://localhost:3000",
    credentials: true,
}));
app.use(express.json());
app.use(sessionMiddleware);

app.get("/api/health", (_req: Request, res: Response) => {
    res.json({ status: "ok" });
});

app.get("/api/preferences", async (req: Request, res: Response) => {
    const sid = req.sessionID;
    const [pollenRes, severityRes] = await Promise.all([
        pool.query<{ pollen_type: PollenType }>(
            "SELECT pollen_type FROM session_pollen WHERE session_id = $1",
            [sid],
        ),
        pool.query<{ level: Severity }>(
            "SELECT level FROM session_severity WHERE session_id = $1",
            [sid],
        ),
    ]);
    res.json({
        sessionId: sid,
        pollenTypes: pollenRes.rows.map((r) => r.pollen_type),
        severity: severityRes.rows[0]?.level ?? null,
    });
});

app.put("/api/preferences", async (req: Request, res: Response) => {
    const { pollenTypes, severity } = req.body ?? {};

    if (
        !Array.isArray(pollenTypes) ||
        !pollenTypes.every((t): t is PollenType =>
            (POLLEN_TYPES as readonly string[]).includes(t),
        )
    ) {
        return res.status(400).json({ error: "pollenTypes must be an array of valid pollen types" });
    }
    if (severity !== null && !(SEVERITIES as readonly string[]).includes(severity)) {
        return res.status(400).json({ error: "severity must be null or one of: mild, matig, ernstig" });
    }

    // Force the session row to exist before we INSERT rows that FK to session(sid).
    await new Promise<void>((resolve, reject) => {
        req.session.save((err) => (err ? reject(err) : resolve()));
    });

    const sid = req.sessionID;
    const client = await pool.connect();
    try {
        await client.query("BEGIN");

        await client.query("DELETE FROM session_pollen WHERE session_id = $1", [sid]);
        if (pollenTypes.length > 0) {
            const placeholders = pollenTypes.map((_, i) => `($1, $${i + 2})`).join(",");
            await client.query(
                `INSERT INTO session_pollen (session_id, pollen_type) VALUES ${placeholders}`,
                [sid, ...pollenTypes],
            );
        }

        if (severity === null) {
            await client.query("DELETE FROM session_severity WHERE session_id = $1", [sid]);
        } else {
            await client.query(
                `INSERT INTO session_severity (session_id, level) VALUES ($1, $2)
                 ON CONFLICT (session_id) DO UPDATE SET level = EXCLUDED.level`,
                [sid, severity],
            );
        }

        await client.query("COMMIT");
        res.json({ sessionId: sid, pollenTypes, severity });
    } catch (e) {
        await client.query("ROLLBACK");
        console.error(e);
        res.status(500).json({ error: "Database error" });
    } finally {
        client.release();
    }
});

const PORT = Number(process.env.PORT) || 3001;

initDb()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Backend running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error("Failed to initialize database:", err);
        process.exit(1);
    });
