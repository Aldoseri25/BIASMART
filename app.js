/* ═══════════════════════════════════════════════
   BIA Smart Airport — app.js
   Designer: Mr.Dos | Web Techniques & Tools
═══════════════════════════════════════════════ */

"use strict";

document.addEventListener("DOMContentLoaded", function () {

/* ────────────────────────────────────────────
   1. NAVBAR — scroll & mobile hamburger
──────────────────────────────────────────── */
const navbar    = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navLinks  = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Active link on scroll
const sections   = document.querySelectorAll("section[id]");
const navLinkEls = document.querySelectorAll(".nav-link");
window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinkEls.forEach(a => {
    a.classList.toggle("active", a.getAttribute("href") === "#" + current);
  });
});


/* ────────────────────────────────────────────
   2. HERO CANVAS — animated particle field
──────────────────────────────────────────── */
const canvas = document.getElementById("heroCanvas");
if (canvas) {
  const ctx = canvas.getContext("2d");
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = canvas.parentElement.offsetHeight;
  }
  function makeParticle() {
    return {
      x: Math.random() * W, y: Math.random() * H,
      r: Math.random() * 1.8 + 0.4,
      vx: (Math.random() - 0.5) * 0.3,
      vy: Math.random() * -0.5 - 0.1,
      alpha: Math.random() * 0.5 + 0.15,
      life: 0, maxLife: 200 + Math.random() * 200,
    };
  }
  function initCanvas() {
    resize();
    particles = Array.from({ length: 100 }, makeParticle);
  }
  function drawCanvas() {
    ctx.clearRect(0, 0, W, H);
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, "#eaf2fc");
    bg.addColorStop(0.5, "#f3f6fb");
    bg.addColorStop(1, "#f7f9fc");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    const glow = ctx.createRadialGradient(W * 0.7, H * 0.25, 0, W * 0.7, H * 0.25, W * 0.5);
    glow.addColorStop(0, "rgba(201,152,47,0.10)");
    glow.addColorStop(1, "rgba(201,152,47,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);
    particles.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy; p.life++;
      const fade = p.life < 30 ? p.life / 30 : p.life > p.maxLife - 30 ? (p.maxLife - p.life) / 30 : 1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.r > 1.2 ? "201,152,47" : "47,125,224"},${p.alpha * fade * 0.6})`;
      ctx.fill();
      if (p.life >= p.maxLife || p.y < 0) { particles[i] = makeParticle(); particles[i].y = H + 5; }
    });
    ctx.strokeStyle = "rgba(47,125,224,0.06)";
    ctx.lineWidth = 1;
    [[0.1,0.6,0.9,0.1],[0.0,0.8,0.8,0.2],[0.2,0.9,1.0,0.3]].forEach(([x1r,y1r,x2r,y2r]) => {
      ctx.beginPath(); ctx.moveTo(W*x1r,H*y1r); ctx.lineTo(W*x2r,H*y2r); ctx.stroke();
    });
    requestAnimationFrame(drawCanvas);
  }
  window.addEventListener("resize", resize);
  initCanvas();
  drawCanvas();
}

/* ────────────────────────────────────────────
   3. COUNTER ANIMATION
──────────────────────────────────────────── */
function animateCounter(el, target, duration = 1800) {
  let start = null;
  const step = ts => {
    if (!start) start = ts;
    const progress = Math.min((ts - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(ease * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  };
  requestAnimationFrame(step);
}
const counterObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounter(e.target, parseInt(e.target.dataset.target));
      counterObs.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll(".stat-num").forEach(el => counterObs.observe(el));

/* ────────────────────────────────────────────
   4. SCROLL REVEAL (feature cards)
──────────────────────────────────────────── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach((e, idx) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add("visible"), idx * 80);
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll("[data-aos]").forEach(el => revealObs.observe(el));

/* ────────────────────────────────────────────
   5. LIVE TICKER
──────────────────────────────────────────── */
const tickerMessages = [
  "✈ GF001 — Manama → London Heathrow — ON TIME — Gate A12",
  "✈ EK839 — Dubai → Bahrain — LANDED — Carousel 2",
  "✈ QR441 — Doha → Bahrain — BOARDING — Gate B7",
  "✈ EY372 — Abu Dhabi → Bahrain — ON TIME — Gate A8",
  "✈ GF110 — Manama → Cairo — DELAYED 30 min — Gate B3",
  "✈ FZ556 — Dubai → Bahrain — ON TIME — Gate A5",
  "✈ WY251 — Muscat → Bahrain — ON TIME — Gate B11",
  "✈ SV805 — Riyadh → Bahrain — LANDED — Carousel 3",
  "🌡 Airport Temperature: 34°C  |  Terminal Humidity: 55%",
  "ℹ Wi-Fi: Connect to 'BIA_Passenger_Free' — No password required",
  "🛂 Fast-track biometric lanes now open at all immigration desks",
  "🧳 Baggage delivery average: 12 minutes after landing",
];
const tickerInner = document.getElementById("tickerInner");
if (tickerInner) {
  [...tickerMessages, ...tickerMessages].forEach(msg => {
    const span = document.createElement("span");
    span.textContent = msg;
    span.style.paddingRight = "3rem";
    tickerInner.appendChild(span);
  });
}

/* ────────────────────────────────────────────
   6. FLIGHT BOARD
──────────────────────────────────────────── */
const flightsData = {
  departures: [
    { flight:"GF001", airline:"Gulf Air",         dest:"London Heathrow (LHR)", time:"09:25", gate:"A12", status:"ontime"   },
    { flight:"EK839", airline:"Emirates",          dest:"Dubai (DXB)",           time:"10:05", gate:"B4",  status:"boarding" },
    { flight:"QR441", airline:"Qatar Airways",     dest:"Doha (DOH)",            time:"10:30", gate:"B7",  status:"boarding" },
    { flight:"EY372", airline:"Etihad Airways",    dest:"Abu Dhabi (AUH)",       time:"11:15", gate:"A8",  status:"ontime"   },
    { flight:"GF110", airline:"Gulf Air",          dest:"Cairo (CAI)",           time:"12:00", gate:"B3",  status:"delayed"  },
    { flight:"FZ556", airline:"flydubai",          dest:"Dubai (DXB)",           time:"12:45", gate:"A5",  status:"ontime"   },
    { flight:"WY251", airline:"Oman Air",          dest:"Muscat (MCT)",          time:"13:20", gate:"B11", status:"ontime"   },
    { flight:"SV805", airline:"Saudia",            dest:"Riyadh (RUH)",          time:"14:10", gate:"A9",  status:"ontime"   },
    { flight:"GF163", airline:"Gulf Air",          dest:"Riyadh (RUH)",          time:"14:40", gate:"A11", status:"ontime"   },
    { flight:"GF103", airline:"Gulf Air",          dest:"Dammam (DMM)",          time:"15:05", gate:"B5",  status:"ontime"   },
    { flight:"TK782", airline:"Turkish Airlines",  dest:"Istanbul (IST)",        time:"15:00", gate:"A14", status:"ontime"   },
    { flight:"G9241", airline:"Air Arabia",        dest:"Sharjah (SHJ)",         time:"16:30", gate:"B2",  status:"ontime"   },
    { flight:"GF770", airline:"Gulf Air",          dest:"Islamabad (ISB)",       time:"17:50", gate:"A6",  status:"ontime"   },
    { flight:"GF752", airline:"Gulf Air",          dest:"Karachi (KHI)",         time:"19:15", gate:"A7",  status:"ontime"   },
    { flight:"GF205", airline:"Gulf Air",          dest:"Bangkok (BKK)",         time:"22:00", gate:"A10", status:"ontime"   },
    { flight:"EK841", airline:"Emirates",          dest:"Dubai (DXB)",           time:"23:15", gate:"B6",  status:"ontime"   },
  ],
  arrivals: [
    { flight:"GF002", airline:"Gulf Air",          dest:"London Heathrow (LHR)", time:"07:40", gate:"A12", status:"landed"   },
    { flight:"QR440", airline:"Qatar Airways",     dest:"Doha (DOH)",            time:"08:15", gate:"B7",  status:"landed"   },
    { flight:"EK838", airline:"Emirates",          dest:"Dubai (DXB)",           time:"09:05", gate:"B4",  status:"landed"   },
    { flight:"EY371", airline:"Etihad Airways",    dest:"Abu Dhabi (AUH)",       time:"10:30", gate:"A8",  status:"ontime"   },
    { flight:"GF006", airline:"Gulf Air",          dest:"London (LHR)",          time:"10:55", gate:"A12", status:"ontime"   },
    { flight:"WY250", airline:"Oman Air",          dest:"Muscat (MCT)",          time:"11:00", gate:"B11", status:"ontime"   },
    { flight:"SV804", airline:"Saudia",            dest:"Riyadh (RUH)",          time:"12:20", gate:"A9",  status:"delayed"  },
    { flight:"GF111", airline:"Gulf Air",          dest:"Cairo (CAI)",           time:"13:45", gate:"B3",  status:"ontime"   },
    { flight:"FZ555", airline:"flydubai",          dest:"Dubai (DXB)",           time:"14:30", gate:"A5",  status:"ontime"   },
    { flight:"GF751", airline:"Gulf Air",          dest:"Karachi (KHI)",         time:"15:05", gate:"A7",  status:"ontime"   },
    { flight:"KU601", airline:"Kuwait Airways",    dest:"Kuwait City (KWI)",     time:"15:10", gate:"B9",  status:"ontime"   },
    { flight:"J9114", airline:"Jazeera Airways",   dest:"Kuwait City (KWI)",     time:"16:50", gate:"A3",  status:"ontime"   },
    { flight:"GF080", airline:"Gulf Air",          dest:"Cairo (CAI)",           time:"18:20", gate:"B3",  status:"ontime"   },
  ],
};

let currentTab        = "departures";
let flightSearchTerm  = "";

const statusConfig = {
  ontime:    { label: "On Time",   cls: "s-ontime"   },
  boarding:  { label: "Boarding",  cls: "s-boarding" },
  delayed:   { label: "Delayed",   cls: "s-delayed"  },
  landed:    { label: "Landed",    cls: "s-landed"   },
  cancelled: { label: "Cancelled", cls: "s-cancelled"},
};

function renderFlights() {
  const tbody = document.getElementById("flightTbody");
  if (!tbody) return;
  const data     = flightsData[currentTab];
  const term     = flightSearchTerm.toLowerCase();
  const filtered = data.filter(f =>
    f.flight.toLowerCase().includes(term) ||
    f.airline.toLowerCase().includes(term) ||
    f.dest.toLowerCase().includes(term)
  );
  tbody.innerHTML = filtered.map(f => {
    const s = statusConfig[f.status] || statusConfig.ontime;
    return `<tr>
      <td><span class="flight-num">${f.flight}</span></td>
      <td>${f.airline}</td>
      <td>${f.dest}</td>
      <td>${f.time}</td>
      <td>${f.gate}</td>
      <td><span class="status-badge ${s.cls}">${s.label}</span></td>
    </tr>`;
  }).join("");
  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--clr-muted);padding:2rem;">No flights match your search.</td></tr>`;
  }
}

