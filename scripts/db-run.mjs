import { readFile } from "node:fs/promises";
import pg from "pg";

const url = process.env.NEON_DATABASE_URL_UNPOOLED;
if (!url) throw new Error("NEON_DATABASE_URL_UNPOOLED is not set");

const client = new pg.Client({ connectionString: url });
await client.connect();
try {
  await client.query("begin");
  for (const file of ["db/schema.sql", "db/seed.sql"]) {
    await client.query(await readFile(file, "utf8"));
    console.log("ran", file);
  }
  await client.query("commit");
} catch (error) {
  await client.query("rollback");
  throw error;
} finally {
  await client.end();
}
