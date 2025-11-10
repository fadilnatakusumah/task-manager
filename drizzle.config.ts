import type { Config } from "drizzle-kit";

export default {
  out: "./drizzle",
  schema: "./src/adapters/db/drizzle/schema.ts",
  dialect: "postgresql",
  verbose: true,
  strict: true,
  dbCredentials: {
    url:
      process.env.DATABASE_URL ||
      "postgresql://postgres:postgres@localhost:5433/taskmanagerdb",
  },
} satisfies Config;
