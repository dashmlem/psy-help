import { useEffect, useState } from 'react'

const PROMPTS = [
  'Что хорошего случилось сегодня, пусть даже мелочь?',
  'Кто из людей вас поддерживает? За что вы им благодарны?',
  'Какое место дарит вам ощущение уюта?',
  'Что ваше тело сделало для вас сегодня?',
  'Какая привычка или вещь делает вашу жизнь проще?',
]

const STORAGE_KEY = 'gratitude-notes'

export default function Gratitude() {
  const [notes, setNotes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
    } catch {
      return []
    }
  })
  const [text, setText] = useState('')
  const [promptIndex, setPromptIndex] = useState(0)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
  }, [notes])

  const add = (e) => {
    e.preventDefault()
    const value = text.trim()
    if (!value) return
    const date = new Date().toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'short',
    })
    setNotes([{ id: Date.now(), text: value, date }, ...notes])
    setText('')
    setPromptIndex((promptIndex + 1) % PROMPTS.length)
  }

  const remove = (id) => setNotes(notes.filter((n) => n.id !== id))

  return (
    <div className="exercise">
      <h1>Дневник благодарности</h1>
      <p className="subtitle">
        Регулярная практика благодарности снижает уровень стресса и улучшает
        настроение. Запишите хотя бы три вещи, за которые вы благодарны сегодня.
      </p>

      <div className="prompt-card">💭 {PROMPTS[promptIndex]}</div>

      <form className="gratitude-form" onSubmit={add}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Я благодарен(на) за…"
          maxLength={200}
        />
        <button type="submit" className="action-btn">Добавить</button>
      </form>

      {notes.length > 0 && (
        <ul className="notes">
          {notes.map((n) => (
            <li key={n.id} className="note">
              <span>
                ✨ {n.text}
                {n.date && <span className="note-date"> · {n.date}</span>}
              </span>
              <button className="note-remove" onClick={() => remove(n.id)} title="Удалить">
                ×
              </button>
            </li>
          ))}
        </ul>
      )}

      {notes.length >= 3 && (
        <p className="hint">Целых {notes.length} записей — отличная работа! 💛</p>
      )}
    </div>
  )
}
