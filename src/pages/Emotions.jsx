import { useEffect, useState } from 'react'

const GROUPS = [
  {
    name: 'Гнев',
    icon: '😠',
    words: [
      'раздражение', 'злость', 'обида', 'досада', 'недовольство', 'негодование',
      'возмущение', 'неприязнь', 'презрение', 'отвращение', 'ревность', 'зависть',
      'уязвлённость', 'нетерпимость', 'огорчение', 'нервозность', 'ярость',
      'бешенство', 'ненависть',
    ],
  },
  {
    name: 'Страх',
    icon: '😨',
    words: [
      'тревога', 'беспокойство', 'боязнь', 'испуг', 'ужас', 'подозрение',
      'растерянность', 'замешательство', 'смущение', 'застенчивость', 'сомнение',
      'неуверенность', 'неловкость', 'вина', 'стыд', 'раскаяние', 'унижение',
      'оцепенение', 'ошарашенность', 'ошеломлённость', 'сломленность',
      'неполноценность', 'безвыходность', 'отчаяние',
    ],
  },
  {
    name: 'Грусть',
    icon: '😢',
    words: [
      'грусть', 'печаль', 'тоска', 'горечь', 'скорбь', 'жалость', 'сожаление',
      'разочарование', 'отрешённость', 'отчуждённость', 'одиночество',
      'беспомощность', 'безнадёжность', 'безысходность', 'душевная боль',
      'потрясение', 'скука', 'лень', 'подавленность', 'отверженность',
      'холодность', 'равнодушие', 'усталость', 'тупик',
    ],
  },
  {
    name: 'Радость',
    icon: '😊',
    words: [
      'радость', 'счастье', 'восторг', 'ликование', 'приподнятость', 'оживление',
      'увлечение', 'интерес', 'любопытство', 'предвкушение', 'ожидание',
      'надежда', 'вера', 'возбуждение', 'изумление', 'удивление', 'освобождение',
      'облегчение', 'принятие', 'умиротворение', 'удовлетворение', 'уверенность',
      'довольство', 'окрылённость', 'жизнерадостность',
    ],
  },
  {
    name: 'Любовь',
    icon: '💗',
    words: [
      'нежность', 'теплота', 'доверие', 'сочувствие', 'сопереживание',
      'симпатия', 'благодарность', 'восхищение', 'уважение', 'гордость',
      'влюблённость', 'любовь к себе', 'самоценность', 'безопасность',
      'спокойствие', 'блаженство', 'очарованность', 'искренность', 'дружелюбие',
      'доброта', 'смирение', 'вдохновение', 'воодушевление', 'жизнелюбие',
      'уравновешенность',
    ],
  },
  {
    name: 'Перегрузка',
    icon: '🥱',
    words: [
      'перегрузка', 'истощение', 'выгорание', 'апатия', 'безразличие',
      'загнанность', 'безучастность', 'оцепенение',
    ],
  },
]

const FEARS = [
  'страх оценки', 'страх ошибки', 'страх нового', 'страх одиночества',
  'страх ответственности', 'страх правды', 'страх высоты', 'страх будущего',
  'страх разочарования', 'страх за свою жизнь',
]

const STORAGE_KEY = 'emotion-log'

const INTENSITY_LABELS = ['едва заметно', 'слабо', 'ощутимо', 'сильно', 'очень сильно']