document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentTab = btn.dataset.tab;
    renderFlights();
  });
});

const flightSearchEl = document.getElementById("flightSearch");
if (flightSearchEl) {
  flightSearchEl.addEventListener("input", e => {
    flightSearchTerm = e.target.value;
    renderFlights();
  });
}

renderFlights(); // initial render on DOMContentLoaded

// Extra safety — also run after full page load
window.addEventListener("load", renderFlights);

// Live status simulation every 45s
setInterval(() => {
  const statuses = ["ontime", "boarding", "delayed"];
  flightsData.departures.forEach(f => {
    if (Math.random() < 0.05) f.status = statuses[Math.floor(Math.random() * statuses.length)];
  });
  renderFlights();
}, 45000);

/* ────────────────────────────────────────────
   7. TERMINAL MAP TABS
──────────────────────────────────────────── */
document.querySelectorAll(".map-tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".map-tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".map-panel").forEach(p => {
      p.classList.remove("active");
      p.style.display = "none";
    });
    btn.classList.add("active");
    const panel = document.getElementById("map-" + btn.dataset.map);
    if (panel) {
      panel.classList.add("active");
      panel.style.display = "flex";
    }
    const mapSection = document.getElementById("map");
    if (mapSection) mapSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// Make sure only the active panel is visible on load
