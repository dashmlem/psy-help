import { useState } from 'react'

const SCALE_FREQ = [
  { label: 'Совсем нет', value: 0 },
  { label: 'Несколько дней', value: 1 },
  { label: 'Больше половины дней', value: 2 },
  { label: 'Почти каждый день', value: 3 },
]

const YES_NO = [
  { label: 'Да', value: 1 },
  { label: 'Нет', value: 0 },
]

const NOW_SCALE = [
  { label: 'Нет', value: 0 },
  { label: 'Немного', value: 1 },
  { label: 'Сильно', value: 2 },
]

const TESTS = [
  {
    id: 'gad7',
    title: 'Шкала тревоги ГТР-7',
    icon: '🌡️',
    desc: 'Известный скрининговый опросник. Как часто за последние 2 недели вас беспокоило следующее? 7 вопросов, около 2 минут.',
    options: SCALE_FREQ,
    max: 21,
    questions: [
      'Чувство нервозности, тревоги или взвинченности',
      'Невозможность прекратить или контролировать беспокойство',
      'Слишком сильное беспокойство по разным поводам',
      'Трудно расслабиться',
      'Настолько неусидчивы, что трудно оставаться на месте',
      'Лёгкая раздражительность или вспыльчивость',
      'Ощущение страха, будто может случиться что-то ужасное',
    ],
    interpret(score) {
      if (score <= 4)
        return {
          title: 'Минимальный уровень тревоги',
          text: 'Похоже, сейчас тревога почти не мешает вам жить. Практики из этого приложения помогут поддерживать это состояние — как мягкая профилактика.',
        }
      if (score <= 9)
        return {
          title: 'Лёгкая тревожность',
          text: 'Тревога иногда даёт о себе знать, и это очень по-человечески. Регулярное дыхание, заземление и дневник благодарности могут заметно помочь.',
        }
      if (score <= 14)
        return {
          title: 'Умеренная тревожность',
          text: 'Тревога, похоже, отнимает у вас заметные силы. Будьте к себе особенно бережны. Кроме практик самопомощи, подумайте о разговоре с психологом — это забота о себе, а не слабость.',
        }
      return {
        title: 'Выраженная тревожность',
        text: 'Судя по ответам, вам сейчас непросто, и вы заслуживаете поддержки. Пожалуйста, подумайте об обращении к психологу или врачу-психотерапевту — с тревогой такого уровня очень хорошо умеют работать, и становится легче.',
      }
    },
  },
  {
    id: 'hsp',
    title: 'Насколько вы чувствительны?',
    icon: '🌸',
    desc: 'Мини-опросник по мотивам работ Элейн Эйрон о высокочувствительных людях. 10 вопросов «да / нет».',
    options: YES_NO,
    max: 10,
    questions: [
      'Громкие звуки, яркий свет или сильные запахи быстро меня утомляют',
      'Я глубоко переживаю искусство: музыка или фильм могут тронуть до слёз',
      'Мне нужно время в одиночестве, чтобы восстановиться после насыщенного дня',
      'Я замечаю тонкости, которые другие часто пропускают',
      'Когда вокруг происходит много всего сразу, мне становится тяжело',
      'Чужое настроение сильно влияет на моё состояние',
      'Я стараюсь избегать жестоких сцен в фильмах и новостях',
      'Голод или недосып сильно выбивают меня из колеи',
      'Когда за мной наблюдают, мне труднее делать даже привычные вещи',
      'В детстве меня называли стеснительным(ой) или «слишком чувствительным(ой)»',
    ],
    interpret(score) {
      if (score <= 3)
        return {
          title: 'Умеренная чувствительность',
          text: 'Похоже, ваша нервная система довольно устойчива к внешним раздражителям. При этом бережное отношение к себе полезно каждому.',
        }
      if (score <= 6)
        return {
          title: 'Заметная чувствительность',
          text: 'Вы тонко чувствуете мир — и это даёт вам глубину и эмпатию. Помните о своих «батарейках»: тишина, паузы и отдых для вас не роскошь, а необходимость.',
        }
      return {
        title: 'Высокая чувствительность',
        text: 'Скорее всего, вы — высокочувствительный человек (ВЧЛ). Это не диагноз и не недостаток, а особенность нервной системы примерно у 15–20% людей. Ваша глубина — дар, если беречь себя: дозировать впечатления, планировать тишину и не требовать от себя «быть как все». Загляните в статью о ВЧЛ в разделе «Статьи». 🌸',
      }
    },
  },
  {
    id: 'now',
    title: 'Что мне сейчас поможет?',
    icon: '🧭',
    desc: 'Пять быстрых вопросов о текущем моменте — и подсказка, какая практика из приложения подойдёт прямо сейчас.',
    options: NOW_SCALE,
    max: 10,
    questions: [
      'Сердце колотится, дыхание частое или поверхностное?',
      'Мысли скачут, трудно сосредоточиться на чём-то одном?',
      'В теле есть зажимы — плечи, челюсть, живот?',
      'Хочется спрятаться от всего и всех?',
      'Вы ругаете или вините себя прямо сейчас?',
    ],
    interpret(score) {
      if (score <= 2)
        return {
          title: 'Вы в довольно ровном состоянии',
          text: 'Отличный момент для «профилактики»: пара минут дыхательной спирали, запись в дневник благодарности или просто спокойные анимации в разделе «Покой».',
        }
      if (score <= 5)
        return {
          title: 'Есть лёгкое напряжение',
          text: 'Попробуйте начать с раздела «Дыхание» — 5–6 циклов, а затем «Релаксация», чтобы отпустить зажимы в теле. Если мысли скачут — техника заземления 5-4-3-2-1 мягко вернёт вас в настоящий момент.',
        }
      return {
        title: 'Похоже, сейчас непросто',
        text: 'Обнимаю вас словами. Начните с тренинга «SOS при сильной тревоге» в разделе «Тренинги» — он проведёт вас за руку. Потом — медленное дыхание и «Доброта к себе». Волна обязательно спадёт.',
      }
    },
  },
]

