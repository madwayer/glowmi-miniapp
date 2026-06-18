const ACHIEVEMENTS = [
  // --- Первые шаги ---
  { key: "first_pet",      icon: "🐣", name_ru: "Первый друг",       name_en: "First Friend",      desc_ru: "Завёл первого питомца",              desc_en: "Got your first pet" },
  { key: "first_feed",     icon: "🍖", name_ru: "Первый обед",        name_en: "First Meal",         desc_ru: "Покормил питомца впервые",           desc_en: "Fed your pet for the first time" },
  { key: "first_play",     icon: "🎮", name_ru: "Первая игра",        name_en: "First Play",         desc_ru: "Поиграл с питомцем впервые",         desc_en: "Played with your pet for the first time" },
  { key: "first_buy",      icon: "🛒", name_ru: "Первая покупка",     name_en: "First Purchase",     desc_ru: "Купил что-то в магазине",            desc_en: "Made your first purchase" },

  // --- Уход ---
  { key: "fed_10",         icon: "🥗", name_ru: "Заботливый",         name_en: "Caring",             desc_ru: "Покормил питомца 10 раз",            desc_en: "Fed your pet 10 times" },
  { key: "fed_50",         icon: "🍱", name_ru: "Повар",              name_en: "Chef",               desc_ru: "Покормил питомца 50 раз",            desc_en: "Fed your pet 50 times" },
  { key: "fed_100",        icon: "👨‍🍳", name_ru: "Шеф-повар",          name_en: "Master Chef",        desc_ru: "Покормил питомца 100 раз",           desc_en: "Fed your pet 100 times" },
  { key: "played_10",      icon: "🎯", name_ru: "Игривый",            name_en: "Playful",            desc_ru: "Поиграл с питомцем 10 раз",          desc_en: "Played with pet 10 times" },
  { key: "played_50",      icon: "🎪", name_ru: "Аниматор",           name_en: "Entertainer",        desc_ru: "Поиграл с питомцем 50 раз",          desc_en: "Played with pet 50 times" },
  { key: "max_hunger",     icon: "😋", name_ru: "Сытый и довольный",  name_en: "Well Fed",           desc_ru: "Довёл голод до 100",                 desc_en: "Maxed out hunger stat" },
  { key: "max_happiness",  icon: "😄", name_ru: "Счастливчик",        name_en: "Bliss",              desc_ru: "Довёл настроение до 100",            desc_en: "Maxed out happiness stat" },

  // --- Выживание ---
  { key: "survive_7",      icon: "📅", name_ru: "Неделя вместе",      name_en: "One Week",           desc_ru: "Питомец прожил 7 дней",              desc_en: "Pet survived 7 days" },
  { key: "survive_30",     icon: "🗓️", name_ru: "Месяц вместе",       name_en: "One Month",          desc_ru: "Питомец прожил 30 дней",             desc_en: "Pet survived 30 days" },
  { key: "survive_90",     icon: "🏆", name_ru: "Ветеран",            name_en: "Veteran",            desc_ru: "Питомец прожил 90 дней",             desc_en: "Pet survived 90 days" },
  { key: "survive_365",    icon: "👑", name_ru: "Легенда",            name_en: "Legend",             desc_ru: "Питомец прожил целый год",           desc_en: "Pet survived a full year" },
  { key: "back_from_dead", icon: "💊", name_ru: "Воскрешение",        name_en: "Back From Dead",     desc_ru: "Воскресил питомца",                  desc_en: "Revived your pet" },
  { key: "close_call",     icon: "😰", name_ru: "На волоске",         name_en: "Close Call",         desc_ru: "Спас питомца с Health < 10",         desc_en: "Saved pet from below 10 health" },

  // --- Уровни ---
  { key: "level_3",        icon: "⭐", name_ru: "Растёт!",            name_en: "Growing Up",         desc_ru: "Питомец достиг 3 уровня",            desc_en: "Pet reached level 3" },
  { key: "level_5",        icon: "🌟", name_ru: "Середнячок",         name_en: "Halfway",            desc_ru: "Питомец достиг 5 уровня",            desc_en: "Pet reached level 5" },
  { key: "level_10",       icon: "💫", name_ru: "Максимум!",          name_en: "Max Level",          desc_ru: "Питомец достиг максимального уровня","desc_en": "Pet reached max level" },

  // --- Редкости ---
  { key: "got_rare",       icon: "💙", name_ru: "Редкий улов",        name_en: "Rare Find",          desc_ru: "Получил редкого питомца",            desc_en: "Got a Rare pet" },
  { key: "got_epic",       icon: "💜", name_ru: "Эпический момент",   name_en: "Epic Moment",        desc_ru: "Получил эпического питомца",         desc_en: "Got an Epic pet" },
  { key: "got_legendary",  icon: "🏅", name_ru: "Легенда в кармане", name_en: "Legendary Find",     desc_ru: "Получил легендарного питомца",       desc_en: "Got a Legendary pet" },
  { key: "got_mythic",     icon: "🔴", name_ru: "МИФИЧЕСКИЙ!",        name_en: "MYTHIC!",            desc_ru: "Получил мифического питомца",        desc_en: "Got a Mythic pet",             secret: true },

  // --- Коллекция ---
  { key: "packs_3",        icon: "📦", name_ru: "Коллекционер",       name_en: "Collector",          desc_ru: "Открыл 3 пака",                      desc_en: "Opened 3 packs" },
  { key: "packs_10",       icon: "🗃️", name_ru: "Охотник за паками", name_en: "Pack Hunter",        desc_ru: "Открыл 10 паков",                    desc_en: "Opened 10 packs" },
  { key: "packs_50",       icon: "🏭", name_ru: "Фабрика питомцев",  name_en: "Pet Factory",        desc_ru: "Открыл 50 паков",                    desc_en: "Opened 50 packs" },

  // --- Социальные ---
  { key: "first_referral", icon: "👥", name_ru: "Вербовщик",          name_en: "Recruiter",          desc_ru: "Пригласил первого друга",            desc_en: "Invited your first friend" },
  { key: "referrals_5",    icon: "🌐", name_ru: "Амбассадор",         name_en: "Ambassador",         desc_ru: "Пригласил 5 друзей",                 desc_en: "Invited 5 friends" },
  { key: "shared_card",    icon: "📤", name_ru: "Звезда TikTok",      name_en: "TikTok Star",        desc_ru: "Поделился карточкой питомца",         desc_en: "Shared your pet card" },

  // --- Секретные ---
  { key: "night_owl",      icon: "🦉", name_ru: "Ночная сова",        name_en: "Night Owl",          desc_ru: "Зашёл в бот между 2 и 5 ночи",       desc_en: "Opened app between 2-5am",     secret: true },
  { key: "speed_feeder",   icon: "⚡", name_ru: "Молния",             name_en: "Lightning",          desc_ru: "Покормил питомца за 10 сек после входа","desc_en": "Fed pet within 10s",       secret: true },
  { key: "rich",           icon: "💰", name_ru: "Богач",              name_en: "Rich",               desc_ru: "Накопил 1000 Glows",                 desc_en: "Accumulated 1000 Glows",       secret: true },
  { key: "all_species",    icon: "🌍", name_ru: "Ноев ковчег",        name_en: "Noah's Ark",         desc_ru: "Имел всех 5 видов питомцев",         desc_en: "Had all 5 species",            secret: true },
];

function getAchievementName(ach) {
  return LANG === "ru" ? ach.name_ru : ach.name_en;
}

function getAchievementDesc(ach) {
  return LANG === "ru" ? ach.desc_ru : ach.desc_en;
}