document.querySelectorAll(".map-panel").forEach(p => {
  p.style.display = p.classList.contains("active") ? "flex" : "none";
});

// Hotspot tooltips
["hotspotTooltip", "hotspotTooltip2"].forEach(id => {
  const tooltip = document.getElementById(id);
  if (!tooltip) return;
  const parent = tooltip.parentElement;
  parent.querySelectorAll(".hotspot").forEach(hs => {
    hs.addEventListener("mouseenter", () => { tooltip.textContent = hs.dataset.info; tooltip.classList.add("show"); });
    hs.addEventListener("mouseleave", () => tooltip.classList.remove("show"));
    hs.addEventListener("click",      () => { tooltip.textContent = hs.dataset.info; tooltip.classList.toggle("show"); });
  });
});

/* ────────────────────────────────────────────
   8. ONLINE CHECK-IN + BOARDING PASS
──────────────────────────────────────────── */
const ciFlightDB = {
  "GF001": { airline:"Gulf Air",         destIata:"LHR", destCity:"London",    time:"09:25", gate:"A12" },
  "EK839": { airline:"Emirates",         destIata:"DXB", destCity:"Dubai",     time:"10:05", gate:"B4"  },
  "QR441": { airline:"Qatar Airways",    destIata:"DOH", destCity:"Doha",      time:"10:30", gate:"B7"  },
  "EY372": { airline:"Etihad Airways",   destIata:"AUH", destCity:"Abu Dhabi", time:"11:15", gate:"A8"  },
  "GF110": { airline:"Gulf Air",         destIata:"CAI", destCity:"Cairo",     time:"12:00", gate:"B3"  },
  "FZ556": { airline:"flydubai",         destIata:"DXB", destCity:"Dubai",     time:"12:45", gate:"A5"  },
  "WY251": { airline:"Oman Air",         destIata:"MCT", destCity:"Muscat",    time:"13:20", gate:"B11" },
  "SV805": { airline:"Saudia",           destIata:"RUH", destCity:"Riyadh",    time:"14:10", gate:"A9"  },
  "TK782": { airline:"Turkish Airlines", destIata:"IST", destCity:"Istanbul",  time:"15:00", gate:"A14" },
  "G9241": { airline:"Air Arabia",       destIata:"SHJ", destCity:"Sharjah",   time:"16:30", gate:"B2"  },
  "GF205": { airline:"Gulf Air",         destIata:"BKK", destCity:"Bangkok",   time:"22:00", gate:"A10" },
};

