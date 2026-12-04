// Единый источник текстов и ссылок сайта.
// TODO-ссылки — заглушки, их нужно заменить на реальные.

// Где я сейчас. При переезде поменяй три вещи (подробно — в README, «Сменить город»):
//   1) `location` в обоих языках ниже — подпись над часами;
//   2) lat и lon — широта и долгота города: точка на глобусе;
//   3) tz — часовой пояс из базы IANA, например "Europe/Moscow": часы и разница во времени.
window.LOCATION = { lat: 18.79, lon: 98.985, tz: "Asia/Bangkok" };

window.LINKS = {
  instagram: "https://instagram.com/fill_the_vxid",
  telegram: "https://t.me/alex4bunny",
  whatsapp: "https://wa.me/qr/UCGMXPDEQYG5J1", // QR-ссылка: номер на странице не виден, сбрасывается в WhatsApp → QR-код
  soundcloud: "https://soundcloud.com/fill_the_vxid",
  spotify: "https://open.spotify.com/user/alex4ex",
  linkedin: "https://www.linkedin.com/in/alexander-chebannyy/",
  music: "https://band.link/fill_the_vxid",
  podcast: "https://4bunny.mave.digital/",
  guides: "https://alexchebanny.notion.site/e4ff4e32846540d7bce1c92b06f83acc?v=ac2d338086124e988a4bf5c15da4e70b",
};

window.CONTENT = {
  ru: {
    name: "Саша Чебанный",
    first: "Саша",
    last: "Чебанный",
    role: "Дата-инженер в Aviasales, саунд-дизайнер",
    bio: "Цифровой кочевник, меломан, исследователь и романтик.",
    location: "Чиангмай, Таиланд",
    tz_yours: "У тебя {time}",
    tz_diff: "У меня {h}",
    tz_hours: { one: "час", few: "часа", many: "часов", other: "часа" },
    tz_same: "У нас одно время",
    collab_title: "Открыт к коллаборациям",
    collab_1: "Data, ML, алгоритмические и\u00A0вайб-проекты",
    collab_2: "Электронная музыка",
    collab_3: "Подкаст",
    links_title: "Ссылки",
    music: "Моя музыка",
    podcast: "Подкаст",
    playlists: "Плейлисты",
    guides: "Гиды по городам",
    my_flights: "Недавние перелёты",
    places: "Страны",
  },
  en: {
    name: "Sasha Chebannyy",
    first: "Sasha",
    last: "Chebannyy",
    role: "Data engineer at Aviasales, sound designer",
    bio: "Digital nomad, music lover, explorer and romantic.",
    location: "Chiang Mai, Thailand",
    tz_yours: "Yours {time}",
    tz_diff: "I'm {h}",
    tz_hours: { one: "hour", other: "hours" },
    tz_same: "Same time as you",
    collab_title: "Open to collaborate on",
    collab_1: "Data, ML, algorithmic & vibe projects",
    collab_2: "Electronic music production",
    collab_3: "Podcast",
    links_title: "Links",
    music: "My music",
    podcast: "Podcast",
    playlists: "Playlists",
    guides: "City guides",
    my_flights: "Recent flights",
    places: "Countries",
  },
};
