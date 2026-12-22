import { useEffect, useState } from 'react'
import { music } from '../lib/music.js'

export default function MusicButton() {
  const [s, setS] = useState(music.state)
  useEffect(() => music.subscribe(setS), [])

  if (!s.started || s.failed) return null
  return (
    <button
      className={`music-btn ${s.muted ? 'off' : ''}`}
      onClick={() => music.toggle()}
      aria-label={s.muted ? 'Turn music on' : 'Turn music off'}
      title={s.muted ? 'Music off' : 'Music on'}
    >
      {s.muted ? '🔇' : '🎵'}
    </button>
  )
}
