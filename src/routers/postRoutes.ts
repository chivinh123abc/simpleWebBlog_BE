import { Router } from 'express'
import { getAllPosts, getOnePosts, createPost, updatePost, deletePost } from 'src/controllers/postControllers'

const router = Router()

router.get('/:id', getOnePosts)
router.get('/', getAllPosts)
router.post('/', createPost)
router.put('/:id', updatePost)
router.delete('/:id', deletePost)

export const postRouter = router
