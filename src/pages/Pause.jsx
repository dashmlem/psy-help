import { useEffect, useState } from 'react'

const DURATIONS = [
  { label: '1 минута', seconds: 60 },
  { label: '3 минуты', seconds: 180 },
  { label: '5 минут', seconds: 300 },
]

const format = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

export default function Pause() {
  const [secondsLeft, setSecondsLeft] = useState(null)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (secondsLeft === null || done) return
    if (secondsLeft <= 0) {
      setDone(true)
      return
    }
    const t = setTimeout(() => setSecondsLeft(secondsLeft - 1), 1000)
    return () => clearTimeout(t)
  }, [secondsLeft, done])

  const stop = () => {
    setSecondsLeft(null)
    setDone(false)
  }

  if (done) {
    return (
      <div className="exercise">
        <h1>Пауза завершена 🕯️</h1>
        <p className="subtitle">
          Не торопитесь вставать. Сделайте один медленный вдох и заметьте, как
          изменилось ваше состояние. Такие паузы можно устраивать несколько раз
          в день — нервной системе чувствительного человека они необходимы, как
          вода.
        </p>
        <button className="action-btn" onClick={stop}>Хорошо</button>
      </div>
    )
  }

  if (secondsLeft === null) {
    return (
      <div className="exercise">
        <h1>Тихая пауза</h1>
        <p className="subtitle">
          Сенсорная разгрузка — самое важное упражнение для чувствительного
          человека. Ничего не нужно делать и никуда не нужно успевать: просто
          побудьте в тишине. Если можете — приглушите свет и отложите телефон
          подальше после запуска.
        </p>
        <div className="duration-chips">
          {DURATIONS.map((d) => (
            <button
              key={d.seconds}
              className="duration-btn"
              onClick={() => setSecondsLeft(d.seconds)}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="exercise">
      <h1>Тихая пауза</h1>
      <div className="pause-circle">
        <span className="pause-time">{format(secondsLeft)}</span>
      </div>
      <p className="hint">
        Можно закрыть глаза или мягко смотреть на круг. Ничего не нужно делать.
      </p>
      <button className="action-btn secondary" onClick={stop}>Завершить раньше</button>
    </div>
  )
}
