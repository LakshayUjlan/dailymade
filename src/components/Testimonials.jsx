import { useScrollReveal } from '../utils/useScrollReveal.js'
import './Testimonials.css'

const testimonials = [
  {
    streak: 47,
    quote: "I've tried every challenge imaginable. DailyMade is the first one where the feedback actually changed how I see my own work.",
    name: 'Shreya M.',
    role: 'Photographer · Chennai',
    initial: 'S',
    color: '#C4694A',
  },
  {
    streak: 31,
    quote: 'The structured critique format is everything. It forces me to be specific instead of just saying "I love the light."',
    name: 'Marcus T.',
    role: 'Illustrator · Berlin',
    initial: 'M',
    color: '#5A7A52',
  },
  {
    streak: 62,
    quote: "Seeing my Style Profile evolve over two months was genuinely moving. I didn't know I had a visual voice until DailyMade showed me.",
    name: 'Riya K.',
    role: 'Designer · Mumbai',
    initial: 'R',
    color: '#4A7A9A',
  },
]

export default function Testimonials() {
  useScrollReveal()

  return (
    <section className="testimonials-section" id="community">
      <div className="section-label reveal">The community</div>
      <h2 className="section-title reveal reveal-d1">Real creatives.<br />Real growth.</h2>

      <div className="testi-grid">
        {testimonials.map((t, i) => (
          <div key={t.name} className={`testi-card reveal reveal-d${i + 1}`}>
            <span className="streak-chip">🔥 {t.streak}-day streak</span>
            <p className="testi-quote">{t.quote}</p>
            <div className="testi-author">
              <div className="testi-av" style={{ background: t.color }}>{t.initial}</div>
              <div>
                <div className="testi-name">{t.name}</div>
                <div className="testi-role">{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
