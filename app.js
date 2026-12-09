let currentLang = "pl";
let currentFilter = "all";
let activeMiniAudio = null;
let activeMiniBtn = null;

// Generujemy estetyczne słupki dla wizualizacji fali dźwiękowej
const WAVE_BARS = Array.from({ length: 68 }, (_, i) => {
  return 0.25 + Math.abs(Math.sin(i * 0.45) * 0.55) + ((i % 5) * 0.04);
});

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("yearNow").textContent = new Date().getFullYear();

  initMainDemo();
  renderSocials();
  renderAllDynamicSections();
  initLanguageToggle();
  initFilters();
  initContactActions();
  initVideoModal();
});

// =========================================================
// 1. TŁUMACZENIA PL / EN
// =========================================================
function initLanguageToggle() {
  const btn = document.getElementById("langToggle");
  btn.addEventListener("click", () => {
    currentLang = currentLang === "pl" ? "en" : "pl";
    document.documentElement.lang = currentLang;
    document.getElementById("langLabel").textContent = currentLang === "pl" ? "EN" : "PL";
    btn.querySelector(".lang-flag").textContent = currentLang === "pl" ? "🇬🇧" : "🇵🇱";
    renderAllDynamicSections();
  });
}

function renderAllDynamicSections() {
  const dict = SITE_DATA.i18n[currentLang];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  renderChapters();
  renderSingingSamples();
  renderFandubs();
  renderOfficialProjects();
}

// =========================================================
// 2. GŁÓWNE DEMO + WIZUALIZACJA FALI DŹWIĘKOWEJ
// =========================================================
function initMainDemo() {
  const audio = document.getElementById("mainAudio");
  const playBtn = document.getElementById("mainPlayBtn");
  const downloadBtn = document.getElementById("downloadDemoBtn");
  const canvas = document.getElementById("waveformCanvas");

  audio.src = SITE_DATA.mainDemo.audioUrl;
  downloadBtn.href = SITE_DATA.mainDemo.audioUrl;
  downloadBtn.setAttribute("download", SITE_DATA.mainDemo.downloadName);

  drawWaveform(0);

  playBtn.addEventListener("click", () => {
    stopMiniAudio();
    if (audio.paused) {
      audio.play();
      playBtn.textContent = "⏸";
    } else {
      audio.pause();
      playBtn.textContent = "▶";
    }
  });

  audio.addEventListener("loadedmetadata", () => {
    document.getElementById("totalDuration").textContent = formatTime(audio.duration);
  });

  audio.addEventListener("timeupdate", () => {
    document.getElementById("currentTime").textContent = formatTime(audio.currentTime);
    const progress = audio.duration ? audio.currentTime / audio.duration : 0;
    drawWaveform(progress);
  });

  audio.addEventListener("ended", () => {
    playBtn.textContent = "▶";
    drawWaveform(0);
  });

  // Kliknięcie na falę przewija utwór
  canvas.addEventListener("click", (e) => {
    if (!audio.duration) return;
    const rect = canvas.getBoundingClientRect();
    const clickRatio = (e.clientX - rect.left) / rect.width;
    audio.currentTime = clickRatio * audio.duration;
  });
}

function drawWaveform(progress) {
  const canvas = document.getElementById("waveformCanvas");
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;

  ctx.clearRect(0, 0, width, height);

  const barWidth = 6;
  const gap = (width - WAVE_BARS.length * barWidth) / (WAVE_BARS.length - 1);

  WAVE_BARS.forEach((val, idx) => {
    const x = idx * (barWidth + gap);
    const barHeight = Math.max(10, val * (height - 12));
    const y = (height - barHeight) / 2;
    const barProgress = idx / WAVE_BARS.length;

    ctx.fillStyle = barProgress <= progress ? "#0284c7" : "#bae6fd";
    ctx.beginPath();
    ctx.roundRect(x, y, barWidth, barHeight, 4);
    ctx.fill();
  });
}

function renderChapters() {
  const container = document.getElementById("chaptersContainer");
  const audio = document.getElementById("mainAudio");
  const playBtn = document.getElementById("mainPlayBtn");
  container.innerHTML = "";

  SITE_DATA.mainDemo.chapters.forEach((chap) => {
    const btn = document.createElement("button");
    btn.className = "chapter-chip";
    btn.textContent = chap.label[currentLang];
    btn.addEventListener("click", () => {
      stopMiniAudio();
      audio.currentTime = chap.time;
      audio.play();
      playBtn.textContent = "⏸";
    });
    container.appendChild(btn);
  });
}

// =========================================================
// 3. PRÓBKI ŚPIEWU
// =========================================================
function renderSingingSamples() {
  const grid = document.getElementById("singingList");
  grid.innerHTML = "";

  SITE_DATA.singingSamples.forEach((sample) => {
    const card = document.createElement("div");
    card.className = "mini-audio-card";

    card.innerHTML = `
      <div>
        <strong>${sample.title[currentLang]}</strong>
        <div style="font-size: 0.85rem; color: #646b82;">${sample.duration}</div>
      </div>
      <button class="mini-play-btn" aria-label="Play">▶</button>
    `;

    const btn = card.querySelector(".mini-play-btn");
    btn.addEventListener("click", () => {
      const mainAudio = document.getElementById("mainAudio");
      if (!mainAudio.paused) {
        mainAudio.pause();
        document.getElementById("mainPlayBtn").textContent = "▶";
      }

      if (activeMiniAudio && activeMiniBtn === btn) {
        stopMiniAudio();
        return;
      }

      stopMiniAudio();
      const audio = new Audio(sample.audioUrl);
      activeMiniAudio = audio;
      activeMiniBtn = btn;
      btn.textContent = "⏸";
      audio.play();
      audio.addEventListener("ended", stopMiniAudio);
    });

    grid.appendChild(card);
  });
}

