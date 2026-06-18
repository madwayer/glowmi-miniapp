// =============================================
// GLOWMI — Pack Opening Roulette (CS:GO style)
// =============================================

const ROULETTE_SPECIES = ["rabbit","cat","dog","fox","frog"];

const RARITY_WEIGHTS = {
  pack_basic:     { junk:50, common:30, rare:15, epic:4,  legendary:0.8, mythic:0.2 },
  pack_premium:   { junk:5,  common:35, rare:35, epic:18, legendary:6,   mythic:1   },
  pack_legendary: { junk:0,  common:5,  rare:35, epic:35, legendary:20,  mythic:5   },
  pack_mythic:    { junk:0,  common:0,  rare:10, epic:35, legendary:40,  mythic:15  },
};

const RARITY_COLORS_CSS = {
  junk:      "var(--junk)",
  common:    "var(--common)",
  rare:      "var(--rare)",
  epic:      "var(--epic)",
  legendary: "var(--legendary)",
  mythic:    "var(--mythic)",
};

const SPECIES_ICONS = {
  rabbit: "(\\(\\", cat: "=^.^=", dog: "(^_^)",
  fox: "/(^.^)\\", frog: "@..@"
};

// =============================================
// УТИЛИТЫ
// =============================================

function weightedRandom(weights) {
  const total = Object.values(weights).reduce((a,b) => a+b, 0);
  let r = Math.random() * total;
  for (const [key, w] of Object.entries(weights)) {
    r -= w;
    if (r <= 0) return key;
  }
  return Object.keys(weights)[0];
}

function randomSpecies() {
  return ROULETTE_SPECIES[Math.floor(Math.random() * ROULETTE_SPECIES.length)];
}

function generateRouletteItems(packId, winnerIndex, totalItems = 60) {
  // Генерируем totalItems карточек, победитель на winnerIndex
  const weights = RARITY_WEIGHTS[packId] || RARITY_WEIGHTS.pack_basic;
  const items = [];

  for (let i = 0; i < totalItems; i++) {
    const rarity  = weightedRandom(weights);
    const species = randomSpecies();
    items.push({ rarity, species });
  }

  // Победитель — реальный результат от сервера вставляем на нужную позицию
  // (будет заменён после получения ответа от API)
  return items;
}

function makeCard(item) {
  const div = document.createElement("div");
  div.className = `roulette-card r-${item.rarity}`;

  const icon = document.createElement("div");
  icon.className = "rc-emoji";
  icon.textContent = SPECIES_ICONS[item.species] || "(*.*)";
  icon.style.fontFamily = "monospace";
  icon.style.fontSize = "22px";
  icon.style.color = RARITY_COLORS_CSS[item.rarity];

  const label = document.createElement("div");
  label.className = "rc-rarity";
  label.textContent = L(item.rarity);
  label.style.color = RARITY_COLORS_CSS[item.rarity];

  div.appendChild(icon);
  div.appendChild(label);
  return div;
}

// =============================================
// КОНФЕТТИ для Legendary/Mythic
// =============================================

function spawnConfetti(rarity) {
  if (!["legendary","mythic"].includes(rarity)) return;

  const colors = rarity === "mythic"
    ? ["#ef4444","#f87171","#fca5a5","#fff"]
    : ["#f59e0b","#fbbf24","#fde68a","#fff"];

  for (let i = 0; i < 40; i++) {
    const dot = document.createElement("div");
    dot.className = "confetti-dot";
    dot.style.left  = Math.random() * 100 + "vw";
    dot.style.top   = "0";
    dot.style.background = colors[Math.floor(Math.random() * colors.length)];
    dot.style.setProperty("--dur", (1.5 + Math.random() * 2) + "s");
    dot.style.animationDelay = (Math.random() * 0.5) + "s";
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 4000);
  }
}

// =============================================
// ГЛАВНАЯ ФУНКЦИЯ ОТКРЫТИЯ
// =============================================

