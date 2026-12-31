// =========================================================
//  HAPPY NEW YEAR 2027 — FOR SANCHITA SHARMA (MOTO / SANCHUU)
// =========================================================

const slides = [
  {
    image: "images/1.jpeg",
    chapter: "Wish 01 • Beginning",
    title: "Meri Sabse Khoobsurat Dua",
    hinglish:
      "Naya saal to bas ek date hai, Sanchuu… mere liye har naya din tabhi khaas hota hai jab uski shuruat tumhari yaad aur us pyari si smile ke saath hoti hai.",
    english:
      "Out of every moment in 2026, loving you was effortlessly the best chapter of my life.",
    btnLabel: "Next Wish",
    btnEmoji: "✨",
  },
  {
    image: "images/2.jpeg",
    chapter: "Wish 02 • Meri Moto",
    title: "Thodi Si Nakhrewali, Poori Meri",
    hinglish:
      "Moto, tumhari woh chhoti-chhoti baatein, pyari si narazgi aur phir achanak has padna… sach kahoon, mere poore saal ki sabse favorite feeling tum hi ho.",
    english:
      "Here’s to another year of your adorable drama, endless laughter, and holding you close.",
    btnLabel: "Ek Aur Surprise",
    btnEmoji: "💖",
  },
  {
    image: "images/3.jpeg",
    chapter: "Wish 03 • Sukoon",
    title: "Jahan Dil Ko Chain Mile",
    hinglish:
      "Duniya ki saari bheed aur shor ke beech, Sanchita, tumhara naam sunte hi dil ko ek alag sa sukoon mil jaata hai. 2027 mein bas har pal tumhare saath chahiye.",
    english:
      "In a noisy world, your love has always been my calmest and happiest place to call home.",
    btnLabel: "Aur Aage Dekho",
    btnEmoji: "🌙",
  },
  {
    image: "images/4.jpeg",
    chapter: "Wish 04 • Muskurahat",
    title: "Teri Hasi Ka Jaadu",
    hinglish:
      "Dua hai 2027 mein tumhari hasi kabhi kam na ho, har sapna poora ho, aur jab bhi tum thak jaao… main bina kahe tumhara haath thaam kar saath khada rahoon.",
    english:
      "May this New Year bring you a thousand reasons to smile—and let me be one of them every single day.",
    btnLabel: "Next Memory",
    btnEmoji: "🌹",
  },
  {
    image: "images/5.jpeg",
    chapter: "Wish 05 • Forever Vibe",
    title: "Har Mausam Mein Tum",
    hinglish:
      "Sanchuu, log kehte hain waqt ke saath sab badal jaata hai… par tumhe dekh kar lagta hai ki kuch rishte har saal ke saath aur bhi khoobsurat hote jaate hain.",
    english:
      "Seasons change and calendars turn, yet my heart keeps choosing you over and over again.",
    btnLabel: "Dil Ki Baat",
    btnEmoji: "💌",
  },
  {
    image: "images/6.jpeg",
    chapter: "Wish 06 • Khwaab",
    title: "Saath Milkar Har Sapna",
    hinglish:
      "Moto, 2027 mein dher saari dates, late-night baatein, pagalpan aur anmol yaadein banani hain. Jo bhi chaho, sab poora ho—kyunki tum sabse best deserve karti ho.",
    english:
      "To more adventures, more selfies, more late-night talks, and building our sweetest dreams together.",
    btnLabel: "Almost There",
    btnEmoji: "🥂",
  },
  {
    image: "images/7.jpeg",
    chapter: "Wish 07 • Shukriya",
    title: "Thank You Meri Zindagi Mein Aane Ke Liye",
    hinglish:
      "Sanchita Sharma, shukriya mere har up-down mein mera saath dene ke liye, mujhe samajhne ke liye aur meri aam si zindagi ko itna khaas banane ke liye.",
    english:
      "Thank you for being my partner, my comfort, my safest secret, and my favorite notification.",
    btnLabel: "Last Wish",
    btnEmoji: "💫",
  },
  {
    image: "images/8.jpeg",
    chapter: "Wish 08 • Always Yours",
    title: "Happy New Year 2027, Jaan",
    hinglish:
      "Aaj, kal aur aane wale har saal… mera ek hi promise hai: main hamesha tumhari taraf rahunga, Moto. I love you beyond words, meri pyari Sanchuu.",
    english:
      "Every new year feels brighter simply because I get to walk into it hand in hand with you.",
    btnLabel: "Final Surprise",
    btnEmoji: "🎆",
  },
];

