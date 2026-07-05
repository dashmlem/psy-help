import { useEffect, useState } from 'react'
import Breathing from './pages/Breathing.jsx'
import Grounding from './pages/Grounding.jsx'
import Relaxation from './pages/Relaxation.jsx'
import Pause from './pages/Pause.jsx'
import Emotions from './pages/Emotions.jsx'
import SelfCompassion from './pages/SelfCompassion.jsx'
import Gratitude from './pages/Gratitude.jsx'

const PAGES = [
  { id: 'breathing', label: 'Дыхание', icon: '🌀', component: Breathing },
  { id: 'grounding', label: 'Заземление', icon: '🌿', component: Grounding },
  { id: 'relax', label: 'Релаксация', icon: '💆', component: Relaxation },
  { id: 'pause', label: 'Пауза', icon: '🕯️', component: Pause },
  { id: 'emotions', label: 'Эмоции', icon: '🎨', component: Emotions },
  { id: 'compassion', label: 'Доброта к себе', icon: '💛', component: SelfCompassion },
  { id: 'gratitude', label: 'Благодарность', icon: '✨', component: Gratitude },
]

export default function App() {
  const [pageId, setPageId] = useState(
    () => localStorage.getItem('current-page') ?? 'breathing',
  )
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('dark-mode')
    if (saved !== null) return saved === '1'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    localStorage.setItem('current-page', pageId)
  }, [pageId])

  useEffect(() => {
    localStorage.setItem('dark-mode', dark ? '1' : '0')
  }, [dark])

  const page = PAGES.find((p) => p.id === pageId) ?? PAGES[0]
  const Current = page.component

  return (
    <div className={`app theme-${page.id}${dark ? ' dark' : ''}`}>
      <nav className="nav">
        {PAGES.map((p) => (
          <button
            key={p.id}
            className={`nav-btn ${p.id === page.id ? 'active' : ''}`}
            onClick={() => setPageId(p.id)}
          >
            <span className="nav-icon">{p.icon}</span>
            {p.label}
          </button>
        ))}
        <button
          className="nav-btn mode-toggle"
          onClick={() => setDark(!dark)}
          title={dark ? 'Светлый режим' : 'Тёмный режим'}
          aria-label={dark ? 'Включить светлый режим' : 'Включить тёмный режим'}
        >
          {dark ? '☀️' : '🌙'}
        </button>
      </nav>
      <main className="page" key={page.id}>
        <Current />
      </main>
    </div>
  )
}
