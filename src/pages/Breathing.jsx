import { useEffect, useMemo, useState } from 'react'

const PHASES = [
  { name: 'Вдох', hint: 'Медленно вдыхайте через нос', seconds: 4, scale: 1.25 },
  { name: 'Задержка', hint: 'Мягко задержите дыхание', seconds: 4, scale: 1.25 },
  { name: 'Выдох', hint: 'Плавно выдыхайте через рот', seconds: 6, scale: 0.8 },
]

function spiralPath(turns = 4, step = 11, points = 240) {
  const path = []
  for (let i = 0; i <= points; i++) {
    const t = (i / points) * turns * 2 * Math.PI
    const r = step * (t / (2 * Math.PI))
    const x = 150 + r * Math.cos(t)
    const y = 150 + r * Math.sin(t)
    path.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`)
  }
  return path.join(' ')
}

export default function Breathing() {
  const [running, setRunning] = useState(false)
  const [phaseIndex, setPhaseIndex] = useState(0)
  const [secondsLeft, setSecondsLeft] = useState(PHASES[0].seconds)
  const [cycles, setCycles] = useState(0)
  const path = useMemo(() => spiralPath(), [])

  useEffect(() => {
    if (!running) return
    const tick = setInterval(() => setSecondsLeft((s) => s - 1), 1000)
    return () => clearInterval(tick)
  }, [running])

  useEffect(() => {
    if (!running || secondsLeft > 0) return
    const next = (phaseIndex + 1) % PHASES.length
    if (next === 0) setCycles((c) => c + 1)
    setPhaseIndex(next)
    setSecondsLeft(PHASES[next].seconds)
  }, [running, secondsLeft, phaseIndex])

  const phase = PHASES[phaseIndex]

  const start = () => {
    setPhaseIndex(0)
    setSecondsLeft(PHASES[0].seconds)
    setCycles(0)
    setRunning(true)
  }

  const stop = () => {
    setRunning(false)
    setPhaseIndex(0)
    setSecondsLeft(PHASES[0].seconds)
  }

  return (
    <div className="exercise">
      <h1>Дыхательная спираль</h1>
      <p className="subtitle">
        Следите взглядом за вращающейся спиралью и дышите в её ритме: вдох — 4
        секунды, задержка — 4, выдох — 6.
      </p>

      <div
        className={`spiral-wrap ${running ? 'running' : ''}`}
        style={{
          transform: running ? `scale(${phase.scale})` : 'scale(1)',
          transitionDuration: `${phase.seconds}s`,
        }}
      >
        <svg viewBox="0 0 300 300" className="spiral">
          <defs>
            <linearGradient id="spiralGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7dd3fc" />
              <stop offset="50%" stopColor="#a5b4fc" />
              <stop offset="100%" stopColor="#f0abfc" />
            </linearGradient>
          </defs>
          <path d={path} fill="none" stroke="url(#spiralGrad)" strokeWidth="5" strokeLinecap="round" />
        </svg>
        <div className="spiral-center">
          {running ? (
            <>
              <div className="phase-name">{phase.name}</div>
              <div className="phase-count">{secondsLeft}</div>
            </>
          ) : (
            <div className="phase-name">Готовы?</div>
          )}
        </div>
      </div>

      {running && <p className="hint">{phase.hint}</p>}
      {running && cycles > 0 && (
        <p className="progress-text">Полных циклов: {cycles}</p>
      )}

      <button className="action-btn" onClick={running ? stop : start}>
        {running ? 'Остановить' : 'Начать дыхание'}
      </button>
    </div>
  )
}