// DOM References
const introScreen = document.getElementById("introScreen");
const storyScreen = document.getElementById("storyScreen");
const finaleScreen = document.getElementById("finaleScreen");

const startBtn = document.getElementById("startBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const homeBtn = document.getElementById("homeBtn");
const replayBtn = document.getElementById("replayBtn");
const fireworksBtn = document.getElementById("fireworksBtn");
const musicBtn = document.getElementById("musicBtn");
const musicIcon = document.getElementById("musicIcon");
const whatsappReplyBtn = document.getElementById("whatsappReplyBtn");

const slideCard = document.getElementById("slideCard");
const slideImage = document.getElementById("slideImage");
const photoFrame = document.getElementById("photoFrame");
const chapterBadge = document.getElementById("chapterBadge");
const slideTitle = document.getElementById("slideTitle");
const slideHinglish = document.getElementById("slideHinglish");
const slideEnglish = document.getElementById("slideEnglish");
const nextBtnLabel = document.getElementById("nextBtnLabel");
const nextBtnEmoji = document.getElementById("nextBtnEmoji");
const progressBar = document.getElementById("progressBar");
const stepCounter = document.getElementById("stepCounter");
const miniGallery = document.getElementById("miniGallery");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const closeLightbox = document.getElementById("closeLightbox");

let currentIndex = 0;
let isAnimating = false;

// Preload all images for instant smooth transitions
slides.forEach((s) => {
  const img = new Image();
  img.src = s.image;
});

// Pre-fill WhatsApp reply button (opens WhatsApp share sheet with a sweet message)
const waMessage = encodeURIComponent(
  "Happy New Year 2027! Thank you itne pyaare surprise ke liye 💖 — Sanchuu"
);
whatsappReplyBtn.href = `https://wa.me/?text=${waMessage}`;

// Build mini gallery on Finale screen
slides.forEach((slide, idx) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "mini-thumb";
  btn.setAttribute("aria-label", `Open wish ${idx + 1}`);
  btn.innerHTML = `<img src="${slide.image}" alt="${slide.title}" loading="lazy" />`;
  btn.addEventListener("click", () => {
    currentIndex = idx;
    renderSlide(currentIndex, "forward");
    showScreen(storyScreen);
    launchFireworkBurst(2);
  });
  miniGallery.appendChild(btn);
});

