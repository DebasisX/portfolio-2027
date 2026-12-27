import {
  PROFILE,
  FLAGSHIP_DOSSIERS,
  PROJECTS,
  EXPERIENCE,
  CAPABILITIES,
  ACHIEVEMENTS,
  CERTIFICATIONS
} from "./data.js";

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
  const el = $("#toast");
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 2600);
}

/* ==========================================================================
   1. MOBILE NAVIGATION & SCROLL SPY
   ========================================================================== */
const mobileBtn = $("#mobile-menu-btn");
const mobileDrawer = $("#mobile-nav-drawer");

if (mobileBtn && mobileDrawer) {
  mobileBtn.addEventListener("click", () => {
    const isHidden = mobileDrawer.hidden;
    mobileDrawer.hidden = !isHidden;
    mobileBtn.setAttribute("aria-expanded", String(isHidden));
  });

  $$("a", mobileDrawer).forEach((link) => {
    link.addEventListener("click", () => {
      mobileDrawer.hidden = true;
      mobileBtn.setAttribute("aria-expanded", "false");
    });
  });
}

function syncNavSpy() {
  const sections = ["flagship", "work", "experience", "contact"];
  let current = "";
  for (const id of sections) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= 140) {
      current = id;
    }
  }
  $$("#primary-nav a").forEach((a) => {
    a.classList.toggle("is-active", a.getAttribute("href") === `#${current}`);
  });
}

window.addEventListener("scroll", syncNavSpy, { passive: true });
syncNavSpy();

/* ==========================================================================
   2. BAND 3: FLAGSHIP RESEARCH & SYSTEMS DOSSIERS (dreX_AI + bio-com-research)
   ========================================================================== */
const flagshipGrid = $("#flagship-grid");

if (flagshipGrid && flagshipGrid.children.length === 0) {
  flagshipGrid.innerHTML = FLAGSHIP_DOSSIERS.map(
    (item) => `
      <article class="flagship-plate">
        <div class="flagship-plate-head">
          <span class="t-label-sm text-primary tabular">${escapeHtml(item.code)}</span>
          <h3 class="t-headline-lg">${escapeHtml(item.title)}</h3>
          <p class="t-body-md text-muted">${escapeHtml(item.subtitle)}</p>
        </div>

        <div class="flagship-plate-body">
          <p class="t-body-md">${escapeHtml(item.summary)}</p>

          <div class="pipeline-box" aria-label="Architecture pipeline">
            ${escapeHtml(item.pipeline)}
          </div>

          <div class="ledger-table-wrap">
            <table class="ledger-table">
              <thead>
                <tr>
                  ${item.tableHead.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}
                </tr>
              </thead>
              <tbody>
                ${item.tableRows
                  .map(
                    (row) => `
                  <tr>
                    <td>${escapeHtml(row[0])}</td>
                    <td class="text-muted">${escapeHtml(row[1])}</td>
                    <td>${escapeHtml(row[2])}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>

          <div class="tag-row">
            ${item.tags.map((t) => `<span class="meta-chip">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>

        <footer class="flagship-plate-foot">
          <div class="foot-btn-group">
            <button
              type="button"
              class="btn-outline btn-sm t-label-md open-dossier-btn"
              data-project="${escapeHtml(item.id)}"
            >
              <span>Open Full Dossier</span>
            </button>
            <a
              href="${escapeHtml(item.secondaryUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-secondary btn-sm t-label-md"
            >
              <span>${escapeHtml(item.secondaryLabel)}</span>
              <span class="material-symbols-outlined" aria-hidden="true">arrow_outward</span>
            </a>
          </div>

          <a
            href="${escapeHtml(item.repoUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="footer-github t-label-md"
          >
            <span>Inspect Repository</span>
            <span class="material-symbols-outlined" aria-hidden="true">arrow_outward</span>
          </a>
        </footer>
      </article>
    `
  ).join("");
}

/* ==========================================================================
   3. BAND 4: SELECTED WORK & RESEARCH LEDGER + WAI-ARIA TABS
   ========================================================================== */
const workGrid = $("#panel-work");
const workTabs = $$("#work-tablist .work-tab");

function renderProjects(filter = "all") {
  if (!workGrid) return;
  const list =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(filter));

  workGrid.innerHTML = list
    .map(
      (p) => `
      <article class="project-card" data-project-card="${escapeHtml(p.id)}">
        <div class="project-card-top">
          <header class="project-card-head">
            <h3 class="t-headline-md">${escapeHtml(p.title)}</h3>
            <span class="t-label-sm project-card-badge tabular">${escapeHtml(p.badge)}</span>
          </header>
          <p class="t-body-md text-muted">${escapeHtml(p.summary)}</p>
        </div>

        <footer class="project-card-foot">
          <span class="t-label-sm text-muted tabular">${escapeHtml(p.metric)}</span>
          <div class="project-card-actions">
            ${
              p.live
                ? `<a href="${escapeHtml(p.live)}" target="_blank" rel="noopener noreferrer" class="card-link-inline t-label-sm">Live ↗</a>`
                : ""
            }
            <a
              href="${escapeHtml(p.github)}"
              target="_blank"
              rel="noopener noreferrer"
              class="card-link-inline t-label-sm"
            >
              Repo ↗
            </a>
            <button
              type="button"
              class="btn-outline btn-sm t-label-md open-dossier-btn"
              data-project="${escapeHtml(p.id)}"
            >
              <span>${escapeHtml(p.actionLabel)}</span>
            </button>
          </div>
        </footer>
      </article>
    `
    )
    .join("");
}

function selectWorkTab(targetTab) {
  const filter = targetTab.dataset.filter || "all";
  workTabs.forEach((t) => {
    const active = t === targetTab;
    t.setAttribute("aria-selected", String(active));
    t.setAttribute("tabindex", active ? "0" : "-1");
  });
  if (workGrid) {
    workGrid.setAttribute("aria-labelledby", targetTab.id);
  }
  renderProjects(filter);
}

workTabs.forEach((tab, idx) => {
  tab.addEventListener("click", () => selectWorkTab(tab));
  tab.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const delta = e.key === "ArrowRight" ? 1 : -1;
      const next = workTabs[(idx + delta + workTabs.length) % workTabs.length];
      next.focus();
      selectWorkTab(next);
    }
  });
});

