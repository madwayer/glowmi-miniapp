// =============================================
// GLOWMI — Mini App Onboarding
// Показывается если у юзера нет питомца
// =============================================

const ONBOARDING_SLIDES = [
  {
    emoji:    "✨",
    title_ru: "Добро пожаловать\nв Glowmi",
    title_en: "Welcome\nto Glowmi",
    desc_ru:  "Цифровые питомцы с уникальными характерами. Каждый — отдельная личность.",
    desc_en:  "Digital pets with unique personalities. Each one is one of a kind.",
    color:    "var(--accent)",
  },
  {
    emoji:    "🥚",
    title_ru: "Открывай паки",
    title_en: "Open Packs",
    desc_ru:  "Получай питомцев разной редкости — от Обычного до Мифического. Шанс Mythic — 0.2%.",
    desc_en:  "Get pets of different rarities — from Common to Mythic. Mythic chance is 0.2%.",
    color:    "var(--rare)",
  },
  {
    emoji:    "💬",
    title_ru: "Говори с питомцем",
    title_en: "Talk to your pet",
    desc_ru:  "У каждого питомца уникальный характер. Он отвечает и помнит разговоры.",
    desc_en:  "Every pet has a unique personality. It responds and remembers conversations.",
    color:    "var(--epic)",
  },
  {
    emoji:    "🏆",
    title_ru: "Расти и собирай",
    title_en: "Grow & Collect",
    desc_ru:  "Кори питомца, играй с ним, зарабатывай достижения и поднимайся в топе.",
    desc_en:  "Feed your pet, play with it, earn achievements and climb the leaderboard.",
    color:    "var(--legendary)",
  },
];

let onboardSlide = 0;

function showOnboarding() {
  const overlay = document.createElement("div");
  overlay.id = "onboarding-overlay";
  overlay.style.cssText = `
    position: fixed; inset: 0; z-index: 1000;
    background: var(--bg);
    display: flex; flex-direction: column;
    align-items: center; justify-content: space-between;
    padding: 60px 24px 40px;
    animation: fadeIn 0.4s ease;
  `;

  overlay.innerHTML = `
    <!-- Dots -->
    <div id="ob-dots" style="display:flex;gap:8px;margin-bottom:0">
      ${ONBOARDING_SLIDES.map((_,i) => `
        <div class="ob-dot" data-i="${i}" style="
          width:${i===0?24:8}px; height:8px;
          border-radius:4px;
          background:${i===0?'var(--glow)':'var(--border)'};
          transition:all 0.3s;
        "></div>
      `).join("")}
    </div>

    <!-- Контент -->
    <div id="ob-content" style="
      flex:1; display:flex; flex-direction:column;
      align-items:center; justify-content:center;
      text-align:center; gap:24px; width:100%;
      max-width:320px;
    ">
      <div id="ob-emoji" style="
        font-size:100px; line-height:1;
        animation: petFloat 3s ease-in-out infinite;
        filter: drop-shadow(0 0 30px var(--glow));
      ">✨</div>

      <div>
        <div id="ob-title" style="
          font-size:28px; font-weight:800;
          line-height:1.2; margin-bottom:16px;
          white-space:pre-line;
        ">Welcome</div>
        <div id="ob-desc" style="
          font-size:15px; color:var(--text2);
          line-height:1.6;
        "></div>
      </div>
    </div>

    <!-- Кнопки -->
    <div style="width:100%;max-width:320px;display:flex;flex-direction:column;gap:12px">
      <button id="ob-next" class="btn btn-primary" onclick="onboardNext()">
        ${LANG==="ru"?"Далее →":"Next →"}
      </button>
      <button id="ob-skip" class="btn btn-ghost" onclick="closeOnboarding()" style="opacity:0.6;font-size:13px">
        ${LANG==="ru"?"Пропустить":"Skip"}
      </button>
    </div>
  `;

  document.body.appendChild(overlay);
  onboardSlide = 0;
  _updateOnboardSlide();
}

function _updateOnboardSlide() {
  const s = ONBOARDING_SLIDES[onboardSlide];
  if (!s) return;

  // Контент
  const title = LANG === "ru" ? s.title_ru : s.title_en;
  const desc  = LANG === "ru" ? s.desc_ru  : s.desc_en;
  const isLast = onboardSlide === ONBOARDING_SLIDES.length - 1;

  document.getElementById("ob-emoji").textContent  = s.emoji;
  document.getElementById("ob-emoji").style.filter = `drop-shadow(0 0 30px ${s.color})`;
  document.getElementById("ob-title").textContent  = title;
  document.getElementById("ob-desc").textContent   = desc;
  document.getElementById("ob-next").textContent   =
    isLast
      ? (LANG === "ru" ? "Начать! 🎉" : "Let's go! 🎉")
      : (LANG === "ru" ? "Далее →" : "Next →");

  // Dots
  document.querySelectorAll(".ob-dot").forEach((dot, i) => {
    dot.style.width      = i === onboardSlide ? "24px" : "8px";
    dot.style.background = i === onboardSlide ? "var(--glow)" : "var(--border)";
  });

  // Скрываем skip на последнем
  const skipBtn = document.getElementById("ob-skip");
  if (skipBtn) skipBtn.style.display = isLast ? "none" : "block";
}

window.onboardNext = function() {
  if (onboardSlide < ONBOARDING_SLIDES.length - 1) {
    onboardSlide++;
    // Анимация смены слайда
    const content = document.getElementById("ob-content");
    content.style.opacity = "0";
    content.style.transform = "translateX(-20px)";
    content.style.transition = "all 0.2s ease";
    setTimeout(() => {
      _updateOnboardSlide();
      content.style.opacity = "1";
      content.style.transform = "translateX(0)";
    }, 200);
  } else {
    closeOnboarding();
  }
};

window.closeOnboarding = function() {
  const el = document.getElementById("onboarding-overlay");
  if (el) {
    el.style.opacity = "0";
    el.style.transition = "opacity 0.3s";
    setTimeout(() => el.remove(), 300);
  }
};
