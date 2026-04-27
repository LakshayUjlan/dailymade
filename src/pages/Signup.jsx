import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import './Signup.css'

/**
 * Signup page — currently a UI shell.
 * Wire up to your backend by replacing handleSubmit with a real API call:
 *
 *   const res = await fetch('/api/auth/signup', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify({ email, password }),
 *   })
 */
export default function Signup() {
  function handleSubmit(e) {
    e.preventDefault()
    // TODO: connect to backend auth endpoint
    alert('Backend not connected yet — coming soon!')
  }

  return (
    <>
      <Navbar />
      <main className="signup-page">
        <div className="signup-card">
          <Link to="/" className="signup-logo">Daily<span>Made</span></Link>
          <h1 className="signup-title">Start your streak today.</h1>
          <p className="signup-sub">Free forever. No credit card needed.</p>

          <form className="signup-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your name</label>
              <input id="name" type="text" placeholder="e.g. Shreya" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email address</label>
              <input id="email" type="email" placeholder="you@example.com" required />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input id="password" type="password" placeholder="8+ characters" required />
            </div>
            <button type="submit" className="btn btn-primary btn-large" style={{ width: '100%', textAlign: 'center' }}>
              Create my account →
            </button>
          </form>

          <p className="signup-login">
            Already have an account?{' '}
            <Link to="/">Log in</Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  )
}
