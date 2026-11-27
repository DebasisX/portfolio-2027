import {
  PROFILE,
  PERSONAS,
  SKILLS,
  PROJECTS,
  TIMELINE,
  GEMM_MODES,
  ACHIEVEMENTS,
  CERTIFICATIONS
} from "./data.js";
import { NeuralSiliconField, GemmTileVisualizer } from "./canvas-core.js";

/* ==========================================================================
   UTILITIES
   ========================================================================== */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

let toastTimer = null;
function showToast(msg) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3200);
}

/* ==========================================================================
   1. BOOT OVERLAY & CANVAS INITIALIZATION
   ========================================================================== */
const bootOverlay = $("#boot-overlay");
const bootStatus = $("#boot-status");
const neuralCanvas = $("#neural-canvas");
const siliconField = neuralCanvas ? new NeuralSiliconField(neuralCanvas) : null;

if (bootOverlay) {
  setTimeout(() => {
    if (bootStatus) bootStatus.textContent = "MOUNT // 15_CPP_LLMS :: DMA_232.5MBPS_READY";
  }, 240);
  setTimeout(() => {
    bootOverlay.classList.add("is-hidden");
  }, 560);
}

/* ==========================================================================
   2. THEME ENGINE (CYBER-SILICON <-> TIM GESEMANN ARCHITECTURAL BLUEPRINT)
   ========================================================================== */
const themeToggle = $("#theme-toggle");
const themeLabel = $("#theme-label");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const isBlueprint = theme === "blueprint";
  if (themeLabel) {
    themeLabel.textContent = isBlueprint ? "CYBER DARK" : "BLUEPRINT";
  }
  const metaTheme = $('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute("content", isBlueprint ? "#f7f5f1" : "#060911");
  }
  if (siliconField) {
    siliconField.setTheme(isBlueprint);
  }
  try {
    localStorage.setItem("ds-portfolio-theme", theme);
  } catch {
    /* ignore private mode */
  }
}

const savedTheme = (() => {
  try {
    return localStorage.getItem("ds-portfolio-theme");
  } catch {
    return null;
  }
})();
applyTheme(savedTheme === "blueprint" ? "blueprint" : "cyber");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "blueprint" ? "cyber" : "blueprint";
    applyTheme(next);
    showToast(
      next === "blueprint"
        ? "Switched to Architectural Blueprint Mode"
        : "Switched to Cyber-Silicon Mode"
    );
  });
}

/* Mobile Nav Drawer */
const mobileMenuBtn = $("#mobile-menu-btn");
const navLinks = $("#nav-links");
if (mobileMenuBtn && navLinks) {
  mobileMenuBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("is-open");
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
  });
  $$("a", navLinks).forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

/* ==========================================================================
   3. INTERACTIVE 3-PILLAR SILICON IDENTITY CONSOLE
   ========================================================================== */
function setPersona(key) {
  const p = PERSONAS[key];
  if (!p) return;

  $$(".persona-tab").forEach((btn) => {
    const active = btn.dataset.persona === key;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });

  const isBlueprint = document.documentElement.getAttribute("data-theme") === "blueprint";
  if (!isBlueprint) {
    document.documentElement.style.setProperty("--accent-active", p.accent);
  } else {
    document.documentElement.style.removeProperty("--accent-active");
  }
  if (siliconField) {
    siliconField.setAccentHex(p.accent);
  }

  const badge = $("#persona-badge");
  const title = $("#persona-title");
  const tagline = $("#persona-tagline");
  const pipeline = $("#persona-pipeline");
  const regs = $("#persona-registers");
  const highlights = $("#persona-highlights");

  if (badge) badge.textContent = p.badge;
  if (title) title.textContent = p.title;
  if (tagline) tagline.textContent = p.tagline;
  if (pipeline) pipeline.textContent = p.pipeline;
  if (regs) {
    regs.innerHTML = p.registerDump.map((line) => `<div>${escapeHtml(line)}</div>`).join("");
  }
  if (highlights) {
    highlights.innerHTML = p.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("");
  }
}

