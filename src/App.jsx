import { useState } from 'react'
import Sky from './components/Sky.jsx'
import Welcome from './components/Welcome.jsx'
import MemoryGarden from './components/MemoryGarden.jsx'
import FamilyAlbum from './components/FamilyAlbum.jsx'
import MusicButton from './components/MusicButton.jsx'
import { music } from './lib/music.js'
import Adventures from './components/Adventures.jsx'
import BirthSky from './components/BirthSky.jsx'
import Letter from './components/Letter.jsx'
import FinalSurprise from './components/FinalSurprise.jsx'

const SCENES = [
  { id: 'garden', label: 'Garden', icon: '🌸' },
  { id: 'journey', label: 'Journey', icon: '🧭' },
  { id: 'family', label: 'Family', icon: '👨‍👩‍👦' },
  { id: 'sky', label: 'Sky', icon: '🌙' },
  { id: 'letter', label: 'Letter', icon: '💌' },
  { id: 'finale', label: 'Surprise', icon: '🎂' },
]

export default function App() {
  const [scene, setScene] = useState('welcome')

  const go = (id) => {
    setScene(id)
    window.scrollTo({ top: 0 })
  }
  const next = () => {
    const i = SCENES.findIndex((s) => s.id === scene)
    if (i >= 0 && i < SCENES.length - 1) go(SCENES[i + 1].id)
  }

  return (
    <div className="app">
      <Sky />
      <MusicButton />

      <main className="stage" key={scene}>
        {scene === 'welcome' && <Welcome
            onEnter={() => {
              music.start()
              go('garden')
            }}
          />}
        {scene === 'garden' && <MemoryGarden onNext={next} />}
        {scene === 'journey' && <Adventures onNext={next} />}
        {scene === 'family' && <FamilyAlbum onNext={next} />}
        {scene === 'sky' && <BirthSky onNext={next} />}
        {scene === 'letter' && <Letter onNext={next} />}
        {scene === 'finale' && <FinalSurprise onRestart={() => go('welcome')} />}
      </main>

      {scene !== 'welcome' && (
        <nav className="nav" aria-label="Sections">
          {SCENES.map((s) => (
            <button
              key={s.id}
              className={`nav-btn ${scene === s.id ? 'active' : ''}`}
              onClick={() => go(s.id)}
              aria-label={s.label}
            >
              <span className="nav-icon">{s.icon}</span>
              <span className="nav-label">{s.label}</span>
            </button>
          ))}
        </nav>
      )}
    </div>
  )
}
