import { useEffect, useState } from 'react'
import { config } from '../config.js'
import Photo from './Photo.jsx'

function useCountdown(target, active) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    if (!active) return
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [active])
  return Math.max(0, target - now)
}

export default function Welcome({ onEnter }) {
  const { lock } = config
  const preview = new URLSearchParams(window.location.search).has('preview')
  const target = new Date(lock.unlockAt).getTime()
  const locked = lock.enabled && !preview && Date.now() < target
  const left = useCountdown(target, locked)
  const stillLocked = locked && left > 0

  const d = Math.floor(left / 86400000)
  const h = Math.floor((left % 86400000) / 3600000)
  const m = Math.floor((left % 3600000) / 60000)
  const s = Math.floor((left % 60000) / 1000)

  return (
    <section className="scene welcome">
      <div className="portrait" aria-hidden="true">
        <Photo src={config.welcomePhoto} alt="" className="portrait-img" />
      </div>
      <h1 className="title">{config.title}</h1>
      <p className="marathi">{config.marathi}</p>
      <p className="tagline">{config.tagline}</p>
      <p className="welcome-line">{config.welcomeLine}</p>

      {stillLocked ? (
        <div className="lock">
          <p>{lock.message}</p>
          <div className="countdown">
            {[['d', d], ['h', h], ['m', m], ['s', s]].map(([l, v]) => (
              <div key={l}>
                <b>{String(v).padStart(2, '0')}</b>
                <small>{l}</small>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <button className="btn btn-big" onClick={onEnter}>
          Enter ✨
        </button>
      )}
    </section>
  )
}
