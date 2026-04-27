import { createContext, useContext, useState } from 'react'

/**
 * AuthContext
 *
 * Provides authentication state across the app.
 * Currently uses local state only — wire up to your backend by:
 *
 *   1. Replacing login() with a real API call:
 *        POST /api/auth/login  →  returns { token, user }
 *
 *   2. Persisting the token:
 *        localStorage.setItem('token', token)
 *
 *   3. Adding an axios/fetch interceptor that attaches
 *        Authorization: Bearer <token> to every request.
 */

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  async function login(email, password) {
    setLoading(true)
    try {
      // TODO: replace with real API call
      // const res = await fetch('/api/auth/login', { ... })
      // const data = await res.json()
      // setUser(data.user)
      console.log('login called with:', email)
    } finally {
      setLoading(false)
    }
  }

  async function signup(name, email, password) {
    setLoading(true)
    try {
      // TODO: replace with real API call
      // const res = await fetch('/api/auth/signup', { ... })
      console.log('signup called with:', name, email)
    } finally {
      setLoading(false)
    }
  }

  function logout() {
    setUser(null)
    // TODO: clear token from localStorage
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

/** Hook for consuming auth context in any component. */
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
