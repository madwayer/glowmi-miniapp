// =============================================
// GLOWMI — Main App Logic
// =============================================

const tg = window.Telegram.WebApp;
tg.ready();
tg.expand();

const API_URL = window.GLOWMI_API_URL || "";

// --- Constants ---
const SPECIES_EMOJI = { rabbit:"🐰", cat:"🐱", dog:"🐶", fox:"🦊", frog:"🐸" };

const RARITY_ORDER = ["junk","common","rare","epic","legendary","mythic"];

const SHOP_PACKS = [
  { id:"pack_basic",     emoji:"🥚", price:100,  rarity_class:"",          price_class:"" },
  { id:"pack_premium",   emoji:"💎", price:300,  rarity_class:"",          price_class:"" },
  { id:"pack_legendary", emoji:"🏅", price:800,  rarity_class:"legendary-item", price_class:"price-legendary" },
  { id:"pack_mythic",    emoji:"🔴", price:2500, rarity_class:"mythic-item",    price_class:"price-mythic",  tag:"hot" },
];

const SHOP_FOOD = [
  { id:"food_apple", emoji:"🍎", price:20 },
  { id:"food_cake",  emoji:"🎂", price:50 },
  { id:"food_feast", emoji:"🍗", price:120 },
];

const SHOP_ITEMS = [
  { id:"item_ball",   emoji:"⚽", price:30 },
  { id:"item_toy",    emoji:"🪀", price:80 },
  { id:"item_revive", emoji:"💊", price:200, tag:"new" },
];

// --- State ---
let state = {
  user: null,
  pet: null,
  achievements: [],
  loaded: false
};

// =============================================
// API
// =============================================

async function apiCall(endpoint, method = "GET", body = null) {
  const headers = {
    "Content-Type": "application/json",
    "X-Init-Data": tg.initData || ""
  };
  const opts = { method, headers };
  if (body) opts.body = JSON.stringify(body);

  try {
    const res = await fetch(`${API_URL}${endpoint}`, opts);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (e) {
    console.error("API error:", e);
    return null;
  }
}

async function loadState() {
  const data = await apiCall("/api/state");
  if (data) {
    state.user = data.user;
    state.pet  = data.pet;
    state.achievements = data.achievements || [];
    state.loaded = true;
  } else {
    // Dev-режим без бэкенда — мок данные
    state.user = {
      balance_glows: 150, balance_stars: 0,
      referral_code: "DEMO123"
    };
    state.pet = {
      name: "Флаффи", species: "cat", rarity: "epic",
      level: 3, experience: 30,
      hunger: 65, happiness: 40, health: 85,
      is_alive: true, age_days: 7, weight: 72,
      age_stage: "young",
      personality: { temperament: "ленивый философ" }
    };
    state.achievements = [];
    state.loaded = true;
  }
  return state;
}

// =============================================
// HELPERS
// =============================================

function showToast(msg, duration = 2500) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove("show"), duration);
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = String(str ?? "");
  return div.innerHTML;
}

function updateBalanceChips() {
  const glows = state.user?.balance_glows ?? "—";
  document.querySelectorAll(".balance-glows").forEach(el => el.textContent = `⚡ ${glows}`);
}

function getPetStatus(pet) {
  if (!pet?.is_alive)   return { key:"status_dead",   cls:"status-dead" };
  if (pet.health < 20)  return { key:"status_dying",  cls:"status-danger" };
  if (pet.health < 50)  return { key:"status_sick",   cls:"status-danger" };
  if (pet.hunger < 30)  return { key:"status_hungry", cls:"status-warning" };
  if (pet.happiness < 30) return { key:"status_sad",  cls:"status-warning" };
  return { key:"status_happy", cls:"status-ok" };
}

function rarityColor(rarity) {
  const map = { junk:"--junk", common:"--common", rare:"--rare", epic:"--epic", legendary:"--legendary", mythic:"--mythic" };
  return map[rarity] || "--common";
}


// =============================================
// ВЕС ПИТОМЦА
// =============================================

function getWeightStage(weight) {
  if (weight <= 20) return "skeleton";
  if (weight <= 35) return "thin";
  if (weight <= 65) return "normal";
  if (weight <= 80) return "chubby";
  return "balloon";
}

function getWeightEmoji(weight) {
  const map = { skeleton:"💀", thin:"😟", normal:"😊", chubby:"😄", balloon:"🫃" };
  return map[getWeightStage(weight)] || "😊";
}