// Screen Switch Helper
function showScreen(target) {
  [introScreen, storyScreen, finaleScreen].forEach((s) => {
    s.classList.remove("active");
  });
  target.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Render Current Slide
function renderSlide(index, direction = "forward") {
  const data = slides[index];
  slideImage.src = data.image;
  slideImage.alt = `${data.title} - Sanchita Sharma`;
  chapterBadge.textContent = data.chapter;
  slideTitle.textContent = data.title;
  slideHinglish.textContent = data.hinglish;
  slideEnglish.textContent = `“${data.english}”`;
  nextBtnLabel.textContent = data.btnLabel;
  nextBtnEmoji.textContent = data.btnEmoji;

  const pct = ((index + 1) / slides.length) * 100;
  progressBar.style.width = `${pct}%`;
  stepCounter.textContent = `${index + 1} / ${slides.length}`;

  prevBtn.style.visibility = "visible";
  prevBtn.textContent = index === 0 ? "← Cover" : "← Back";

  slideCard.classList.remove("switching-out", "switching-out-back", "switching-in");
  void slideCard.offsetWidth;
  slideCard.classList.add("switching-in");

  if (direction === "forward") {
    launchHeartBurst(window.innerWidth / 2, window.innerHeight * 0.45);
  }
}

function goToSlide(nextIndex, direction = "forward") {
  if (isAnimating) return;
  isAnimating = true;

  slideCard.classList.add(
    direction === "back" ? "switching-out-back" : "switching-out"
  );

  setTimeout(() => {
    if (nextIndex < 0) {
      showScreen(introScreen);
      isAnimating = false;
      return;
    }
    if (nextIndex >= slides.length) {
      showScreen(finaleScreen);
      launchFireworkBurst(5);
      isAnimating = false;
      return;
    }
    currentIndex = nextIndex;
    renderSlide(currentIndex, direction);
    launchFireworkBurst(1);
    isAnimating = false;
  }, 240);
}

// Event Listeners
startBtn.addEventListener("click", () => {
  currentIndex = 0;
  renderSlide(0, "forward");
  showScreen(storyScreen);
  launchFireworkBurst(3);
  if (!musicPlaying) {
    startMusic();
  }
});

nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1, "forward"));
prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1, "back"));

homeBtn.addEventListener("click", () => {
  showScreen(introScreen);
  launchFireworkBurst(2);
});

replayBtn.addEventListener("click", () => {
  currentIndex = 0;
  renderSlide(0, "forward");
  showScreen(storyScreen);
  launchFireworkBurst(3);
});

fireworksBtn.addEventListener("click", () => {
  launchFireworkBurst(6);
  launchHeartBurst(window.innerWidth / 2, window.innerHeight * 0.35);
});

// Touch Swipe Support (mobile friendly)
let touchStartX = 0;
let touchEndX = 0;

storyScreen.addEventListener(
  "touchstart",
  (e) => {
    touchStartX = e.changedTouches[0].screenX;
  },
  { passive: true }
);

storyScreen.addEventListener(
  "touchend",
  (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 55) {
      if (diff > 0) goToSlide(currentIndex + 1, "forward");
      else goToSlide(currentIndex - 1, "back");
    }
  },
  { passive: true }
);

// Keyboard Navigation
document.addEventListener("keydown", (e) => {
  if (lightbox.classList.contains("open") && e.key === "Escape") {
    closeLightboxModal();
    return;
  }
  if (!storyScreen.classList.contains("active")) return;
  if (e.key === "ArrowRight") goToSlide(currentIndex + 1, "forward");
  if (e.key === "ArrowLeft") goToSlide(currentIndex - 1, "back");
});

// Lightbox Zoom
function openLightboxModal() {
  const data = slides[currentIndex];
  lightboxImg.src = data.image;
  lightboxCaption.textContent = data.title;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightboxModal() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

photoFrame.addEventListener("click", openLightboxModal);
photoFrame.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openLightboxModal();
  }
});
closeLightbox.addEventListener("click", closeLightboxModal);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightboxModal();
});

// Tap anywhere sparkles
document.addEventListener("click", (e) => {
  if (e.target.closest("button") || e.target.closest("a") || e.target.closest(".photo-frame")) return;
  spawnSparklePop(e.clientX, e.clientY);
});

// =========================================================
//  GENTLE ROMANTIC MUSIC BOX (Web Audio API — no MP3 needed)
// =========================================================
let audioCtx = null;
let musicInterval = null;
let musicPlaying = false;
let noteStep = 0;

// Soft dreamy pentatonic progression (Hz)
const melody = [
  523.25, 659.25, 783.99, 659.25,
  587.33, 698.46, 880.00, 698.46,
  523.25, 659.25, 783.99, 1046.50,
  987.77, 783.99, 659.25, 587.33,
];

function playSoftNote(freq) {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.045, now + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);

  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + 1.15);
}

