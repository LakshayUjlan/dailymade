import { useState } from 'react'
import { useScrollReveal } from '../utils/useScrollReveal.js'
import { Link } from 'react-router-dom'
import './StyleQuiz.css'

const OPTIONS = [
  { id: 'qo1', label: 'Dark & moody',   labelDark: true },
  { id: 'qo2', label: 'Clean & airy',   labelDark: false },
  { id: 'qo3', label: 'Warm & earthy',  labelDark: false },
  { id: 'qo4', label: 'Bold & vivid',   labelDark: true },
]

const TOTAL_QUESTIONS = 5

export default function StyleQuiz() {
  useScrollReveal()
  const [selected, setSelected] = useState(null)
  const [currentQ, setCurrentQ] = useState(1)

  function handleSelect(id) {
    setSelected(id)
    // Advance to next question after brief delay
    setTimeout(() => {
      setCurrentQ(q => q < TOTAL_QUESTIONS ? q + 1 : 1)
      setSelected(null)
    }, 400)
  }

  return (
    <section className="quiz-section">
      <div className="quiz-content">
        <div className="section-label reveal">Know yourself first</div>
        <h2 className="section-title reveal reveal-d1">Your style profile<br />starts on day one.</h2>
        <p className="section-sub reveal reveal-d2">
          A short visual quiz during onboarding seeds your Style Profile before you even make your first piece.
          The platform knows your aesthetic from minute one — and it only gets sharper from there.
        </p>
        <Link to="/signup" className="btn btn-primary btn-large reveal reveal-d3">Take the quiz →</Link>
      </div>

      <div className="quiz-visual reveal reveal-d2">
        <p className="quiz-q">"Which of these resonates with your eye?"</p>
        <div className="quiz-options">
          {OPTIONS.map(opt => (
            <div
              key={opt.id}
              className={`quiz-opt ${opt.id} ${selected === opt.id ? 'selected' : ''}`}
              onClick={() => handleSelect(opt.id)}
            >
              <span className={`qo-label ${opt.labelDark ? 'qo-label-light' : 'qo-label-dark'}`}>
                {opt.label}
              </span>
            </div>
          ))}
        </div>
        <div className="quiz-progress">
          <div className="q-dots">
            {Array.from({ length: TOTAL_QUESTIONS }).map((_, i) => (
              <div key={i} className={`q-dot ${i === currentQ - 1 ? 'active' : ''}`} />
            ))}
          </div>
          <span className="quiz-step-label">Question {currentQ} of {TOTAL_QUESTIONS}</span>
        </div>
      </div>
    </section>
  )
}
