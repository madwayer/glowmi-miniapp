// =============================================
// GLOWMI — Particle & Aura System
// =============================================

const PARTICLE_CONFIG = {
  junk:      { particles: 0,  sparks: 0,  aura: false },
  common:    { particles: 0,  sparks: 0,  aura: false },
  rare:      { particles: 0,  sparks: 0,  aura: false },
  epic:      { particles: 8,  sparks: 0,  aura: true  },
  legendary: { particles: 14, sparks: 6,  aura: true  },
  mythic:    { particles: 20, sparks: 12, aura: true  },
};

/**
 * Создаёт обёртку с частицами вокруг эмодзи питомца.
 * @param {string} emojiText — текст эмодзи/символ питомца
 * @param {string} rarity    — редкость
 * @param {string} extraClass — доп CSS класс для эмодзи
 * @returns {string} HTML строка
 */
function buildPetWithAura(emojiText, rarity, extraClass = "") {
  const cfg = PARTICLE_CONFIG[rarity] || PARTICLE_CONFIG.common;

  if (!cfg.aura) {
    return `<span class="pet-emoji ${extraClass}">${emojiText}</span>`;
  }

  // Частицы
  let particlesHTML = "";
  if (cfg.particles > 0) {
    particlesHTML = `<div class="particle-field" id="pfield">`;
    for (let i = 0; i < cfg.particles; i++) {
      const size  = 3 + Math.random() * 5;
      const left  = 20 + Math.random() * 60;   // % от ширины поля
      const top   = 40 + Math.random() * 40;
      const dur   = 1.5 + Math.random() * 2;
      const delay = Math.random() * 2;
      const dx    = (Math.random() - 0.5) * 40;
      particlesHTML += `
        <div class="particle p-${rarity}"
          style="
            width:${size}px; height:${size}px;
            left:${left}%; top:${top}%;
            --dur:${dur}s; --delay:${delay}s; --dx:${dx}px;
          "></div>`;
    }
    particlesHTML += `</div>`;
  }

  // Искры (только legendary/mythic)
  let sparksHTML = "";
  if (cfg.sparks > 0) {
    sparksHTML = `<div class="particle-field">`;
    for (let i = 0; i < cfg.sparks; i++) {
      const angle = (360 / cfg.sparks) * i + Math.random() * 20;
      const dur   = 1 + Math.random() * 1.5;
      const delay = Math.random() * 1.5;
      const left  = 30 + Math.random() * 40;
      const top   = 30 + Math.random() * 40;
      sparksHTML += `
        <div class="spark s-${rarity}"
          style="
            left:${left}%; top:${top}%;
            --angle:${angle}deg; --dur:${dur}s; --delay:${delay}s;
          "></div>`;
    }
    sparksHTML += `</div>`;
  }

  // Ореол
  const auraHTML = `<div class="pet-aura aura-${rarity}"></div>`;

  // Кольцо
  const ringRarities = ["epic", "legendary", "mythic"];
  const ringHTML = ringRarities.includes(rarity)
    ? `<div class="pet-ring ring-${rarity}"></div>`
    : "";

  // Класс для самого эмодзи
  const rarityPetClass = {
    epic:      "epic-pet",
    legendary: "legendary-pet",
    mythic:    "mythic-pet",
  }[rarity] || "";

  return `
    <div class="pet-aura-wrap">
      ${auraHTML}
      ${ringHTML}
      ${particlesHTML}
      ${sparksHTML}
      <span class="pet-emoji ${rarityPetClass} ${extraClass} pet-emoji-inner">${emojiText}</span>
    </div>
  `;
}

/**
 * Анимация появления питомца при получении из пака.
 * Вызывается после закрытия рулетки для особых редкостей.
 */
function celebratePetReveal(rarity) {
  if (!["legendary", "mythic"].includes(rarity)) return;

  // Вспышка экрана
  const flash = document.createElement("div");
  flash.style.cssText = `
    position:fixed; inset:0; z-index:999; pointer-events:none;
    background: ${rarity === "mythic"
      ? "rgba(239,68,68,0.15)"
      : "rgba(245,158,11,0.12)"};
    animation: flashWin 0.8s ease forwards;
  `;
  document.body.appendChild(flash);
  setTimeout(() => flash.remove(), 1000);
}
