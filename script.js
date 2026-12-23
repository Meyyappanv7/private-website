/* ==========================================================================
   ROMANTIC SURPRISE WEBSITE — EASY CUSTOMIZATION CONFIG
   To swap photos or edit Tanglish captions, update the `MEMORIES` list below!
   All files live flat inside this same folder (no subfolders needed).
   ========================================================================== */

const CONFIG = {
  // Exact target: January 17, 2027 at 8:00 AM IST (UTC+05:30 / Asia/Kolkata)
  targetIsoIST: "2027-01-17T08:00:00+05:30",
  timeZone: "Asia/Kolkata",

  // Replace file paths below if you ever rename your 5 photos
  memories: [
    {
      src: "photo1.jpg",
      caption:
        "Indha pink heart crown-a vida, un kooda ipdi pakkathula ukkanthu irukkura moment dhaan romba azhagu di! 💕",
      tilt: "-1.2deg",
    },
    {
      src: "photo2.jpg",
      caption:
        "Mask potrundhaalum un kannula irukkura andha sirippu dhaan ennoda favorite view pondatti! 🥹❤️",
      tilt: "1.1deg",
    },
    {
      src: "photo3.jpg",
      caption:
        "Ulagathula irukkura ella stress-um poirum, un thol-la ipdi saanjitu irukkura oru nimisham podhum di! 🤍",
      tilt: "-0.9deg",
    },
    {
      src: "photo4.jpg",
      caption:
        "Veyil kooda namma jodiya paathu blush aagudhu pola... eppovum en pakkathulaye iru azhagi! 🎀❤️",
      tilt: "1.2deg",
    },
    {
      src: "photo5.jpg",
      caption:
        "Andha cute-aana mugam dhaan di en uyiru... un kooda spend panra ovvoru chinna moment-um enakku gold! 💗",
      tilt: "-0.7deg",
    },
  ],

  // Funny & loving Tanglish hints for Screen 1 ("Did you love me?")
  hintsQ1: [
    "Yosichu solladi... un heart enna solludhu? 😉",
    "Ayyoo! Thappa click pannitiya di? Marubadiyum try pannu 🙈",
    "Poi sollatha pondatti, enakku theriyum unakku enna pudikkum nu 😏❤️",
    "NO button romba weak aagitu irukku di... YES parunga evlo perusa aagudhu! 🥺",
    "Enna di ipdi panra... YES button unakkaga wait pannudhu! 💕",
    "NO button ah kooda pidikka mudiyala... YES dhaan correct answer! 😘",
    "Inime vera vazhi illa pondatti... YES mattum dhaan! ❤️🔥",
  ],

  // Funny & loving Tanglish hints for Screen 4 ("Enna miss panriya di?")
  hintsQ2: [
    "Unmai mattum dhaan sollanum... solludi! 😉",
    "Enna di! Nijamava miss pannala? Poi sollatha! 😤❤️",
    "Naan unna oru nimisham kooda marakala... neeya ipdi panra? 🥺",
    "Heart valikkudhu di... innum oru vaati yosichu click pannu! 💕",
    "NO button romba chinna aagudhu parunga... YES dhaan unakku pudichirukku! 😘",
    "Seri vidu, enakku theriyum nee enna evlo miss panra nu! 🥹❤️",
    "Inime tap panna mudiyadhu pondatti... YES click pannu, surprise waiting! 💝",
  ],

  // Optional: If you want to use your own MP3 song instead of the built-in soft
  // music-box melody, put the MP3 file in this same folder and set its name here
  // (for example: "song.mp3"). Leave "" to use the built-in dreamy piano melody.
  customAudioSrc: "",
};

/* ==========================================================================
   ELEMENT REFERENCES
   ========================================================================== */

const body = document.body;
const screens = {
  1: document.getElementById("screen1"),
  2: document.getElementById("screen2"),
  3: document.getElementById("screen3"),
  4: document.getElementById("screen4"),
  5: document.getElementById("screen5"),
};
const progressHearts = Array.from(document.querySelectorAll(".p-heart"));

const yesBtn1 = document.getElementById("yesBtn1");
const noBtn1 = document.getElementById("noBtn1");
const hint1 = document.getElementById("hint1");
const card1 = document.getElementById("card1");

const toMemoriesBtn = document.getElementById("toMemoriesBtn");

