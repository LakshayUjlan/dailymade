const express = require('express')
const cors = require('cors')
require('dotenv').config()

const app = express()
app.use(cors({ origin: 'http://localhost:3000' }))
app.use(express.json())

// ★ Add this line — register the auth routes
const authRoutes = require('./routes/auth')
app.use('/api/auth', authRoutes)

app.get('/', (req, res) => res.json({ message: 'DailyMade API running' }))

app.listen(process.env.PORT || 8000, () => {
    console.log(`Server running on http://localhost:${process.env.PORT || 8000}`)
})