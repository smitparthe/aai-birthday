import { useEffect, useState } from 'react'
import confetti from 'canvas-confetti'
import { config, asset } from '../config.js'
import { music } from '../lib/music.js'

function party() {
  const colors = ['#ff8fb8', '#ffd36e', '#b69bff', '#7fe0d0', '#ffffff']
  const end = Date.now() + 2500
  const frame = () => {
    confetti({ particleCount: 5, angle: 60, spread: 60, origin: { x: 0, y: 0.75 }, colors })
    confetti({ particleCount: 5, angle: 120, spread: 60, origin: { x: 1, y: 0.75 }, colors })
    if (Date.now() < end) requestAnimationFrame(frame)
  }
  confetti({ particleCount: 160, spread: 110, origin: { y: 0.55 }, colors })
  frame()
}

export default function FinalSurprise({ onRestart }) {
  const f = config.finale
  const [out, setOut] = useState(() => new Set())
  const [videoFailed, setVideoFailed] = useState(false)
  const done = out.size === f.candles

  // soften the background music while the video message plays
  useEffect(() => () => music.duck(false), [])

  const blow = (i) => {
    if (out.has(i)) return
    const next = new Set(out).add(i)
    setOut(next)
    if (next.size === f.candles) setTimeout(party, 350)
  }
  const blowAll = () => {
    const all = new Set(Array.from({ length: f.candles }, (_, i) => i))
    setOut(all)
    setTimeout(party, 350)
  }

  // Spread candles across the top tier
  const xs = Array.from({ length: f.candles }, (_, i) => 90 + ((i + 0.5) * 120) / f.candles)

  return (
    <section className="scene finale">
      <h2 className="heading">{f.heading}</h2>
      {!done && <p className="hint">{f.hint}</p>}

      <svg viewBox="0 0 300 250" className="cake" role="img" aria-label="Birthday cake">
        {/* plate */}
        <ellipse cx="150" cy="226" rx="132" ry="14" fill="#e9e2ff" opacity=".9" />
        {/* bottom tier */}
        <rect x="40" y="150" width="220" height="72" rx="14" fill="#ff9fc0" />
        <path
          d="M40 164 q18 22 36 0 q18 22 36 0 q18 22 36 0 q18 22 36 0 q18 22 36 0 q18 22 36 0 v-14 h-220z"
          fill="#fff6fb"
        />
        <circle cx="70" cy="194" r="5" fill="#ffd36e" />
        <circle cx="110" cy="200" r="5" fill="#b69bff" />
        <circle cx="150" cy="194" r="5" fill="#ffd36e" />
        <circle cx="190" cy="200" r="5" fill="#b69bff" />
        <circle cx="230" cy="194" r="5" fill="#ffd36e" />
        {/* top tier */}
        <rect x="80" y="100" width="140" height="56" rx="12" fill="#b69bff" />
        <path
          d="M80 112 q14 18 28 0 q14 18 28 0 q14 18 28 0 q14 18 28 0 q14 18 28 0 v-12 h-140z"
          fill="#fff6fb"
        />
        <circle cx="110" cy="138" r="4" fill="#ffd36e" />
        <circle cx="150" cy="142" r="4" fill="#ff9fc0" />
        <circle cx="190" cy="138" r="4" fill="#ffd36e" />

        {/* candles */}
        {xs.map((x, i) => (
          <g key={i} className="candle" onClick={() => blow(i)} style={{ cursor: 'pointer' }}>
            <rect x={x - 12} y="40" width="24" height="64" fill="transparent" />
            <rect x={x - 4} y="68" width="8" height="34" rx="2" fill={i % 2 ? '#7fe0d0' : '#ffd36e'} />
            <rect x={x - 4} y="76" width="8" height="4" fill="#fff" opacity=".6" />
            {out.has(i) ? (
              <path className="smoke" d={`M${x} 66 q-6 -10 0 -18 q6 -8 0 -16`} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <g className="flame" style={{ transformOrigin: `${x}px 66px`, animationDelay: `${i * 0.2}s` }}>
                <ellipse cx={x} cy="56" rx="6" ry="11" fill="#ffb03b" />
                <ellipse cx={x} cy="59" rx="3" ry="6" fill="#fff3b0" />
              </g>
            )}
          </g>
        ))}
      </svg>

      {!done && (
        <button className="btn btn-ghost" onClick={blowAll}>
          💨 Blow them all out
        </button>
      )}

      {done && (
        <div className="reveal">
          <h3 className="done-title">{f.doneTitle}</h3>
          <p className="done-text">{f.doneText}</p>

          <div className="video-wrap">
            {videoFailed ? (
              <div className="video-fallback">
                <span>🎬</span>
                <p>Your video message goes here.</p>
                <small>Add public/{f.video}</small>
              </div>
            ) : (
              <video
                controls
                playsInline
                preload="metadata"
                poster={asset(f.videoPoster)}
                onError={() => setVideoFailed(true)}
                onPlay={() => music.duck(true)}
                onPause={() => music.duck(false)}
                onEnded={() => music.duck(false)}
              >
                <source src={asset(f.video)} type="video/mp4" />
              </video>
            )}
          </div>

          <div className="row">
            <button className="btn btn-ghost" onClick={party}>
              🎊 More confetti
            </button>
            <button className="btn btn-ghost" onClick={onRestart}>
              ↺ Start again
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
