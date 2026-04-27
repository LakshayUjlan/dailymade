const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const pool = require('../db')

const router = express.Router()

// ── SIGNUP ──────────────────────────────────────────
// Called when user fills in the signup form
router.post('/signup', async (req, res) => {
    const { name, email, password } = req.body

    try {
        // Check if email already exists
        const existing = await pool.query(
            'SELECT id FROM users WHERE email = $1', [email]
        )
        if (existing.rows.length > 0) {
            return res.status(400).json({ error: 'Email already registered' })
        }

        // Hash the password (never store plain text)
        const hashedPassword = await bcrypt.hash(password, 10)

        // Save user to database
        const result = await pool.query(
            'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email',
            [name, email, hashedPassword]
        )
        const user = result.rows[0]

        // Create a JWT token
        const token = jwt.sign(
            { userId: user.id },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        )

        res.status(201).json({ token, user })

    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// ── LOGIN ────────────────────────────────────────────
// Called when user fills in the login form
router.post('/login', async (req, res) => {
    const { email, password } = req.body

    try {
        // Find user by email
        const result = await pool.query(
            'SELECT * FROM users WHERE email = $1', [email]
        )
        const user = result.rows[0]

        if (!user) {
            return res.status(400).json({ error: 'No account found with that email' })
        }

        // Check if password matches
        const passwordMatch = await bcrypt.compare(password, user.password)
        if (!passwordMatch) {
            return res.status(400).json({ error: 'Incorrect password' })
        }

        // Create a JWT token
        const token = jwt.sign(
            { userId: user.id },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        )

        res.json({ token, user: { id: user.id, name: user.name, email: user.email } })

    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

module.exports = router