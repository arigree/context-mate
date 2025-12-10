import path from "path";
import { app } from "electron";
import Database from "better-sqlite3";

export function initDB(filename = "contextmate.db") {
  const dbPath = path.join(app.getPath("userData"), filename);
  const db = new Database(dbPath);
  db.exec(`
    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      body TEXT,
      tags TEXT,
      source_url TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);
  return db;
}