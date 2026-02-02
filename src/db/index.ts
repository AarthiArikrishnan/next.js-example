// import { neon } from '@neondatabase/serverless';
// import { drizzle } from 'drizzle-orm/neon-http';

// if(!process.env.DATABASE_URL) {
//     throw new Error("DATABASE_URL is not set");
// }

// const sql = neon(process.env.DATABASE_URL!);
// export const db = drizzle({ client: sql });

// import { neon } from "@neondatabase/serverless";
// import { drizzle } from "drizzle-orm/neon-http";

// const raw = process.env.DATABASE_URL;
// console.log("🔥 RAW DATABASE_URL =", raw);

// if (!raw) {
//   throw new Error("❌ DATABASE_URL is not set.");
// }

// // Remove quotes if they still exist for any reason
// const dbUrl = raw.replace(/^"+|"+$/g, "").trim();

// console.log("🔥 CLEAN DB URL =", dbUrl);
// console.log("🔥 DB HOST USED BY APP =", new URL(dbUrl).host);

// const sql = neon(dbUrl);
// export const db = drizzle({ client: sql });

import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

if (!process.env.DATABASE_URL) {
  throw new Error("❌ DATABASE_URL is not set");
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

export const db = drizzle(pool);
