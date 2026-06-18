const TRANSLATIONS = {
  ru: {
    // Nav
    nav_home: "Дом", nav_shop: "Магазин", nav_achievements: "Награды", nav_profile: "Профиль",

    // Pet actions
    feed: "🍖 Покормить", play: "🎮 Поиграть", share: "📤 Поделиться",
    feed_ok: "Покормлено! +30 сытости", play_ok: "Поиграли! +25 настроения",
    not_hungry: "Питомец не голодный", not_sad: "Питомец не грустит",

    // Pet status
    status_happy:   "Всё отлично! 😊",
    status_hungry:  "Питомец голодный! 🍖",
    status_sad:     "Питомец грустит 😢",
    status_sick:    "Питомец заболел! 🤒",
    status_dying:   "Питомец при смерти! ⚠️",
    status_dead:    "Питомец умер 💀",

    // Stats
    hunger: "Голод", happiness: "Настроение", health: "Здоровье",
    level: "Уровень", age_days: "дн.",

    // Rarities
    junk: "Мусор", common: "Обычный", rare: "Редкий",
    epic: "Эпический", legendary: "Легендарный", mythic: "Мифический",

    // Species
    rabbit: "Кролик", cat: "Кот", dog: "Собака", fox: "Лиса", frog: "Лягушка",

    // Shop
    shop_packs: "Паки", shop_food: "Еда", shop_items: "Предметы",
    buy: "Купить", no_glows: "Недостаточно Glows",
    bought_ok: "Куплено! ✅",

    pack_basic:      "Базовый пак",
    pack_basic_desc: "Шанс: Junk–Rare",
    pack_premium:    "Премиум пак",
    pack_premium_desc:"Шанс: Common–Epic",
    pack_legendary:  "Легендарный пак",
    pack_legendary_desc:"Шанс: Rare–Legendary",
    pack_mythic:     "Мифический пак",
    pack_mythic_desc: "Шанс получить Mythic!",

    food_apple:      "Яблоко",
    food_apple_desc: "+20 голода",
    food_cake:       "Тортик",
    food_cake_desc:  "+40 голода",
    food_feast:      "Пир",
    food_feast_desc: "+70 голода",
    item_ball:       "Мячик",
    item_ball_desc:  "+25 настроения",
    item_toy:        "Игрушка",
    item_toy_desc:   "+50 настроения",
    item_revive:     "Возрождение",
    item_revive_desc:"Воскресить питомца",

    // Achievements
    achievements: "Достижения",
    ach_locked: "Не разблокировано",

    // Profile
    profile: "Профиль", referral: "Реферальная ссылка",
    copy_link: "📋 Скопировать", copied: "Скопировано! ✅",
    days_with_pet: "Дней с питомцем",
    total_fed: "Раз покормлено",
    total_played: "Раз поиграно",
    pets_owned: "Питомцев всего",

    // Pack opening
    opening: "Открываем...",
    got_pet: "Вам достался:",
    open_another: "Открыть ещё",
    close: "Закрыть",

    // Dead
    revive: "💊 Воскресить (200 Glows)",
    cant_revive: "Нельзя воскресить — купи предмет в магазине",

    // Errors
    error: "Ошибка, попробуй снова",
    loading: "Загрузка...",
  },

  en: {
    nav_home: "Home", nav_shop: "Shop", nav_achievements: "Awards", nav_profile: "Profile",

    feed: "🍖 Feed", play: "🎮 Play", share: "📤 Share",
    feed_ok: "Fed! +30 hunger", play_ok: "Played! +25 happiness",
    not_hungry: "Pet is not hungry", not_sad: "Pet is not sad",

    status_happy:   "All good! 😊",
    status_hungry:  "Pet is hungry! 🍖",
    status_sad:     "Pet is sad 😢",
    status_sick:    "Pet is sick! 🤒",
    status_dying:   "Pet is dying! ⚠️",
    status_dead:    "Pet died 💀",

    hunger: "Hunger", happiness: "Happiness", health: "Health",
    level: "Level", age_days: "days",

    junk: "Junk", common: "Common", rare: "Rare",
    epic: "Epic", legendary: "Legendary", mythic: "Mythic",

    rabbit: "Rabbit", cat: "Cat", dog: "Dog", fox: "Fox", frog: "Frog",

    shop_packs: "Packs", shop_food: "Food", shop_items: "Items",
    buy: "Buy", no_glows: "Not enough Glows",
    bought_ok: "Purchased! ✅",

    pack_basic:       "Basic Pack",
    pack_basic_desc:  "Chance: Junk–Rare",
    pack_premium:     "Premium Pack",
    pack_premium_desc:"Chance: Common–Epic",
    pack_legendary:   "Legendary Pack",
    pack_legendary_desc:"Chance: Rare–Legendary",
    pack_mythic:      "Mythic Pack",
    pack_mythic_desc: "Chance to get Mythic!",

    food_apple:       "Apple",
    food_apple_desc:  "+20 hunger",
    food_cake:        "Cake",
    food_cake_desc:   "+40 hunger",
    food_feast:       "Feast",
    food_feast_desc:  "+70 hunger",
    item_ball:        "Ball",
    item_ball_desc:   "+25 happiness",
    item_toy:         "Toy",
    item_toy_desc:    "+50 happiness",
    item_revive:      "Revival",
    item_revive_desc: "Revive your pet",

    achievements: "Achievements",
    ach_locked: "Locked",

    profile: "Profile", referral: "Referral link",
    copy_link: "📋 Copy link", copied: "Copied! ✅",
    days_with_pet: "Days with pet",
    total_fed: "Times fed",
    total_played: "Times played",
    pets_owned: "Total pets",

    opening: "Opening...",
    got_pet: "You got:",
    open_another: "Open another",
    close: "Close",

    revive: "💊 Revive (200 Glows)",
    cant_revive: "Can't revive — buy a Revival item in the shop",

    error: "Error, please try again",
    loading: "Loading...",
  }
};

function detectLang() {
  const tgLang = window.Telegram?.WebApp?.initDataUnsafe?.user?.language_code || "en";
  return tgLang.startsWith("ru") ? "ru" : "en";
}

const LANG = detectLang();
function L(key, vars = {}) {
  let text = TRANSLATIONS[LANG]?.[key] || TRANSLATIONS.en?.[key] || key;
  Object.entries(vars).forEach(([k, v]) => { text = text.replace(`{${k}}`, v); });
  return text;
}

// Chat additions
const CHAT_I18N = {
  ru: {
    nav_chat: "Чат",
    chat_placeholder: "Напиши питомцу...",
    chat_send: "→",
    chat_limit: "Питомец устал сегодня 😴",
    chat_limit_sub: "Приходи завтра!",
    chat_hint: "Напиши что-нибудь своему питомцу",
    chat_you: "Ты",
  },
  en: {
    nav_chat: "Chat",
    chat_placeholder: "Write to your pet...",
    chat_send: "→",
    chat_limit: "Pet is tired today 😴",
    chat_limit_sub: "Come back tomorrow!",
    chat_hint: "Write something to your pet",
    chat_you: "You",
  }
};

// Extend L function with chat keys
const _L = L;
window.LC = (key) => CHAT_I18N[LANG]?.[key] || CHAT_I18N.en[key] || key;
