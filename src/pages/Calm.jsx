import { useMemo, useState } from 'react'

const SCENES = [
  { id: 'clouds', label: 'Облака', icon: '☁️', hint: 'Облака плывут — и мысли могут плыть так же: появляться и уходить.' },
  { id: 'ocean', label: 'Океан', icon: '🌊', hint: 'Волны накатывают и отступают. Дышите в их ритме.' },
  { id: 'stars', label: 'Звёзды', icon: '✨', hint: 'Ночное небо огромно и спокойно. Ваша тревога — лишь маленькая точка в нём.' },
  { id: 'fireflies', label: 'Светлячки', icon: '🪄', hint: 'Просто следите за огоньками. Никуда не нужно спешить.' },
]

const rand = (min, max) => min + Math.random() * (max - min)

export default function Calm() {
  const [sceneId, setSceneId] = useState('clouds')
  const scene = SCENES.find((s) => s.id === sceneId)

  const clouds = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => ({
        id: i,
        top: rand(4, 68),
        scale: rand(0.55, 1.4),
        duration: rand(45, 95),
        delay: -rand(0, 95),
        opacity: rand(0.55, 0.95),
      })),
    [],
  )

  const stars = useMemo(
    () =>
      Array.from({ length: 42 }, (_, i) => ({
        id: i,
        top: rand(3, 92),
        left: rand(2, 96),
        size: rand(1.5, 4),
        duration: rand(2.5, 6.5),
        delay: -rand(0, 6),
      })),
    [],
  )

  const flies = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        top: rand(12, 88),
        left: rand(4, 92),
        duration: rand(7, 15),
        delay: -rand(0, 15),
        dx: rand(-45, 45),
        dy: rand(-55, -15),
      })),
    [],
  )

  return (
    <div className="exercise">
      <h1>Уголок покоя</h1>
      <p className="subtitle">
        Здесь ничего не нужно делать. Выберите сцену, смотрите и дышите —
        медленный взгляд успокаивает так же, как медленное дыхание.
      </p>

      <div className="chip-row">
        {SCENES.map((s) => (
          <button
            key={s.id}
            className={`chip-btn ${s.id === sceneId ? 'active' : ''}`}
            onClick={() => setSceneId(s.id)}
          >
            {s.icon} {s.label}
          </button>
        ))}
      </div>

      <div className={`calm-stage scene-${sceneId}`}>
        {sceneId === 'clouds' && (
          <>
            <div className="calm-sun" />
            {clouds.map((c) => (
              <div
                key={c.id}
                className="cloud"
                style={{
                  top: `${c.top}%`,
                  opacity: c.opacity,
                  transform: `scale(${c.scale})`,
                  animationDuration: `${c.duration}s`,
                  animationDelay: `${c.delay}s`,
                }}
              />
            ))}
          </>
        )}

        {sceneId === 'ocean' && (
          <>
            <div className="calm-sun ocean-sun" />
            <svg className="wave wave-back" viewBox="0 0 1000 200" preserveAspectRatio="none">
              <path d="M0,80 Q125,40 250,80 T500,80 T750,80 T1000,80 V200 H0 Z" />
            </svg>
            <svg className="wave wave-mid" viewBox="0 0 1000 200" preserveAspectRatio="none">
              <path d="M0,90 Q125,50 250,90 T500,90 T750,90 T1000,90 V200 H0 Z" />
            </svg>
            <svg className="wave wave-front" viewBox="0 0 1000 200" preserveAspectRatio="none">
              <path d="M0,100 Q125,60 250,100 T500,100 T750,100 T1000,100 V200 H0 Z" />
            </svg>
          </>
        )}

        {sceneId === 'stars' && (
          <>
            <div className="calm-moon" />
            {stars.map((s) => (
              <div
                key={s.id}
                className="star"
                style={{
                  top: `${s.top}%`,
                  left: `${s.left}%`,
                  width: `${s.size}px`,
                  height: `${s.size}px`,
                  animationDuration: `${s.duration}s`,
                  animationDelay: `${s.delay}s`,
                }}
              />
            ))}
          </>
        )}

        {sceneId === 'fireflies' && (
          <>
            {flies.map((f) => (
              <div
                key={f.id}
                className="firefly"
                style={{
                  top: `${f.top}%`,
                  left: `${f.left}%`,
                  animationDuration: `${f.duration}s, 3.5s`,
                  animationDelay: `${f.delay}s, ${f.delay}s`,
                  '--dx': `${f.dx}px`,
                  '--dy': `${f.dy}px`,
                }}
              />
            ))}
          </>
        )}
      </div>

      <p className="hint">{scene.hint}</p>
    </div>
  )
}
