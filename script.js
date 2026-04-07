/* =============================================
   NEXUS DIGITAL MEDIA HUB — script.js
   ============================================= */

// ── Clock ──────────────────────────────────────
const clockEl = document.getElementById("clock");
function updateClock() {
  const now  = new Date();
  const h    = String(now.getHours()).padStart(2, "0");
  const m    = String(now.getMinutes()).padStart(2, "0");
  const s    = String(now.getSeconds()).padStart(2, "0");
  if (clockEl) clockEl.textContent = `${h}:${m}:${s}`;
}
updateClock();
setInterval(updateClock, 1000);

// ── Custom Modal (replaces browser alert) ──────
const overlay    = document.createElement("div");
overlay.id       = "modal-overlay";
overlay.innerHTML = `
  <div class="modal-box">
    <div class="modal-icon" id="modal-icon">⚡</div>
    <div class="modal-title" id="modal-title">NEXUS ALERT</div>
    <p class="modal-msg"   id="modal-msg">—</p>
    <button class="modal-btn" id="modal-close">[ OK ]</button>
  </div>`;
document.body.appendChild(overlay);

document.getElementById("modal-close").addEventListener("click", () => {
  overlay.classList.remove("show");
});

overlay.addEventListener("click", (e) => {
  if (e.target === overlay) overlay.classList.remove("show");
});

function nexusAlert(icon, title, msg) {
  document.getElementById("modal-icon").textContent  = icon;
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-msg").textContent   = msg;
  overlay.classList.add("show");
}

// ── Video ──────────────────────────────────────
const videoEl      = document.getElementById("mainVideo");
const videoOverlay = document.getElementById("videoOverlay");
const playBtn      = document.getElementById("playBtn");

// Show custom play overlay when video is paused/ended
if (videoEl) {
  videoOverlay.addEventListener("click", () => {
    videoEl.play();
    videoOverlay.classList.add("hidden");
    nexusAlert("▶", "VIDEO_STREAM", "Memutar transmisi video... Selamat menikmati konten!");
  });

  videoEl.addEventListener("pause", () => {
    videoOverlay.classList.remove("hidden");
    playBtn.textContent = "▶";
  });

  videoEl.addEventListener("play", () => {
    videoOverlay.classList.add("hidden");
  });

  videoEl.addEventListener("ended", () => {
    videoOverlay.classList.remove("hidden");
    playBtn.textContent = "↺";
    nexusAlert("■", "VIDEO_STREAM", "Transmisi selesai. Klik untuk memutar ulang.");
  });
}

// ── Audio Visualizer ───────────────────────────
const audioEl   = document.getElementById("mainAudio");
const visualizer = document.getElementById("visualizer");
const bars      = visualizer ? visualizer.querySelectorAll(".bar") : [];

if (audioEl) {
  audioEl.addEventListener("play", () => {
    visualizer.classList.add("active");
    nexusAlert("♪", "AUDIO_SIGNAL", "Sinyal audio terdeteksi. Frekuensi sedang diproses...");
  });

  audioEl.addEventListener("pause", () => {
    visualizer.classList.remove("active");
  });

  audioEl.addEventListener("ended", () => {
    visualizer.classList.remove("active");
    nexusAlert("■", "AUDIO_SIGNAL", "Siaran audio selesai. Sinyal terputus.");
  });

  // Randomize bar heights continuously during playback for realistic effect
  function animateBars() {
    if (!audioEl.paused && !audioEl.ended) {
      bars.forEach(bar => {
        const h = Math.floor(Math.random() * 54) + 4;
        bar.style.height = h + "px";
      });
    } else {
      bars.forEach(bar => { bar.style.height = "6px"; });
    }
    requestAnimationFrame(animateBars);
  }
  animateBars();
}

// ── Images ─────────────────────────────────────
const imgCard1 = document.getElementById("imgCard1");
const imgCard2 = document.getElementById("imgCard2");

if (imgCard1) {
  imgCard1.addEventListener("click", () => {
    nexusAlert("◈", "IMAGE_MATRIX // NODE_01", "Gambar CIRCUIT BOARD terdeteksi. Resolusi tinggi dimuat dari server.");
  });
}

if (imgCard2) {
  imgCard2.addEventListener("click", () => {
    nexusAlert("◈", "IMAGE_MATRIX // NODE_02", "Gambar NEON CITY terdeteksi. Elemen <picture> aktif — sumber responsif disesuaikan dengan viewport.");
  });
}

// ── Glitch title effect on header logo ─────────
const logo = document.querySelector(".logo-text");
if (logo) {
  const original = logo.textContent;
  const glitchChars = "!@#$%^&*<>[]{}|/\\";

  function glitch() {
    let iteration = 0;
    const interval = setInterval(() => {
      logo.textContent = original
        .split("")
        .map((char, i) => {
          if (i < iteration) return original[i];
          return glitchChars[Math.floor(Math.random() * glitchChars.length)];
        })
        .join("");
      if (iteration >= original.length) {
        clearInterval(interval);
        logo.textContent = original;
      }
      iteration += 0.5;
    }, 40);
  }

  // Trigger glitch on hover
  logo.closest(".logo")?.addEventListener("mouseenter", glitch);
  // Also trigger once on load after short delay
  setTimeout(glitch, 1200);
}

// ── Console greeting ────────────────────────────
console.log(
  "%cNEXUS DIGITAL MEDIA HUB\n%cPraktikum PDW Modul 7 — HTML Multimedia\nScript loaded successfully ✓",
  "color:#00f5ff; font-size:18px; font-weight:bold; font-family:monospace;",
  "color:#c8e6f5; font-family:monospace; font-size:12px;"
);