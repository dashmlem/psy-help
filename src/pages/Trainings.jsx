import { useEffect, useState } from 'react'

const TRAININGS = [
  {
    id: 'sos',
    title: 'SOS при сильной тревоге',
    icon: '🫂',
    minutes: 3,
    desc: 'Быстрая помощь, когда тревога накрывает волной. Пять коротких шагов, которые возвращают опору.',
    steps: [
      {
        title: 'Остановитесь',
        text: 'Скажите себе: «Стоп. Сейчас я позабочусь о себе». Если возможно — присядьте, обопритесь о стену или спинку стула. Почувствуйте опору под собой.',
      },
      {
        title: 'Выдох длиннее вдоха',
        text: 'Сделайте 5 медленных дыханий: вдох на 4 счёта, выдох на 6–8. Длинный выдох — сигнал нервной системе, что опасности нет.',
      },
      {
        title: 'Назовите происходящее',
        text: 'Скажите про себя: «Это тревога. Это неприятно, но не опасно. Она поднимется и обязательно спадёт, как волна».',
      },
      {
        title: 'Вернитесь в тело',
        text: 'Сожмите и разожмите кулаки. Почувствуйте стопы на полу. Потрогайте что-то фактурное — ткань, стол, прохладную кружку.',
      },
      {
        title: 'Маленькое действие',
        text: 'Сделайте одно простое дело: выпейте воды, откройте окно, умойтесь прохладной водой. Вы справились — тревога уже отступает.',
      },
    ],
    finish: 'Волна прошла. Побудьте с собой ещё минутку — вы отлично позаботились о себе. 💜',
  },
  {
    id: 'thoughts',
    title: 'Работа с тревожной мыслью',
    icon: '💭',
    minutes: 7,
    desc: 'Мини-тренинг по мотивам когнитивно-поведенческой терапии: как поймать тревожную мысль и мягко проверить её на правду.',
    steps: [
      {
        title: 'Поймайте мысль',
        text: 'Что именно крутится в голове? Сформулируйте одной фразой, например: «Я обязательно всё испорчу». Можно записать — так мысль теряет часть силы.',
      },
      {
        title: 'Заметьте: это мысль, а не факт',
        text: 'Добавьте перед фразой: «У меня есть мысль, что…». Почувствуйте разницу: мысль — это событие в голове, а не приговор.',
      },
      {
        title: 'Факты «за»',
        text: 'Какие реальные факты подтверждают эту мысль? Именно факты, а не ощущения. Часто их оказывается меньше, чем кажется.',
      },
      {
        title: 'Факты «против»',
        text: 'А что говорит против? Вспомните случаи, когда всё получалось, когда опасения не сбывались, когда вы справлялись.',
      },
      {
        title: 'Взгляд доброго друга',
        text: 'Что сказал бы вам близкий человек, который вас любит и верит в вас? Скажите себе это его словами.',
      },
      {
        title: 'Более точная мысль',
        text: 'Сформулируйте сбалансированную версию: «Мне тревожно, и это нормально. Я подготовлюсь, а с трудностями буду разбираться по мере их появления».',
      },
    ],
    finish: 'Вы только что сделали то, чему людей учат на терапии. Чем чаще практиковать — тем легче это получается. ✨',
  },
  {
    id: 'evening',
    title: 'Вечернее расслабление',
    icon: '🌙',
    minutes: 10,
    desc: 'Мягкий ритуал перед сном, который помогает отпустить день и настроиться на отдых.',
    steps: [
      {
        title: 'Черта под днём',
        text: 'Скажите себе: «День закончен. Всё, что не сделано, подождёт до завтра — и это нормально». Отложите телефон подальше.',
      },
      {
        title: 'Тёплое замедление',
        text: 'Приглушите свет. Сделайте что-то тёплое и медленное: травяной чай, тёплый душ, мягкий плед.',
      },
      {
        title: 'Выгрузите мысли',
        text: 'Если в голове крутится список дел — выпишите его на бумагу. Мозгу проще отпустить то, что уже записано.',
      },
      {
        title: 'Расслабьте тело',
        text: 'Лёжа, пройдитесь вниманием от макушки до стоп. Заметьте, где есть напряжение — челюсть, плечи, живот — и мягко отпустите его с выдохом.',
      },
      {
        title: 'Три добрых момента',
        text: 'Вспомните три приятных мелочи за день: вкусный кофе, чьё-то тёплое слово, лучик солнца. Засыпайте с ними.',
      },
    ],
    finish: 'Пусть сон будет глубоким и спокойным. Вы заслужили отдых. 🌙',
  },
  {
    id: 'steps',
    title: 'Смелость маленьких шагов',
    icon: '🦋',
    minutes: 5,
    desc: 'Когда что-то пугает и хочется избежать — этот тренинг помогает приблизиться к пугающему бережно, без насилия над собой.',
    steps: [
      {
        title: 'Назовите, чего избегаете',
        text: 'Звонок, разговор, письмо, поход куда-то? Назовите это конкретно. Избегание снижает тревогу на минуты, но растит её на будущее.',
      },
      {
        title: 'Разрежьте на дольки',
        text: 'Разбейте пугающее дело на самые маленькие шаги. Не «позвонить», а: найти номер → продумать первую фразу → набрать.',
      },
      {
        title: 'Выберите крошечный первый шаг',
        text: 'Такой маленький, что почти не страшно. Смелость — это не отсутствие страха, а действие размером с один шаг.',
      },
      {
        title: 'Сделайте его с поддержкой',
        text: 'Перед шагом — три спокойных выдоха. После — обязательно похвалите себя, даже если шаг был совсем небольшим.',
      },
      {
        title: 'Заметьте результат',
        text: 'Тревога до шага почти всегда сильнее, чем во время. Запомните это ощущение — оно ваш союзник на следующий раз.',
      },
    ],
    finish: 'Каждый маленький шаг переучивает мозг: «это выполнимо». Вы двигаетесь — и это главное. 🦋',
  },
]