const memoryActiveCard = document.getElementById("memoryActiveCard");
const memoryFinaleCard = document.getElementById("memoryFinaleCard");
const memoryCounter = document.getElementById("memoryCounter");
const polaroidFrame = document.getElementById("polaroidFrame");
const memoryPhoto = document.getElementById("memoryPhoto");
const memoryCaption = document.getElementById("memoryCaption");
const slideDots = document.getElementById("slideDots");
const nextPhotoBtn = document.getElementById("nextPhotoBtn");
const miniCollage = document.getElementById("miniCollage");
const oneMoreSurpriseBtn = document.getElementById("oneMoreSurpriseBtn");

const yesBtn4 = document.getElementById("yesBtn4");
const noBtn4 = document.getElementById("noBtn4");
const hint4 = document.getElementById("hint4");
const card4 = document.getElementById("card4");

const yesTakeover = document.getElementById("yesTakeover");
const takeoverYesBtn = document.getElementById("takeoverYesBtn");
const takeoverSub = document.getElementById("takeoverSub");

const cdDays = document.getElementById("cdDays");
const cdHours = document.getElementById("cdHours");
const cdMinutes = document.getElementById("cdMinutes");
const cdSeconds = document.getElementById("cdSeconds");
const istMeta = document.getElementById("istMeta");
const arrivedBanner = document.getElementById("arrivedBanner");
const replayBtn = document.getElementById("replayBtn");

const starsLayer = document.getElementById("starsLayer");
const floatingHeartsLayer = document.getElementById("floatingHeartsLayer");
const fxCanvas = document.getElementById("fxCanvas");
const fxCtx = fxCanvas.getContext("2d");

const musicToggle = document.getElementById("musicToggle");
const musicText = document.getElementById("musicText");

/* ==========================================================================
   STATE
   ========================================================================== */

let currentScreen = 1;
let noCount1 = 0;
let noCount4 = 0;
let memoryIndex = 0;
let memoryTransitioning = false;
let countdownTimerId = null;
let takeoverCallback = null;
let prevDigits = { d: "", h: "", m: "", s: "" };

/* ==========================================================================
   SCREEN NAVIGATION & THEME
   ========================================================================== */

function goToScreen(step) {
  const prev = screens[currentScreen];
  const next = screens[step];
  if (!next) return;

  // Hide any active full-screen YES takeover or dodging NO buttons
  yesTakeover.classList.add("hidden");
  resetNoButtonPosition(noBtn1);
  resetNoButtonPosition(noBtn4);

  if (prev && prev !== next) {
    prev.classList.add("leaving");
    prev.classList.remove("active");
    setTimeout(() => prev.classList.remove("leaving"), 680);
  }

  // Theme transitions for emotional pacing
  body.classList.remove("theme-pastel", "theme-sunset", "theme-cinema");
  if (step === 4) {
    body.classList.add("theme-sunset");
  } else if (step === 5) {
    body.classList.add("theme-cinema");
  } else {
    body.classList.add("theme-pastel");
  }

  currentScreen = step;
  requestAnimationFrame(() => {
    next.classList.add("active");
  });

  // Update progress hearts
  progressHearts.forEach((h) => {
    const hStep = Number(h.dataset.step);
    h.classList.toggle("active", hStep === step);
    h.classList.toggle("done", hStep < step);
  });

  if (step === 3) {
    memoryIndex = 0;
    memoryFinaleCard.classList.add("hidden");
    memoryFinaleCard.classList.remove("reveal");
    memoryActiveCard.classList.remove("hidden");
    renderMemory(0, true);
  }

  if (step === 5) {
    startCountdown();
    burstHearts(window.innerWidth / 2, window.innerHeight * 0.36, 52, true);
    setTimeout(() => burstHearts(window.innerWidth * 0.25, window.innerHeight * 0.45, 24, true), 420);
    setTimeout(() => burstHearts(window.innerWidth * 0.75, window.innerHeight * 0.45, 24, true), 720);
  } else {
    stopCountdown();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ==========================================================================
   PROGRESSIVE YES / NO PLAYFUL INTERACTION (SCREENS 1 & 4)
   ========================================================================== */

function setupQuestionFlow({ yesBtn, noBtn, hintEl, cardEl, hints, getCount, setCount, onYes, takeoverMsg }) {
  const MAX_NO_BEFORE_TAKEOVER = 7;

  noBtn.addEventListener("click", () => {
    const count = getCount() + 1;
    setCount(count);

    // Update cute Tanglish message
    const hintText = hints[Math.min(count, hints.length - 1)];
    hintEl.style.opacity = "0";
    hintEl.style.transform = "translateY(4px)";
    setTimeout(() => {
      hintEl.textContent = hintText;
      hintEl.style.opacity = "1";
      hintEl.style.transform = "translateY(0)";
    }, 140);

    // Gentle shake feedback
    cardEl.classList.remove("card-shake");
    void cardEl.offsetWidth;
    cardEl.classList.add("card-shake");

    // Progressively enlarge YES button (crisp font-size & padding growth)
    const maxPadH = Math.min(140, Math.floor(window.innerWidth * 0.28));
    const padV = Math.min(15 + count * 10, 74);
    const padH = Math.min(34 + count * 20, maxPadH);
    const fontSize = Math.min(1.12 + count * 0.22, window.innerWidth < 460 ? 2.15 : 2.65);
    yesBtn.style.padding = `${padV}px ${padH}px`;
    yesBtn.style.fontSize = `${fontSize}rem`;

    // Progressively shrink NO button & make it harder to click
    const noScale = Math.max(0.42, 1 - count * 0.095);
    const noOpacity = Math.max(0.38, 1 - count * 0.09);
    noBtn.style.transform = `scale(${noScale})`;
    noBtn.style.opacity = `${noOpacity}`;

    // Small playful spark burst at YES button to draw attention
    const rect = yesBtn.getBoundingClientRect();
    burstHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 10, false);

    // Starting click 3, make NO dodge gracefully inside safe viewport bounds
    if (count >= 3 && count < MAX_NO_BEFORE_TAKEOVER) {
      dodgeNoButton(noBtn);
    }

    // Eventually YES covers almost the entire screen!
    if (count >= MAX_NO_BEFORE_TAKEOVER) {
      resetNoButtonPosition(noBtn);
      takeoverSub.textContent = takeoverMsg;
      takeoverCallback = onYes;
      yesTakeover.classList.remove("hidden");
      burstHearts(window.innerWidth / 2, window.innerHeight / 2, 34, true);
    }
  });

  yesBtn.addEventListener("click", () => {
    const rect = yesBtn.getBoundingClientRect();
    burstHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 42, true);
    onYes();
  });
}

