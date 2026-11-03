import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

// Hostinger runs one long-lived Node.js server, so we open a pool of connections once and reuse them.
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// Neon pauses the database when nobody uses it, which closes idle connections.
// Without this listener, that error would crash your whole server.
pool.on("error", (err) => console.error("Database connection error:", err.message));

export const db = drizzle({ client: pool, schema });
