import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import './Dashboard.css'

/**
 * Dashboard page — shell for the authenticated user experience.
 * Connect to your backend to:
 *   - Fetch today's prompt:   GET /api/prompts/today
 *   - Fetch user streak:      GET /api/users/me/streak
 *   - Fetch submissions:      GET /api/submissions?userId=me
 */
export default function Dashboard() {
  return (
    <>
      <Navbar />
      <main className="dashboard">
        <div className="dashboard-header">
          <div>
            <p className="dashboard-greeting">Good morning, creative 👋</p>
            <h1 className="dashboard-title">Today's prompt is waiting.</h1>
          </div>
          <div className="streak-display">
            <div className="streak-fire">🔥</div>
            <div>
              <div className="streak-count">0</div>
              <div className="streak-label">day streak</div>
            </div>
          </div>
        </div>

        <div className="prompt-card">
          <div className="prompt-tag">Today's prompt</div>
          <p className="prompt-text">
            — Connect to <code>/api/prompts/today</code> to load today's prompt —
          </p>
          <button className="btn btn-primary btn-large">Upload my work</button>
        </div>

        <div className="dashboard-grid">
          <div className="dash-card">
            <div className="dash-card-title">Your submissions</div>
            <div className="dash-empty">Your work will appear here once you start submitting.</div>
          </div>
          <div className="dash-card">
            <div className="dash-card-title">Your style profile</div>
            <div className="dash-empty">Your aesthetic fingerprint builds over time.</div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
