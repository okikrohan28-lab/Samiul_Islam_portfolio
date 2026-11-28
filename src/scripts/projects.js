import { MORE_PROJECTS } from '../data/portfolio.js';
import { initShell } from './layout-shell.js';
import { initScrollRevealFallback, initCaseStudyDialog } from './interactions.js';
import {
  renderFeaturedStack,
  renderEnvironmentSection,
  renderProductReelsSection,
  renderGameAssetSection,
  renderPowerBISection,
  renderCertificationsSection
} from './sections-renderer.js';

function renderProjectsPage() {
  renderFeaturedStack('projects-featured-stack', 'h2', true);

  const moreEl = document.getElementById('more-projects-grid');
  if (moreEl) {
    moreEl.innerHTML = MORE_PROJECTS.map(
      (item) => `
      <article class="bento-card reveal-on-scroll">
        <div>
          <div class="insight-meta" style="margin-block-end: 0.75rem;">
            <span class="category-pill">${item.category}</span>
            <span>${item.year}</span>
          </div>
          <h3 style="font-size: 1.5rem; margin-block-end: 0.65rem;">${item.title}</h3>
          <p style="color: var(--text-muted); margin-block-end: 0.5rem;">${item.organization}</p>
          <p class="bento-quote">${item.summary}</p>
        </div>
        <div class="tag-cloud">
          ${item.tools.map((t) => `<span class="tag-chip">${t}</span>`).join('')}
        </div>
      </article>
    `
    ).join('');
  }
}

initShell('/projects');
renderProjectsPage();
renderEnvironmentSection('projects-env-grid', 'h3');
renderProductReelsSection('projects-product-reels-grid', 'h3');
renderGameAssetSection('projects-game-asset-grid', 'h3');
renderPowerBISection('projects-powerbi-grid', 'h3');
renderCertificationsSection('projects-certifications-grid', 'h3');
initScrollRevealFallback();
initCaseStudyDialog();
