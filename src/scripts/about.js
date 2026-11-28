import {
  PROFILE,
  EXPERIENCE,
  EDUCATION,
  SKILL_GROUPS,
  ACHIEVEMENTS,
  EXTRACURRICULAR,
  LANGUAGES,
  HIGHLIGHTS_BENTO
} from '../data/portfolio.js';
import { initShell } from './layout-shell.js';
import { initScrollRevealFallback, initCaseStudyDialog } from './interactions.js';
import { renderCertificationsSection } from './sections-renderer.js';

const CHECK_SVG = `<svg class="check-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;

function renderExperience() {
  const container = document.getElementById('experience-list');
  if (!container) return;

  container.innerHTML = EXPERIENCE.map(
    (exp) => `
    <article class="timeline-card reveal-on-scroll">
      <div class="timeline-header">
        <div>
          <h3 style="font-size: 1.5rem;">${exp.role}</h3>
          <p style="font-weight: 600; color: var(--text-primary);">${exp.company} &middot; <span style="color: var(--text-muted); font-weight: 400;">${exp.location}</span></p>
        </div>
        <span class="timeline-period">${exp.period}</span>
      </div>
      <ul class="check-list">
        ${exp.bullets.map((b) => `<li>${CHECK_SVG}<span>${b}</span></li>`).join('')}
      </ul>
    </article>
  `
  ).join('');
}

function renderEducation() {
  const container = document.getElementById('education-list');
  if (!container) return;

  container.innerHTML = EDUCATION.map(
    (edu) => `
    <article class="timeline-card reveal-on-scroll">
      <div class="timeline-header">
        <div>
          <h3 style="font-size: 1.4rem;">${edu.degree}</h3>
          <p style="font-weight: 600;">${edu.institution}</p>
        </div>
        <span class="timeline-period">${edu.period}</span>
      </div>
      <p style="color: var(--text-muted);">${edu.details} &mdash; <strong style="color: var(--accent-text-on-bg);">${edu.score}</strong></p>
    </article>
  `
  ).join('');
}

function renderSkills() {
  const container = document.getElementById('skills-grid');
  if (!container) return;

  container.innerHTML = SKILL_GROUPS.map(
    (group) => `
    <article class="timeline-card reveal-on-scroll">
      <h3 style="font-size: 1.35rem;">${group.title}</h3>
      <div class="tag-cloud">
        ${group.items.map((item) => `<span class="tag-chip">${item}</span>`).join('')}
      </div>
    </article>
  `
  ).join('');
}

function renderAchievementsAndExtracurricular() {
  const achEl = document.getElementById('achievements-list');
  if (achEl) {
    achEl.innerHTML = ACHIEVEMENTS.map((a) => `<li>${CHECK_SVG}<span>${a}</span></li>`).join('');
  }

  const extEl = document.getElementById('extracurricular-list');
  if (extEl) {
    extEl.innerHTML = EXTRACURRICULAR.map((e) => `<li>${CHECK_SVG}<span>${e}</span></li>`).join('');
  }

  const langEl = document.getElementById('languages-list');
  if (langEl) {
    langEl.innerHTML = LANGUAGES.map(
      (l) => `<span class="tag-chip"><strong>${l.name}:</strong> ${l.level}</span>`
    ).join('');
  }
}

function renderReferences() {
  const container = document.getElementById('references-grid');
  if (!container) return;

  const refs = [HIGHLIGHTS_BENTO.ref1, HIGHLIGHTS_BENTO.ref2];
  container.innerHTML = refs
    .map(
      (ref) => `
    <article class="bento-card reveal-on-scroll">
      <div>
        <span class="bento-badge">${ref.badge}</span>
        <p class="bento-quote" style="margin-block-start: 1rem;">&ldquo;${ref.quote}&rdquo;</p>
      </div>
      <div>
        <p class="bento-meta-name">${ref.name}</p>
        <p class="bento-meta-role">${ref.role}</p>
        <div class="bento-meta-contact">
          <a href="mailto:${ref.email}">${ref.email}</a>
          <a href="tel:${ref.phone}">${ref.phone}</a>
        </div>
      </div>
    </article>
  `
    )
    .join('');
}

initShell('/about');

const bioContainer = document.getElementById('about-story-paragraphs');
if (bioContainer) {
  bioContainer.innerHTML = PROFILE.aboutStory
    .map((p) => `<p style="color: var(--text-muted); font-size: 1.05rem;">${p}</p>`)
    .join('');
}

renderExperience();
renderEducation();
renderCertificationsSection('about-certifications-grid', 'h3');
renderSkills();
renderAchievementsAndExtracurricular();
renderReferences();
initScrollRevealFallback();
initCaseStudyDialog();
