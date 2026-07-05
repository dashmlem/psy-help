import { useEffect, useState } from 'react'

const CATEGORIES = [
  {
    id: 'body',
    label: 'Тело',
    icon: '🫶',
    tips: [
      'Раз в час — 30 секунд потянуться и расправить плечи. Тревога любит сжатое тело.',
      'Тёплый душ или ванна вечером снижают уровень кортизола — гормона стресса.',
      'Прогулка 20 минут в день работает на настроение сравнимо с мягкими антидепрессантами.',
      'Проверяйте челюсть: если она сжата — сделайте выдох и отпустите. Это одна из главных «кладовых» напряжения.',
      'Холодная вода на запястья или лицо — быстрый способ «перезагрузить» нервную систему в остром моменте.',
    ],
  },
  {
    id: 'mind',
    label: 'Мысли',
    icon: '💭',
    tips: [
      'Тревожная мысль — не факт. Попробуйте начать её со слов «у меня есть мысль, что…» — и почувствуйте разницу.',
      'Назначьте «время для беспокойства»: 15 минут в день, когда можно волноваться сколько угодно. Вне этого окна — «записал и отложил».',
      'Спросите себя: «Будет ли это важно через год?» Чаще всего — нет, и мозгу становится легче.',
      'Ведите список «я справился(ась)»: маленькие победы, которые тревога пытается обесценить.',
      'Если мысль крутится по кругу — выпишите её на бумагу. Записанная мысль перестаёт требовать повторения.',
    ],
  },
  {
    id: 'sleep',
    label: 'Сон',
    icon: '🌙',
    tips: [
      'Вставайте примерно в одно время каждый день — это главный якорь здорового сна.',
      'За час до сна — тёплый свет и никаких новостей. Лента подождёт, нервная система — нет.',
      'Спальня: прохладно, темно, тихо. 18–20 °C — идеальная температура для засыпания.',
      'Не спится 20 минут? Встаньте и поделайте что-то скучное в полумраке, пока не потянет в сон.',
      'Кофеин живёт в организме 6–8 часов. Последняя чашка — лучше до 14:00.',
    ],
  },
  {
    id: 'rhythm',
    label: 'Ритм дня',
    icon: '🌿',
    tips: [
      'Планируйте паузы так же, как дела. 5 минут тишины между задачами — это не потерянное время, а топливо.',
      'Ешьте регулярно: падение сахара в крови тело легко путает с тревогой.',
      'Одно приятное дело в день — обязательно. Маленькое: чай у окна, любимая песня, десять минут с книгой.',
      'Учитесь говорить «мне нужно подумать» вместо мгновенного «да». Это законная пауза, а не невежливость.',
      'После насыщенного общения закладывайте время на восстановление — особенно если вы чувствительный человек.',
    ],
  },
  {
    id: 'digital',
    label: 'Цифровая гигиена',
    icon: '📵',
    tips: [
      'Утро без телефона хотя бы 20 минут — и день начинается с вас, а не с чужих новостей.',
      'Отключите уведомления у всего, что не требует мгновенного ответа. Почти ничего его не требует.',
      'Новости — 1–2 раза в день в выбранное время, а не фоном весь день.',
      'Отпишитесь от аккаунтов, после которых вам тревожно или «я хуже всех». Лента должна питать, а не истощать.',
      'Перед сном телефон — на зарядку в другой конец комнаты. Будильник переживёт разлуку.',
    ],
  },
]

const ALL_TIPS = CATEGORIES.flatMap((c) => c.tips.map((t) => ({ text: t, icon: c.icon })))

function dayOfYear() {
  const now = new Date()
  const start = new Date(now.getFullYear(), 0, 0)
  return Math.floor((now - start) / 86400000)
}

const FAV_KEY = 'favorite-tips'

export default function Tips() {
  const [categoryId, setCategoryId] = useState(CATEGORIES[0].id)
  const [randomTip, setRandomTip] = useState(null)
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(FAV_KEY)) ?? []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(FAV_KEY, JSON.stringify(favorites))
  }, [favorites])

  const daily = ALL_TIPS[dayOfYear() % ALL_TIPS.length]
  const shown = randomTip ?? daily

  const rollRandom = () => {
    const others = ALL_TIPS.filter((t) => t.text !== shown.text)
    setRandomTip(others[Math.floor(Math.random() * others.length)])
  }

  const isFavorite = (text) => favorites.includes(text)

  const toggleFavorite = (text) => {
    setFavorites(
      isFavorite(text)
        ? favorites.filter((f) => f !== text)
        : [...favorites, text],
    )
  }

  const category = CATEGORIES.find((c) => c.id === categoryId)
  const shownTips =
    categoryId === 'fav'
      ? ALL_TIPS.filter((t) => favorites.includes(t.text))
      : category.tips.map((text) => ({ text, icon: category.icon }))

  return (
    <div className="exercise">
      <h1>Рекомендации</h1>
      <p className="subtitle">
        Маленькие, но рабочие привычки для спокойной жизни. Не нужно внедрять
        все сразу — выберите одну и попробуйте неделю. Понравившиеся советы
        отмечайте сердечком 💜 — они соберутся в «Избранном».
      </p>

      <div className="tip-daily">
        <div className="tip-daily-head">
          <span className="panel-label">
            {randomTip ? '🎲 Случайный совет' : '💜 Совет дня'}
          </span>
          <button
            className="tip-fav"
            onClick={() => toggleFavorite(shown.text)}
            title={isFavorite(shown.text) ? 'Убрать из избранного' : 'В избранное'}
            aria-label={isFavorite(shown.text) ? 'Убрать из избранного' : 'Добавить в избранное'}
          >
            {isFavorite(shown.text) ? '💜' : '🤍'}
          </button>
        </div>
        <p className="tip-daily-text">{shown.icon} {shown.text}</p>
        <button className="chip-btn tip-roll" onClick={rollRandom}>
          🎲 Ещё совет
        </button>
      </div>

      <div className="chip-row">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            className={`chip-btn ${c.id === categoryId ? 'active' : ''}`}
            onClick={() => setCategoryId(c.id)}
          >
            {c.icon} {c.label}
          </button>
        ))}
        {favorites.length > 0 && (
          <button
            className={`chip-btn ${categoryId === 'fav' ? 'active' : ''}`}
            onClick={() => setCategoryId('fav')}
          >
            💜 Избранное ({favorites.length})
          </button>
        )}
      </div>

      {shownTips.length === 0 ? (
        <p className="hint">Здесь пока пусто — отмечайте советы сердечком.</p>
      ) : (
        <ul className="tip-list">
          {shownTips.map((t, i) => (
            <li key={t.text} className="tip-item">
              <span className="tip-num">{i + 1}</span>
              <span className="tip-text">
                {categoryId === 'fav' && `${t.icon} `}
                {t.text}
              </span>
              <button
                className="tip-fav"
                onClick={() => toggleFavorite(t.text)}
                title={isFavorite(t.text) ? 'Убрать из избранного' : 'В избранное'}
                aria-label={isFavorite(t.text) ? 'Убрать из избранного' : 'Добавить в избранное'}
              >
                {isFavorite(t.text) ? '💜' : '🤍'}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