function getWeightName(weight) {
  const ru = { skeleton:"скелетик", thin:"худышка", normal:"в форме", chubby:"пухлик", balloon:"колобок" };
  const en = { skeleton:"skeleton", thin:"skinny", normal:"fit", chubby:"chubby", balloon:"balloon" };
  const map = LANG === "ru" ? ru : en;
  return map[getWeightStage(weight)] || "fit";
}

function renderWeightBar(weight) {
  const filled = Math.round(weight / 10);
  const bar = "█".repeat(filled) + "░".repeat(10 - filled);
  const emoji = getWeightEmoji(weight);
  const name = getWeightName(weight);
  const color = weight < 25 ? "var(--mythic)" :
                weight < 40 ? "var(--rare)" :
                weight > 85 ? "var(--mythic)" :
                weight > 75 ? "var(--legendary)" : "var(--health-color)";
  return `
    <div style="margin:12px 0 4px;display:flex;align-items:center;gap:8px">
      <span style="font-size:18px">${emoji}</span>
      <div style="flex:1">
        <div style="display:flex;justify-content:space-between;margin-bottom:4px">
          <span style="font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:0.5px">
            ${LANG === "ru" ? "Вес" : "Weight"}
          </span>
          <span style="font-size:11px;font-weight:600;color:${color}">${name}</span>
        </div>
        <div style="height:6px;background:rgba(255,255,255,0.06);border-radius:3px;overflow:hidden">
          <div style="height:100%;width:${weight}%;background:${color};border-radius:3px;transition:width 0.6s ease"></div>
        </div>
      </div>
    </div>
  `;
}

// =============================================
// HOME PAGE
// =============================================

function renderHome() {
  const el = document.getElementById("home-content");
  if (!state.loaded) {
    el.innerHTML = `<div class="loader"><div class="loader-spinner"></div><span>${L("loading")}</span></div>`;
    return;
  }

  const pet = state.pet;
  if (!pet) {
    el.innerHTML = `<div class="empty-state"><div class="empty-state-icon">🥚</div><div class="empty-state-text">No pet yet — start the bot!</div></div>`;
    return;
  }

  const emoji = SPECIES_EMOJI[pet.species] || "🐾";
  const status = getPetStatus(pet);
  const petClass = !pet.is_alive ? "dead" : pet.health < 50 ? "sick" : pet.hunger < 30 ? "hungry" : "";
  const petAuraHTML = typeof buildPetWithAura === "function"
    ? buildPetWithAura(emoji, pet.rarity, petClass)
    : `<span class="pet-emoji ${petClass}">${emoji}</span>`;
  const hungerLow = pet.hunger < 30 ? "low" : "";
  const happyLow  = pet.happiness < 30 ? "low" : "";
  const healthLow = pet.health < 30 ? "low" : "";

  el.innerHTML = `
    <div class="card-glow" style="margin-bottom:16px">
      <div class="pet-hero">
        <div class="pet-emoji-wrap">
          ${petAuraHTML}
        </div>
        <div class="pet-name-display">${pet.name}</div>
        <div class="pet-meta">
          <span class="rarity-badge rarity-${pet.rarity}">${L(pet.rarity)}</span>
          <span class="pet-level">⭐ ${L("level")} ${pet.level}</span>
          <span class="pet-age">🎂 ${pet.age_days} ${L("age_days")}</span>
        </div>
      </div>

      <div class="stats">
        <div class="stat-row stat-hunger">
          <span class="stat-icon">🍖</span>
          <span class="stat-label">${L("hunger")}</span>
          <div class="stat-bar"><div class="stat-fill ${hungerLow}" style="width:${pet.hunger}%"></div></div>
          <span class="stat-value">${Math.round(pet.hunger)}</span>
        </div>
        <div class="stat-row stat-happiness">
          <span class="stat-icon">😊</span>
          <span class="stat-label">${L("happiness")}</span>
          <div class="stat-bar"><div class="stat-fill ${happyLow}" style="width:${pet.happiness}%"></div></div>
          <span class="stat-value">${Math.round(pet.happiness)}</span>
        </div>
        <div class="stat-row stat-health">
          <span class="stat-icon">❤️</span>
          <span class="stat-label">${L("health")}</span>
          <div class="stat-bar"><div class="stat-fill ${healthLow}" style="width:${pet.health}%"></div></div>
          <span class="stat-value">${Math.round(pet.health)}</span>
        </div>
      </div>
      ${renderWeightBar(pet.weight || 50)}
    </div>

    <div class="status-banner ${status.cls}">${L(status.key)}</div>

    ${!pet.is_alive ? `
      <div style="margin-bottom:12px">
        <button class="btn btn-danger" onclick="handleRevive()">${L("revive")}</button>
      </div>
    ` : `
      <div class="btn-row" style="margin-bottom:10px">
        <button class="btn btn-primary" onclick="handleFeed()">${L("feed")}</button>
        <button class="btn btn-secondary" onclick="handlePlay()">${L("play")}</button>
      </div>
    `}
    <button class="btn btn-ghost" onclick="handleShare()">${L("share")}</button>
  `;
}