// Stamp tomorrow's date
(function stampDates() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  const ds = d.toLocaleDateString("en-GB", { day:"2-digit", month:"short", year:"numeric" });
  Object.values(ciFlightDB).forEach(f => f.date = ds);
})();

let ciState = {
  name:"", idNumber:"", nationality:"", dob:"", email:"", phone:"",
  flightCode:"", travelClass:"", bags:"1", special:"None",
  seat:"", seatChar:"", seatRow:"",
};

function ciShowStep(n) {
  for (let i = 1; i <= 4; i++) {
    const el  = document.getElementById("ci-step-" + i);
    const ind = document.getElementById("step-ind-" + i);
    if (el)  el.classList.toggle("hidden", i !== n);
    if (ind) { ind.classList.toggle("active", i === n); ind.classList.toggle("done", i < n); }
  }
}
function ciSetError(id, msg) { const e = document.getElementById(id); if (e) e.textContent = msg; }
function ciClearError(id)    { const e = document.getElementById(id); if (e) e.textContent = "";  }

window.ciNext = function(fromStep) {
  if (fromStep === 1) {
    ciClearError("err-name"); ciClearError("err-id"); ciClearError("err-email");
    const name  = document.getElementById("ci-name").value.trim();
    const idNum = document.getElementById("ci-id").value.trim();
    const email = document.getElementById("ci-email").value.trim();
    let ok = true;
    if (name.length < 3)  { ciSetError("err-name",  "Please enter your full name as on your passport/ID."); ok = false; }
    if (idNum.length < 5) { ciSetError("err-id",    "Enter a valid National ID or Passport number."); ok = false; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { ciSetError("err-email", "Enter a valid email address."); ok = false; }
    if (!ok) return;
    ciState.name        = name;
    ciState.idNumber    = idNum.toUpperCase();
    ciState.nationality = document.getElementById("ci-nationality").value;
    ciState.dob         = document.getElementById("ci-dob").value;
    ciState.email       = email;
    ciState.phone       = document.getElementById("ci-phone").value.trim();
    ciShowStep(2);
    document.getElementById("checkin").scrollIntoView({ behavior:"smooth", block:"start" });
    return;
  }
  if (fromStep === 2) {
    ciClearError("err-flight");
    const flightSel  = document.getElementById("ci-flight").value;
    const travelClass = document.getElementById("ci-class").value;
    if (!flightSel)   { ciSetError("err-flight", "Please select your flight."); return; }
    if (!travelClass) { alert("Please select your travel class."); return; }
    const [code] = flightSel.split("|");
    ciState.flightCode   = code;
    ciState.travelClass  = travelClass;
    ciState.bags         = document.getElementById("ci-bags").value;
    ciState.special      = document.getElementById("ci-special").value;
    buildSeatMap(ciState.travelClass, ciState.flightCode);
    ciShowStep(3);
    document.getElementById("checkin").scrollIntoView({ behavior:"smooth", block:"start" });
    return;
  }
  if (fromStep === 3) {
    if (!ciState.seat) { alert("Please select a seat before continuing."); return; }
    generateBoardingPass();
    ciShowStep(4);
    document.getElementById("checkin").scrollIntoView({ behavior:"smooth", block:"start" });
    return;
  }
};

window.ciBack = function(fromStep) {
  ciShowStep(fromStep - 1);
  document.getElementById("checkin").scrollIntoView({ behavior:"smooth", block:"start" });
};

// Deterministic seeded random — same flight always shows same taken seats
function seededRandom(seed) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (Math.imul(31, h) + seed.charCodeAt(i)) | 0;
  return function() {
    h = (Math.imul(h, 1664525) + 1013904223) | 0;
    return (h >>> 0) / 4294967296;
  };
}

