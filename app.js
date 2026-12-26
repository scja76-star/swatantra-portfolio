let ac;
function sfx(f, d = 0.045) {
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = "triangle"; o.frequency.value = f; g.gain.value = 0.08;
    o.connect(g); g.connect(ac.destination);
    o.start(); o.stop(ac.currentTime + d);
  } catch (e) {}
}

// 1. Unseal Workbench Gate
document.getElementById("scanBtn").onclick = function () {
  this.disabled = true; sfx(340);
  document.getElementById("scanLog").textContent = "> Verified: 0% Buzzwords • Mounting Live ROI & Triage Engines...";
  setTimeout(() => { sfx(560, 0.08); document.getElementById("gate").classList.add("unlocked"); }, 600);
};

// 2. Classic Anti-LARP Shield -> Turns Green & Shows 0 LARP Detected
document.getElementById("auditBtn").onclick = function () {
  sfx(520, 0.07);
  this.classList.add("clean");
  document.getElementById("auditTxt").textContent = "0 LARP DETECTED ✓";
};

// 3. Cursor-Tracking Eyes
document.addEventListener("mousemove", (e) => {
  document.querySelectorAll(".eye").forEach((el) => {
    const r = el.getBoundingClientRect();
    const a = Math.atan2(e.clientX - r.left - 12, e.clientY - r.top - 12);
    el.firstChild.style.transform = "translate(" + Math.sin(a) * 5 + "px," + Math.cos(a) * 5 + "px)";
  });
});

// 4. Clean Magnetic Cash Injector + Convex Asymmetric Return Curve
const roiSlide = document.getElementById("roiSlide");
const cc = document.getElementById("cashCanvas"), cctx = cc.getContext("2d");
let pulses = Array.of(), floaters = Array.of();

function getTip() {
  const p = Number(roiSlide.value) / 50000;
  return { x: 35 + 705 * p, y: 164 - Math.pow(p, 2.45) * 142, p: p };
}

function fireFuel(sx, sy, n) {
  sfx(620, 0.05);
  for (let i = 0; i < n; i++) {
    pulses.push({
      x: sx + (Math.random() - 0.5) * 24,
      y: sy + (Math.random() - 0.5) * 24,
      t: 0,
      spd: 0.035 + Math.random() * 0.025,
      popped: false
    });
  }
}

function updateRoi() {
  const cash = Number(roiSlide.value);
  // True convex power-law return: multiplier grows as leverage scales!
  const mult = (35 * Math.pow(cash / 1000, 0.26)).toFixed(1);
  const valCreated = Math.round(cash * mult);
  const users = Math.round(7000 * Math.pow(cash / 1000, 1.22));

  document.getElementById("cashIn").textContent = "$" + cash.toLocaleString();
  document.getElementById("roiBurn").textContent = "$" + valCreated.toLocaleString();
  document.getElementById("roiMult").textContent = mult + "x asymmetric return";
  document.getElementById("roiUsers").textContent = users.toLocaleString() + "+";
  document.getElementById("roiShip").textContent =
    cash <= 3500 ? "Production v1 Decision Engine + Automated Global Distribution" :
    cash <= 18000 ? "Multi-Agent SMB Triage System + 500 Live Merchant Pilots" :
    "Category-Defining Verifiable AI Platform + 110-Country Network";
}

roiSlide.oninput = () => { fireFuel(35, 160, 2); updateRoi(); };
document.getElementById("gunBtn").onclick = () => {
  roiSlide.value = Math.min(50000, Number(roiSlide.value) + 2500);
  fireFuel(60, 155, 10);
  updateRoi();
};
cc.onpointerdown = (e) => {
  const r = cc.getBoundingClientRect();
  const scaleX = cc.width / r.width, scaleY = cc.height / r.height;
  roiSlide.value = Math.min(50000, Number(roiSlide.value) + 2000);
  fireFuel((e.clientX - r.left) * scaleX, (e.clientY - r.top) * scaleY, 9);
  updateRoi();
};
updateRoi();

