/* eslint-disable @typescript-eslint/no-unused-vars */
import { Request, Response } from 'express'
import { getAll, getOne, add, update, remove } from 'src/services/postServices'

export const getOnePosts = async (req: Request, res: Response) => {
  try {
    const { id } = req.params

    const result = await getOne(Number(id))
    res.json(result)
  } catch (err) {
    res.status(500).json({ error: 'Failed to get post' })
  }
}

export const getAllPosts = async (req: Request, res: Response) => {
  try {
    const posts = await getAll()
    res.json(posts)
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch posts' })
  }
}

export const createPost = async (req: Request, res: Response) => {
  try {
    const { title, content } = req.body
    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' })
    }

    const newPost = await add(title, content)
    res.status(201).json(newPost)
  } catch (err) {
    res.status(500).json({ error: 'Failed to created post' })
  }
}

export const updatePost = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const { title, content } = req.body

    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' })
    }

    const result = await update(Number(id), title, content)
    if (!result.success) {
      return res.status(404).json({ error: 'Post not found' })
    }

    res.json(result.updated)
  } catch (err) {
    res.status(500).json({ error: 'Failed to update post' })
  }
}

export const deletePost = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const result = await remove(Number(id))

    if (!result.success) {
      return res.status(404).json({ error: 'Post not found' })
    }

    res.json({ success: true })
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete post' })
  }
}