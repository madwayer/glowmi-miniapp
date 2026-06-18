// =============================================
// GLOWMI — Merge Roulette (CS:GO style)
// =============================================

const MERGE_RECIPES_JS = {
  "junk+junk":           { result: "common",    chance: 80 },
  "common+common":       { result: "rare",      chance: 60 },
  "rare+rare":           { result: "epic",      chance: 40 },
  "epic+epic":           { result: "legendary", chance: 20 },
  "legendary+legendary": { result: "mythic",    chance: 5  },
};

const MERGE_COST_JS = 100;

const RARITY_COLOR_JS = {
  junk:      "var(--junk)",
  common:    "var(--common)",
  rare:      "var(--rare)",
  epic:      "var(--epic)",
  legendary: "var(--legendary)",
  mythic:    "var(--mythic)",
};

const SPECIES_ICONS_JS = {
  rabbit: "(\\(\\", cat: "=^.^=", dog: "(^_^)",
  fox: "/(^.^)\\", frog: "@..@"
};

// =============================================
// ПОКАЗАТЬ MERGE UI в Mini App
// =============================================

window.showMergeUI = function() {
  const pet = state?.pet;
  if (!pet) {
    showToast(L("no_pet") || "No pet");
    return;
  }

  // Простая заглушка — в боте слияние делается через /merge_do
  // В Mini App показываем инфо и редиректим в бот
  const overlay = document.createElement("div");
  overlay.className = "merge-overlay";
  overlay.id = "merge-overlay";

  const recipeKey = `${pet.rarity}+${pet.rarity}`;
  const recipe    = MERGE_RECIPES_JS[recipeKey];

  if (!recipe) {
    showToast(LANG === "ru" ? "Для Mythic слияние невозможно" : "Mythic can't be merged");
    return;
  }

  const chance     = recipe.chance;
  const failChance = 100 - chance;
  const result     = recipe.result;

  overlay.innerHTML = `
    <div class="merge-title">
      ${LANG === "ru" ? "⚗️ СЛИЯНИЕ ПИТОМЦЕВ" : "⚗️ PET MERGE"}
    </div>

    <div class="merge-pets" id="merge-pets-display">
      <div class="merge-pet-card" id="mp1" style="border-color:${RARITY_COLOR_JS[pet.rarity]}">
        <span style="font-family:monospace;font-size:28px;color:${RARITY_COLOR_JS[pet.rarity]}">${SPECIES_ICONS_JS[pet.species] || "(*.*)"}</span>
        <span style="font-size:11px;color:var(--muted)">${pet.name}</span>
        <span style="font-size:10px;color:${RARITY_COLOR_JS[pet.rarity]}">${L(pet.rarity)}</span>
      </div>

      <div class="merge-plus">+</div>

      <div class="merge-pet-card" id="mp2" style="border-color:${RARITY_COLOR_JS[pet.rarity]};opacity:0.5">
        <span style="font-size:28px">❓</span>
        <span style="font-size:11px;color:var(--muted)">${LANG === "ru" ? "2й питомец" : "2nd pet"}</span>
      </div>
    </div>

    <div style="text-align:center;margin-bottom:20px;color:var(--text2);font-size:13px">
      ${LANG === "ru"
        ? `Используй <b>/merge_do</b> в боте для слияния двух питомцев одной редкости`
        : `Use <b>/merge_do</b> in the bot to merge two pets of the same rarity`}
    </div>

    <div class="merge-chance-wrap">
      <div class="merge-chance-label">
        <span style="color:#ef4444">💀 ${LANG === "ru" ? "Провал" : "Fail"} ${failChance}%</span>
        <span>${LANG === "ru" ? "Шанс успеха" : "Success chance"}: <b>${chance}%</b></span>
        <span style="color:#10b981">✨ ${LANG === "ru" ? "Успех" : "Win"} ${chance}%</span>
      </div>
      <div class="merge-chance-bar" style="position:relative">
        <div class="merge-chance-fill" style="width:${chance}%;margin-left:${failChance}%"></div>
      </div>
      <div class="merge-zones">
        <span>← ${LANG === "ru" ? "Оба погибают" : "Both die"}</span>
        <span>${LANG === "ru" ? "Получаешь" : "You get"} ${L(result)} →</span>
      </div>
    </div>

    <div style="text-align:center;padding:12px 20px;background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);border-radius:12px;margin-bottom:20px;font-size:13px;color:#f87171;max-width:300px">
      ⚠️ ${LANG === "ru"
        ? `При провале <b>оба питомца погибают</b> навсегда!`
        : `On failure <b>both pets die</b> permanently!`}
    </div>

    <div style="display:flex;flex-direction:column;gap:10px;width:100%;max-width:280px">
      <button class="btn btn-secondary" onclick="closeMergeUI()">
        ${LANG === "ru" ? "Закрыть" : "Close"}
      </button>
    </div>
  `;

  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add("show"));
};

