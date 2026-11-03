import { defineConfig } from "drizzle-kit";

// Node's built-in way to read your .env file. Normally .env.local (the dev branch);
// for production run: ENV_FILE=.env.hostinger npx drizzle-kit migrate
process.loadEnvFile(process.env.ENV_FILE ?? ".env.local");

export default defineConfig({
  dialect: "postgresql",
  schema: "./db/schema.ts",
  out: "./db/migrations",
  // migrations use the DIRECT connection; the app uses the pooled one
  dbCredentials: { url: process.env.DATABASE_URL_UNPOOLED! },
});