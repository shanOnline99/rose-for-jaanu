// ==========================================
// 🌹 A Rose for Jaanu - Interactive Script
// ==========================================

const garden = document.getElementById("garden");
const bloomBtn = document.getElementById("bloomBtn");
const intro = document.getElementById("intro");
const hearts = document.getElementById("hearts");
const petalHint = document.getElementById("petalHint");

// Envelope & Letter Elements
const envelopeSection = document.getElementById("envelopeSection");
const envelope = document.getElementById("envelope");
const waxSeal = document.getElementById("waxSeal");
const letterStage = document.getElementById("letterStage");
const journeySection = document.getElementById("journeySection");
const messageEl = document.getElementById("message");
const cursorEl = document.getElementById("cursor");
const skipBtn = document.getElementById("skipBtn");

// Petal Reasons Modal
const reasonModal = document.getElementById("reasonModal");
const reasonBackdrop = document.getElementById("reasonBackdrop");
const reasonCloseBtn = document.getElementById("reasonCloseBtn");
const reasonNumber = document.getElementById("reasonNumber");
const reasonQuote = document.getElementById("reasonQuote");

// Canvas for petals & sparkles
const canvas = document.getElementById("fxCanvas");
const ctx = canvas.getContext("2d");

let hasBloomed = false;
let isEnvelopeOpened = false;
let typewriterTimeout = null;

// ==========================================
// 1. 🎵 Audio & Sound Effects
// ==========================================
const AudioContextClass = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function getAudioContext() {
  if (!audioCtx && AudioContextClass) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

// Magical Crystalline Sparkle Chime (Web Audio API - 100% reliable)
function playSparkleChime() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98, 2093.00]; // C5 to C7
  const now = ctx.currentTime;

  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + idx * 0.08);

    // Warm bell envelope
    gain.gain.setValueAtTime(0, now + idx * 0.08);
    gain.gain.linearRampToValueAtTime(0.14, now + idx * 0.08 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 1.2);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now + idx * 0.08);
    osc.stop(now + idx * 0.08 + 1.3);
  });
}

// ==========================================
// 2. 🌹 Blooming Flow & Envelope Reveal
// ==========================================
bloomBtn.addEventListener("click", () => {
  getAudioContext();

  if (!hasBloomed) {
    hasBloomed = true;

    // Trigger rose bloom animation
    garden.classList.add("bloomed");
    intro.textContent = "Every petal is a little reminder of my feelings for you.";
    bloomBtn.classList.add("hidden");

    // Play magical sparkle chime
    playSparkleChime();

    // Release celebratory floating hearts
    releaseHearts(30);

    // Reveal petal interaction hint
    setTimeout(() => {
      petalHint.classList.add("visible");
    }, 1800);

    // Smoothly reveal the wax-sealed envelope after blooming
    setTimeout(() => {
      envelopeSection.classList.add("show");
      envelopeSection.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 2400);

    // Glide in the floating paper plane for the real rose delivery
    setTimeout(() => {
      if (paperPlaneFab) {
        paperPlaneFab.classList.add("visible");
      }
    }, 3000);
  }
});

// Wax Seal Click to Open Envelope
waxSeal.addEventListener("click", openEnvelope);
waxSeal.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openEnvelope();
  }
});

function openEnvelope() {
  if (isEnvelopeOpened) return;
  isEnvelopeOpened = true;

  waxSeal.classList.add("broken");

  // Create burst of sparkles at wax seal position
  const rect = waxSeal.getBoundingClientRect();
  createBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 24);

  setTimeout(() => {
    envelope.classList.add("opened");
  }, 350);

  setTimeout(() => {
    envelopeSection.style.transition = "opacity 0.8s, transform 0.8s";
    envelopeSection.style.opacity = "0";
    envelopeSection.style.transform = "scale(0.9)";

    setTimeout(() => {
      envelopeSection.style.display = "none";
      letterStage.classList.add("visible");
      journeySection.classList.add("visible");
      letterStage.scrollIntoView({ behavior: "smooth", block: "center" });
      startTypewriter();
    }, 600);
  }, 1000);
}

// ==========================================
// 3. 💌 Typewriter Effect for Love Note
// ==========================================
const fullLetterText = `We haven’t crossed paths in person yet,
but I just wanted to build something a little different to make you smile.

You simply seem like an amazing person with the coolest vibe,
so consider this just a little digital rose to brighten your day.

Hope it brought a smile to your face, Jaanu.`;