// =============================================
// SHOP PAGE
// =============================================

function renderShop() {
  const el = document.getElementById("shop-content");

  const packHTML = SHOP_PACKS.map(p => `
    <div class="shop-item ${p.rarity_class}" onclick="openPackRoulette('${p.id}',${p.price})">
      ${p.tag ? `<span class="tag tag-${p.tag}" style="position:absolute;top:8px;right:8px">${p.tag.toUpperCase()}</span>` : ""}
      <span class="shop-item-emoji">${p.emoji}</span>
      <div class="shop-item-name">${L(p.id)}</div>
      <div class="shop-item-desc">${L(p.id + "_desc")}</div>
      <span class="shop-price ${p.price_class}">⚡ ${p.price}</span>
    </div>
  `).join("");

  const foodHTML = SHOP_FOOD.map(f => `
    <div class="shop-item" onclick="buyItem('${f.id}',${f.price})">
      <span class="shop-item-emoji">${f.emoji}</span>
      <div class="shop-item-name">${L(f.id)}</div>
      <div class="shop-item-desc">${L(f.id + "_desc")}</div>
      <span class="shop-price">⚡ ${f.price}</span>
    </div>
  `).join("");

  const itemHTML = SHOP_ITEMS.map(i => `
    <div class="shop-item" onclick="buyItem('${i.id}',${i.price})">
      ${i.tag ? `<span class="tag tag-${i.tag}" style="position:absolute;top:8px;right:8px">${i.tag.toUpperCase()}</span>` : ""}
      <span class="shop-item-emoji">${i.emoji}</span>
      <div class="shop-item-name">${L(i.id)}</div>
      <div class="shop-item-desc">${L(i.id + "_desc")}</div>
      <span class="shop-price">⚡ ${i.price}</span>
    </div>
  `).join("");

  el.innerHTML = `
    <div class="section">
      <div class="section-title">${L("shop_packs")}</div>
      <div class="shop-grid">${packHTML}</div>
    </div>
    <div class="section">
      <div class="section-title">${L("shop_food")}</div>
      <div class="shop-grid">${foodHTML}</div>
    </div>
    <div class="section">
      <div class="section-title">${L("shop_items")}</div>
      <div class="shop-grid">${itemHTML}</div>
    </div>
  `;
}

// =============================================
// PACK OPENING
// =============================================

async function buyPack(packId, price) {
  if (!state.user || state.user.balance_glows < price) {
    showToast(L("no_glows"));
    return;
  }

  const modal = document.getElementById("pack-modal");
  const eggEl = document.getElementById("pack-egg");
  const revealEl = document.getElementById("pack-reveal");

  // Показываем яйцо
  eggEl.style.display = "block";
  revealEl.style.display = "none";
  modal.classList.add("show");

  // Запрос к API
  const res = await apiCall("/api/buy_pack", "POST", { pack_id: packId });

  if (!res?.success) {
    modal.classList.remove("show");
    showToast(res?.error || L("error"));
    return;
  }

  // Пауза для эффекта
  await new Promise(r => setTimeout(r, 1200));

  // Показываем питомца
  const newPet = res.pet;
  eggEl.style.display = "none";
  revealEl.style.display = "block";
  revealEl.innerHTML = `
    <div class="pack-reveal">
      <span class="pack-reveal-emoji">${SPECIES_EMOJI[newPet.species]}</span>
      <div style="color:var(--muted);font-size:14px;margin-bottom:4px">${L("got_pet")}</div>
      <div class="pack-reveal-name">${newPet.name || L(newPet.species)}</div>
      <div style="margin:8px 0"><span class="rarity-badge rarity-${newPet.rarity}">${L(newPet.rarity)}</span></div>
      <div style="margin-top:24px;display:flex;flex-direction:column;gap:10px">
        <button class="btn btn-primary" onclick="closePackModal()">${L("close")}</button>
      </div>
    </div>
  `;

  // Обновляем состояние
  state.user.balance_glows = res.new_balance;
  updateBalanceChips();

  // Если первый питомец — обновляем pet
  if (!state.pet) {
    state.pet = newPet;
    renderHome();
  }
}

