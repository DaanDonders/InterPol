import { Pool } from "pg";
import { readFileSync } from "fs";
import { join } from "path";

export const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

//used for executing "create table if not exists"
export async function initDb(): Promise<void> {
    const sql = readFileSync(join(__dirname, "schema.sql"), "utf-8");
    await pool.query(sql);
}