if (workGrid && workGrid.children.length === 0) {
  renderProjects("all");
}

/* ==========================================================================
   4. SLIDE-OVER TECHNICAL DOSSIER DRAWER
   ========================================================================== */
const backdrop = $("#dossier-backdrop");
const closeBtn = $("#close-dossier-btn");
const dCode = $("#dossier-code");
const dTitle = $("#dossier-title");
const dSummary = $("#dossier-summary");
const dArch = $("#dossier-arch");
const dMetrics = $("#dossier-metrics");
const dTags = $("#dossier-tags");
const dActions = $("#dossier-actions");
const dTabs = $$(".dossier-tab");
const dPanelArch = $("#dpanel-arch");
const dPanelBench = $("#dpanel-bench");

let lastFocusedTrigger = null;

function switchDossierTab(tabKey) {
  dTabs.forEach((btn) => {
    const active = btn.dataset.dtab === tabKey;
    btn.setAttribute("aria-selected", String(active));
  });
  if (dPanelArch) dPanelArch.hidden = tabKey !== "arch";
  if (dPanelBench) dPanelBench.hidden = tabKey !== "bench";
}

dTabs.forEach((btn) => {
  btn.addEventListener("click", () => switchDossierTab(btn.dataset.dtab));
});

function openDossier(projectId, triggerEl = null) {
  const proj = PROJECTS.find((p) => p.id === projectId);
  if (!proj || !backdrop) return;

  lastFocusedTrigger = triggerEl || document.activeElement;

  dCode.textContent = proj.code;
  dTitle.textContent = proj.title;
  dSummary.textContent = proj.summary;
  dArch.innerHTML = proj.architecture
    .map((line) => `<li>${escapeHtml(line)}</li>`)
    .join("");
  dMetrics.innerHTML = proj.metrics
    .map(
      (m) => `
      <div>
        <div class="t-title-sm tabular">${escapeHtml(m.value)}</div>
        <div class="t-label-sm text-muted">${escapeHtml(m.label)}</div>
      </div>
    `
    )
    .join("");
  dTags.innerHTML = proj.tech
    .map((t) => `<span class="meta-chip">${escapeHtml(t)}</span>`)
    .join("");

  const links = [];
  links.push(
    `<a href="${escapeHtml(proj.github)}" target="_blank" rel="noopener noreferrer" class="btn-primary t-label-lg"><span>Open on GitHub</span><span class="material-symbols-outlined" aria-hidden="true">arrow_outward</span></a>`
  );
  if (proj.secondaryLink) {
    links.push(
      `<a href="${escapeHtml(proj.secondaryLink)}" target="_blank" rel="noopener noreferrer" class="btn-outline btn-sm t-label-md"><span>${escapeHtml(proj.secondaryLabel || "Secondary")}</span><span class="material-symbols-outlined" aria-hidden="true">arrow_outward</span></a>`
    );
  }
  if (proj.live) {
    links.push(
      `<a href="${escapeHtml(proj.live)}" target="_blank" rel="noopener noreferrer" class="btn-outline btn-sm t-label-md"><span>Live Deployment</span><span class="material-symbols-outlined" aria-hidden="true">arrow_outward</span></a>`
    );
  }
  dActions.innerHTML = links.join("");

  switchDossierTab("arch");
  backdrop.hidden = false;
  document.body.style.overflow = "hidden";
  closeBtn?.focus();
}

