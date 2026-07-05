import { useState } from 'react'

const STEPS = [
  { count: 5, sense: 'вещей, которые вы ВИДИТЕ', icon: '👀', example: 'например: окно, чашка, дерево за окном…' },
  { count: 4, sense: 'вещей, которых вы КАСАЕТЕСЬ', icon: '🖐️', example: 'например: ткань одежды, стол, тёплая кружка…' },
  { count: 3, sense: 'звука, которые вы СЛЫШИТЕ', icon: '👂', example: 'например: шум улицы, собственное дыхание…' },
  { count: 2, sense: 'запаха, которые вы ЧУВСТВУЕТЕ', icon: '👃', example: 'например: кофе, свежий воздух…' },
  { count: 1, sense: 'вкус, который вы ОЩУЩАЕТЕ', icon: '👅', example: 'например: мятная жвачка, глоток чая…' },
]

export default function Grounding() {
  const [stepIndex, setStepIndex] = useState(-1)
  const [checked, setChecked] = useState(0)

  const start = () => {
    setStepIndex(0)
    setChecked(0)
  }

  const step = STEPS[stepIndex]

  const mark = () => {
    if (checked + 1 < step.count) {
      setChecked(checked + 1)
    } else if (stepIndex + 1 < STEPS.length) {
      setStepIndex(stepIndex + 1)
      setChecked(0)
    } else {
      setStepIndex(STEPS.length)
    }
  }

  if (stepIndex === -1) {
    return (
      <div className="exercise">
        <h1>Заземление 5–4–3–2–1</h1>
        <p className="subtitle">
          Техника, которая помогает вернуться в «здесь и сейчас» при тревоге.
          Поочерёдно найдите вокруг себя: 5 вещей, которые видите, 4 — которых
          касаетесь, 3 звука, 2 запаха и 1 вкус.
        </p>
        <div className="senses-preview">
          {STEPS.map((s) => (
            <div className="sense-chip" key={s.icon}>
              <span>{s.icon}</span> {s.count}
            </div>
          ))}
        </div>
        <button className="action-btn" onClick={start}>Начать упражнение</button>
      </div>
    )
  }

  if (stepIndex >= STEPS.length) {
    return (
      <div className="exercise">
        <h1>Отлично! 🌿</h1>
        <p className="subtitle">
          Вы прошли все пять шагов. Заметьте, как изменилось ваше состояние —
          возможно, вы стали чуть спокойнее и ближе к настоящему моменту.
        </p>
        <button className="action-btn" onClick={start}>Пройти ещё раз</button>
      </div>
    )
  }

  return (
    <div className="exercise">
      <h1>Заземление 5–4–3–2–1</h1>
      <div className="grounding-card">
        <div className="grounding-icon">{step.icon}</div>
        <p className="grounding-task">
          Найдите <strong>{step.count}</strong> {step.sense}
        </p>
        <p className="hint">{step.example}</p>
        <div className="dots">
          {Array.from({ length: step.count }).map((_, i) => (
            <span key={i} className={`dot ${i < checked ? 'done' : ''}`} />
          ))}
        </div>
        <button className="action-btn" onClick={mark}>
          Нашёл(ла)! ({checked}/{step.count})
        </button>
      </div>
      <p className="progress-text">Шаг {stepIndex + 1} из {STEPS.length}</p>
    </div>
  )
}
