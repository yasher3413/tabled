// Prints a hash of everything the site renders from data/tabled.db, leaving out the ingest metadata (which
// changes every run). The daily refresh uses it to skip a Vercel deploy when Parliament published nothing new:
// every deploy re-uploads ~12k prerendered pages and empties the CDN cache, which is what used up the Hobby quota.
import { createHash } from "node:crypto"
import { readdirSync, readFileSync } from "node:fs"
import path from "node:path"
import Database from "better-sqlite3"
import { DB_PATH } from "../src/db/client"

const hash = createHash("sha256")
const sqlite = new Database(DB_PATH, { readonly: true, fileMustExist: true })
const tables = sqlite
  .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '__drizzle%' AND name <> 'meta' ORDER BY name")
  .pluck()
  .all() as string[]

for (const table of tables) {
  hash.update(`\n#${table}\n`)
  for (const row of sqlite.prepare(`SELECT * FROM "${table}" ORDER BY rowid`).iterate()) hash.update(JSON.stringify(row))
}
sqlite.close()

// Code changes deploy on push; this only has to cover data the build reads outside the database.
const summaries = path.join(process.cwd(), "data", "summaries")
for (const file of readdirSync(summaries, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => path.join(f.parentPath, f.name)).sort()) {
  hash.update(`\n#${path.relative(summaries, file)}\n`)
  hash.update(readFileSync(file))
}

console.log(hash.digest("hex"))