function startTypewriter() {
  let index = 0;
  messageEl.textContent = "";
  skipBtn.style.display = "inline-block";

  function typeNextChar() {
    if (index < fullLetterText.length) {
      const char = fullLetterText.charAt(index);
      messageEl.textContent += char;
      index++;

      // Natural human typing pauses
      let delay = 35;
      if (char === ',' || char === '—') delay = 160;
      else if (char === '.' || char === '\n') delay = 320;

      typewriterTimeout = setTimeout(typeNextChar, delay);
    } else {
      cursorEl.style.display = "none";
      skipBtn.style.display = "none";
    }
  }

  typeNextChar();
}

skipBtn.addEventListener("click", () => {
  clearTimeout(typewriterTimeout);
  messageEl.textContent = fullLetterText;
  cursorEl.style.display = "none";
  skipBtn.style.display = "none";
});

// ==========================================
// 4. 🌹 "Reasons Why You're Special" Petals
// ==========================================
const reasons = [
  "You love hitting the gym",
  "A true SUV lover",
  "The sweetest dog lover",
  "You love your mom the most",
  "You are such a pretty girl",
  "You love playing sports like badminton",
  "Your pretty eyes",
  "How hard you work for yourself",
  "The stylish way you dress",
  "Your cute, pretty cheeks n smile",
  "Your sweet, pretty voice",
  "Your passion for tech"
];

document.querySelectorAll(".petal").forEach((petal) => {
  petal.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!hasBloomed) return;

    const idx = parseInt(petal.getAttribute("data-index"), 10) - 1;
    showReason(idx + 1, reasons[idx % reasons.length]);
    petal.classList.add("visited");

    // Spawn tiny heart sparkle at petal
    const rect = petal.getBoundingClientRect();
    createBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 8);
  });
});

function showReason(num, quote) {
  reasonNumber.textContent = num;
  reasonQuote.textContent = `"${quote}"`;
  reasonModal.classList.add("active");
  reasonModal.setAttribute("aria-hidden", "false");
}

function hideReason() {
  reasonModal.classList.remove("active");
  reasonModal.setAttribute("aria-hidden", "true");
}

reasonCloseBtn.addEventListener("click", hideReason);
reasonBackdrop.addEventListener("click", hideReason);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && reasonModal.classList.contains("active")) {
    hideReason();
  }
});

// Floating HTML hearts generator (for bloom celebration)
function releaseHearts(count) {
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = ["♥", "♡", "❤", "✦", "✨"][Math.floor(Math.random() * 5)];
    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = 12 + Math.random() * 20 + "px";
    heart.style.animationDelay = Math.random() * 1.5 + "s";
    heart.style.animationDuration = 4 + Math.random() * 3 + "s";

    hearts.appendChild(heart);
    heart.addEventListener("animationend", () => heart.remove());
  }
}

// ==========================================
// 5. ✨ Canvas FX: Falling Rose Petals & Sparkle Trail
// ==========================================
let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