export default function Emotions() {
  const [log, setLog] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
    } catch {
      return []
    }
  })
  const [stage, setStage] = useState('groups') // 'groups' | 'words' | 'rate' | 'saved'
  const [group, setGroup] = useState(null)
  const [selected, setSelected] = useState([]) // [{ word, icon }]
  const [intensities, setIntensities] = useState({})
  const [note, setNote] = useState('')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(log))
  }, [log])

  const isSelected = (word) => selected.some((s) => s.word === word)

  const toggle = (word, icon) => {
    setSelected(
      isSelected(word)
        ? selected.filter((s) => s.word !== word)
        : [...selected, { word, icon }],
    )
  }

  const reset = () => {
    setStage('groups')
    setGroup(null)
    setSelected([])
    setIntensities({})
    setNote('')
  }

  const startRating = () => {
    setIntensities(Object.fromEntries(selected.map((s) => [s.word, 3])))
    setStage('rate')
  }

  const save = () => {
    const entry = {
      id: Date.now(),
      feelings: selected.map((s) => ({ ...s, intensity: intensities[s.word] })),
      note: note.trim(),
      date: new Date().toLocaleString('ru-RU', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      }),
    }
    setLog([entry, ...log])
    setStage('saved')
  }

  const remove = (id) => setLog(log.filter((e) => e.id !== id))

  const selectedBar = selected.length > 0 && stage !== 'rate' && stage !== 'saved' && (
    <div className="selected-bar">
      <div className="word-list">
        {selected.map((s) => (
          <button
            key={s.word}
            className="word-btn chosen"
            onClick={() => toggle(s.word, s.icon)}
            title="Убрать"
          >
            {s.icon} {s.word} ×
          </button>
        ))}
      </div>
      <button className="action-btn" onClick={startRating}>
        Оценить силу ({selected.length}) →
      </button>
    </div>
  )

  return (
    <div className="exercise">
      <h1>Назови эмоцию</h1>
      <p className="subtitle">
        Когда чувство названо точным словом, мозг переключается с «переживать»
        на «наблюдать» — и накал снижается. Чувств может быть несколько сразу —
        выберите все, что откликаются.
      </p>

      {stage === 'saved' ? (
        <div className="emotion-card">
          <div className="grounding-icon">🕊️</div>
          <p className="grounding-task">Записано. Сейчас вы чувствуете:</p>
          <ul className="feelings-summary">
            {selected.map((s) => (
              <li key={s.word}>
                {s.icon} <strong>{s.word}</strong> — {INTENSITY_LABELS[intensities[s.word] - 1]}
              </li>
            ))}
          </ul>
          <p className="hint">
            Это нормально — чувствовать несколько вещей одновременно, даже
            противоположных. Любая эмоция — волна: она приходит и уходит. Вы уже
            сделали важный шаг — заметили их.
          </p>
          <button className="action-btn" onClick={reset}>Назвать ещё</button>
        </div>
      ) : stage === 'rate' ? (
        <div className="emotion-card">
          <p className="grounding-task">Насколько сильно каждое чувство?</p>
          {selected.map((s) => (
            <div key={s.word} className="rate-row">
              <div className="rate-label">
                {s.icon} <strong>{s.word}</strong>
                <span className="rate-value">{INTENSITY_LABELS[intensities[s.word] - 1]}</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                value={intensities[s.word]}
                style={{ '--fill': `${((intensities[s.word] - 1) / 4) * 100}%` }}
                onChange={(e) =>
                  setIntensities({ ...intensities, [s.word]: Number(e.target.value) })
                }
                className="intensity-slider gradient-slider"
              />
            </div>
          ))}
          <input
            type="text"
            className="note-input"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Что это вызвало? (необязательно)"
            maxLength={200}
          />
          <button className="action-btn" onClick={save}>Записать</button>
          <button className="link-btn" onClick={() => setStage(group ? 'words' : 'groups')}>
            ← назад к выбору
          </button>
        </div>
      ) : stage === 'words' ? (
        <div className="emotion-card">
          <p className="grounding-task">
            {group.icon} {group.name}: отметьте все слова, которые откликаются
          </p>
          <p className="hint">Не спешите — вчитайтесь и прислушайтесь к телу.</p>
          <div className="word-list">
            {group.words.map((w) => (
              <button
                key={w}
                className={`word-btn ${isSelected(w) ? 'chosen' : ''}`}
                onClick={() => toggle(w, group.icon)}
              >
                {w}
              </button>
            ))}
          </div>
          {group.name === 'Страх' && (
            <div className="fears-box">
              <p className="fears-title">Иногда за тревогой стоит конкретный страх:</p>
              <div className="word-list">
                {FEARS.map((f) => (
                  <button
                    key={f}
                    className={`word-btn fear ${isSelected(f) ? 'chosen' : ''}`}
                    onClick={() => toggle(f, group.icon)}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          )}
          <button className="link-btn" onClick={() => setStage('groups')}>
            ← к группам (выбор сохранится)
          </button>
        </div>
      ) : (
        <div className="emotion-groups">
          {GROUPS.map((g) => {
            const count = selected.filter(
              (s) => g.words.includes(s.word) || (g.name === 'Страх' && FEARS.includes(s.word)),
            ).length
            return (
              <button
                key={g.name}
                className="emotion-group-btn"
                onClick={() => {
                  setGroup(g)
                  setStage('words')
                }}
              >
                <span className="emotion-icon">{g.icon}</span>
                {g.name}
                {count > 0 && <span className="group-count">{count}</span>}
              </button>
            )
          })}
        </div>
      )}

      {selectedBar}

      {log.length > 0 && stage !== 'rate' && (
        <div className="emotion-log">
          <h2>Ваши записи</h2>
          <ul className="notes">
            {log.map((e) => (
              <li key={e.id} className="note">
                <span>
                  {e.feelings ? (
                    e.feelings.map((f, i) => (
                      <span key={f.word}>
                        {i > 0 && ', '}
                        {f.icon} <strong>{f.word}</strong> ({INTENSITY_LABELS[f.intensity - 1]})
                      </span>
                    ))
                  ) : (
                    <>
                      {e.icon} <strong>{e.word}</strong> ({INTENSITY_LABELS[e.intensity - 1]})
                    </>
                  )}
                  {e.note && <> — {e.note}</>}
                  <span className="note-date"> · {e.date}</span>
                </span>
                <button className="note-remove" onClick={() => remove(e.id)} title="Удалить">
                  ×
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