window.closeMergeUI = function() {
  const el = document.getElementById("merge-overlay");
  if (el) {
    el.style.opacity = "0";
    el.style.transition = "opacity 0.3s";
    setTimeout(() => el.remove(), 300);
  }
};

// =============================================
// АНИМАЦИЯ РЕЗУЛЬТАТА СЛИЯНИЯ
// Вызывается когда приходит ответ из бота (через кнопку)
// =============================================

window.animateMergeResult = function(success, pet1Name, pet2Name,
                                      newPetName, newRarity, newSpecies) {
  const overlay = document.createElement("div");
  overlay.className = "merge-overlay show";
  overlay.style.zIndex = "600";

  const chance = success ? 80 : 20; // условно для анимации

  overlay.innerHTML = `
    <div class="merge-title">⚗️ ${LANG === "ru" ? "СЛИЯНИЕ" : "MERGE"}</div>

    <div class="merge-pets" id="anim-pets">
      <div class="merge-pet-card merging" id="anim-p1">
        <span style="font-size:28px">${pet1Name[0]}...</span>
      </div>
      <div class="merge-plus" id="anim-plus">+</div>
      <div class="merge-pet-card merging" id="anim-p2">
        <span style="font-size:28px">${pet2Name[0]}...</span>
      </div>
    </div>

    <div class="merge-chance-wrap">
      <div class="merge-chance-bar" style="position:relative;height:16px">
        <div class="merge-chance-fill" style="width:100%"></div>
        <div class="merge-needle" id="merge-needle" style="left:50%"></div>
      </div>
    </div>

    <div id="merge-anim-result" style="margin-top:24px;min-height:120px"></div>
  `;

  document.body.appendChild(overlay);

  // Анимация иглы
  const needle = document.getElementById("merge-needle");
  const finalPos = success
    ? (100 - (Math.random() * (100 - (100-chance)) + (100-chance)/2)) + "%"
    : (Math.random() * (100-chance) / 2) + "%";

  setTimeout(() => {
    needle.style.transition = "left 3s cubic-bezier(0.12, 0.8, 0.3, 1)";
    needle.style.left = finalPos;
  }, 300);

  // Результат после анимации
  setTimeout(() => {
    const p1 = document.getElementById("anim-p1");
    const p2 = document.getElementById("anim-p2");

    if (success) {
      // Оба исчезают → появляется новый
      p1.classList.remove("merging");
      p2.classList.remove("merging");
      p1.classList.add("dying");
      p2.classList.add("dying");

      setTimeout(() => {
        const resultEl = document.getElementById("merge-anim-result");
        const rarityColor = RARITY_COLOR_JS[newRarity] || "var(--glow)";
        resultEl.innerHTML = `
          <div class="merge-result success">
            <span class="merge-result-icon" style="color:${rarityColor}">
              ${SPECIES_ICONS_JS[newSpecies] || "(*.*)" }
            </span>
            <div class="merge-result-title">
              ${LANG === "ru" ? "✨ УСПЕХ!" : "✨ SUCCESS!"}
            </div>
            <div style="font-size:16px;margin-bottom:4px">${newPetName}</div>
            <span class="rarity-badge rarity-${newRarity}">${L(newRarity)}</span>
            <div style="margin-top:20px">
              <button class="btn btn-primary" onclick="this.closest('.merge-overlay').remove();renderHome()">
                ${LANG === "ru" ? "Отлично!" : "Awesome!"}
              </button>
            </div>
          </div>
        `;
        spawnConfetti(newRarity);
      }, 800);

    } else {
      // Оба сгорают
      p1.classList.remove("merging");
      p2.classList.remove("merging");
      p1.classList.add("burning");
      p2.classList.add("burning");

      setTimeout(() => {
        // Вибрация если поддерживается
        if (navigator.vibrate) navigator.vibrate([200, 100, 200]);

        const resultEl = document.getElementById("merge-anim-result");
        resultEl.innerHTML = `
          <div class="merge-result fail">
            <span class="merge-result-icon">💀</span>
            <div class="merge-result-title">
              ${LANG === "ru" ? "💥 ПРОВАЛ!" : "💥 FAILED!"}
            </div>
            <div style="font-size:13px;color:var(--muted);margin-bottom:16px">
              ${LANG === "ru"
                ? `${pet1Name} и ${pet2Name} погибли...`
                : `${pet1Name} and ${pet2Name} perished...`}
            </div>
            <div style="margin-top:8px">
              <button class="btn btn-secondary" onclick="this.closest('.merge-overlay').remove();renderHome()">
                ${LANG === "ru" ? "Эх... ладно" : "Well then..."}
              </button>
            </div>
          </div>
        `;
      }, 1200);
    }
  }, 3500);
};
