import fs from "fs"
import path from "path"
import { getDb } from "./pool.js"

export function initializeDatabase(): void {
  const db = getDb()

  // Read schema.sql and execute
  const schemaPath = path.join(process.cwd(), "src/db/schema.sql")
  const schema = fs.readFileSync(schemaPath, "utf-8")

  // Split by ; and execute each statement
  const statements = schema.split(";").filter((stmt) => stmt.trim())

  for (const stmt of statements) {
    try {
      db.exec(stmt)
      console.log("[DB] Executed:", stmt.substring(0, 50).trim() + "...")
    } catch (error) {
      console.error("[DB Error]", error)
      throw error
    }
  }

  console.log("[DB] Database initialized successfully")
}

// Run if executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  initializeDatabase()
}
