import express, { Request, Response } from 'express'
import cors from 'cors'
import { postRouter } from 'src/routers/postRoutes'
import dotenv from 'dotenv'
import { setupDb } from 'src/setupDb'

// loadEnv
dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

setupDb().then(() => {
  console.log('📦 Database initialized')
})

app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'Hello from Express + TypeScript 🚀' })
})
app.use('/posts', postRouter)
const PORT = process.env.PORT

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/posts`)
})
