import { useState } from 'react'
import { config } from '../config.js'

export default function Letter({ onNext }) {
  const { heading, tapHint, greeting, paragraphs, signoff, ps } = config.letter
  const [opening, setOpening] = useState(false)
  const [reading, setReading] = useState(false)

  const open = () => {
    if (opening) return
    setOpening(true)
    setTimeout(() => setReading(true), 1300)
  }

  const step = 1.2
  const signAt = 0.8 + paragraphs.length * step
  const psAt = signAt + 1.2

  return (
    <section className="scene letter">
      <h2 className="heading">{heading}</h2>

      {!reading && (
        <>
          <button className={`envelope ${opening ? 'open' : ''}`} onClick={open} aria-label="Open the envelope">
            <span className="env-back" />
            <span className="env-paper">
              <span className="env-line" />
              <span className="env-line short" />
            </span>
            <span className="env-front" />
            <span className="env-flap" />
            <span className="env-heart">♥</span>
          </button>
          <p className="hint">{opening ? '…' : tapHint}</p>
        </>
      )}

      {reading && (
        <>
          <article className="paper">
            <p className="paper-greeting" style={{ animationDelay: '0.1s' }}>
              {greeting}
            </p>
            {paragraphs.map((p, i) => (
              <p key={i} className="paper-line" style={{ animationDelay: `${0.8 + i * step}s` }}>
                {p}
              </p>
            ))}
            <p className="paper-sign" style={{ animationDelay: `${signAt}s` }}>
              {signoff}
              <br />
              <strong>{config.fromName}</strong>
            </p>
            {ps && (
              <p className="paper-ps" style={{ animationDelay: `${psAt}s` }}>
                {ps}
              </p>
            )}
          </article>
          <button className="btn pop-late" style={{ animationDelay: `${psAt + 1.2}s` }} onClick={onNext}>
            One last surprise 🎂
          </button>
        </>
      )}
    </section>
  )
}
