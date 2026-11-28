import {
  PROJECTS,
  ENVIRONMENT_DESIGN_ITEMS,
  PRODUCT_VISUALIZATION_REELS,
  GAME_ASSET_ITEMS,
  POWERBI_DASHBOARD_ITEMS,
  CERTIFICATIONS
} from '../data/portfolio.js';

export function renderFeaturedStack(containerId, headingTag = 'h3', prioritizeFirst = false) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = PROJECTS.map((project, idx) => {
    const loadAttr = prioritizeFirst && idx === 0 ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
    const yearBadge = prioritizeFirst ? ` &middot; ${project.year}` : '';

    if (project.isPoster) {
      return `
      <article class="project-card project-card--poster reveal-on-scroll" style="--stack-index: ${idx};">
        <div class="project-poster-frame">
          <img
            src="${project.image}"
            alt="${project.imageAlt}"
            width="1080"
            height="1350"
            ${loadAttr}
          >
        </div>
        <div class="project-card-content project-card-content--poster">
          <span class="category-pill category-pill--solid">${project.category}${yearBadge}</span>
          <${headingTag} class="project-card-title">${project.title}</${headingTag}>
          <p class="project-card-desc">${project.summary}</p>
          <button type="button" class="project-card-btn" data-project-slug="${project.slug}">
            View Case Study
          </button>
        </div>
      </article>
      `;
    }

    return `
      <article class="project-card reveal-on-scroll" style="--stack-index: ${idx};">
        <img
          class="project-card-bg"
          src="${project.image}"
          alt="${project.imageAlt}"
          width="1280"
          height="720"
          ${loadAttr}
        >
        <div class="project-card-scrim" aria-hidden="true"></div>
        <div class="project-card-content">
          <span class="category-pill category-pill--solid">${project.category}${yearBadge}</span>
          <${headingTag} class="project-card-title">${project.title}</${headingTag}>
          <p class="project-card-desc">${project.summary}</p>
          <button type="button" class="project-card-btn" data-project-slug="${project.slug}">
            View Case Study
          </button>
        </div>
      </article>
    `;
  }).join('');
}

export function renderShowcaseCard(item, headingTag = 'h3') {
  const mediaMarkup = item.video
    ? `<video
        src="${item.video}#t=0.5"
        width="1280"
        height="720"
        controls
        muted
        playsinline
        preload="metadata"
        aria-label="${item.title}"
      ></video>`
    : `<img
        src="${item.image}"
        alt="${item.imageAlt}"
        width="1280"
        height="720"
        loading="lazy"
      >`;

  const buttonLabel = item.video ? 'Watch Fullscreen Reel' : 'Inspect Case Study';

  return `
    <article class="discipline-card reveal-on-scroll">
      ${mediaMarkup}
      <header>
        <div class="insight-meta">
          <span class="category-pill">${item.category}</span>
          <span>${item.year}</span>
        </div>
        <${headingTag} class="discipline-card-title">${item.title}</${headingTag}>
      </header>
      <div>
        <p class="discipline-card-org">${item.organization}</p>
        <p class="bento-quote">${item.summary}</p>
        <div class="tag-cloud" style="margin-block-start: 0.9rem;">
          ${item.tools.map((t) => `<span class="tag-chip">${t}</span>`).join('')}
        </div>
      </div>
      <footer>
        <button type="button" class="btn-pill" data-project-slug="${item.slug}">
          ${buttonLabel}
        </button>
      </footer>
    </article>
  `;
}

export function renderEnvironmentSection(containerId, headingTag = 'h3') {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = ENVIRONMENT_DESIGN_ITEMS.map((item) => renderShowcaseCard(item, headingTag)).join('');
}

export function renderProductReelsSection(containerId, headingTag = 'h3') {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = PRODUCT_VISUALIZATION_REELS.map((reel) => renderShowcaseCard(reel, headingTag)).join('');
}

export function renderGameAssetSection(containerId, headingTag = 'h3') {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = GAME_ASSET_ITEMS.map((item) => renderShowcaseCard(item, headingTag)).join('');
}

export function renderPowerBISection(containerId, headingTag = 'h3') {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = POWERBI_DASHBOARD_ITEMS.map((item) => renderShowcaseCard(item, headingTag)).join('');
}

export function renderCertificationsSection(containerId, headingTag = 'h3') {
  const el = document.getElementById(containerId);
  if (!el) return;

  el.innerHTML = CERTIFICATIONS.map(
    (cert) => `
    <article class="discipline-card cert-card reveal-on-scroll">
      <header>
        <div class="insight-meta">
          <span class="category-pill">${cert.type}</span>
          <span>${cert.year}</span>
        </div>
        <${headingTag} class="discipline-card-title">${cert.title}</${headingTag}>
      </header>
      <div>
        <p class="discipline-card-org">${cert.issuer}</p>
        <p class="bento-quote">${cert.summary}</p>
      </div>
      <footer>
        <div class="tag-cloud">
          ${cert.skills.map((s) => `<span class="tag-chip">${s}</span>`).join('')}
        </div>
      </footer>
    </article>
  `
  ).join('');
}
