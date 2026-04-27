import { useScrollReveal } from '../utils/useScrollReveal.js'
import './HowItWorks.css'

const steps = [
  { num: '01', icon: '🎯', iconClass: 'si-clay', title: 'Get your prompt', desc: 'One carefully chosen prompt lands at the same time every day. No blank page anxiety. Just a direction.' },
  { num: '02', icon: '📤', iconClass: 'si-moss', title: 'Make & submit', desc: 'Upload your work within 24 hours. A photo, an illustration, a design — anything you made with your hands and your eye.' },
  { num: '03', icon: '🔁', iconClass: 'si-gold', title: 'Give critique first', desc: "Review a peer's work using a structured form before you unlock your own feedback. Giving sharpens your eye." },
  { num: '04', icon: '📈', iconClass: 'si-ink',  title: 'Watch yourself evolve', desc: 'Over time, your submissions reveal your aesthetic fingerprint — your creative DNA, visualised.' },
]

export default function HowItWorks() {
  useScrollReveal()

  return (
    <section className="section" id="how">
      <div className="section-label reveal">The loop</div>
      <h2 className="section-title reveal reveal-d1">Simple enough to stick to.<br />Structured enough to grow.</h2>
      <p className="section-sub reveal reveal-d2">Four steps, repeated every single day. The magic is in the repetition.</p>

      <div className="steps">
        {steps.map((s, i) => (
          <div key={s.num} className={`step-card reveal reveal-d${i + 1}`}>
            <div className="step-num">{s.num}</div>
            <div className={`step-icon ${s.iconClass}`}>{s.icon}</div>
            <div className="step-title">{s.title}</div>
            <div className="step-desc">{s.desc}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
