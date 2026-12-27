/**
 * Zero-dependency static prerenderer for index.html.
 * Injects the exact DOM for Flagship Dossiers, Selected Work, Experience,
 * Capabilities, Honours, and Certifications from scripts/data.js directly into
 * index.html so search engines (Google, Bing, AI crawlers) index 100% of
 * content on the first byte without executing JavaScript, with zero CLS.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  FLAGSHIP_DOSSIERS,
  PROJECTS,
  EXPERIENCE,
  CAPABILITIES,
  ACHIEVEMENTS,
  CERTIFICATIONS
} from "./data.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const indexPath = path.resolve(__dirname, "..", "index.html");

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderFlagship() {
  return FLAGSHIP_DOSSIERS.map(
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
      </article>`
  ).join("\n");
}

function renderProjects() {
  return PROJECTS.map(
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
      </article>`
  ).join("\n");
}

function renderExperience() {
  return EXPERIENCE.map(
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
      </article>`
  ).join("\n");
}

function renderCapabilities() {
  return CAPABILITIES.map(
    (c) => `
      <div class="cap-row">
        <span class="t-label-sm text-primary">${escapeHtml(c.group)}</span>
        <span class="t-body-md">${escapeHtml(c.items)}</span>
      </div>`
  ).join("\n");
}

function renderAchievements() {
  return ACHIEVEMENTS.map(
    (a) => `
      <article class="ach-card">
        <div class="ach-top">
          <span class="ach-val tabular">${escapeHtml(a.metric)}</span>
          <span class="t-label-sm text-muted">${escapeHtml(a.badge)}</span>
        </div>
        <h3 class="t-title-sm">${escapeHtml(a.title)}</h3>
        <p class="t-body-md text-muted">${escapeHtml(a.detail)}</p>
      </article>`
  ).join("\n");
}

function renderCertifications() {
  return CERTIFICATIONS.map(
    (c) => `
      <div class="cert-row">
        <span class="t-label-sm text-primary">${escapeHtml(c.issuer)} · ${escapeHtml(c.code)}</span>
        <span class="t-title-sm">${escapeHtml(c.name)}</span>
        <span class="t-label-sm text-muted tabular">${escapeHtml(c.score)}</span>
      </div>`
  ).join("\n");
}

const blocks = {
  flagship: renderFlagship(),
  work: renderProjects(),
  experience: renderExperience(),
  capabilities: renderCapabilities(),
  achievements: renderAchievements(),
  certs: renderCertifications()
};

let html = fs.readFileSync(indexPath, "utf8");

for (const [key, content] of Object.entries(blocks)) {
  const re = new RegExp(
    `(<!-- PRERENDER:${key} -->)[\\s\\S]*?(<!-- /PRERENDER:${key} -->)`,
    "m"
  );
  if (!re.test(html)) {
    throw new Error(`Missing prerender markers for "${key}" in index.html`);
  }
  html = html.replace(re, `$1\n${content}\n              $2`);
}

fs.writeFileSync(indexPath, html, "utf8");
console.log(
  `Prerendered ${Object.keys(blocks).length} static sections into index.html (${Buffer.byteLength(html, "utf8")} bytes)`
);