$$(".persona-tab").forEach((btn) => {
  btn.addEventListener("click", () => setPersona(btn.dataset.persona));
});

/* ==========================================================================
   4. SECTION 01: SKILLS MATRIX & DOMAIN FILTER
   ========================================================================== */
const skillsGrid = $("#skills-grid");

function renderSkills(filter = "all") {
  if (!skillsGrid) return;
  const list = filter === "all" ? SKILLS : SKILLS.filter((s) => s.category === filter);
  skillsGrid.innerHTML = list
    .map(
      (s) => `
      <article class="skill-card">
        <div class="skill-top">
          <span class="skill-glyph">${escapeHtml(s.glyph)}</span>
          <span class="skill-tag">${escapeHtml(s.tag)}</span>
        </div>
        <h3>${escapeHtml(s.name)}</h3>
        <p>${escapeHtml(s.proof)}</p>
      </article>
    `
    )
    .join("");
}

renderSkills("all");

$$("#skill-filters .filter-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    $$("#skill-filters .filter-chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    renderSkills(chip.dataset.filter);
  });
});

/* ==========================================================================
   5. SECTION 02: PROJECTS GRID & ARCHITECTURE DEEP-DIVE MODAL
   ========================================================================== */
const workGrid = $("#work-grid");
const modal = $("#project-modal");
const modalClose = $("#modal-close");

function openProjectModal(projectId) {
  const proj = PROJECTS.find((p) => p.id === projectId);
  if (!proj || !modal) return;

  $("#modal-domain").textContent = proj.domainLabel;
  $("#modal-metric").textContent = `BENCHMARK // ${proj.metric}`;
  $("#modal-title").textContent = proj.title;
  $("#modal-summary").textContent = proj.summary;
  $("#modal-arch").innerHTML = proj.architecture
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");
  $("#modal-tech").innerHTML = proj.tech.map((t) => `<span>${escapeHtml(t)}</span>`).join("");

  const actions = [];
  if (proj.github) {
    actions.push(
      `<a href="${escapeHtml(proj.github)}" target="_blank" rel="noopener noreferrer" class="wipe-btn"><span>VIEW GITHUB REPO ↗</span></a>`
    );
  }
  if (proj.live) {
    actions.push(
      `<a href="${escapeHtml(proj.live)}" target="_blank" rel="noopener noreferrer" class="ghost-btn"><span>LIVE DEPLOYMENT ↗</span></a>`
    );
  }
  if (proj.secondaryLink) {
    actions.push(
      `<a href="${escapeHtml(proj.secondaryLink)}" target="_blank" rel="noopener noreferrer" class="ghost-btn"><span>${escapeHtml(proj.secondaryLabel || "SECONDARY REPO")} ↗</span></a>`
    );
  }
  $("#modal-links").innerHTML = actions.join("");

  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = "";
}

if (modalClose) modalClose.addEventListener("click", closeProjectModal);
if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeProjectModal();
  });
}
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeProjectModal();
});