window.addEventListener("resize", () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

// Falling Rose Petals System
class Petal {
  constructor() {
    this.reset(true);
  }

  reset(initial = false) {
    this.x = Math.random() * width;
    this.y = initial ? Math.random() * height : -30;
    this.size = 12 + Math.random() * 14;
    this.speedY = 0.8 + Math.random() * 1.4;
    this.speedX = (Math.random() - 0.5) * 0.8;
    this.rotation = Math.random() * Math.PI * 2;
    this.rotationSpeed = (Math.random() - 0.5) * 0.025;
    this.sway = Math.random() * Math.PI * 2;
    this.swaySpeed = 0.02 + Math.random() * 0.02;
    this.opacity = 0.45 + Math.random() * 0.4;
    this.hue = 345 + Math.random() * 10; // Rosy crimson
  }

  update() {
    this.sway += this.swaySpeed;
    this.x += Math.sin(this.sway) * 0.9 + this.speedX;
    this.y += this.speedY;
    this.rotation += this.rotationSpeed;

    if (this.y > height + 30 || this.x < -30 || this.x > width + 30) {
      this.reset();
    }
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    ctx.globalAlpha = this.opacity;

    // Realistic curved 3D petal shape
    ctx.beginPath();
    ctx.moveTo(0, -this.size * 0.7);
    ctx.bezierCurveTo(this.size * 0.6, -this.size * 0.5, this.size * 0.6, this.size * 0.5, 0, this.size * 0.7);
    ctx.bezierCurveTo(-this.size * 0.6, this.size * 0.5, -this.size * 0.6, -this.size * 0.5, 0, -this.size * 0.7);

    // Gradient shading
    const grad = ctx.createLinearGradient(0, -this.size, 0, this.size);
    grad.addColorStop(0, `hsla(${this.hue}, 85%, 68%, 0.95)`);
    grad.addColorStop(0.5, `hsla(${this.hue - 5}, 90%, 48%, 0.85)`);
    grad.addColorStop(1, `hsla(${this.hue - 10}, 85%, 28%, 0.7)`);

    ctx.fillStyle = grad;
    ctx.fill();
    ctx.restore();
  }
}

// Particle System for Sparkle Cursor Trail & Bursts
const particles = [];

class SparkleParticle {
  constructor(x, y, isBurst = false) {
    this.x = x;
    this.y = y;
    this.isBurst = isBurst;
    this.size = isBurst ? 2 + Math.random() * 4 : 1.5 + Math.random() * 3;
    this.alpha = 1;
    this.decay = isBurst ? 0.02 + Math.random() * 0.025 : 0.03 + Math.random() * 0.03;

    const angle = isBurst ? Math.random() * Math.PI * 2 : (Math.random() - 0.5) * Math.PI;
    const speed = isBurst ? 1.5 + Math.random() * 4 : 0.4 + Math.random() * 1.2;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed - (isBurst ? 0.5 : 1);

    // Mix of golden stardust and rosy pink
    this.color = Math.random() > 0.4 ? "#f7d070" : "#ff7da1";
    this.shape = Math.random() > 0.7 ? "heart" : "star";
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.alpha -= this.decay;
  }

  draw() {
    if (this.alpha <= 0) return;
    ctx.save();
    ctx.globalAlpha = Math.max(0, this.alpha);
    ctx.fillStyle = this.color;
    ctx.shadowColor = this.color;
    ctx.shadowBlur = 8;

    if (this.shape === "heart") {
      // Draw tiny heart
      const s = this.size;
      ctx.beginPath();
      ctx.moveTo(this.x, this.y);
      ctx.bezierCurveTo(this.x - s, this.y - s, this.x - s * 1.5, this.y + s * 0.5, this.x, this.y + s * 1.5);
      ctx.bezierCurveTo(this.x + s * 1.5, this.y + s * 0.5, this.x + s, this.y - s, this.x, this.y);
      ctx.fill();
    } else {
      // Draw glowing star particle
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

function createBurst(x, y, count = 14) {
  for (let i = 0; i < count; i++) {
    particles.push(new SparkleParticle(x, y, true));
  }
}

// Sparkle Cursor Trail on Mouse Move / Touch Move
let lastTrailTime = 0;
function spawnTrail(x, y) {
  const now = performance.now();
  if (now - lastTrailTime > 25) { // throttle to maintain 60fps
    lastTrailTime = now;
    particles.push(new SparkleParticle(x, y, false));
  }
}

window.addEventListener("mousemove", (e) => {
  spawnTrail(e.clientX, e.clientY);
});

window.addEventListener("touchmove", (e) => {
  if (e.touches.length > 0) {
    spawnTrail(e.touches[0].clientX, e.touches[0].clientY);
  }
}, { passive: true });

// Click anywhere for a delicate mini burst
window.addEventListener("click", (e) => {
  // Only burst if not clicking buttons or interactive elements
  if (!e.target.closest("button, a, input, textarea, .wax-seal, .petal, .rose-modal-card, .sorry-card")) {
    createBurst(e.clientX, e.clientY, 10);
  }
});

// ==========================================
// 6. ✈️ Win-Win Real Rose Delivery & Weekend Calendar
// ==========================================
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = "f405ef10-b961-4442-b4af-ae97810b13b1";

const paperPlaneFab = document.getElementById("paperPlaneFab");
const openRoseModalFromTimeline = document.getElementById("openRoseModalFromTimeline");
const launchPlane = document.getElementById("launchPlane");

const realRoseModal = document.getElementById("realRoseModal");
const realRoseBackdrop = document.getElementById("realRoseBackdrop");
const realRoseClose = document.getElementById("realRoseClose");

const stepChoice = document.getElementById("stepChoice");
const stepForm = document.getElementById("stepForm");
const stepSuccess = document.getElementById("stepSuccess");

const chooseDeliveryBtn = document.getElementById("chooseDeliveryBtn");
const chooseInPersonBtn = document.getElementById("chooseInPersonBtn");
const stepBackBtn = document.getElementById("stepBackBtn");

const formBadge = document.getElementById("formBadge");
const formTitle = document.getElementById("formTitle");
const formSubtitle = document.getElementById("formSubtitle");
const placeLabel = document.getElementById("placeLabel");
const calendarGroup = document.getElementById("calendarGroup");
const placeChips = document.getElementById("placeChips");
const placeInput = document.getElementById("placeInput");
const formError = document.getElementById("formError");
const realRoseForm = document.getElementById("realRoseForm");
const sendPlaneBtn = document.getElementById("sendPlaneBtn");
const sendBtnText = document.getElementById("sendBtnText");

const calMonthLabel = document.getElementById("calMonthLabel");
const calPrevBtn = document.getElementById("calPrevBtn");
const calNextBtn = document.getElementById("calNextBtn");
const calDays = document.getElementById("calDays");
const selectedDateDisplay = document.getElementById("selectedDateDisplay");

const successSummary = document.getElementById("successSummary");
const successDetails = document.getElementById("successDetails");
const successCloseBtn = document.getElementById("successCloseBtn");

let selectedMode = null; // "delivery" | "in-person"
let selectedWeekendDate = null; // Date object
let selectedWeekendText = "";

const todayNow = new Date();
const todayMidnight = new Date(todayNow.getFullYear(), todayNow.getMonth(), todayNow.getDate());

// Check if current month still has any weekend days left; if not, start on next month
function getInitialCalendarMonth() {
  const year = todayMidnight.getFullYear();
  const month = todayMidnight.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  for (let d = todayMidnight.getDate(); d <= daysInMonth; d++) {
    const dow = new Date(year, month, d).getDay();
    if (dow === 0 || dow === 6) {
      return { year, month };
    }
  }
  const next = new Date(year, month + 1, 1);
  return { year: next.getFullYear(), month: next.getMonth() };
}

const minCal = getInitialCalendarMonth();
let calYear = minCal.year;
let calMonth = minCal.month;

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const DAY_NAMES = [
  "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"
];

function renderWeekendCalendar() {
  calMonthLabel.textContent = `${MONTH_NAMES[calMonth]} ${calYear}`;
  calDays.innerHTML = "";

  // Disable Prev button if on the earliest allowed month
  const isAtMinMonth = calYear === minCal.year && calMonth === minCal.month;
  calPrevBtn.disabled = isAtMinMonth;

  // Limit browsing to 6 months ahead
  const monthsAhead = (calYear - minCal.year) * 12 + (calMonth - minCal.month);
  calNextBtn.disabled = monthsAhead >= 6;

  const firstDayOfWeek = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();

  // Leading empty slots
  for (let i = 0; i < firstDayOfWeek; i++) {
    const empty = document.createElement("span");
    empty.className = "cal-day empty";
    calDays.appendChild(empty);
  }

  // Render days 1..daysInMonth
  for (let day = 1; day <= daysInMonth; day++) {
    const cellDate = new Date(calYear, calMonth, day);
    const dow = cellDate.getDay();
    const isWeekend = dow === 0 || dow === 6; // Sunday (0) or Saturday (6)
    const isUpcomingOrToday = cellDate >= todayMidnight;
    const isSelectable = isWeekend && isUpcomingOrToday;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cal-day";
    btn.textContent = day;

    if (isSelectable) {
      btn.classList.add("weekend-available");
      btn.setAttribute("aria-label", `${DAY_NAMES[dow]}, ${MONTH_NAMES[calMonth]} ${day}, ${calYear}`);

      if (
        selectedWeekendDate &&
        selectedWeekendDate.getFullYear() === calYear &&
        selectedWeekendDate.getMonth() === calMonth &&
        selectedWeekendDate.getDate() === day
      ) {
        btn.classList.add("selected");
      }

      btn.addEventListener("click", () => {
        selectedWeekendDate = cellDate;
        selectedWeekendText = `${DAY_NAMES[dow]}, ${MONTH_NAMES[calMonth]} ${day}, ${calYear}`;
        selectedDateDisplay.textContent = `Selected: ${selectedWeekendText} ✨`;
        formError.textContent = "";
        renderWeekendCalendar();
      });
    } else {
      btn.classList.add("disabled");
      btn.disabled = true;
      btn.setAttribute("aria-disabled", "true");
    }

    calDays.appendChild(btn);
  }
}

calPrevBtn.addEventListener("click", () => {
  if (calPrevBtn.disabled) return;
  calMonth--;
  if (calMonth < 0) {
    calMonth = 11;
    calYear--;
  }
  renderWeekendCalendar();
});

calNextBtn.addEventListener("click", () => {
  if (calNextBtn.disabled) return;
  calMonth++;
  if (calMonth > 11) {
    calMonth = 0;
    calYear++;
  }
  renderWeekendCalendar();
});

function showModalStep(stepEl) {
  [stepChoice, stepForm, stepSuccess].forEach((el) => el.classList.remove("active"));
  stepEl.classList.add("active");
}

function openRealRoseModal() {
  realRoseModal.classList.add("active");
  realRoseModal.setAttribute("aria-hidden", "false");
  showModalStep(stepChoice);
  formError.textContent = "";
}

function closeRealRoseModal() {
  realRoseModal.classList.remove("active");
  realRoseModal.setAttribute("aria-hidden", "true");
}

paperPlaneFab.addEventListener("click", openRealRoseModal);
if (openRoseModalFromTimeline) {
  openRoseModalFromTimeline.addEventListener("click", openRealRoseModal);
}
realRoseClose.addEventListener("click", closeRealRoseModal);
realRoseBackdrop.addEventListener("click", closeRealRoseModal);
successCloseBtn.addEventListener("click", closeRealRoseModal);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && realRoseModal.classList.contains("active")) {
    closeRealRoseModal();
  }
});

// Configure Step 2 based on Win-Win Choice
function enterFormStep(mode) {
  selectedMode = mode;
  formError.textContent = "";

  if (mode === "delivery") {
    formBadge.textContent = "Real Rose Delivery 🚚🌹";
    formTitle.textContent = "Where Should I Send It?";
    formSubtitle.textContent = "Share any address or drop-off spot you're comfortable with.";
    calendarGroup.style.display = "none";
    placeLabel.textContent = "Delivery Address or Drop-off Spot";
    placeInput.placeholder = "Home, workplace, or any spot you're comfortable sharing...";
    placeChips.style.display = "none";
  } else {
    formBadge.textContent = "Weekend Rose Meetup 🤝✨";
    formTitle.textContent = "Let's Pick a Weekend & Place!";
    formSubtitle.textContent = "I'm free on weekends — pick a Saturday or Sunday and a place you like.";
    calendarGroup.style.display = "block";
    placeLabel.textContent = "2. Where Would You Like to Meet?";
    placeInput.placeholder = "Type a café, restaurant, park, or tap a vibe above...";
    placeChips.style.display = "flex";
    renderWeekendCalendar();
  }

  showModalStep(stepForm);
}

chooseDeliveryBtn.addEventListener("click", () => enterFormStep("delivery"));
chooseInPersonBtn.addEventListener("click", () => enterFormStep("in-person"));
stepBackBtn.addEventListener("click", () => {
  formError.textContent = "";
  showModalStep(stepChoice);
});

// Place suggestion chips
document.querySelectorAll(".place-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".place-chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    placeInput.value = chip.getAttribute("data-place");
    formError.textContent = "";
  });
});