window.closePackModal = function() {
  document.getElementById("pack-modal").classList.remove("show");
};

async function buyItem(itemId, price) {
  if (!state.user || state.user.balance_glows < price) {
    showToast(L("no_glows"));
    return;
  }
  const res = await apiCall("/api/buy_item", "POST", { item_id: itemId });
  if (res?.success) {
    state.user.balance_glows = res.new_balance;
    if (state.pet) {
      if (res.pet) state.pet = res.pet;
    }
    updateBalanceChips();
    renderHome();
    showToast(L("bought_ok"));
  } else {
    showToast(res?.error || L("error"));
  }
}

// =============================================
// PET ACTIONS
// =============================================

window.handleFeed = async function() {
  const res = await apiCall("/api/action", "POST", { action: "feed" });
  if (res?.success) {
    state.pet = res.pet;
    state.user.balance_glows = res.balance ?? state.user.balance_glows;
    renderHome();
    showToast(L("feed_ok"));
  } else {
    showToast(res?.msg || L("not_hungry"));
  }
};

window.handlePlay = async function() {
  const res = await apiCall("/api/action", "POST", { action: "play" });
  if (res?.success) {
    state.pet = res.pet;
    renderHome();
    showToast(L("play_ok"));
  } else {
    showToast(res?.msg || L("not_sad"));
  }
};

window.handleRevive = async function() {
  const res = await apiCall("/api/action", "POST", { action: "revive" });
  if (res?.success) {
    state.pet = res.pet;
    state.user.balance_glows = res.balance;
    updateBalanceChips();
    renderHome();
    showToast("💊 " + (LANG === "ru" ? "Питомец воскрешён!" : "Pet revived!"));
  } else {
    showToast(res?.msg || L("cant_revive"));
  }
};

window.handleShare = function() {
  const pet = state.pet;
  if (!pet) return;
  const emoji = SPECIES_EMOJI[pet.species] || "🐾";
  const rarity = L(pet.rarity);
  const text = LANG === "ru"
    ? `${emoji} Мой питомец ${pet.name} — ${rarity} редкости, уровень ${pet.level}! Заведи своего в Glowmi 👉 https://t.me/GlowmiBot`
    : `${emoji} My pet ${pet.name} — ${rarity} rarity, level ${pet.level}! Get yours in Glowmi 👉 https://t.me/GlowmiBot`;

  if (tg.shareMessage) {
    tg.shareMessage(text);
  } else {
    navigator.clipboard?.writeText(text).then(() => showToast(L("copied")));
  }
  apiCall("/api/action", "POST", { action: "shared_card" });
};

// =============================================
// ACHIEVEMENTS PAGE
// =============================================

function renderAchievements() {
  const el = document.getElementById("achievements-content");
  const unlocked = new Set(state.achievements);

  const total = ACHIEVEMENTS.length;
  const count = ACHIEVEMENTS.filter(a => unlocked.has(a.key)).length;

  const grid = ACHIEVEMENTS.map(a => {
    const isUnlocked = unlocked.has(a.key);
    const name = getAchievementName(a);
    const desc = getAchievementDesc(a);
    const secret = a.secret && !isUnlocked;

    return `
      <div class="achievement-item ${isUnlocked ? "unlocked" : ""}" title="${isUnlocked ? desc : L("ach_locked")}">
        <span class="ach-icon">${secret ? "❓" : a.icon}</span>
        <span class="ach-name">${secret ? "???" : name}</span>
      </div>
    `;
  }).join("");

  el.innerHTML = `
    <div class="card" style="margin-bottom:16px;text-align:center">
      <div style="font-size:28px;font-weight:800;color:var(--glow)">${count} / ${total}</div>
      <div style="font-size:12px;color:var(--muted);margin-top:2px">${LANG === "ru" ? "разблокировано" : "unlocked"}</div>
    </div>
    <div class="achievements-grid">${grid}</div>
  `;
}

// =============================================
// PROFILE PAGE
// =============================================

