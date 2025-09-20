import { openDb } from 'src/db'
import { Post } from 'src/models/postModels'

export async function getOne(id: number): Promise<Post | null> {
  const db = await openDb()
  const res = await db.get<Post>(
    `
    SELECT *
    FROM posts
    WHERE id = ?
    `, [id]
  )

  return res ?? null
}

export async function getAll(): Promise<Post[]> {
  const db = await openDb()
  return db.all<Post[]>(`
    SELECT *
    FROM posts
    ORDER BY id DESC  
  `)
}

export async function add(title: string, content: string): Promise<Post> {
  const db = await openDb()
  const res = await db.run(
    `
    INSERT INTO posts (title, content)
    VALUES (?, ?)
    `, [title, content]
  )

  return { id: res.lastID, title, content }
}

export async function update(id: number, title: string, content: string): Promise<{ success: boolean; updated?: Post }> {
  const db = await openDb()
  const res = await db.run(
    `
    UPDATE posts
    SET title = ?, content = ?
    WHERE id = ?
    `,
    [title, content, id]
  )

  if (res.changes === 0) {
    return { success: false }
  }

  const updated = await db.get<Post>(
    `
      SELECT *
      FROM posts
      WHERE id = ?
    `, [id]
  )

  return { success: true, updated }

}

export async function remove(id: number): Promise<{ success: boolean }> {
  const db = await openDb()
  await db.run(`
    DELETE FROM posts
    WHERE id = ?
    `, [id])
  return { success: true }
}