const STORAGE_KEY = 'trainings-completed'

export default function Trainings() {
  const [completed, setCompleted] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {}
    } catch {
      return {}
    }
  })
  const [activeId, setActiveId] = useState(() => {
    const auto = sessionStorage.getItem('auto-open-training')
    if (auto && TRAININGS.some((t) => t.id === auto)) {
      sessionStorage.removeItem('auto-open-training')
      return auto
    }
    return null
  })
  const [stepIndex, setStepIndex] = useState(0)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completed))
  }, [completed])

  const training = TRAININGS.find((t) => t.id === activeId)

  const open = (id) => {
    setActiveId(id)
    setStepIndex(0)
    setFinished(false)
  }

  const next = () => {
    if (stepIndex + 1 < training.steps.length) {
      setStepIndex(stepIndex + 1)
    } else {
      setFinished(true)
      setCompleted({ ...completed, [training.id]: (completed[training.id] ?? 0) + 1 })
    }
  }

  if (!training) {
    return (
      <div className="exercise">
        <h1>Тренинги</h1>
        <p className="subtitle">
          Короткие пошаговые практики на разные случаи. Выберите ту, которая
          откликается прямо сейчас — спешить некуда.
        </p>
        <div className="list-stack">
          {TRAININGS.map((t) => (
            <button key={t.id} className="pick-card" onClick={() => open(t.id)}>
              <span className="pick-icon">{t.icon}</span>
              <span className="pick-body">
                <span className="pick-title">{t.title}</span>
                <span className="pick-desc">{t.desc}</span>
                <span className="pick-meta">
                  ⏱ ~{t.minutes} мин · {t.steps.length} шагов
                  {completed[t.id] > 0 && ` · пройден ×${completed[t.id]} 💜`}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    )
  }

  if (finished) {
    return (
      <div className="exercise">
        <h1>{training.icon} Готово!</h1>
        <p className="subtitle">{training.finish}</p>
        <button className="action-btn" onClick={() => open(training.id)}>
          Пройти ещё раз
        </button>
        <button className="link-btn" onClick={() => setActiveId(null)}>
          ← Ко всем тренингам
        </button>
      </div>
    )
  }

  const step = training.steps[stepIndex]

  return (
    <div className="exercise">
      <h1>{training.icon} {training.title}</h1>
      <div className="panel">
        <div className="panel-label">Шаг {stepIndex + 1} из {training.steps.length}</div>
        <h2 className="panel-title">{step.title}</h2>
        <p className="panel-text">{step.text}</p>
        <div className="dots">
          {training.steps.map((_, i) => (
            <span key={i} className={`dot ${i < stepIndex ? 'done' : ''}`} />
          ))}
        </div>
        <button className="action-btn" onClick={next}>
          {stepIndex + 1 < training.steps.length ? 'Дальше' : 'Завершить'}
        </button>
      </div>
      <button className="link-btn" onClick={() => setActiveId(null)}>
        ← Ко всем тренингам
      </button>
    </div>
  )
}
