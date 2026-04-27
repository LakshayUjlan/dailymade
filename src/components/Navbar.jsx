import { Link } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">
        Daily<span>Made</span>
      </Link>
      <div className="nav-links">
        <a href="#how">How it works</a>
        <a href="#features">Features</a>
        <a href="#community">Community</a>
        <Link to="/signup" className="btn btn-outline" style={{ padding: '8px 18px', fontSize: '13px' }}>
          Log in
        </Link>
        <Link to="/signup" className="btn btn-primary" style={{ padding: '8px 18px', fontSize: '13px' }}>
          Join free
        </Link>
      </div>
    </nav>
  )
}
