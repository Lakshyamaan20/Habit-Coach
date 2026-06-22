import express from 'express'
import cors from 'cors'
import profileRouter from './routes/profile.js'

const app = express()

app.use(cors())
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'habit-coach-server' })
})

app.use('/api/profile', profileRouter)

const PORT = process.env.PORT || 4000

app.listen(PORT, () => {
  console.log(`Habit Coach API running on http://localhost:${PORT}`)
})