// Launch flying paper plane visual effect
function triggerPaperPlaneFlight() {
  launchPlane.classList.remove("flying");
  void launchPlane.offsetWidth; // restart animation
  launchPlane.classList.add("flying");
  createBurst(window.innerWidth / 2, window.innerHeight / 2, 26);
  releaseHearts(18);
}

// Render confirmation details safely via DOM nodes
function populateSuccessDetails(choiceLabel, dateStr, placeStr) {
  successDetails.innerHTML = "";
  const rows = [["Choice", choiceLabel]];
  if (selectedMode === "in-person" && dateStr) {
    rows.push(["Weekend Date", dateStr]);
  }
  rows.push([selectedMode === "delivery" ? "Delivery Spot" : "Meetup Place", placeStr]);

  rows.forEach(([label, val]) => {
    const line = document.createElement("div");
    const strong = document.createElement("strong");
    strong.textContent = `${label}: `;
    line.appendChild(strong);
    line.appendChild(document.createTextNode(val));
    successDetails.appendChild(line);
  });
}

// Submit form to shanonline99@gmail.com via Web3Forms
realRoseForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  formError.textContent = "";

  const isInPerson = selectedMode === "in-person";
  const placeValue = placeInput.value.trim();

  if (isInPerson && (!selectedWeekendDate || !selectedWeekendText)) {
    formError.textContent = "Please tap any glowing Saturday or Sunday on the calendar ✨";
    return;
  }

  if (!placeValue) {
    formError.textContent =
      selectedMode === "delivery"
        ? "Please enter a delivery address or drop-off spot 🌹"
        : "Please choose or type a place to meet 🌹";
    placeInput.focus();
    return;
  }

  const choiceLabel = isInPerson
    ? "Hand Real Rose in Person (Weekend Date) 🤝✨"
    : "Deliver Real Rose to Me 🚚🌹";

  const formData = new FormData();
  formData.append("access_key", WEB3FORMS_ACCESS_KEY);
  formData.append(
    "subject",
    isInPerson
      ? `🌹 Jaanu's Real Rose Meetup (${selectedWeekendText})`
      : "🌹 Jaanu's Real Rose Delivery Address"
  );
  formData.append("from_name", "A Rose for Jaanu 🌹");
  formData.append("Choice", choiceLabel);
  if (isInPerson) {
    formData.append("Weekend Date", selectedWeekendText);
  }
  formData.append(isInPerson ? "Meetup Place" : "Delivery Address", placeValue);

  sendPlaneBtn.disabled = true;
  sendBtnText.textContent = "Folding paper plane... ✈️";

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: {
        Accept: "application/json"
      },
      body: formData
    });

    const data = await response.json();
    if (!response.ok || !data.success) {
      throw new Error(data.message || "Email service returned an error");
    }

    triggerPaperPlaneFlight();
    populateSuccessDetails(choiceLabel, isInPerson ? selectedWeekendText : "", placeValue);

    successSummary.textContent = isInPerson
      ? "It's a weekend plan, Jaanu! Can't wait to hand you that real rose in person 🌹"
      : "Got your delivery details, Jaanu! Your real rose will be on its way soon 🌹";

    showModalStep(stepSuccess);
  } catch (err) {
    // Graceful mailto fallback if offline or opened via file://
    const subject = encodeURIComponent(
      isInPerson ? `Real Rose Meetup - ${selectedWeekendText}` : "Real Rose Delivery for Jaanu"
    );
    const bodyLines = [`Choice: ${choiceLabel}`];
    if (isInPerson) bodyLines.push(`Weekend Date: ${selectedWeekendText}`);
    bodyLines.push(`${isInPerson ? "Place" : "Address"}: ${placeValue}`);
    const body = encodeURIComponent(bodyLines.join("\n"));

    formError.innerHTML = "";
    const msg = document.createTextNode("Couldn't fly the plane automatically — ");
    const fallbackLink = document.createElement("a");
    fallbackLink.href = `mailto:shanonline99@gmail.com?subject=${subject}&body=${body}`;
    fallbackLink.textContent = "tap here to send via Email ✉️";
    fallbackLink.style.color = "#f7d070";
    fallbackLink.style.textDecoration = "underline";
    formError.appendChild(msg);
    formError.appendChild(fallbackLink);
  } finally {
    sendPlaneBtn.disabled = false;
    sendBtnText.textContent = "Fold & Send Paper Plane";
  }
});

