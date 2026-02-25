import express from 'express'
import connectDB from './config/db.js'
import todoRoutes from './routes/todoRoutes.js'

const app = express()

app.use(express.json())

connectDB()

app.use('/todos', todoRoutes)

app.listen(8080, () => {
  console.log('Server running on port 8080')
})