function closeDossier() {
  if (!backdrop || backdrop.hidden) return;
  backdrop.hidden = true;
  document.body.style.overflow = "";
  if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
    lastFocusedTrigger.focus();
  }
}

document.addEventListener("click", (e) => {
  const trigger = e.target.closest(".open-dossier-btn");
  if (trigger) {
    openDossier(trigger.dataset.project, trigger);
  }
});

closeBtn?.addEventListener("click", closeDossier);
backdrop?.addEventListener("click", (e) => {
  if (e.target === backdrop) closeDossier();
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeDossier();
});

/* ==========================================================================
   5. BAND 5 & 6: EXPERIENCE, CAPABILITIES, HONOURS & CERTIFICATIONS
   ========================================================================== */
const expList = $("#experience-list");
if (expList && expList.children.length === 0) {
  expList.innerHTML = EXPERIENCE.map(
    (item) => `
      <article class="exp-row">
        <div class="exp-meta-col">
          <span class="t-label-sm text-primary tabular">${escapeHtml(item.tag)}</span>
          <span class="t-label-md tabular">${escapeHtml(item.period)}</span>
          <span class="t-label-sm text-muted">${escapeHtml(item.location)}</span>
        </div>
        <div class="exp-body-col">
          <div class="exp-head">
            <h3 class="t-headline-md">${escapeHtml(item.role)}</h3>
            <span class="t-label-md text-muted">${escapeHtml(item.org)}</span>
          </div>
          <ul class="exp-points">
            ${item.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
          </ul>
        </div>
      </article>
    `
  ).join("");
}

const capTable = $("#capabilities-table");
if (capTable && capTable.children.length === 0) {
  capTable.innerHTML = CAPABILITIES.map(
    (c) => `
      <div class="cap-row">
        <span class="t-label-sm text-primary">${escapeHtml(c.group)}</span>
        <span class="t-body-md">${escapeHtml(c.items)}</span>
      </div>
    `
  ).join("");
}

const achGrid = $("#achievements-grid");
if (achGrid && achGrid.children.length === 0) {
  achGrid.innerHTML = ACHIEVEMENTS.map(
    (a) => `
      <article class="ach-card">
        <div class="ach-top">
          <span class="ach-val tabular">${escapeHtml(a.metric)}</span>
          <span class="t-label-sm text-muted">${escapeHtml(a.badge)}</span>
        </div>
        <h3 class="t-title-sm">${escapeHtml(a.title)}</h3>
        <p class="t-body-md text-muted">${escapeHtml(a.detail)}</p>
      </article>
    `
  ).join("");
}

const certsList = $("#certs-list");
if (certsList && certsList.children.length === 0) {
  certsList.innerHTML = CERTIFICATIONS.map(
    (c) => `
      <div class="cert-row">
        <span class="t-label-sm text-primary">${escapeHtml(c.issuer)} · ${escapeHtml(c.code)}</span>
        <span class="t-title-sm">${escapeHtml(c.name)}</span>
        <span class="t-label-sm text-muted tabular">${escapeHtml(c.score)}</span>
      </div>
    `
  ).join("");
}

/* ==========================================================================
   6. CORRESPONDENCE FORM, COPY EMAIL & FOOTER YEAR
   ========================================================================== */
async function copyEmail(labelEl = null) {
  try {
    await navigator.clipboard.writeText(PROFILE.email);
    showToast(`COPIED: ${PROFILE.email}`);
  } catch {
    showToast(`EMAIL: ${PROFILE.email}`);
  }
  if (labelEl) {
    const prev = labelEl.textContent;
    labelEl.textContent = "Copied Email";
    setTimeout(() => {
      labelEl.textContent = prev;
    }, 1800);
  }
}

$("#contact-copy-email")?.addEventListener("click", (e) => copyEmail(e.currentTarget));
$("#footer-copy-email")?.addEventListener("click", () => copyEmail($("#footer-copy-label")));

$$("[data-counter-for]").forEach((counter) => {
  const input = document.getElementById(counter.getAttribute("data-counter-for"));
  if (!input) return;
  const max = input.getAttribute("maxlength") || "50";
  const update = () => {
    counter.textContent = `${input.value.length}/${max}`;
  };
  input.addEventListener("input", update);
  update();
});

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
      formStatus.className = "t-label-sm form-status is-error";
      formStatus.textContent = "ERR: POPULATE ALL REQUIRED FIELDS.";
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formStatus.className = "t-label-sm form-status is-error";
      formStatus.textContent = "ERR: ENTER A VALID RETURN EMAIL ADDRESS.";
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

    formStatus.className = "t-label-sm form-status is-ok";
    formStatus.textContent = "DISPATCHED: OPENING MAIL CLIENT (COPIED TO CLIPBOARD).";
    showToast(`LAUNCHING MAIL TO ${PROFILE.email}`);
    window.location.href = mailto;
  });
}

const footerYear = $("#footer-year");
if (footerYear) {
  footerYear.textContent = String(new Date().getFullYear());
}