function startMusic() {
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    if (musicInterval) clearInterval(musicInterval);
    musicPlaying = true;
    musicIcon.textContent = "🎵";
    musicBtn.classList.add("playing");

    playSoftNote(melody[noteStep % melody.length]);
    noteStep++;
    musicInterval = setInterval(() => {
      playSoftNote(melody[noteStep % melody.length]);
      noteStep++;
    }, 680);
  } catch {
    // Audio unavailable — silently ignore
  }
}

function stopMusic() {
  musicPlaying = false;
  if (musicInterval) clearInterval(musicInterval);
  musicIcon.textContent = "🔇";
  musicBtn.classList.remove("playing");
}

musicBtn.addEventListener("click", () => {
  if (musicPlaying) stopMusic();
  else startMusic();
});

// =========================================================
//  CANVAS: TWINKLING STARS, FIREWORKS & FLOATING HEARTS
// =========================================================
const canvas = document.getElementById("fxCanvas");
const ctx = canvas.getContext("2d");

let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

window.addEventListener("resize", () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

const stars = Array.from({ length: 65 }, () => ({
  x: Math.random() * width,
  y: Math.random() * height,
  r: Math.random() * 1.6 + 0.4,
  alpha: Math.random(),
  speed: Math.random() * 0.015 + 0.005,
}));

const particles = [];
const palette = ["#f7d57e", "#ffe8a3", "#ff94b8", "#ff6b9d", "#ffffff", "#d8b4fe"];

function createFirework(x, y, count = 34) {
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
    const speed = Math.random() * 3.8 + 1.4;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      decay: Math.random() * 0.016 + 0.011,
      size: Math.random() * 2.5 + 1.2,
      color: palette[Math.floor(Math.random() * palette.length)],
      gravity: 0.055,
      type: "spark",
    });
  }
}

function launchFireworkBurst(count = 2) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const x = width * (0.16 + Math.random() * 0.68);
      const y = height * (0.12 + Math.random() * 0.36);
      createFirework(x, y, 30);
    }, i * 260);
  }
}

function launchHeartBurst(x, y) {
  for (let i = 0; i < 10; i++) {
    particles.push({
      x: x + (Math.random() - 0.5) * 90,
      y: y + (Math.random() - 0.5) * 40,
      vx: (Math.random() - 0.5) * 1.4,
      vy: -(Math.random() * 1.8 + 1.2),
      alpha: 1,
      decay: 0.012 + Math.random() * 0.008,
      size: 12 + Math.random() * 8,
      color: Math.random() > 0.5 ? "#ff94b8" : "#f7d57e",
      gravity: -0.01,
      type: "heart",
    });
  }
}

function spawnSparklePop(x, y) {
  createFirework(x, y, 16);
}

function animateCanvas() {
  ctx.clearRect(0, 0, width, height);

  // Twinkling stars
  stars.forEach((s) => {
    s.alpha += s.speed;
    const opacity = 0.25 + Math.abs(Math.sin(s.alpha)) * 0.7;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 240, 210, ${opacity.toFixed(2)})`;
    ctx.fill();
  });

  // Fireworks & hearts
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity;
    p.alpha -= p.decay;

    if (p.alpha <= 0) {
      particles.splice(i, 1);
      continue;
    }

    ctx.save();
    ctx.globalAlpha = p.alpha;
    if (p.type === "heart") {
      ctx.font = `${p.size}px serif`;
      ctx.fillStyle = p.color;
      ctx.fillText("❤", p.x, p.y);
    } else {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    }
    ctx.restore();
  }

  requestAnimationFrame(animateCanvas);
}

animateCanvas();

// Gentle welcome fireworks
setTimeout(() => launchFireworkBurst(3), 450);
setInterval(() => {
  if (finaleScreen.classList.contains("active")) {
    launchFireworkBurst(1);
  } else if (introScreen.classList.contains("active") && Math.random() > 0.45) {
    launchFireworkBurst(1);
  }
}, 2600);
