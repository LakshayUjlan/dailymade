import { Link } from 'react-router-dom'
import Button from './Button.jsx'
import './HeroSection.css'

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="hero-dots" />

      <div className="hero-content">
        <div className="hero-tag">For visual creatives</div>
        <h1 className="hero-title">
          Make something<br /><em>every day.</em>
        </h1>
        <p className="hero-sub">
          DailyMade gives you a daily prompt, a streak to protect, and a community that gives real feedback — not likes.
        </p>
        <div className="hero-ctas">
          <Link to="/signup" className="btn btn-primary btn-large">Start making — it's free</Link>
          <a href="#how" className="btn btn-outline btn-large">See how it works</a>
        </div>
        <div className="hero-social-proof">
          <div className="avatars">
            <div className="avatar av1">S</div>
            <div className="avatar av2">M</div>
            <div className="avatar av3">R</div>
            <div className="avatar av4">J</div>
            <div className="avatar av5">A</div>
          </div>
          <div className="social-text">
            <strong>1,200+ creatives</strong> already making something daily<br />
            Photography · Illustration · Design · Motion
          </div>
        </div>
      </div>

      {/* Stacked work cards */}
      <div className="hero-visual">
        <div className="card-stack">
          <div className="work-card wc1">
            <div className="card-img art-1" />
            <div className="card-meta">Day 47 · Photography</div>
            <div className="card-title-text">Golden hour, rooftops</div>
            <span className="card-tag-pill pill-clay">High contrast</span>
          </div>
          <div className="work-card wc2">
            <div className="streak-badge"><strong>23</strong>day</div>
            <div className="card-img art-2" />
            <div className="card-meta">Day 23 · Illustration</div>
            <div className="card-title-text">Forest pattern study</div>
            <span className="card-tag-pill pill-moss">Organic</span>
          </div>
          <div className="work-card wc3">
            <div className="card-img art-3" />
            <div className="card-meta">Day 61 · Design</div>
            <div className="card-title-text">Type experiment #4</div>
            <span className="card-tag-pill pill-gold">Editorial</span>
          </div>
        </div>
      </div>
    </section>
  )
}
