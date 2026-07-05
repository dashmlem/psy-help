import { useState } from 'react'

const STEPS = [
  {
    title: 'Заметить',
    phrase: '«Мне сейчас трудно»',
    text: 'Признайте своё состояние без оценок и без попытки его исправить. Просто скажите себе: это момент напряжения. Заметить — уже половина дела.',
    icon: '🕊️',
  },
  {
    title: 'Вспомнить, что вы не одни',
    phrase: '«Трудные чувства — часть жизни каждого человека»',
    text: 'Чувствительность — не дефект, а особенность нервной системы, которая есть у каждого пятого человека. Прямо сейчас кто-то в мире чувствует то же самое.',
    icon: '🌍',
  },
  {
    title: 'Быть добрее к себе',
    phrase: '«Пусть я буду добра к себе в этот момент»',
    text: 'Положите ладонь на сердце или обнимите себя за плечи. Почувствуйте тепло руки. Скажите себе эти слова так, как сказали бы близкому другу.',
    icon: '💛',
  },
]

export default function SelfCompassion() {
  const [stepIndex, setStepIndex] = useState(-1)

  if (stepIndex === -1) {
    return (
      <div className="exercise">
        <h1>Пауза самосострадания</h1>
        <p className="subtitle">
          Чувствительные люди часто строги к себе: «я слишком остро реагирую»,
          «со мной что-то не так». Эта короткая практика (по Кристин Нефф) учит
          относиться к себе так же тепло, как вы относитесь к другим. Три шага,
          пара минут.
        </p>
        <button className="action-btn" onClick={() => setStepIndex(0)}>Начать</button>
      </div>
    )
  }

  if (stepIndex >= STEPS.length) {
    return (
      <div className="exercise">
        <h1>Вы позаботились о себе 💛</h1>
        <p className="subtitle">
          Эти три фразы можно вспоминать где угодно — в транспорте, на работе,
          перед сном. Чем чаще вы их повторяете, тем быстрее доброта к себе
          становится привычкой.
        </p>
        <button className="action-btn" onClick={() => setStepIndex(0)}>Пройти ещё раз</button>
      </div>
    )
  }

  const step = STEPS[stepIndex]

  return (
    <div className="exercise">
      <h1>Пауза самосострадания</h1>
      <div className="compassion-card">
        <div className="grounding-icon">{step.icon}</div>
        <p className="compassion-step-title">
          Шаг {stepIndex + 1}. {step.title}
        </p>
        <p className="compassion-phrase">{step.phrase}</p>
        <p className="hint">{step.text}</p>
        <button className="action-btn" onClick={() => setStepIndex(stepIndex + 1)}>
          {stepIndex + 1 < STEPS.length ? 'Дальше' : 'Завершить'}
        </button>
      </div>
      <div className="dots">
        {STEPS.map((_, i) => (
          <span key={i} className={`dot ${i <= stepIndex ? 'done' : ''}`} />
        ))}
      </div>
    </div>
  )
}
