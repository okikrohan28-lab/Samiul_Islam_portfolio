import {
  KPI_STATS,
  SERVICES
} from '../data/portfolio.js';
import { initShell } from './layout-shell.js';
import {
  initAccordions,
  initCounters,
  initScrollRevealFallback,
  initCaseStudyDialog
} from './interactions.js';
import {
  renderFeaturedStack,
  renderEnvironmentSection,
  renderProductReelsSection,
  renderGameAssetSection,
  renderPowerBISection,
  renderCertificationsSection
} from './sections-renderer.js';

const CHEVRON_SVG = `<svg class="accordion-chevron" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`;

const CHECK_SVG = `<svg class="check-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;

function renderServices() {
  const container = document.getElementById('services-accordion');
  if (!container) return;

  container.innerHTML = SERVICES.map(
    (svc, idx) => `
    <div class="accordion-item" data-open="${idx === 0 ? 'true' : 'false'}">
      <h3 class="accordion-heading">
        <button
          type="button"
          class="accordion-trigger"
          aria-expanded="${idx === 0 ? 'true' : 'false'}"
          aria-controls="svc-panel-${svc.id}"
          id="svc-trigger-${svc.id}"
        >
          <span>${svc.number}. ${svc.title}</span>
          ${CHEVRON_SVG}
        </button>
      </h3>
      <div
        class="accordion-panel"
        id="svc-panel-${svc.id}"
        role="region"
        aria-labelledby="svc-trigger-${svc.id}"
      >
        <div class="accordion-panel-inner">
          <div class="accordion-body">
            <p>${svc.summary}</p>
            <ul class="check-list">
              ${svc.bullets.map((b) => `<li>${CHECK_SVG}<span>${b}</span></li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    </div>
  `
  ).join('');
}

function renderKPIs() {
  const container = document.getElementById('about-kpis');
  if (!container) return;

  container.innerHTML = KPI_STATS.map(
    (stat) => `
    <div>
      <p class="kpi-value" data-count-to="${stat.value}" data-count-suffix="${stat.suffix}">0${stat.suffix}</p>
      <p class="kpi-label">${stat.label}</p>
    </div>
  `
  ).join('');
}

initShell('/');
renderServices();
renderKPIs();
renderFeaturedStack('featured-projects-stack', 'h3', false);
renderEnvironmentSection('home-env-grid', 'h3');
renderProductReelsSection('home-product-reels-grid', 'h3');
renderGameAssetSection('home-game-asset-grid', 'h3');
renderPowerBISection('home-powerbi-grid', 'h3');
renderCertificationsSection('home-certifications-grid', 'h3');

initAccordions();
initCounters();
initScrollRevealFallback();
initCaseStudyDialog();