function stopMiniAudio() {
  if (activeMiniAudio) {
    activeMiniAudio.pause();
    activeMiniAudio = null;
  }
  if (activeMiniBtn) {
    activeMiniBtn.textContent = "▶";
    activeMiniBtn = null;
  }
}

// =========================================================
// 4. SOCIAL MEDIA
// =========================================================
function renderSocials() {
  const grid = document.getElementById("socialsGrid");
  const { tiktok, tiktokHandle, youtube } = SITE_DATA.contact;

  let html = `
    <a href="${tiktok}" target="_blank" rel="noopener" class="social-tile">
      <span style="font-size: 1.8rem;">🎵</span>
      <div>
        <div>TikTok</div>
        <div style="font-size: 0.85rem; color: #646b82;">${tiktokHandle}</div>
      </div>
    </a>
  `;

  if (youtube) {
    html += `
      <a href="${youtube}" target="_blank" rel="noopener" class="social-tile">
        <span style="font-size: 1.8rem;">▶️</span>
        <div>
          <div>YouTube</div>
          <div style="font-size: 0.85rem; color: #646b82;">Johnny VA</div>
        </div>
      </a>
    `;
  }

  grid.innerHTML = html;
}

// =========================================================
// 5. SCENKI FANDUBBOWE + FILTRY + MODAL WIDEO
// =========================================================
function initFilters() {
  document.querySelectorAll("#fandubFilters .pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll("#fandubFilters .pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      currentFilter = pill.getAttribute("data-filter");
      renderFandubs();
    });
  });
}

function renderFandubs() {
  const grid = document.getElementById("fandubsGrid");
  const dict = SITE_DATA.i18n[currentLang];
  grid.innerHTML = "";

  const filtered = SITE_DATA.fandubs.filter(
    (item) => currentFilter === "all" || item.category === currentFilter
  );

  filtered.forEach((item) => {
    const card = document.createElement("div");
    card.className = "fandub-item";
    card.innerHTML = `
      <div>
        <span class="fandub-tag">${item.category}</span>
        <h3>${item.title[currentLang]}</h3>
        <p style="font-size: 0.9rem; color: #646b82;">${item.role[currentLang]}</p>
      </div>
      <button class="btn-3d btn-sky watch-trigger">🎬 ${dict.watchBtn}</button>
    `;

    card.querySelector(".watch-trigger").addEventListener("click", () => {
      openVideoModal(item);
    });

    grid.appendChild(card);
  });
}

function initVideoModal() {
  const modal = document.getElementById("videoModal");
  const closeBtn = document.getElementById("closeModalBtn");

  const close = () => {
    modal.hidden = true;
    document.getElementById("modalMediaContainer").innerHTML = "";
  };

  closeBtn.addEventListener("click", close);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });
}

function openVideoModal(item) {
  const modal = document.getElementById("videoModal");
  const container = document.getElementById("modalMediaContainer");
  document.getElementById("modalTitle").textContent = item.title[currentLang];

  if (item.type === "youtube") {
    container.innerHTML = `<iframe src="https://www.youtube.com/embed/${item.source}?autoplay=1" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
  } else {
    container.innerHTML = `<video src="${item.source}" controls autoplay playsinline></video>`;
  }

  modal.hidden = false;
}

// =========================================================
// 6. OFICJALNE PROJEKTY (OBSZAR ROBOCZY)
// =========================================================
function renderOfficialProjects() {
  const container = document.getElementById("officialContainer");
  const dict = SITE_DATA.i18n[currentLang];
  const list = SITE_DATA.officialProjects;

  if (!list || list.length === 0) {
    container.innerHTML = `
      <div class="official-empty">
        <div style="font-size: 2rem; margin-bottom: 8px;">✨</div>
        <h3>${dict.officialEmptyTitle}</h3>
        <p style="color: #646b82; max-width: 560px; margin: 8px auto 0;">${dict.officialEmptyDesc}</p>
      </div>
    `;
    return;
  }

  container.innerHTML = `<div class="fandubs-grid">
    ${list.map((proj) => `
      <div class="fandub-item">
        <div>
          <span class="fandub-tag">${proj.year}</span>
          <h3>${proj.title}</h3>
          <p style="font-weight: 700;">${proj.role[currentLang]}</p>
          <p style="font-size: 0.88rem; color: #646b82;">${proj.studio}</p>
        </div>
      </div>
    `).join("")}
  </div>`;
}

// =========================================================
// 7. KONTAKT (KOPIOWANIE E-MAILA)
// =========================================================
function initContactActions() {
  document.getElementById("emailText").textContent = SITE_DATA.contact.email;
  document.getElementById("contactTiktokBtn").href = SITE_DATA.contact.tiktok;

  const copyBtn = document.getElementById("copyEmailBtn");
  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(SITE_DATA.contact.email);
    const dict = SITE_DATA.i18n[currentLang];
    copyBtn.textContent = dict.copiedMsg;
    setTimeout(() => {
      copyBtn.textContent = dict.copyEmailBtn;
    }, 2000);
  });
}

function formatTime(sec) {
  if (!sec || isNaN(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}
