/** Навигация блога: порядок ≈ приоритет публикации для пользователя */
export const blogArticleNav = [
  { href: "/blog/oldschul-stili", label: "Олдскул тату" },
  { href: "/blog/anime-tattoo", label: "Аниме-тату" },
  { href: "/blog/tattoo-zony", label: "Зоны для тату" },
  { href: "/blog/uhod-po-sezonam", label: "Уход по сезонам" },
  { href: "/blog/tattoo-i-rabota", label: "Тату и работа" },
  { href: "/blog/nadpisi-tattoo", label: "Тату-надписи" },
  { href: "/blog/cover-up-ideas", label: "Идеи перекрытия" },
  { href: "/blog/first-tattoo-checklist", label: "Первая тату: чек-лист" },
  { href: "/blog/tattoo-and-sun", label: "Тату и солнце" },
  { href: "/blog/how-long-session", label: "Длительность сеанса" },
  { href: "/blog/pain", label: "Больно ли тату" },
  { href: "/blog/healing", label: "Сколько заживает" },
  { href: "/blog/care", label: "Уход после сеанса" },
  { href: "/blog/choice", label: "Выбор мастера" },
  { href: "/blog/style-choice", label: "Выбор стиля" },
  { href: "/blog/first-message", label: "Первое сообщение" },
  { href: "/blog/price", label: "Из чего цена" },
  { href: "/blog/alcohol", label: "Алкоголь перед тату" },
  { href: "/blog/preparation", label: "Подготовка к сеансу" },
  { href: "/blog/where-stavropol", label: "Где сделать тату" },
] as const;

export const blogSitemapPaths = blogArticleNav.map((x) => x.href);
