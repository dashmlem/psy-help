import { useEffect, useState } from 'react'
import { SOUNDS, startSound, stopSound, setSoundVolume, stopAll } from './soundEngine.js'

const VOL_KEY = 'ambient-volumes'

const defaultVolumes = () =>
  Object.fromEntries(SOUNDS.map((s) => [s.id, 0.6]))

export default function SoundPanel() {
  const [open, setOpen] = useState(false)
  const [playing, setPlaying] = useState({})
  const [volumes, setVolumes] = useState(() => {
    try {
      return { ...defaultVolumes(), ...JSON.parse(localStorage.getItem(VOL_KEY)) }
    } catch {
      return defaultVolumes()
    }
  })

  useEffect(() => {
    localStorage.setItem(VOL_KEY, JSON.stringify(volumes))
  }, [volumes])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const toggle = (id) => {
    if (playing[id]) {
      stopSound(id)
      setPlaying({ ...playing, [id]: false })
    } else {
      startSound(id, volumes[id])
      setPlaying({ ...playing, [id]: true })
    }
  }

  const changeVolume = (id, value) => {
    setVolumes({ ...volumes, [id]: value })
    setSoundVolume(id, value)
  }

  const turnOffAll = () => {
    stopAll()
    setPlaying({})
  }

  const activeCount = Object.values(playing).filter(Boolean).length

  return (
    <>
      <button
        className="dock-btn sound-fab"
        onClick={() => setOpen(true)}
        title="Фоновые звуки"
        aria-label="Открыть фоновые звуки"
      >
        🎧
        {activeCount > 0 && <span className="sound-dot" />}
      </button>

      {open && (
        <div className="modal-overlay" onClick={() => setOpen(false)}>
          <div
            className="modal"
            role="dialog"
            aria-label="Фоновые звуки"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-head">
              <h2>🎧 Фоновые звуки</h2>
              <button
                className="modal-close"
                onClick={() => setOpen(false)}
                aria-label="Закрыть"
              >
                ×
              </button>
            </div>
            <p className="hint modal-hint">
              Включайте несколько сразу и настраивайте баланс — например, дождь
              с далёким ветром. Звуки продолжают играть, когда окно закрыто.
            </p>

            <div className="sound-list">
              {SOUNDS.map((s) => {
                const on = Boolean(playing[s.id])
                return (
                  <div key={s.id} className={`sound-row ${on ? 'on' : ''}`}>
                    <button
                      className={`sound-toggle ${on ? 'on' : ''}`}
                      onClick={() => toggle(s.id)}
                      title={on ? 'Выключить' : 'Включить'}
                      aria-label={`${on ? 'Выключить' : 'Включить'}: ${s.label}`}
                      aria-pressed={on}
                    >
                      {s.icon}
                    </button>
                    <div className="sound-info">
                      <span className="sound-name">{s.label}</span>
                      <input
                        className="sound-slider gradient-slider"
                        type="range"
                        min="0"
                        max="1"
                        step="0.01"
                        style={{ '--fill': `${volumes[s.id] * 100}%` }}
                        value={volumes[s.id]}
                        onChange={(e) => changeVolume(s.id, Number(e.target.value))}
                        aria-label={`Громкость: ${s.label}`}
                      />
                    </div>
                    <span className="sound-percent">
                      {Math.round(volumes[s.id] * 100)}%
                    </span>
                  </div>
                )
              })}
            </div>

            {activeCount > 0 && (
              <button className="link-btn" onClick={turnOffAll}>
                Выключить все звуки
              </button>
            )}
          </div>
        </div>
      )}
    </>
  )
}