// ==========================================
// 7. 🤍 One-Time Heartfelt Apology Popup
// ==========================================
const SORRY_SEEN_KEY = "jaanu_sorry_note_seen_v1";

const sorryModal = document.getElementById("sorryModal");
const sorryBackdrop = document.getElementById("sorryBackdrop");
const sorryCloseBtn = document.getElementById("sorryCloseBtn");
const sorryFormView = document.getElementById("sorryFormView");
const sorryThanksView = document.getElementById("sorryThanksView");
const sorryForm = document.getElementById("sorryForm");
const sorryMsgInput = document.getElementById("sorryMsgInput");
const sorryError = document.getElementById("sorryError");
const sorrySendBtn = document.getElementById("sorrySendBtn");
const sorrySendText = document.getElementById("sorrySendText");
const sorrySkipBtn = document.getElementById("sorrySkipBtn");
const sorryDoneBtn = document.getElementById("sorryDoneBtn");

function markSorrySeen() {
  try {
    localStorage.setItem(SORRY_SEEN_KEY, "true");
  } catch (e) {
    // Ignore storage errors in private mode
  }
}

function openSorryModal() {
  sorryModal.classList.add("active");
  sorryModal.setAttribute("aria-hidden", "false");
}

function closeSorryModal() {
  markSorrySeen();
  sorryModal.classList.remove("active");
  sorryModal.setAttribute("aria-hidden", "true");
}

