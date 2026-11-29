import { Pool } from "pg";

const globalDb = globalThis as typeof globalThis & { dorePool?: Pool };
export function db() {
  const password = process.env.DORE_DB_PASSWORD;
  if (!password) throw new Error("DORE_DB_PASSWORD no configurado");
  if (!globalDb.dorePool) globalDb.dorePool = new Pool({
    host: "127.0.0.1", port: Number(process.env.DORE_DB_PORT || 5435),
    database: "dore", user: "dore", password, max: 5, connectionTimeoutMillis: 4000,
  });
  return globalDb.dorePool;
}
