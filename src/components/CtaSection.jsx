import { Link } from 'react-router-dom'
import './CtaSection.css'

export default function CtaSection() {
  return (
    <section className="cta-section">
      <div className="section-label" style={{ textAlign: 'center' }}>Ready?</div>
      <h2 className="section-title">Your streak starts<br /><em>today.</em></h2>
      <p className="section-sub">Join over 1,200 visual creatives who show up every day and grow because of it.</p>
      <div className="cta-btns">
        <Link to="/signup" className="btn btn-primary btn-large">Start for free</Link>
        <a href="#how" className="btn btn-outline btn-large">Learn more</a>
      </div>
      <p className="cta-fine">No credit card. No algorithm. Just your work, every day.</p>
    </section>
  )
}