sorryCloseBtn.addEventListener("click", closeSorryModal);
sorryBackdrop.addEventListener("click", closeSorryModal);
sorrySkipBtn.addEventListener("click", closeSorryModal);
sorryDoneBtn.addEventListener("click", closeSorryModal);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && sorryModal.classList.contains("active")) {
    closeSorryModal();
  }
});

// Show automatically ONE TIME on first visit (or anytime with ?sorry=1 for testing)
(function initOneTimeSorryPopup() {
  const params = new URLSearchParams(window.location.search);
  const forceShow = params.get("sorry") === "1";
  let alreadySeen = false;

  try {
    alreadySeen = localStorage.getItem(SORRY_SEEN_KEY) === "true";
  } catch (e) {
    alreadySeen = false;
  }

  if (forceShow || !alreadySeen) {
    setTimeout(() => {
      openSorryModal();
    }, 650);
  }
})();

// Send Jaanu's reply straight to shanonline99@gmail.com via Web3Forms
sorryForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  sorryError.textContent = "";

  const messageText = sorryMsgInput.value.trim();
  if (!messageText) {
    sorryError.textContent = "Write a quick message above, or tap 'Continue to Your Rose' below 🤍";
    sorryMsgInput.focus();
    return;
  }

  sorrySendBtn.disabled = true;
  sorrySendText.textContent = "Sending your message... 💌";

  const formData = new FormData();
  formData.append("access_key", WEB3FORMS_ACCESS_KEY);
  formData.append("subject", "🤍 Reply from Jaanu (Apology Note)");
  formData.append("from_name", "A Rose for Jaanu 🤍");
  formData.append("Message_From_Jaanu", messageText);

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: {
        Accept: "application/json"
      },
      body: formData
    });

    const data = await response.json();
    if (!response.ok || !data.success) {
      throw new Error(data.message || "Could not send message");
    }

    markSorrySeen();
    createBurst(window.innerWidth / 2, window.innerHeight / 2, 20);
    sorryFormView.classList.remove("active");
    sorryThanksView.classList.add("active");
  } catch (err) {
    const subject = encodeURIComponent("Reply from Jaanu");
    const body = encodeURIComponent(messageText);

    sorryError.innerHTML = "";
    const msg = document.createTextNode("Couldn't send automatically — ");
    const link = document.createElement("a");
    link.href = `mailto:shanonline99@gmail.com?subject=${subject}&body=${body}`;
    link.textContent = "tap here to send via Email ✉️";
    link.style.color = "#f7d070";
    link.style.textDecoration = "underline";
    sorryError.appendChild(msg);
    sorryError.appendChild(link);
  } finally {
    sorrySendBtn.disabled = false;
    sorrySendText.textContent = "Send My Message 💌";
  }
});

// Initialize 16 falling rose petals
const fallingPetals = Array.from({ length: 16 }, () => new Petal());

// Main Animation Loop
function animate() {
  ctx.clearRect(0, 0, width, height);

  // Update & draw falling rose petals
  for (let i = 0; i < fallingPetals.length; i++) {
    fallingPetals[i].update();
    fallingPetals[i].draw();
  }

  // Update & draw sparkles
  for (let i = particles.length - 1; i >= 0; i--) {
    particles[i].update();
    particles[i].draw();
    if (particles[i].alpha <= 0) {
      particles.splice(i, 1);
    }
  }

  requestAnimationFrame(animate);
}

animate();