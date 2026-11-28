import { INSIGHTS } from '../data/portfolio.js';
import { initShell } from './layout-shell.js';
import { initScrollRevealFallback, initCaseStudyDialog } from './interactions.js';

function renderInsightsPage() {
  const featuredEl = document.getElementById('featured-insight');
  const gridEl = document.getElementById('all-insights-grid');

  if (featuredEl && INSIGHTS[0]) {
    const first = INSIGHTS[0];
    featuredEl.innerHTML = `
      <article class="project-card reveal-on-scroll" style="min-block-size: 24rem;">
        <img
          class="project-card-bg"
          src="${first.image}"
          alt="${first.imageAlt}"
          width="1280"
          height="720"
          fetchpriority="high"
        >
        <div class="project-card-scrim" aria-hidden="true"></div>
        <div class="project-card-content">
          <span class="category-pill category-pill--solid">Featured &middot; ${first.tag}</span>
          <h2 class="project-card-title">${first.title}</h2>
          <p class="project-card-desc">${first.excerpt}</p>
          <button type="button" class="project-card-btn" data-insight-slug="${first.slug}">
            Read Case Note
          </button>
        </div>
      </article>
    `;
  }

  if (gridEl) {
    gridEl.innerHTML = INSIGHTS.map(
      (post) => `
      <article class="insight-card reveal-on-scroll">
        <div class="insight-thumb">
          <img src="${post.image}" alt="${post.imageAlt}" width="1280" height="720" loading="lazy">
        </div>
        <div class="insight-meta">
          <span class="category-pill">${post.tag}</span>
          <span>${post.date} &middot; ${post.readTime}</span>
        </div>
        <h2 class="insight-title">
          <button type="button" class="insight-title-btn" data-insight-slug="${post.slug}">
            ${post.title}
          </button>
        </h2>
        <p class="insight-excerpt">${post.excerpt}</p>
      </article>
    `
    ).join('');
  }
}

initShell('/insights');
renderInsightsPage();
initScrollRevealFallback();
initCaseStudyDialog();