const noBtnHomes = new Map([
  [noBtn1, document.getElementById("arena1")],
  [noBtn4, document.getElementById("arena4")],
]);

function dodgeNoButton(btn) {
  // Move button to <body> while dodging so ancestor transform/backdrop-filter
  // never traps position:fixed off-screen.
  if (btn.parentElement !== document.body) {
    document.body.appendChild(btn);
  }
  btn.classList.add("floating-dodge");

  const margin = 20;
  const bw = Math.max(btn.getBoundingClientRect().width, 64);
  const bh = Math.max(btn.getBoundingClientRect().height, 36);
  const maxX = Math.max(margin, window.innerWidth - bw - margin);
  const maxY = Math.max(92, window.innerHeight - bh - 92);

  const randomX = margin + Math.random() * Math.max(20, maxX - margin);
  const randomY = 82 + Math.random() * Math.max(40, maxY - 82);

  btn.style.left = `${Math.round(randomX)}px`;
  btn.style.top = `${Math.round(randomY)}px`;
}

function resetNoButtonPosition(btn) {
  btn.classList.remove("floating-dodge");
  btn.style.left = "";
  btn.style.top = "";
  const home = noBtnHomes.get(btn);
  if (home && btn.parentElement !== home) {
    home.appendChild(btn);
  }
}

function resetQuestionButtons() {
  noCount1 = 0;
  noCount4 = 0;

  yesBtn1.style.padding = "";
  yesBtn1.style.fontSize = "";
  noBtn1.style.transform = "";
  noBtn1.style.opacity = "";
  hint1.textContent = CONFIG.hintsQ1[0];
  resetNoButtonPosition(noBtn1);

  yesBtn4.style.padding = "";
  yesBtn4.style.fontSize = "";
  noBtn4.style.transform = "";
  noBtn4.style.opacity = "";
  hint4.textContent = CONFIG.hintsQ2[0];
  resetNoButtonPosition(noBtn4);
}

takeoverYesBtn.addEventListener("click", () => {
  burstHearts(window.innerWidth / 2, window.innerHeight / 2, 56, true);
  const cb = takeoverCallback;
  takeoverCallback = null;
  yesTakeover.classList.add("hidden");
  if (cb) setTimeout(cb, 260);
});