function buildSeatMap(travelClass, flightCode) {
  const seatMapEl = document.getElementById("seatMap");
  if (!seatMapEl) return;
  seatMapEl.innerHTML = "";
  ciState.seat = ""; ciState.seatChar = ""; ciState.seatRow = "";
  const infoEl = document.getElementById("seatInfo");
  const confirmBtn = document.getElementById("confirmSeatBtn");
  if (infoEl)    infoEl.textContent = "No seat selected yet";
  if (confirmBtn) confirmBtn.disabled = true;

  const rows = travelClass === "First" ? 4 : travelClass === "Business" ? 8 : 26;
  const cols = (travelClass === "Economy") ? ["A","B","C","D","E","F"] : ["A","C","D","F"];
  const startRow = travelClass === "Economy" ? 10 : 1;
  const rand = seededRandom(flightCode + travelClass);

  for (let r = 0; r < rows; r++) {
    const rowNum = startRow + r;
    const rowDiv = document.createElement("div");
    rowDiv.className = "seat-row";
    const lbl = document.createElement("span");
    lbl.className = "seat-row-label";
    lbl.textContent = rowNum;
    rowDiv.appendChild(lbl);
    cols.forEach((col, ci) => {
      if ((cols.length === 6 && ci === 3) || (cols.length === 4 && ci === 2)) {
        const gap = document.createElement("span");
        gap.className = "seat-aisle-gap";
        rowDiv.appendChild(gap);
      }
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "seat-btn";
      btn.textContent = col;
      btn.dataset.seat = rowNum + col;
      const taken    = rand() < 0.38;
      const isWindow = col === cols[0] || col === cols[cols.length - 1];
      if (taken) {
        btn.classList.add("taken");
        btn.disabled = true;
      } else {
        btn.classList.add("available");
        if (isWindow) btn.classList.add("window");
        btn.addEventListener("click", () => {
          document.querySelectorAll(".seat-btn.selected").forEach(b => { b.classList.remove("selected"); b.classList.add("available"); });
          btn.classList.remove("available"); btn.classList.add("selected");
          ciState.seat = rowNum + col; ciState.seatRow = rowNum; ciState.seatChar = col;
          const pos = isWindow ? "Window seat" : (col === "C" || col === "D") ? "Aisle seat" : "Middle seat";
          if (infoEl) infoEl.textContent = "Selected: Seat " + rowNum + col + " — " + pos;
          if (confirmBtn) confirmBtn.disabled = false;
        });
      }
      rowDiv.appendChild(btn);
    });
    seatMapEl.appendChild(rowDiv);
  }
}

