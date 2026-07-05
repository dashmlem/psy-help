import { useEffect, useState } from 'react'
import Breathing from './pages/Breathing.jsx'
import Grounding from './pages/Grounding.jsx'
import Relaxation from './pages/Relaxation.jsx'
import Pause from './pages/Pause.jsx'
import Emotions from './pages/Emotions.jsx'
import SelfCompassion from './pages/SelfCompassion.jsx'
import Gratitude from './pages/Gratitude.jsx'
import Calm from './pages/Calm.jsx'
import Trainings from './pages/Trainings.jsx'
import Tests from './pages/Tests.jsx'
import Articles from './pages/Articles.jsx'
import Tips from './pages/Tips.jsx'
import Resources from './pages/Resources.jsx'
import SoundPanel from './SoundPanel.jsx'

const PAGES = [
  { id: 'breathing', label: 'Дыхание', icon: '🌀', component: Breathing },
  { id: 'grounding', label: 'Заземление', icon: '🌿', component: Grounding },
  { id: 'relax', label: 'Релаксация', icon: '💆', component: Relaxation },
  { id: 'pause', label: 'Пауза', icon: '🕯️', component: Pause },
  { id: 'calm', label: 'Покой', icon: '🌊', component: Calm },
  { id: 'emotions', label: 'Эмоции', icon: '🎨', component: Emotions },
  { id: 'compassion', label: 'Доброта к себе', icon: '💛', component: SelfCompassion },
  { id: 'gratitude', label: 'Благодарность', icon: '✨', component: Gratitude },
  { id: 'trainings', label: 'Тренинги', icon: '🦋', component: Trainings },
  { id: 'tests', label: 'Тесты', icon: '🌡️', component: Tests },
  { id: 'articles', label: 'Статьи', icon: '📖', component: Articles },
  { id: 'tips', label: 'Советы', icon: '💡', component: Tips },
  { id: 'resources', label: 'Ресурсы', icon: '🔗', component: Resources },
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
  const [showTop, setShowTop] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)
  const [sosBump, setSosBump] = useState(0)

  useEffect(() => {
    localStorage.setItem('current-page', pageId)
  }, [pageId])

  useEffect(() => {
    localStorage.setItem('dark-mode', dark ? '1' : '0')
  }, [dark])

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 350)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onFsChange = () => setFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onFsChange)
    return () => document.removeEventListener('fullscreenchange', onFsChange)
  }, [])

  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen()
    } else {
      document.documentElement.requestFullscreen?.()
    }
  }

  const openSos = () => {
    sessionStorage.setItem('auto-open-training', 'sos')
    setPageId('trainings')
    setSosBump((b) => b + 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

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
      </nav>
      <main className="page" key={`${page.id}-${sosBump}`}>
        <Current />
      </main>

      <div className="dock">
        {showTop && (
          <button
            className="dock-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            title="Наверх"
            aria-label="Прокрутить наверх"
          >
            ↑
          </button>
        )}
        <button
          className="dock-btn sos"
          onClick={openSos}
          title="Быстрая помощь при тревоге"
          aria-label="Открыть тренинг быстрой помощи при тревоге"
        >
          🫂
        </button>
        <button
          className="dock-btn"
          onClick={toggleFullscreen}
          title={fullscreen ? 'Выйти из полноэкранного режима' : 'Во весь экран'}
          aria-label={fullscreen ? 'Выйти из полноэкранного режима' : 'Открыть во весь экран'}
        >
          {fullscreen ? '🗗' : '⛶'}
        </button>
        <button
          className="dock-btn"
          onClick={() => setDark(!dark)}
          title={dark ? 'Светлый режим' : 'Тёмный режим'}
          aria-label={dark ? 'Включить светлый режим' : 'Включить тёмный режим'}
        >
          {dark ? '☀️' : '🌙'}
        </button>
      </div>

      <SoundPanel />
    </div>
  )
}