(function renderEngine() {
  cctx.fillStyle = "#09090B"; cctx.fillRect(0, 0, 780, 190);
  const tip = getTip();

  // Dark graph-paper grid
  cctx.strokeStyle = "rgba(255,255,255,0.04)"; cctx.lineWidth = 1;
  for (let gx = 35; gx <= 740; gx += 70) { cctx.beginPath(); cctx.moveTo(gx, 0); cctx.lineTo(gx, 190); cctx.stroke(); }
  for (let gy = 24; gy < 190; gy += 35) { cctx.beginPath(); cctx.moveTo(0, gy); cctx.lineTo(780, gy); cctx.stroke(); }

  // Flat grey linear baseline
  cctx.strokeStyle = "#52525B"; cctx.lineWidth = 2;
  cctx.beginPath(); cctx.moveTo(35, 164); cctx.lineTo(740, 164); cctx.stroke();
  cctx.setLineDash(Array.of());
  cctx.fillStyle = "#71717A"; cctx.font = "11px monospace";
  cctx.fillText("Standard 1x Linear Output", 45, 154);

  // Render the entire curve so the canvas is useful at low slider values too.
  cctx.fillStyle = "rgba(74, 222, 128, 0.10)";
  cctx.beginPath(); cctx.moveTo(35, 164);
  for (let step = 0; step <= 1; step += 1 / 120) {
    cctx.lineTo(35 + 705 * step, 164 - Math.pow(step, 2.45) * 142);
  }
  cctx.lineTo(740, 164); cctx.closePath(); cctx.fill();

  // Swatantra's glowing exponential J-curve
  cctx.save();
  cctx.shadowColor = "#4ADE80"; cctx.shadowBlur = 14;
  cctx.strokeStyle = "#4ADE80"; cctx.lineWidth = 4;
  cctx.beginPath(); cctx.moveTo(35, 164);
  for (let step = 0; step <= 1; step += 1 / 120) {
    cctx.lineTo(35 + 705 * step, 164 - Math.pow(step, 2.45) * 142);
  }
  cctx.stroke();
  cctx.restore();

  // Magnetic Crisp Cash Packets Homing Into the Curve Apex (Zero Floor Clutter!)
  pulses.forEach((b) => {
    b.t += b.spd;
    const progress = Math.min(b.t, 1);
    const curX = b.x + (tip.x - b.x) * progress;
    const arc = Math.sin(progress * Math.PI) * -42;
    const curY = b.y + (tip.y - b.y) * progress + arc;
    if (b.t >= 1) {
      if (!b.popped) {
        floaters.push({ x: tip.x + (Math.random() - 0.5) * 26, y: tip.y - 8, a: 1, txt: "+ROI ↗" });
        b.popped = true;
      }
      return;
    }
    cctx.fillStyle = "#22C55E"; cctx.strokeStyle = "#DCFCE7"; cctx.lineWidth = 1.5;
    cctx.fillRect(curX - 13, curY - 7, 26, 14);
    cctx.strokeRect(curX - 13, curY - 7, 26, 14);
    cctx.fillStyle = "#09090B"; cctx.font = "bold 10px monospace";
    cctx.fillText("$$", curX - 6, curY + 3);
  });
  pulses = pulses.filter((b) => b.t < 1);

  // Floating Golden "+ROI" Popups That Fade Smoothly Upward
  floaters.forEach((f) => {
    f.y -= 1.1; f.a -= 0.028;
    cctx.fillStyle = "rgba(250, 204, 21, " + Math.max(0, f.a) + ")";
    cctx.font = "bold 12px monospace";
    cctx.fillText(f.txt, f.x - 20, f.y);
  });
  floaters = floaters.filter((f) => f.a > 0);

  // Selected investment point on the curve
  cctx.fillStyle = "#FACC15"; cctx.beginPath(); cctx.arc(tip.x, tip.y, 7, 0, 7); cctx.fill();
  cctx.fillStyle = "#FFF"; cctx.font = "bold 12px monospace";
  cctx.fillText("Swatantra Convex Curve ↗", Math.max(38, tip.x - 190), Math.max(22, tip.y - 14));
  requestAnimationFrame(renderEngine);
})();