function generateBookingRef(name, idNumber, flightCode) {
  const base = (name.replace(/\s+/g, "").toUpperCase() + idNumber + flightCode);
  let hash = 0;
  for (let i = 0; i < base.length; i++) hash = (Math.imul(31, hash) + base.charCodeAt(i)) | 0;
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let ref = ""; let h = Math.abs(hash);
  for (let i = 0; i < 6; i++) { ref += chars[h % chars.length]; h = Math.floor(h / chars.length) + (h % 7); }
  return ref;
}

function generateBoardingPass() {
  const flight = ciFlightDB[ciState.flightCode];
  const ref    = generateBookingRef(ciState.name, ciState.idNumber, ciState.flightCode);

  const logoMark = document.getElementById("bp-logo-mark");
  if (logoMark) logoMark.innerHTML = `<span class="bp-plane-icon">✈</span>`;

  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set("bp-airline",    flight.airline);
  set("bp-dest-iata",  flight.destIata);
  set("bp-dest-city",  flight.destCity);
  set("bp-name",       ciState.name.toUpperCase());
  set("bp-flight",     ciState.flightCode);
  set("bp-date",       flight.date);
  set("bp-time",       flight.time);
  set("bp-gate",       flight.gate);
  set("bp-class",      ciState.travelClass);
  set("bp-seat",       ciState.seat);
  set("bp-bags",       ciState.bags === "0" ? "Cabin only" : ciState.bags + " × 23kg");
  set("bp-ref",        ref);
  set("bp-stub-gate",  flight.gate);
  set("bp-stub-seat",  ciState.seat);
  set("bp-stub-flight",ciState.flightCode);
  set("bp-stub-time",  flight.time);

  // Real scannable QR code
  const dayOfYear = Math.ceil((new Date(flight.date) - new Date(new Date(flight.date).getFullYear(), 0, 0)) / 86400000) || 1;
  const bcbp = `M1${ciState.name.toUpperCase().replace(/\s+/g,"/")}     ${ref} BAH${flight.destIata}${ciState.flightCode.slice(0,2)} ${ciState.flightCode.replace(/\D/g,"").padStart(4,"0")} ${String(dayOfYear).padStart(3,"0")}${ciState.travelClass[0]}${ciState.seatRow}${ciState.seatChar} 0001 15D>`;
  const qrEl = document.getElementById("boardingPassQR");
  if (qrEl) {
    qrEl.innerHTML = "";
    if (window.QRCode) {
      new QRCode(qrEl, { text: bcbp, width: 128, height: 128, colorDark:"#0a0d14", colorLight:"#ffffff", correctLevel: QRCode.CorrectLevel.M });
    }
  }
  drawBarcode(ref + ciState.flightCode + ciState.seat);
}

function seededRandForBarcode(seed) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (Math.imul(31, h) + seed.charCodeAt(i)) | 0;
  return function() { h = (Math.imul(h,1664525)+1013904223)|0; return (h>>>0)/4294967296; };
}

