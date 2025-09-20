import { openDb } from 'src/db'

export async function setupDb() {
  const db = await openDb()

  await db.exec(`
    CREATE TABLE IF NOT EXISTS posts(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      createdAt DATETIME DEFALUT CURRENT_TIMESTAMP
    )
    `)
}