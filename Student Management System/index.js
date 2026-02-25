import express from 'express'
import connectDB from './config/db.js'
import studentRoutes from './routes/studentRoutes.js'

const app = express()

// Middleware
app.use(express.json())

// Database
connectDB()

// Routes
app.use('/students', studentRoutes)

app.listen(8080, () => {
  console.log('Server running on port 8080')
})
