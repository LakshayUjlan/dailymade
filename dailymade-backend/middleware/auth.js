const jwt = require('jsonwebtoken')

// This runs before any protected route
// It checks the token the frontend sends
function requireAuth(req, res, next) {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Not logged in' })
    }

    const token = authHeader.split(' ')[1]

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.userId = decoded.userId  // now available in any route
        next()
    } catch (err) {
        res.status(401).json({ error: 'Invalid or expired token' })
    }
}

module.exports = requireAuth