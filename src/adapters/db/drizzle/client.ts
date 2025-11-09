// src/adapters/db/drizzle/client.ts
import { drizzle } from "drizzle-orm/node-postgres";
import Pg from "pg";
import * as schema from "./schema";

const pool = new Pg.Pool({
  connectionString:
    "postgresql://postgres:postgres@localhost:5433/taskmanagerdb", // should put this in .env
});

export const db = drizzle(pool, {
  schema
});
