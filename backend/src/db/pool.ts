import Database from "better-sqlite3"
import { config } from "../config/env.js"

let db: Database.Database | null = null

export function getDb(): Database.Database {
  if (!db) {
    db = new Database(config.database.path)
    // Enable foreign keys
    db.pragma("foreign_keys = ON")
  }
  return db
}

export function closeDb(): void {
  if (db) {
    db.close()
    db = null
  }
}

export function query(text: string, params?: any[]): { rows: any[] } {
  const database = getDb()
  try {
    // Replace PostgreSQL parameter placeholders ($1, $2) with ? for SQLite
    let sql = text
    if (params) {
      const paramIndex = 1
      sql = sql.replace(/\$\d+/g, () => {
        return "?"
      })
    }

    const stmt = database.prepare(sql)
    const result = params ? stmt.all(...params) : stmt.all()
    return { rows: result }
  } catch (error) {
    console.error("[DB Error]", error, "SQL:", text, "Params:", params)
    throw error
  }
}