function renderProfile() {
  const el = document.getElementById("profile-content");
  const user = state.user;
  const pet  = state.pet;
  if (!user) return;

  const botUsername = window.GLOWMI_BOT || "GlowmiBot";
  const refLink = `https://t.me/${botUsername}?start=${user.referral_code}`;
  const unlocked = (state.achievements || []).length;

  el.innerHTML = `
    <div class="profile-stats">
      <div class="profile-stat">
        <div class="profile-stat-value">⚡ ${user.balance_glows}</div>
        <div class="profile-stat-label">Glows</div>
      </div>
      <div class="profile-stat">
        <div class="profile-stat-value">${unlocked}</div>
        <div class="profile-stat-label">${L("achievements")}</div>
      </div>
      <div class="profile-stat">
        <div class="profile-stat-value">${pet?.age_days ?? 0}</div>
        <div class="profile-stat-label">${L("days_with_pet")}</div>
      </div>
      <div class="profile-stat">
        <div class="profile-stat-value">${pet?.level ?? 0}</div>
        <div class="profile-stat-label">${L("level")}</div>
      </div>
    </div>

    ${pet ? `
    <div class="card" style="margin-bottom:16px">
      <div class="info-row">
        <span class="info-label">${SPECIES_EMOJI[pet.species]} ${LANG === "ru" ? "Питомец" : "Pet"}</span>
        <span class="info-value">${pet.name}</span>
      </div>
      <div class="info-row">
        <span class="info-label">✨ ${LANG === "ru" ? "Редкость" : "Rarity"}</span>
        <span class="info-value rarity-${pet.rarity}" style="color:var(${rarityColor(pet.rarity)})">${L(pet.rarity)}</span>
      </div>
      <div class="info-row">
        <span class="info-label">⭐ ${L("level")}</span>
        <span class="info-value">${pet.level}</span>
      </div>
    </div>
    ` : ""}

    <div class="card">
      <div class="section-title">${L("referral")}</div>
      <div class="ref-box">${refLink}</div>
      <button class="btn btn-ghost" onclick="copyRef('${refLink}')">${L("copy_link")}</button>
    </div>
  `;
}

window.copyRef = function(link) {
  navigator.clipboard?.writeText(link).then(() => showToast(L("copied")));
};

// =============================================
// TABS
// =============================================

window.switchTab = function(tab, btnEl) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  document.getElementById(`page-${tab}`).classList.add("active");
  btnEl.classList.add("active");

  if (tab === "shop")         renderShop();
  if (tab === "chat")         renderChat();
  if (tab === "achievements") renderAchievements();
  if (tab === "profile")      renderProfile();
};

// =============================================
// INIT
// =============================================

async function init() {
  renderHome(); // показываем лоадер сразу

  const data = await loadState();

  if (!data) {
    document.getElementById("home-content").innerHTML =
      `<div class="empty-state"><div class="empty-state-icon">⚠️</div><div class="empty-state-text">${L("error")}</div></div>`;
    return;
  }

  updateBalanceChips();
  renderHome();

  // Показываем онбординг новым пользователям
  if (!state.pet && typeof showOnboarding === "function") {
    setTimeout(showOnboarding, 600);
  }
}

init();

// =============================================
// CHAT PAGE
// =============================================

let chatMessages = [];
let chatLimited  = false;

