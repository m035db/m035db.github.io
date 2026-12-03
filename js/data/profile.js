/* ===== Основные данные профиля. Меняйте тексты здесь — сайт обновится сам. ===== */
window.PROFILE = {
  first: "Saidabror",
  last: "Tolibov",
  monogram: "S",
  handle: "saidabror_xon",              /* ник в шапке постов раздела «Цитаты» */
  role: "Моя дорога. Моя история.",
  tagline: "Свои правила, любимая музыка и дороги без лишних планов. Это только начало.",
  status: "60 M 035 DB",
  city: "Москва, Россия",
  portrait: "https://picsum.photos/seed/portrait-lev/800/1000",
  
  contact: {
    title: "Давайте познакомимся",
    text: "Я рад новым людям, неожиданным проектам и хорошему разговору за чашкой кофе. Позвоните или напишите — отвечу лично.",
    phone: "+7 (900) 123-45-67",       /* как показывать на сайте */
    phoneHref: "+79001234567",         /* для ссылки tel: — только цифры и + */
    email: "hello@example.com"
  },

  about: [
    "Я снимаю, пишу и много путешествую. Для меня лучшие истории начинаются там, где нет плана, но есть любопытство.",
    "Последние годы живу между Москвой и дорогой: ищу места с хорошим светом, людей с интересными судьбами и поводы остановиться.",
    "Этот сайт — моя личная коллекция: друзья, цитаты и заметки, которыми не стыдно делиться."
  ],
  facts: [
    { k: "Родился",   v: "1992, Казань" },
    { k: "Живу",      v: "Москва" },
    { k: "Занимаюсь", v: "Фотография, тексты, кофе" },
    { k: "Языки",     v: "Русский, English, Español" }
  ],
  stats: [
    { n: "12", l: "лет с камерой" },
    { n: "34", l: "страны" },
    { n: "8",  l: "выставок" }
  ],

  /* id совпадает с id секции. icon: home | user | users | quote | book | phone */
  nav: [
    { id: "home",    label: "Главная",  icon: "home" },
    { id: "about",   label: "Обо мне",  icon: "user" },
    { id: "friends", label: "Друзья",   icon: "users" },
    { id: "quotes",  label: "Цитаты",   icon: "quote" },
    { id: "blog",    label: "Блог",     icon: "book" },
    { id: "contact", label: "Контакты", icon: "phone" }
  ],
  /* icon: telegram | instagram | mail */
  socials: [
    { name: "Telegram",  icon: "telegram",  url: "https://t.me/alex_levin" },
    { name: "Instagram", icon: "instagram", url: "https://instagram.com/alex.levin" },
    { name: "Почта",     icon: "mail",      url: "mailto:hello@example.com" }
  ]
};
