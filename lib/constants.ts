export const WEDDING_DATE = new Date("2026-06-27T12:05:00+03:00")

export const COUPLE = {
  groom: "Игорь",
  bride: "Любовь",
  monogram: "И & Л",
  groomGenitive: "Игоря",
  brideGenitive: "Любови"
}

export const CEREMONY = {
  name: "Дворец Бракосочетания",
  address: "ул. Юных Ленинцев, д. 35, корп. 1, Москва",
  time: "12:05",
  coords: { lat: 55.682, lng: 37.753 },
  yandexMapsUrl: "https://yandex.ru/maps/?pt=37.753,55.682&z=16&l=map"
}

export const BANQUET = {
  name: "Ресторан",
  address: "Адрес ресторана (уточняется)",
  time: "14:00",
  coords: { lat: 55.682, lng: 37.753 },
  yandexMapsUrl: "https://yandex.ru/maps/?pt=37.753,55.682&z=16&l=map"
}

export const TIMELINE_EVENTS = [
  {
    time: "12:05",
    title: "Торжественная церемония бракосочетания",
    description: "Дворец Бракосочетания, ул. Юных Ленинцев, 35к1",
    icon: "Landmark" as const
  },
  {
    time: "14:00",
    title: "Начало банкета",
    description: "Ресторан (уточняется)",
    icon: "Wine" as const
  },
  {
    time: "16:00",
    title: "Развлекательная программа",
    description: "Конкурсы, танцы и сюрпризы",
    icon: "PartyPopper" as const
  },
  {
    time: "18:00",
    title: "Свадебный торт",
    description: "Самый сладкий момент вечера",
    icon: "Cake" as const
  },
  {
    time: "20:00",
    title: "Завершение вечера",
    description: "Финальный танец и прощание",
    icon: "Sparkles" as const
  }
]

export const DIETARY_OPTIONS = [
  "Без ограничений",
  "Вегетарианское",
  "Без лактозы",
  "Без глютена",
  "Халяль",
  "Другое"
]

export const ALCOHOL_OPTIONS = [
  "Ром",
  "Виски",
  "Водка",
  "Вино белое",
  "Вино красное",
  "Шампанское",
  "Без алкоголя"
]

export const TELEGRAM_CHAT_URL = "https://t.me/+skPSyWjizG9kMTU6"
