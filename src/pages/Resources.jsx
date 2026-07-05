const GROUPS = [
  {
    id: 'help',
    title: '☎️ Бесплатная помощь',
    note: 'Если тяжело прямо сейчас — можно просто позвонить и поговорить. Это анонимно.',
    items: [
      {
        title: 'Телефон доверия МЧС России',
        desc: '+7 (495) 989-50-50 — круглосуточная экстренная психологическая помощь.',
        href: 'tel:+74959895050',
        linkLabel: 'Позвонить',
      },
      {
        title: 'Детский телефон доверия',
        desc: '8-800-2000-122 — бесплатно и анонимно для детей, подростков и родителей.',
        href: 'tel:88002000122',
        linkLabel: 'Позвонить',
      },
      {
        title: 'ВОЗ: психическое здоровье',
        desc: 'Проверенная информация о тревожных расстройствах от Всемирной организации здравоохранения.',
        href: 'https://www.who.int/ru/news-room/fact-sheets/detail/anxiety-disorders',
        linkLabel: 'Открыть сайт',
      },
    ],
  },
  {
    id: 'books',
    title: '📚 Книги',
    note: 'Проверенные временем книги о тревоге и чувствительности.',
    items: [
      {
        title: 'Элейн Эйрон — «Сверхчувствительная натура»',
        desc: 'Главная книга о высокочувствительных людях: как жить в мире, который порой звучит слишком громко.',
      },
      {
        title: 'Роберт Лихи — «Свобода от тревоги»',
        desc: 'Практичный разбор разных видов тревоги от одного из ведущих когнитивных терапевтов.',
      },
      {
        title: 'Дэвид Бернс — «Терапия беспокойства»',
        desc: 'Классика самопомощи на основе КПТ: десятки техник работы с тревожными мыслями.',
      },
      {
        title: 'Ольга Примаченко — «К себе нежно»',
        desc: 'Тёплая книга о бережном отношении к себе — без давления и «стань лучшей версией».',
      },
    ],
  },
  {
    id: 'apps',
    title: '📱 Приложения для медитации',
    note: 'Если захочется добавить к практикам голосовые медитации.',
    items: [
      {
        title: 'Insight Timer',
        desc: 'Огромная бесплатная библиотека медитаций, есть практики на русском.',
        href: 'https://insighttimer.com',
        linkLabel: 'Открыть сайт',
      },
      {
        title: 'Meditopia',
        desc: 'Медитации и сказки для сна, полностью на русском языке.',
        href: 'https://meditopia.com/ru',
        linkLabel: 'Открыть сайт',
      },
      {
        title: 'Calm',
        desc: 'Одно из самых известных приложений: медитации, дыхание, звуки природы.',
        href: 'https://www.calm.com',
        linkLabel: 'Открыть сайт',
      },
    ],
  },
  {
    id: 'therapy',
    title: '🤝 Найти специалиста',
    note: 'Психолог — это забота о себе, как стоматолог для зубов.',
    items: [
      {
        title: 'B17',
        desc: 'Крупный каталог психологов с отзывами, статьями и возможностью задать вопрос.',
        href: 'https://www.b17.ru',
        linkLabel: 'Открыть сайт',
      },
      {
        title: 'Ясно',
        desc: 'Онлайн-сервис подбора психотерапевтов: анкета подбирает специалиста под ваш запрос.',
        href: 'https://yasno.live',
        linkLabel: 'Открыть сайт',
      },
    ],
  },
]

export default function Resources() {
  return (
    <div className="exercise">
      <h1>Ресурсы</h1>
      <p className="subtitle">
        Проверенные книги, приложения и места, где можно получить поддержку —
        когда хочется чего-то большего, чем упражнения.
      </p>

      {GROUPS.map((g) => (
        <section key={g.id} className="resource-group">
          <h2>{g.title}</h2>
          <p className="hint">{g.note}</p>
          <div className="list-stack">
            {g.items.map((item) => (
              <div key={item.title} className="resource-card">
                <div className="pick-title">{item.title}</div>
                <div className="pick-desc">{item.desc}</div>
                {item.href && (
                  <a
                    className="resource-link"
                    href={item.href}
                    target={item.href.startsWith('tel:') ? undefined : '_blank'}
                    rel="noreferrer"
                  >
                    {item.linkLabel} →
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      ))}

      <p className="hint">
        💜 Если появляются мысли о причинении себе вреда — пожалуйста, позвоните
        по одному из номеров выше. Вы не одни.
      </p>
    </div>
  )
}
