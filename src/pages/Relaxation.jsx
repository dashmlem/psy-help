import { useEffect, useState } from 'react'

const GROUPS = [
  { name: 'Кисти рук', tense: 'Сожмите кулаки как можно крепче', icon: '✊' },
  { name: 'Руки', tense: 'Напрягите руки целиком и прижмите их к телу', icon: '💪' },
  { name: 'Плечи', tense: 'Поднимите плечи к ушам', icon: '🙆' },
  { name: 'Лицо', tense: 'Зажмурьтесь и наморщите нос', icon: '😣' },
  { name: 'Живот', tense: 'Напрягите мышцы живота, будто готовитесь к толчку', icon: '🧘' },
  { name: 'Ноги', tense: 'Напрягите бёдра и икры', icon: '🦵' },
  { name: 'Стопы', tense: 'Подожмите пальцы ног', icon: '🦶' },
]

const TENSE_SECONDS = 5
const RELEASE_SECONDS = 12

export default function Relaxation() {
  const [groupIndex, setGroupIndex] = useState(-1)
  const [phase, setPhase] = useState('tense') // 'tense' | 'release'
  const [secondsLeft, setSecondsLeft] = useState(TENSE_SECONDS)
  const [done, setDone] = useState(false)

  const running = groupIndex >= 0 && !done

  useEffect(() => {
    if (!running) return
    const tick = setInterval(() => setSecondsLeft((s) => s - 1), 1000)
    return () => clearInterval(tick)
  }, [running])

  useEffect(() => {
    if (!running || secondsLeft > 0) return
    if (phase === 'tense') {
      setPhase('release')
      setSecondsLeft(RELEASE_SECONDS)
    } else if (groupIndex + 1 < GROUPS.length) {
      setGroupIndex(groupIndex + 1)
      setPhase('tense')
      setSecondsLeft(TENSE_SECONDS)
    } else {
      setDone(true)
    }
  }, [running, secondsLeft, phase, groupIndex])

  const start = () => {
    setGroupIndex(0)
    setPhase('tense')
    setSecondsLeft(TENSE_SECONDS)
    setDone(false)
  }

  const stop = () => {
    setGroupIndex(-1)
    setDone(false)
  }

  if (groupIndex === -1) {
    return (
      <div className="exercise">
        <h1>Мышечная релаксация</h1>
        <p className="subtitle">
          Тело чувствительного человека накапливает напряжение от шума, света и
          эмоций других людей — часто незаметно для нас самих. Эта техника
          (по Джекобсону) снимает его: вы поочерёдно напрягаете группы мышц на
          5 секунд, а затем отпускаете — и тело учится расслабляться.
        </p>
        <p className="hint">
          Сядьте или лягте удобно. Займёт около двух минут. Если где-то есть
          боль или травма — просто пропустите эту группу мышц.
        </p>
        <button className="action-btn" onClick={start}>Начать релаксацию</button>
      </div>
    )
  }

  if (done) {
    return (
      <div className="exercise">
        <h1>Тело говорит спасибо 💆</h1>
        <p className="subtitle">
          Побудьте ещё минутку в этом состоянии. Заметьте, какими тёплыми и
          тяжёлыми стали руки и ноги. Это ощущение можно вспоминать в моменты
          перегрузки.
        </p>
        <button className="action-btn" onClick={start}>Повторить</button>
      </div>
    )
  }

  const group = GROUPS[groupIndex]
  const isTense = phase === 'tense'

  return (
    <div className="exercise">
      <h1>Мышечная релаксация</h1>
      <div className={`relax-card ${isTense ? 'tense' : 'release'}`}>
        <div className="grounding-icon">{group.icon}</div>
        <p className="relax-group">{group.name}</p>
        <p className="grounding-task">
          {isTense ? group.tense : 'Отпустите… почувствуйте, как уходит напряжение'}
        </p>
        <div className="phase-count">{secondsLeft}</div>
        <div className="relax-bar">
          <div
            className="relax-bar-fill"
            style={{
              width: `${(secondsLeft / (isTense ? TENSE_SECONDS : RELEASE_SECONDS)) * 100}%`,
            }}
          />
        </div>
      </div>
      <p className="progress-text">
        Группа {groupIndex + 1} из {GROUPS.length}
      </p>
      <button className="action-btn secondary" onClick={stop}>Остановить</button>
    </div>
  )
}
