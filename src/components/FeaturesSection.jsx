import { useScrollReveal } from '../utils/useScrollReveal.js'
import './FeaturesSection.css'

const features = [
  { icon: '🔥', title: 'Streak system',       desc: 'A visual streak counter that makes skipping feel worse than showing up imperfectly. Consistency is the skill.' },
  { icon: '🎯', title: 'Structured critique',  desc: 'Peer feedback uses guided dropdowns — strengths, areas to push, specific observations. No "great job!" noise.' },
  { icon: '🧬', title: 'Style profile',        desc: 'Your submissions and peer tags build a living map of your aesthetic — moody, editorial, playful, raw — over time.' },
  { icon: '📅', title: 'Curated prompts',      desc: 'Hundreds of varied prompts crafted to challenge without overwhelming. Never the same direction twice in a row.' },
  { icon: '🔒', title: 'Anonymous feedback',   desc: 'Critiques are anonymous by default. Reviewers are honest. Recipients are open. The ecosystem stays high-signal.' },
  { icon: '🌱', title: 'Niche community',      desc: 'Photographers, illustrators, designers, and motion artists — all in one place, sharpening each other\'s vision.' },
]

export default function FeaturesSection() {
  useScrollReveal()

  return (
    <section className="features-section" id="features">
      <div className="section-label reveal">Built different</div>
      <h2 className="section-title reveal reveal-d1">Everything a creative needs.<br />Nothing they don't.</h2>
      <p className="section-sub reveal reveal-d2">No vanity metrics. No algorithm. Just the tools to make more, make better, and know yourself.</p>

      <div className="features-grid">
        {features.map((f, i) => (
          <div key={f.title} className={`feat-card reveal reveal-d${(i % 3) + 1}`}>
            <span className="feat-icon">{f.icon}</span>
            <div className="feat-title">{f.title}</div>
            <div className="feat-desc">{f.desc}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
