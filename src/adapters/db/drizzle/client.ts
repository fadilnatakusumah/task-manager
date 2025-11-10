// src/adapters/db/drizzle/client.ts
import { drizzle } from "drizzle-orm/node-postgres";
import Pg from "pg";
import * as schema from "./schema";

const connectionString =
  process.env.DATABASE_URL ||
  "postgresql://postgres:postgres@localhost:5433/taskmanagerdb";

const pool = new Pg.Pool({
  connectionString,
});

export const db = drizzle(pool, {
  schema,
});