setupQuestionFlow({
  yesBtn: yesBtn1,
  noBtn: noBtn1,
  hintEl: hint1,
  cardEl: card1,
  hints: CONFIG.hintsQ1,
  getCount: () => noCount1,
  setCount: (v) => (noCount1 = v),
  takeoverMsg: "Vera vazhi illa pondatti... ippo YES click pannu! 😘❤️",
  onYes: () => {
    setTimeout(() => goToScreen(2), 460);
  },
});

setupQuestionFlow({
  yesBtn: yesBtn4,
  noBtn: noBtn4,
  hintEl: hint4,
  cardEl: card4,
  hints: CONFIG.hintsQ2,
  getCount: () => noCount4,
  setCount: (v) => (noCount4 = v),
  takeoverMsg: "Enakku theriyum nee enna romba miss panra nu... click YES! 🥹💝",
  onYes: () => {
    setTimeout(() => goToScreen(5), 520);
  },
});

/* ==========================================================================
   SCREEN 2 -> SCREEN 3
   ========================================================================== */

toMemoriesBtn.addEventListener("click", () => {
  const rect = toMemoriesBtn.getBoundingClientRect();
  burstHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 24, false);
  setTimeout(() => goToScreen(3), 240);
});

/* ==========================================================================
   SCREEN 3: PHOTO SLIDESHOW (5 PHOTOS)
   ========================================================================== */

function buildSlideDots() {
  slideDots.innerHTML = "";
  CONFIG.memories.forEach((_, i) => {
    const dot = document.createElement("span");
    dot.className = "slide-dot";
    if (i === 0) dot.classList.add("active");
    slideDots.appendChild(dot);
  });
}

function buildMiniCollage() {
  miniCollage.innerHTML = "";
  CONFIG.memories.forEach((m, idx) => {
    const img = document.createElement("img");
    img.src = m.src;
    img.alt = `Memory ${idx + 1}`;
    img.className = "mini-pic";
    miniCollage.appendChild(img);
  });
}

function preloadMemories() {
  CONFIG.memories.forEach((m) => {
    const pre = new Image();
    pre.src = m.src;
  });
}

function renderMemory(index, immediate = false) {
  const item = CONFIG.memories[index];
  if (!item) return;

  const apply = () => {
    polaroidFrame.style.setProperty("--tilt", item.tilt || "-0.8deg");
    memoryPhoto.classList.remove("ken-burns");
    memoryPhoto.src = item.src;
    memoryPhoto.alt = `Namma memory ${index + 1}`;
    memoryCaption.textContent = item.caption;
    memoryCounter.textContent = `${index + 1} / ${CONFIG.memories.length}`;

    // Re-trigger smooth zoom + fade-in
    void memoryPhoto.offsetWidth;
    memoryPhoto.classList.add("ken-burns");

    polaroidFrame.classList.remove("swap-out", "swap-in");
    void polaroidFrame.offsetWidth;
    polaroidFrame.classList.add("swap-in");

    Array.from(slideDots.children).forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
      dot.classList.toggle("done", i < index);
    });

    memoryTransitioning = false;
  };

  if (immediate) {
    apply();
  } else {
    memoryTransitioning = true;
    polaroidFrame.classList.remove("swap-in");
    polaroidFrame.classList.add("swap-out");
    setTimeout(apply, 340);
  }
}

nextPhotoBtn.addEventListener("click", () => {
  if (memoryTransitioning) return;

  const rect = nextPhotoBtn.getBoundingClientRect();
  burstHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 14, false);

  if (memoryIndex < CONFIG.memories.length - 1) {
    memoryIndex += 1;
    renderMemory(memoryIndex, false);
  } else {
    // Finished all 5 photos -> show emotional ending card
    memoryActiveCard.classList.add("hidden");
    memoryFinaleCard.classList.remove("hidden");
    memoryFinaleCard.classList.add("reveal");
    burstHearts(window.innerWidth / 2, window.innerHeight * 0.42, 34, true);
  }
});

oneMoreSurpriseBtn.addEventListener("click", () => {
  const rect = oneMoreSurpriseBtn.getBoundingClientRect();
  burstHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 28, true);
  setTimeout(() => goToScreen(4), 300);
});

/* ==========================================================================
   SCREEN 5: LIVE COUNTDOWN TIMER (IST / Asia/Kolkata)
   ========================================================================== */

const TARGET_UTC_MS = new Date(CONFIG.targetIsoIST).getTime();

function pad2(n) {
  return String(Math.max(0, n)).padStart(2, "0");
}