export default function Tests() {
  const [activeId, setActiveId] = useState(null)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)

  const test = TESTS.find((t) => t.id === activeId)

  const open = (id) => {
    setActiveId(id)
    setQuestionIndex(0)
    setScore(0)
    setDone(false)
  }

  const answer = (value) => {
    const total = score + value
    if (questionIndex + 1 < test.questions.length) {
      setScore(total)
      setQuestionIndex(questionIndex + 1)
    } else {
      setScore(total)
      setDone(true)
    }
  }

  if (!test) {
    return (
      <div className="exercise">
        <h1>Тесты</h1>
        <p className="subtitle">
          Небольшие опросники, чтобы лучше понять себя. Отвечайте честно — здесь
          нет «правильных» ответов, а результаты никуда не отправляются.
        </p>
        <div className="list-stack">
          {TESTS.map((t) => (
            <button key={t.id} className="pick-card" onClick={() => open(t.id)}>
              <span className="pick-icon">{t.icon}</span>
              <span className="pick-body">
                <span className="pick-title">{t.title}</span>
                <span className="pick-desc">{t.desc}</span>
              </span>
            </button>
          ))}
        </div>
        <p className="hint">
          ⚠️ Тесты носят ознакомительный характер и не заменяют консультацию
          специалиста.
        </p>
      </div>
    )
  }

  if (done) {
    const result = test.interpret(score)
    return (
      <div className="exercise">
        <h1>{test.icon} Результат</h1>
        <div className="panel">
          <div className="panel-label">
            {score} из {test.max} баллов
          </div>
          <h2 className="panel-title">{result.title}</h2>
          <p className="panel-text">{result.text}</p>
        </div>
        <p className="hint">
          Это не диагноз, а лишь ориентир. Точную картину может дать только
          специалист.
        </p>
        <button className="action-btn" onClick={() => open(test.id)}>
          Пройти заново
        </button>
        <button className="link-btn" onClick={() => setActiveId(null)}>
          ← Ко всем тестам
        </button>
      </div>
    )
  }

  return (
    <div className="exercise">
      <h1>{test.icon} {test.title}</h1>
      <div className="panel">
        <div className="panel-label">
          Вопрос {questionIndex + 1} из {test.questions.length}
        </div>
        <p className="panel-title quiz-question">{test.questions[questionIndex]}</p>
        <div className="quiz-options">
          {test.options.map((o) => (
            <button key={o.label} className="quiz-option" onClick={() => answer(o.value)}>
              {o.label}
            </button>
          ))}
        </div>
      </div>
      <div className="relax-bar quiz-bar">
        <div
          className="relax-bar-fill"
          style={{ width: `${(questionIndex / test.questions.length) * 100}%` }}
        />
      </div>
      <button className="link-btn" onClick={() => setActiveId(null)}>
        ← Ко всем тестам
      </button>
    </div>
  )
}
