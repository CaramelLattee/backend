const express = require('express')
const app = express()
const PORT = 3000

// Middleware — lets Express read JSON from requests
app.use(express.json())

// Route 1 — GET /
app.get('/', (req, res) => {
  res.json({ message: 'Server is running! 🚀' })
})

// Route 2 — GET /api/hello
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from Express!' })
})

// Route 3 — GET /api/tasks
app.get('/api/tasks', (req, res) => {
  // hardcoded for now — later we'll fetch from MySQL
  const tasks = [
    { id: 1, text: 'Learn Express', done: false },
    { id: 2, text: 'Learn MySQL',   done: false },
    { id: 3, text: 'Build REST API', done: false },
  ]
  res.json(tasks)
})

// Route 4 — POST /api/tasks
app.post('/api/tasks', (req, res) => {
  const { text } = req.body  // get data from request body
  console.log('New task received:', text)
  res.status(201).json({ message: 'Task created!', text })
})

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})

// GET /api/status
app.get('/api/status', (req, res) => {
  const now = new Date()
  res.json({
    status: 'ok',
    time: now.toLocaleString('en-MY', { timeZone: 'Asia/Kuala_Lumpur' }),
    uptime: `${Math.floor(process.uptime())} seconds`
  })
})