// 5. Live Dilemma Engine Crisis Sandbox
const sDays = document.getElementById("sDays"), sHike = document.getElementById("sHike");
function calcTriage() {
  const days = Number(sDays.value), hike = Number(sHike.value);
  document.getElementById("vDays").textContent = days + " Days";
  document.getElementById("vHike").textContent = "+" + hike + "%";
  const burn = (1.1 + hike * 0.04).toFixed(1), disc = days < 18 ? 5 : 3;
  const gain = Math.round(14 + (45 - days) * 0.35);
  const lSc = Math.max(11, Math.min(44, Math.round(days * 0.8 - hike * 0.4 + 12)));
  const dSc = Math.min(96, Math.max(84, Math.round(95 - hike * 0.18 + days * 0.08)));

  document.getElementById("llmLive").textContent =
    '"With ' + days + "d cash and a +" + hike + '% hike, optimize brand synergy, renegotiate terms, or apply for a bank loan!"';
  document.getElementById("detLive").textContent =
    '"Freeze bottom-quartile SKU reorders (-Rs ' + burn + "L burn), trigger " + disc + "% early-pay discount on top receivables, split supplier " + (100 - hike) + "/" + hike + " -> +" + gain + 'd hard runway."';
  document.getElementById("lBar").style.width = lSc + "%";
  document.getElementById("lOdd").textContent = lSc + "%";
  document.getElementById("dBar").style.width = dSc + "%";
  document.getElementById("dOdd").textContent = dSc + "%";
}
sDays.oninput = () => { sfx(260, 0.02); calcTriage(); };
sHike.oninput = () => { sfx(290, 0.02); calcTriage(); };
calcTriage();

// 6. Bookshelf Switcher
const books = Array.of(
  "PSYCHO-CYBERNETICS (MALTZ): Self-image is an internal thermostat. Starting with a lower y-intercept shifts how surface filters scan a resume, but never caps your ceiling unless you let it.",
  "PRINCIPLES (RAY DALIO): Pain + Reflection = Progress. Treat every failed 2 AM experiment as raw data and encode decisions into explicit deterministic rules.",
  "ALMANACK OF NAVAL RAVIKANT: Code and media are permissionless leverage. You do not need a feeder school's blessing to reach 110+ countries on $1,000.",
  "GRANDPARENTS' FARM RULE: 99.9% of teen devs have never worked an hour of real agricultural soil. Crops do not care about titles—you do the work on time or nothing grows."
);
document.querySelectorAll(".book-spine").forEach((b) => {
  b.onclick = function () {
    sfx(350);
    document.querySelectorAll(".book-spine").forEach((x) => x.classList.remove("active"));
    this.classList.add("active");
    document.getElementById("bookOut").textContent = books.at(Number(this.dataset.b));
  };
});

// 7. Runaway Mistakes Button
let hops = 0;
const rb = document.getElementById("runBtn");
function hop(c) {
  if (hops < 3) {
    hops += 1; sfx(310);
    rb.style.transform = "translate(" + (hops % 2 ? 1 : -1) * 76 + "px," + (hops % 2 ? -1 : 1) * 16 + "px)";
    rb.textContent = hops < 3 ? "Wait—everybody messes up!" : "Promise not to laugh? Click me.";
    if (hops === 3) setTimeout(() => { rb.style.transform = "none"; rb.style.background = "#12783D"; }, 380);
  } else if (c) {
    sfx(460); document.getElementById("scars").style.display = "block"; rb.textContent = "Mistakes Unlocked";
  }
}
rb.onmouseenter = () => hop(0);
rb.onclick = () => hop(1);

// 8. Copy Email Button
async function copyEmail(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch (e) {
      // Fall back when clipboard permissions are unavailable.
    }
  }

  const input = document.createElement("textarea");
  input.value = text;
  input.setAttribute("readonly", "");
  input.style.position = "fixed";
  input.style.opacity = "0";
  document.body.appendChild(input);
  input.select();
  const copied = document.execCommand("copy");
  input.remove();
  if (!copied) throw new Error("Clipboard copy is unavailable");
}

document.getElementById("copyMailBtn").onclick = async function () {
  sfx(440);
  const button = this;
  try {
    await copyEmail(button.dataset.mail);
    button.textContent = "Email Copied!";
  } catch (e) {
    button.textContent = "Copy Failed";
  }
  setTimeout(() => { button.textContent = "Copy Email"; }, 2000);
};
// 9. Live Cosmic Dust Second Counter + Smart Browser-Tab Attention Hook
const bootStart = Date.now();
setInterval(() => {
  const sec = ((Date.now() - bootStart) / 1000).toFixed(1);
  const d1 = document.getElementById("dustTimer");
  const d2 = document.getElementById("dustInline");
  if (d1) d1.textContent = sec;
  if (d2) d2.textContent = Math.floor(Number(sec));
}, 100);

document.addEventListener("visibilitychange", () => {
  document.title = document.hidden
    ? "⏳ Clock's ticking — let's build."
    : "Swatantra Jakhar — Builder & Systems Console";
});
