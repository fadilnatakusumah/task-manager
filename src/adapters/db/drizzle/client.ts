// src/adapters/db/drizzle/client.ts
import { drizzle } from "drizzle-orm/node-postgres";
import Pg from "pg";

const pool = new Pg.Pool({
  connectionString:
    process.env.DATABASE_URL ||
    "postgresql://postgres:postgres@localhost:5433/taskmanagerdb", // should put this in .env
});

export const db = drizzle(pool);