window.openPackRoulette = async function(packId, price) {
  if (!state.user || state.user.balance_glows < price) {
    showToast(L("no_glows"));
    return;
  }

  // Создаём оверлей
  const overlay = document.createElement("div");
  overlay.className = "roulette-overlay";
  overlay.id = "roulette-overlay";

  const packNames = {
    pack_basic: L("pack_basic"), pack_premium: L("pack_premium"),
    pack_legendary: L("pack_legendary"), pack_mythic: L("pack_mythic"),
  };

  overlay.innerHTML = `
    <div class="roulette-title">${packNames[packId] || "Pack"}</div>
    <div class="roulette-pack-info" id="roulette-status">
      ${LANG === "ru" ? "Открываем..." : "Opening..."}
    </div>
    <div class="roulette-container" id="roulette-container">
      <div class="roulette-marker"></div>
      <div class="roulette-fade-left"></div>
      <div class="roulette-fade-right"></div>
      <div class="roulette-track" id="roulette-track"></div>
    </div>
    <div class="roulette-result" id="roulette-result" style="visibility:hidden"></div>
  `;

  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add("show"));

  // Генерируем "мусорные" карточки пока ждём API
  const TOTAL  = 80;
  const WIN_POS = 65; // победитель будет на позиции 65

  const items  = generateRouletteItems(packId, WIN_POS, TOTAL);
  const track  = document.getElementById("roulette-track");

  items.forEach(item => track.appendChild(makeCard(item)));

  // Запрашиваем реальный результат от API
  const apiPromise = apiCall("/api/buy_pack", "POST", { pack_id: packId });

  // Небольшая пауза для эффекта загрузки
  await new Promise(r => setTimeout(r, 400));

  const res = await apiPromise;

  if (!res?.success) {
    overlay.remove();
    showToast(res?.error || L("error"));
    return;
  }

  const winner = res.pet;

  // Вставляем победителя на нужную позицию
  const winCard = track.children[WIN_POS];
  if (winCard) {
    winCard.className = `roulette-card r-${winner.rarity}`;
    winCard.innerHTML = "";

    const icon = document.createElement("div");
    icon.className = "rc-emoji";
    icon.textContent = SPECIES_ICONS[winner.species] || "(*.*)";
    icon.style.fontFamily = "monospace";
    icon.style.fontSize = "22px";
    icon.style.color = RARITY_COLORS_CSS[winner.rarity];

    const label = document.createElement("div");
    label.className = "rc-rarity";
    label.textContent = L(winner.rarity);
    label.style.color = RARITY_COLORS_CSS[winner.rarity];

    winCard.appendChild(icon);
    winCard.appendChild(label);
  }

  // Считаем смещение для центрирования победителя
  const cardW  = 110 + 6; // ширина + gap
  const offset = WIN_POS * cardW + cardW / 2;
  // Небольшой рандом чтобы не всегда точно по центру
  const jitter = Math.random() * 40 - 20;

  // Запускаем прокрутку
  const spinDuration = 4500;
  track.style.setProperty("--spin-duration", spinDuration + "ms");

  await new Promise(r => setTimeout(r, 100));
  track.classList.add("spinning");
  track.style.transform = `translateX(calc(-${offset}px + 50% + ${jitter}px))`;

  // Тик-звук эффект (CSS анимация)
  document.getElementById("roulette-status").textContent =
    LANG === "ru" ? "🎰 Крутим..." : "🎰 Spinning...";

  // Ждём конца анимации
  await new Promise(r => setTimeout(r, spinDuration + 200));

  // Победная карточка
  if (winCard) winCard.classList.add("winner");

  // Вспышка
  overlay.classList.add("flash");

  // Конфетти
  spawnConfetti(winner.rarity);

  // Показываем результат
  const resultEl = document.getElementById("roulette-result");
  const rarityColor = RARITY_COLORS_CSS[winner.rarity];
  const speciesEmoji = SPECIES_ICONS[winner.species] || "(*.*)";

  const gotText = LANG === "ru" ? "Получен питомец:" : "You got:";
  const closeText = LANG === "ru" ? "Закрыть" : "Close";
  const anotherText = LANG === "ru" ? "Открыть ещё" : "Open another";

  resultEl.innerHTML = `
    <div style="font-size:11px;text-transform:uppercase;letter-spacing:1px;color:var(--muted)">${gotText}</div>
    <div style="font-size:60px;font-family:monospace;color:${rarityColor};
                filter:drop-shadow(0 0 20px ${rarityColor});line-height:1">${speciesEmoji}</div>
    <div class="roulette-result-name">${winner.name || L(winner.species)}</div>
    <span class="rarity-badge rarity-${winner.rarity}">${L(winner.rarity)}</span>
    <div class="roulette-result-btns">
      <button class="btn btn-primary" onclick="closeRoulette()">${closeText}</button>
      <button class="btn btn-secondary" onclick="closeRoulette(); openPackRoulette('${packId}',${price})">${anotherText}</button>
    </div>
  `;

  resultEl.style.visibility = "visible";

  // Обновляем состояние
  state.user.balance_glows = res.new_balance;
  updateBalanceChips();
  if (!state.pet) {
    state.pet = winner;
    // Перерисуем home если нужно
  }
};

window.closeRoulette = function() {
  const el = document.getElementById("roulette-overlay");
  if (el) {
    el.style.opacity = "0";
    setTimeout(() => el.remove(), 300);
  }
  // Обновляем home
  renderHome();
};