function drawBarcode(data) {
  const canvas = document.getElementById("barcodeCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#0a0d14";
  const rand = seededRandForBarcode(data);
  let x = 4;
  while (x < canvas.width - 4) {
    const w = 1 + Math.floor(rand() * 3);
    if (rand() > 0.45) ctx.fillRect(x, 4, w, canvas.height - 14);
    x += w + 1;
  }
  ctx.font = "9px monospace"; ctx.textAlign = "center";
  ctx.fillText(data.slice(0, 18), canvas.width / 2, canvas.height - 2);
}

window.resetCheckin = function() {
  ["ci-name","ci-id","ci-email","ci-phone"].forEach(id => { const el = document.getElementById(id); if (el) el.value = ""; });
  ["ci-nationality","ci-flight","ci-class"].forEach(id => { const el = document.getElementById(id); if (el) el.value = ""; });
  const bags = document.getElementById("ci-bags"); if (bags) bags.value = "1";
  const spec = document.getElementById("ci-special"); if (spec) spec.value = "None";
  ["err-name","err-id","err-email","err-flight"].forEach(id => ciClearError(id));
  ciState = { name:"", idNumber:"", nationality:"", dob:"", email:"", phone:"", flightCode:"", travelClass:"", bags:"1", special:"None", seat:"", seatChar:"", seatRow:"" };
  ciShowStep(1);
  document.getElementById("checkin").scrollIntoView({ behavior:"smooth", block:"start" });
};

/* ────────────────────────────────────────────
   9. FAQ ACCORDION
──────────────────────────────────────────── */
const faqData = [
  { q:"How early should I arrive at Bahrain International Airport?",
    a:"For international flights, arrive at least 3 hours before departure. For Gulf region flights, 2 hours is sufficient." },
  { q:"How does the online check-in work?",
    a:"Enter your name, ID/passport number, pick your flight and class, choose your seat, and receive an instant boarding pass with a scannable QR code." },
  { q:"Can I track my baggage in real time?",
    a:"Yes — all checked baggage uses RFID tracking. You can monitor it via SMS alerts or the flight board on this site. Average carousel delivery: 12 minutes." },
  { q:"Is there free Wi-Fi at BIA?",
    a:"Yes — high-speed Wi-Fi 6E is free throughout all terminals. Connect to 'BIA_Passenger_Free'. No password or registration required." },
  { q:"What currencies and payment methods are accepted?",
    a:"BHD is the local currency. USD, EUR, SAR, AED, and GBP are widely accepted. All outlets accept Visa, Mastercard, Apple Pay, and Google Pay." },
  { q:"Is special assistance available for passengers with disabilities?",
    a:"Yes — wheelchair assistance, visual/hearing support, and dedicated fast-track lanes are available. Contact our support desk or request via your airline." },
  { q:"Where are the prayer rooms at BIA?",
    a:"Musallas are located in both Departures and Arrivals halls, clearly signposted, with separate facilities for men and women. Open 24 hours." },
  { q:"What lounges are available at BIA?",
    a:"Gulf Air Falcon Gold Lounge (Gate A), Emirates Business Lounge (Gate B), and the Dilmun Lounge (accessible via Priority Pass or day pass). All open 24 hours." },
];
const faqList = document.getElementById("faqList");
if (faqList) {
  faqData.forEach(item => {
    const div = document.createElement("div");
    div.className = "faq-item";
    div.innerHTML = `<button class="faq-q">${item.q}</button><div class="faq-a">${item.a}</div>`;
    div.querySelector(".faq-q").addEventListener("click", () => {
      const isOpen = div.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(el => el.classList.remove("open"));
      if (!isOpen) div.classList.add("open");
    });
    faqList.appendChild(div);
  });
}

/* ────────────────────────────────────────────
   10. SMOOTH SCROLL
──────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", e => {
    const target = document.querySelector(a.getAttribute("href"));
    if (target) {
      e.preventDefault();
      navLinks.classList.remove("open");
      target.scrollIntoView({ behavior:"smooth", block:"start" });
    }
  });
});

/* ────────────────────────────────────────────
   11. LIVE CLOCK in ticker
──────────────────────────────────────────── */
setInterval(() => {
  const now     = new Date();
  const timeStr = now.toLocaleTimeString("en-BH", { hour:"2-digit", minute:"2-digit", timeZone:"Asia/Bahrain" });
  const dateStr = now.toLocaleDateString("en-BH",  { weekday:"long", day:"numeric", month:"long", timeZone:"Asia/Bahrain" });
  const firstSpan = document.querySelector("#tickerInner span");
  if (firstSpan) firstSpan.textContent = "🕐 Bahrain Time: " + timeStr + "  |  " + dateStr;
}, 1000);

/* ── Console greeting ── */
console.log(
  "%cBIA Smart Airport\n%cDesigned & Developed by Mr.Dos | Web Techniques & Tools | © 2026",
  "color:#c9a84c;font-size:1.4rem;font-weight:bold;",
  "color:#8a8fa0;font-size:0.9rem;"
);

}); // end DOMContentLoaded
