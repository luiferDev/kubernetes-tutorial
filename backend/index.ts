import express, { type Request, type Response } from 'express'
import cors from 'cors'

const PORT = process.env.PORT || 3000
const app = express()

app.use(cors())

app.get('/api', (req: Request, res: Response) => {
  res.json({ message: "Hola desde el backend en kubernetes" })
})

app.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}`)
})