function renderChat() {
  const el = document.getElementById("chat-content");
  const pet = state.pet;

  if (!pet) {
    el.innerHTML = `<div class="empty-state"><div class="empty-state-icon">🥚</div><div class="empty-state-text">No pet yet</div></div>`;
    return;
  }

  const emoji = SPECIES_EMOJI[pet.species] || "🐾";

  el.innerHTML = `
    <div style="display:flex;align-items:center;gap:10px;padding:12px 0 16px;border-bottom:1px solid var(--border);margin-bottom:12px">
      <span style="font-size:36px">${emoji}</span>
      <div>
        <div style="font-weight:700;font-size:16px">${pet.name}</div>
        <span class="rarity-badge rarity-${pet.rarity}">${L(pet.rarity)}</span>
      </div>
    </div>

    <div id="chat-messages" style="
      display:flex;flex-direction:column;gap:10px;
      min-height:300px;max-height:50vh;
      overflow-y:auto;padding-bottom:8px;
      scroll-behavior:smooth;
    ">
      ${chatMessages.length === 0 ? `
        <div style="text-align:center;color:var(--muted);font-size:13px;padding:40px 20px">
          ${LC("chat_hint")} 👆
        </div>
      ` : chatMessages.map(m => renderChatBubble(m)).join("")}
    </div>

    ${chatLimited ? `
      <div style="text-align:center;padding:20px;color:var(--muted)">
        <div style="font-size:24px;margin-bottom:8px">😴</div>
        <div style="font-weight:600">${LC("chat_limit")}</div>
        <div style="font-size:12px;margin-top:4px">${LC("chat_limit_sub")}</div>
      </div>
    ` : `
      <div style="
        position:sticky;bottom:0;
        background:var(--bg);
        padding:12px 0 4px;
        display:flex;gap:8px;
      ">
        <input
          id="chat-input"
          type="text"
          placeholder="${LC("chat_placeholder")}"
          maxlength="200"
          style="
            flex:1;padding:12px 16px;
            background:var(--card);
            border:1px solid var(--border);
            border-radius:20px;
            color:var(--text);
            font-size:15px;
            outline:none;
          "
          onkeydown="if(event.key==='Enter')sendChatMessage()"
        />
        <button onclick="sendChatMessage()" style="
          width:44px;height:44px;
          background:linear-gradient(135deg,var(--accent),var(--accent2));
          border:none;border-radius:50%;
          color:white;font-size:20px;
          display:flex;align-items:center;justify-content:center;
          flex-shrink:0;cursor:pointer;
        ">${LC("chat_send")}</button>
      </div>
    `}
  `;

  // Скроллим вниз
  setTimeout(() => {
    const msgs = document.getElementById("chat-messages");
    if (msgs) msgs.scrollTop = msgs.scrollHeight;
  }, 50);
}

function renderChatBubble(msg) {
  const isUser = msg.role === "user";
  return `
    <div style="
      display:flex;
      flex-direction:${isUser ? "row-reverse" : "row"};
      align-items:flex-end;gap:8px;
    ">
      ${!isUser ? `<span style="font-size:24px;flex-shrink:0">${SPECIES_EMOJI[state.pet?.species] || "🐾"}</span>` : ""}
      <div style="
        max-width:75%;
        padding:10px 14px;
        border-radius:${isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px"};
        background:${isUser ? "linear-gradient(135deg,var(--accent),var(--accent2))" : "var(--card)"};
        color:${isUser ? "#fff" : "var(--text)"};
        font-size:14px;
        line-height:1.5;
        border:${isUser ? "none" : "1px solid var(--border)"};
      ">
        ${escapeHtml(msg.text)}
      </div>
    </div>
  `;
}

window.sendChatMessage = async function() {
  if (chatLimited) return;

  const input = document.getElementById("chat-input");
  if (!input) return;

  const text = input.value.trim();
  if (!text) return;

  input.value = "";
  input.disabled = true;

  // Добавляем сообщение юзера
  chatMessages.push({ role: "user", text });
  renderChat();

  // Показываем typing индикатор
  chatMessages.push({ role: "pet", text: "..." });
  renderChat();

  try {
    let res = await apiCall("/api/chat", "POST", { message: text });

    // Мок ответы когда нет бэкенда
    if (!res) {
      const pet = state.pet;
      const mockReplies = LANG === "ru" ? [
        `${pet?.name || "Я"} задумался... интересный вопрос.`,
        "Мм. Расскажи мне больше.",
        "Хм. Ты всегда так неожиданно спрашиваешь.",
        "*зевает* Я думал об этом.",
        "Слушай, я только что понял кое-что важное...",
        "Это напоминает мне об одной теории.",
      ] : [
        `${pet?.name || "I"} pondered that... interesting question.`,
        "Hmm. Tell me more.",
        "You always ask unexpectedly.",
        "*yawns* I was thinking about that.",
        "Hey, I just realized something...",
        "That reminds me of a theory.",
      ];
      res = {
        reply: mockReplies[Math.floor(Math.random() * mockReplies.length)],
        model: "mock",
        remaining: 29,
      };
    }

    // Убираем typing
    chatMessages.pop();

    if (res?.model === "limit") {
      chatLimited = true;
      chatMessages.push({ role: "pet", text: res.reply });
    } else if (res?.reply) {
      chatMessages.push({ role: "pet", text: res.reply });
      // Обновляем счастье питомца
      if (state.pet) state.pet.happiness = Math.min(100, (state.pet.happiness || 0) + 2);
    } else {
      chatMessages.push({ role: "pet", text: "..." });
    }
  } catch(e) {
    chatMessages.pop();
    chatMessages.push({ role: "pet", text: "🤔" });
  }

  renderChat();
  if (input) input.disabled = false;
};