function setDigit(el, value, key) {
  if (prevDigits[key] === value) return;
  prevDigits[key] = value;
  el.textContent = value;
  el.classList.remove("tick");
  void el.offsetWidth;
  el.classList.add("tick");
}

function formatCurrentIST() {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: CONFIG.timeZone,
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    }).format(new Date());
  } catch {
    return "Asia/Kolkata";
  }
}

function updateCountdown() {
  const now = Date.now();
  const diff = TARGET_UTC_MS - now;

  if (diff <= 0) {
    setDigit(cdDays, "00", "d");
    setDigit(cdHours, "00", "h");
    setDigit(cdMinutes, "00", "m");
    setDigit(cdSeconds, "00", "s");
    arrivedBanner.classList.remove("hidden");
    istMeta.textContent = `Ippo IST time: ${formatCurrentIST()} • Namma naal vandhuruchu! ❤️`;
    return;
  }

  arrivedBanner.classList.add("hidden");

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  setDigit(cdDays, pad2(days), "d");
  setDigit(cdHours, pad2(hours), "h");
  setDigit(cdMinutes, pad2(minutes), "m");
  setDigit(cdSeconds, pad2(seconds), "s");

  istMeta.textContent = `Live IST: ${formatCurrentIST()} • Target: Jan 17, 2027, 8:00 AM IST`;
}

function startCountdown() {
  stopCountdown();
  prevDigits = { d: "", h: "", m: "", s: "" };
  updateCountdown();
  countdownTimerId = setInterval(updateCountdown, 1000);
}

function stopCountdown() {
  if (countdownTimerId) {
    clearInterval(countdownTimerId);
    countdownTimerId = null;
  }
}

replayBtn.addEventListener("click", () => {
  resetQuestionButtons();
  goToScreen(1);
});

/* ==========================================================================
   AMBIENT STARS & FLOATING HEARTS
   ========================================================================== */

function initStars() {
  const count = 48;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    s.className = "star";
    const size = 2 + Math.random() * 3.5;
    s.style.width = `${size}px`;
    s.style.height = `${size}px`;
    s.style.left = `${Math.random() * 100}%`;
    s.style.top = `${Math.random() * 100}%`;
    s.style.setProperty("--dur", `${2.8 + Math.random() * 4.2}s`);
    s.style.setProperty("--delay", `${Math.random() * 5}s`);
    frag.appendChild(s);
  }
  starsLayer.appendChild(frag);
}

function spawnFloatingHeart() {
  if (document.hidden) return;
  const h = document.createElement("span");
  h.className = "float-heart";

  const isCinema = body.classList.contains("theme-cinema");
  const pool = isCinema
    ? ["❤️", "💖", "✨", "💕", "💗", "🌟"]
    : ["❤️", "💕", "💖", "💗", "💓", "🌸"];

  h.textContent = pool[Math.floor(Math.random() * pool.length)];
  h.style.left = `${Math.random() * 98}%`;
  h.style.fontSize = `${14 + Math.random() * 18}px`;
  h.style.setProperty("--dur", `${7.5 + Math.random() * 5.5}s`);
  h.style.setProperty("--delay", "0s");
  h.style.setProperty("--sway", `${(Math.random() - 0.5) * 90}px`);
  h.style.setProperty("--max-op", `${0.48 + Math.random() * 0.4}`);

  floatingHeartsLayer.appendChild(h);
  setTimeout(() => h.remove(), 14000);
}

/* ==========================================================================
   HEART BURST & SPARKLE CANVAS FX
   ========================================================================== */

let particles = [];
let fxAnimating = false;

function resizeCanvas() {
  fxCanvas.width = window.innerWidth;
  fxCanvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function drawHeart(ctx, x, y, size, color, alpha, rotation) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.globalAlpha = Math.max(0, alpha);
  ctx.fillStyle = color;
  ctx.beginPath();
  const s = size * 0.5;
  ctx.moveTo(0, s * 0.6);
  ctx.bezierCurveTo(-s * 1.4, -s * 0.4, -s * 0.8, -s * 1.5, 0, -s * 0.6);
  ctx.bezierCurveTo(s * 0.8, -s * 1.5, s * 1.4, -s * 0.4, 0, s * 0.6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function burstHearts(x, y, count = 24, includeGold = false) {
  const colors = includeGold
    ? ["#ff2e63", "#ff5c8a", "#fb7185", "#ffd166", "#fff1f2", "#e11d48"]
    : ["#ff2e63", "#ff5c8a", "#fb7185", "#fda4af", "#e11d48"];

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2.4 + Math.random() * 7.2;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (2 + Math.random() * 2.5),
      size: 10 + Math.random() * 14,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      decay: 0.012 + Math.random() * 0.012,
      gravity: 0.11 + Math.random() * 0.06,
      rot: (Math.random() - 0.5) * 0.9,
      vRot: (Math.random() - 0.5) * 0.08,
      sparkle: includeGold && Math.random() > 0.72,
    });
  }

  if (!fxAnimating) {
    fxAnimating = true;
    requestAnimationFrame(stepFx);
  }
}