function renderProjects(filter = "all") {
  if (!workGrid) return;
  const items = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.domain === filter);
  workGrid.innerHTML = items
    .map(
      (p) => `
      <article class="work-card" tabindex="0" role="button" data-project-id="${escapeHtml(p.id)}" aria-label="Inspect ${escapeHtml(p.title)} architecture">
        <div>
          <div class="work-meta-top">
            <span class="work-domain">${escapeHtml(p.domainLabel)}</span>
            <span class="work-metric">${escapeHtml(p.metric)}</span>
          </div>
          <h3>${escapeHtml(p.title)}</h3>
          <p class="work-desc">${escapeHtml(p.summary)}</p>
        </div>

        <div class="work-footer">
          <ul class="tech-list">
            ${p.tech.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
          </ul>
          <div class="work-links-row">
            <span class="inspect-trigger">INSPECT ARCH →</span>
            <div class="card-ext-links">
              ${
                p.live
                  ? `<a href="${escapeHtml(p.live)}" target="_blank" rel="noopener noreferrer" data-ext="true">LIVE ↗</a>`
                  : ""
              }
              ${
                p.github
                  ? `<a href="${escapeHtml(p.github)}" target="_blank" rel="noopener noreferrer" data-ext="true">CODE ↗</a>`
                  : ""
              }
            </div>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  $$(".work-card", workGrid).forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("[data-ext]")) return;
      openProjectModal(card.dataset.projectId);
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        if (e.target.closest("[data-ext]")) return;
        e.preventDefault();
        openProjectModal(card.dataset.projectId);
      }
    });
  });
}

renderProjects("all");

$$("#project-filters .filter-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    $$("#project-filters .filter-chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    renderProjects(chip.dataset.filter);
  });
});

/* ==========================================================================
   6. SECTION 03: BLUEPRINT TIMELINE & SCROLL-DRIVEN SVG CIRCUIT TRACE
   ========================================================================== */
const timelineItemsEl = $("#timeline-items");
const activeTrack = $("#timeline-track-active");
const tracePctEl = $("#scroll-trace-pct");
const experienceSection = $("#experience");
const backToTop = $("#back-to-top");

if (timelineItemsEl) {
  timelineItemsEl.innerHTML = TIMELINE.map(
    (item) => `
      <div class="timeline-node">
        <div class="timeline-card">
          <div class="tl-head">
            <span class="tl-year">${escapeHtml(item.year)}</span>
            <span class="tl-type">${escapeHtml(item.type)}</span>
          </div>
          <h3>${escapeHtml(item.role)}</h3>
          <p class="tl-org">${escapeHtml(item.org)} · ${escapeHtml(item.location)}</p>
          <ul class="tl-points">
            ${item.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
          </ul>
        </div>
        <div class="timeline-dot-wrap" aria-hidden="true">
          <span class="timeline-dot"></span>
        </div>
      </div>
    `
  ).join("");
}

let totalTrackLen = 1400;
if (activeTrack && typeof activeTrack.getTotalLength === "function") {
  totalTrackLen = activeTrack.getTotalLength();
  activeTrack.style.strokeDasharray = `${totalTrackLen}`;
  activeTrack.style.strokeDashoffset = `${totalTrackLen}`;
}

function handleScrollTelemetry() {
  const scrollY = window.scrollY;

  // Back-to-top rail toggle (inspired by tim-gesemann.dev)
  if (backToTop) {
    backToTop.hidden = scrollY < 420;
  }

  // Experience Blueprint SVG Trace progress
  if (experienceSection && activeTrack) {
    const rect = experienceSection.getBoundingClientRect();
    const viewH = window.innerHeight;
    const raw = (viewH * 0.72 - rect.top) / Math.max(1, rect.height * 0.92);
    const progress = Math.max(0, Math.min(1, raw));
    activeTrack.style.strokeDashoffset = `${totalTrackLen * (1 - progress)}`;

    if (tracePctEl) {
      tracePctEl.textContent = `TRACE_SYNC: ${Math.round(progress * 100)}%`;
    }

    const nodes = $$(".timeline-node", timelineItemsEl);
    nodes.forEach((node, idx) => {
      const threshold = (idx + 0.35) / nodes.length;
      node.classList.toggle("is-lit", progress >= threshold);
    });
  }

  // Active nav link spy
  const sections = ["skills", "work", "experience", "lab", "achievements", "contact-me"];
  let currentId = "";
  for (const id of sections) {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top;
      if (top <= 180) currentId = id;
    }
  }
  $$("#nav-links a").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
  });
}

window.addEventListener("scroll", handleScrollTelemetry, { passive: true });
handleScrollTelemetry();

/* ==========================================================================
   7. SECTION 04A: LIVE SIMD / GEMM REGISTER TILE SIMULATOR
   ========================================================================== */
const gemmCanvas = $("#gemm-canvas");
const gemmVis = gemmCanvas ? new GemmTileVisualizer(gemmCanvas) : null;

function selectGemmMode(modeKey) {
  const mode = GEMM_MODES[modeKey];
  if (!mode) return;

  $$("#gemm-buttons .gemm-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.mode === modeKey);
  });

  if (gemmVis) gemmVis.setMode(mode);

  $("#gemm-tok").textContent = `${mode.tokPerSec.toFixed(1)} tok/s`;
  $("#gemm-bar").style.width = `${Math.min(100, Math.round((mode.tokPerSec / 50) * 100))}%`;
  $("#gemm-speedup").textContent = mode.speedup;
  $("#gemm-cache").textContent = mode.cacheHit;
  $("#gemm-width").textContent = mode.simdWidth;
  $("#gemm-numa").textContent = mode.numaTraffic;
  $("#gemm-code").textContent = mode.code;
}

selectGemmMode("kai_amx");

$$("#gemm-buttons .gemm-btn").forEach((btn) => {
  btn.addEventListener("click", () => selectGemmMode(btn.dataset.mode));
});

/* ==========================================================================
   8. SECTION 04B: INTERACTIVE TINKERER'S SHELL (CLI)
   ========================================================================== */
const termOut = $("#terminal-output");
const termForm = $("#terminal-form");
const termInput = $("#terminal-input");
const termClearBtn = $("#term-clear-btn");
const cmdHistory = [];
let historyIdx = -1;

function appendTerm(cmd, responseHtml) {
  if (!termOut) return;
  const block = document.createElement("div");
  block.innerHTML =
    (cmd
      ? `<div class="term-cmd-echo"><span>debasis@kai:~$</span> ${escapeHtml(cmd)}</div>`
      : "") + `<div class="term-res">${responseHtml}</div>`;
  termOut.appendChild(block);
  termOut.scrollTop = termOut.scrollHeight;
}

const SHELL_COMMANDS = {
  help: () =>
    `<strong>Available Kernel Shell Commands:</strong>
  whoami    — Engineer profile & current Ziroh Labs mission
  lscpu     — Bare-metal ISA, SIMD & NUMA optimization telemetry
  models    — List LLM & vision architectures built in pure C++
  bench     — Run microbenchmark report (KAI, STL, USB, Hyperspace)
  usb-stat  — Inspect multithreaded Linux USB DMA driver metrics
  projects  — List flagship repositories & live URLs
  honours   — Competitive ranks & Harvard/IBM certifications
  contact   — Display direct communication endpoints
  resume    — Open Debasis_Sikdar_Resume.pdf in a new tab
  theme     — Toggle Cyber-Silicon / Blueprint Paper UI mode
  clear     — Clear terminal buffer`,

  whoami: () =>
    `<strong>${escapeHtml(PROFILE.name)} (@${escapeHtml(PROFILE.handle)})</strong>
Role     : ${escapeHtml(PROFILE.role)} @ ${escapeHtml(PROFILE.company)}
Location : ${escapeHtml(PROFILE.location)}
Identity : Software Developer × Bare-Metal Systems Tinkerer × AI Innovator
Education: B.Tech CSE @ KIIT University (CGPA 8.38/10)`,

  lscpu: () =>
    `<strong>Architecture:          x86_64 (Bare-Metal AI Runtime Target)</strong>
Vector Extensions:     AVX2 (256-bit FMA) · Intel AMX Tiles · SIMD
Compiler Pipeline:     Intel ICX (4.0x kernel speedup w/ register blocking)
Memory Hierarchy:      64B Cache-Line Aligned · Explicit _mm_prefetch
Parallelism:           NUMA-Aware OpenMP (proc_bind=close, dynamic tiles)`,

  models: () =>
    `<strong>15+ AI Architectures Engineered From Scratch in CPU-Optimized C++:</strong>
  [01] Google Gemma Series      — Tiled GEMM + KV-cache aligned C++
  [02] Apple OpenELM            — Layer-wise asymmetric head execution
  [03] Qwen3 Series             — High-throughput grouped-query attention
  [04] Microsoft Phi Series     — Low-latency dense CPU inference
  [05] Ternary ResNet-50 (2b)   — Beats ONNX Runtime by 2.0x
  [06] Mistral-7B + FAISS RAG   — Local quantized KIRA university engine`,

  bench: () =>
    `<strong>[BENCHMARK SUITE :: VERIFIED RESULTS]</strong>
  ▸ KAI Runtime AVX2/AMX GEMM  : <strong>+34+ tokens/sec</strong> net gain (4.0x ICX)
  ▸ Ternary 2-bit ResNet-50    : <strong>2.0x faster</strong> than ONNX Runtime
  ▸ Custom x86/AVX2 C Vector   : <strong>300% faster</strong> than C++ std::vector
  ▸ Linux Kernel USB DMA       : <strong>232.5 MB/s</strong> sustained (+25% CPU eff.)
  ▸ Hyperspace O(n log n) ML   : <strong>99.4% acc</strong> · 50x faster than SVM
  ▸ B2S Production SaaS        : <strong>+35% client sales</strong> · +40% profit`,

  "usb-stat": () =>
    `<strong>[dmesg // usb_dma_driver]</strong>
  driver_arch   : Multithreaded Producer-Consumer + Top-Half IRQ
  transfer_mode : Zero-copy Scatter-Gather DMA Ring Buffers
  throughput    : 232.5 MB/s sustained bulk transfer
  cpu_headroom  : +25.0% utilization improvement under peak load`,

  projects: () =>
    PROJECTS.map(
      (p, i) =>
        `  [0${i + 1}] <strong>${escapeHtml(p.title)}</strong> — ${escapeHtml(p.metric)}`
    ).join("\n"),

  honours: () =>
    `<strong>Competitive Rankings & Credentials:</strong>
  ★ CodeKaze 2024 : AIR 650 / 200,000+ (Top 0.3%)
  ★ Hack-a-Bot    : 3rd Place (AI Resume Ranker w/ Precision-Recall)
  ★ LeetCode      : Global #2330 Weekly · #3668 Bi-Weekly (@IncinerateX)
  ★ Harvard CS50x : 100% (20 Projects) · CS50AI: 92.5% (10 Projects)
  ★ IBM Certified : DevOps & Software Engineering Professional`,

  contact: () =>
    `<strong>Direct Endpoints:</strong>
  Email    : ${escapeHtml(PROFILE.email)}
  GitHub   : ${escapeHtml(PROFILE.links.github)}
  LinkedIn : ${escapeHtml(PROFILE.links.linkedin)}
  LeetCode : ${escapeHtml(PROFILE.links.leetcode)}`,

  resume: () => {
    window.open(PROFILE.resumeUrl, "_blank", "noopener,noreferrer");
    return `Opening <strong>Debasis_Sikdar_Resume.pdf</strong> in a new browser tab...`;
  },

  theme: () => {
    themeToggle?.click();
    return `Toggled visual theme.`;
  }
};

function runCommand(raw) {
  const cmd = raw.trim();
  if (!cmd) return;
  cmdHistory.unshift(cmd);
  historyIdx = -1;

  const key = cmd.toLowerCase();
  if (key === "clear") {
    if (termOut) termOut.innerHTML = "";
    return;
  }

  const handler = SHELL_COMMANDS[key];
  if (handler) {
    appendTerm(cmd, handler());
  } else {
    appendTerm(
      cmd,
      `zsh: command not found: <strong>${escapeHtml(cmd)}</strong>. Type <strong>help</strong> for available commands.`
    );
  }
}

// Initial boot greeting inside terminal
appendTerm(
  "",
  `<strong>KAI_SHELL v2.6 — Debasis Sikdar Systems & AI Console</strong>
Type <strong>help</strong> or click any command chip above to inspect hardware kernels, LLMs & benchmarks.`
);

if (termForm && termInput) {
  termForm.addEventListener("submit", (e) => {
    e.preventDefault();
    runCommand(termInput.value);
    termInput.value = "";
  });

  termInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && cmdHistory.length > 0) {
      e.preventDefault();
      historyIdx = Math.min(cmdHistory.length - 1, historyIdx + 1);
      termInput.value = cmdHistory[historyIdx];
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      historyIdx = Math.max(-1, historyIdx - 1);
      termInput.value = historyIdx === -1 ? "" : cmdHistory[historyIdx];
    }
  });
}

$$(".quick-cmds button").forEach((btn) => {
  btn.addEventListener("click", () => runCommand(btn.dataset.cmd));
});

if (termClearBtn) {
  termClearBtn.addEventListener("click", () => {
    if (termOut) termOut.innerHTML = "";
  });
}

/* ==========================================================================
   9. SECTION 05: ACHIEVEMENTS & CERTIFICATIONS RENDER
   ========================================================================== */
const achGrid = $("#achievements-grid");
const certsList = $("#certs-list");

if (achGrid) {
  achGrid.innerHTML = ACHIEVEMENTS.map(
    (a) => `
      <article class="ach-card">
        <div class="ach-top">
          <span class="ach-metric">${escapeHtml(a.metric)}</span>
          <span class="ach-badge">${escapeHtml(a.badge)}</span>
        </div>
        <h3>${escapeHtml(a.title)}</h3>
        <p>${escapeHtml(a.detail)}</p>
      </article>
    `
  ).join("");
}

if (certsList) {
  certsList.innerHTML = CERTIFICATIONS.map(
    (c) => `
      <article class="cert-card">
        <span class="cert-issuer">${escapeHtml(c.issuer)} // ${escapeHtml(c.code)}</span>
        <h3>${escapeHtml(c.name)}</h3>
        <span class="cert-score">${escapeHtml(c.score)}</span>
      </article>
    `
  ).join("");
}

/* ==========================================================================
   10. SECTION 06: CONTACT FORM COUNTERS, DISPATCH & EMAIL COPY
   ========================================================================== */
$$("[data-counter-for]").forEach((counter) => {
  const id = counter.getAttribute("data-counter-for");
  const input = document.getElementById(id);
  if (!input) return;
  const max = input.getAttribute("maxlength") || "50";
  const update = () => {
    counter.textContent = `${input.value.length}/${max}`;
  };
  input.addEventListener("input", update);
  update();
});

const copyEmailBtn = $("#copy-email-btn");
if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast(`Copied ${PROFILE.email} to clipboard`);
    } catch {
      showToast(`Email: ${PROFILE.email}`);
    }
  });
}

const contactForm = $("#contact-form");
const formStatus = $("#form-status");
if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = $("#c-name").value.trim();
    const email = $("#c-email").value.trim();
    const subject = $("#c-subject").value.trim();
    const message = $("#c-message").value.trim();

    if (!name || !email || !subject || !message) {
      if (formStatus) formStatus.textContent = "ERR // Please populate all fields before transmitting.";
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (formStatus) formStatus.textContent = "ERR // Please enter a valid return email address.";
      return;
    }

    const formatted = `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`;
    try {
      await navigator.clipboard.writeText(formatted);
    } catch {
      /* ignore clipboard denial */
    }

    const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      `[Portfolio] ${subject}`
    )}&body=${encodeURIComponent(`Hi Debasis,\n\n${message}\n\n— ${name} (${email})`)}`;

    if (formStatus) {
      formStatus.textContent = "SYN_ACK // Opening mail client (message also copied to clipboard).";
    }
    showToast("Launching mail handshake to debasis.sikder123@gmail.com");
    window.location.href = mailto;
  });
}

const footerYear = $("#footer-year");
if (footerYear) {
  footerYear.textContent = String(new Date().getFullYear());
}