function stepFx() {
  fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity;
    p.vx *= 0.99;
    p.alpha -= p.decay;
    p.rot += p.vRot;

    if (p.alpha <= 0) {
      particles.splice(i, 1);
      continue;
    }

    if (p.sparkle) {
      fxCtx.save();
      fxCtx.globalAlpha = Math.max(0, p.alpha);
      fxCtx.fillStyle = "#fff4cc";
      fxCtx.shadowColor = "#ffd166";
      fxCtx.shadowBlur = 12;
      fxCtx.beginPath();
      fxCtx.arc(p.x, p.y, p.size * 0.28, 0, Math.PI * 2);
      fxCtx.fill();
      fxCtx.restore();
    } else {
      drawHeart(fxCtx, p.x, p.y, p.size, p.color, p.alpha, p.rot);
    }
  }

  if (particles.length > 0) {
    requestAnimationFrame(stepFx);
  } else {
    fxAnimating = false;
  }
}

/* ==========================================================================
   OPTIONAL SOFT ROMANTIC MUSIC TOGGLE (OFFLINE WEB AUDIO + MP3 SUPPORT)
   ========================================================================== */

let audioCtx = null;
let musicPlaying = false;
let melodyTimer = null;
let customAudio = null;

// Gentle dreamy arpeggio in F major (music-box feel)
const MELODY_NOTES = [
  349.23, 440.0, 523.25, 659.25, 523.25, 440.0, // Fmaj7
  293.66, 349.23, 440.0, 523.25, 440.0, 349.23, // Dm7
  233.08, 293.66, 349.23, 440.0, 349.23, 293.66, // Bbmaj7
  261.63, 329.63, 392.0, 523.25, 392.0, 329.63, // Cmaj
];
let noteIdx = 0;

function playSoftNote(freq) {
  if (!audioCtx || !musicPlaying) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const osc2 = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, now);

  osc2.type = "triangle";
  osc2.frequency.setValueAtTime(freq * 2, now);

  const subGain = audioCtx.createGain();
  subGain.gain.setValueAtTime(0.08, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.065, now + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);

  osc.connect(gain);
  osc2.connect(subGain);
  subGain.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start(now);
  osc2.start(now);
  osc.stop(now + 2.3);
  osc2.stop(now + 2.3);
}

function toggleMusic() {
  if (CONFIG.customAudioSrc) {
    if (!customAudio) {
      customAudio = new Audio(CONFIG.customAudioSrc);
      customAudio.loop = true;
      customAudio.volume = 0.55;
    }
    if (!musicPlaying) {
      customAudio.play().catch(() => {});
      musicPlaying = true;
    } else {
      customAudio.pause();
      musicPlaying = false;
    }
  } else {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    if (!musicPlaying) {
      musicPlaying = true;
      playSoftNote(MELODY_NOTES[noteIdx]);
      noteIdx = (noteIdx + 1) % MELODY_NOTES.length;
      melodyTimer = setInterval(() => {
        playSoftNote(MELODY_NOTES[noteIdx]);
        noteIdx = (noteIdx + 1) % MELODY_NOTES.length;
      }, 680);
    } else {
      musicPlaying = false;
      if (melodyTimer) {
        clearInterval(melodyTimer);
        melodyTimer = null;
      }
    }
  }

  musicToggle.classList.toggle("playing", musicPlaying);
  musicToggle.setAttribute("aria-pressed", String(musicPlaying));
  musicText.textContent = musicPlaying ? "Paatu Off" : "Paatu On";
}

musicToggle.addEventListener("click", toggleMusic);

/* ==========================================================================
   INITIALIZE
   ========================================================================== */

initStars();
buildSlideDots();
buildMiniCollage();
preloadMemories();

// Seed gentle floating hearts immediately and keep spawning
for (let i = 0; i < 6; i++) {
  setTimeout(spawnFloatingHeart, i * 420);
}
setInterval(spawnFloatingHeart, 820);
