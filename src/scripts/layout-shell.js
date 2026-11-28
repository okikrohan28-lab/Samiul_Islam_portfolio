import { PROFILE } from '../data/portfolio.js';

const MENU_ICON_SVG = `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="4" y1="8" x2="20" y2="8"/><line x1="4" y1="16" x2="20" y2="16"/></svg>`;

const SUN_ICON_SVG = `<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;

const MOON_ICON_SVG = `<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;

const CLOSE_ICON_SVG = `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;

export function getHeaderHTML(currentPath) {
  const navItems = [
    { href: '/index.html', match: '/', label: 'Home' },
    { href: '/about.html', match: '/about', label: 'About' },
    { href: '/projects.html', match: '/projects', label: 'Projects' },
    { href: '/insights.html', match: '/insights', label: 'Insights' }
  ];

  const linksMarkup = navItems
    .map((item) => {
      const isCurrent = currentPath === item.match ? ' aria-current="page"' : '';
      return `<li><a href="${item.href}"${isCurrent}>${item.label}</a></li>`;
    })
    .join('');

  return `
    <div class="header-pill">
      <div class="header-inner">
        <a class="site-logo" href="/index.html" aria-label="${PROFILE.name} — Home">
          <span class="avatar-chip">
            <img src="/images/samiul-hero-photo.jpg" alt="" width="38" height="38">
          </span>
          <span class="availability-pill">
            <span>${PROFILE.availability}</span>
            <span class="status-dot" aria-hidden="true"></span>
          </span>
        </a>

        <nav class="site-nav" aria-label="Primary">
          <button
            class="menu-button"
            type="button"
            popovertarget="site-menu"
            popovertargetaction="toggle"
            aria-controls="site-menu"
          >
            ${MENU_ICON_SVG}
            <span>Menu</span>
          </button>

          <ul id="site-menu" class="site-menu" popover="auto">
            ${linksMarkup}
            <li><a class="nav-cta" href="#site-footer">Contact</a></li>
          </ul>
        </nav>
      </div>
    </div>
  `;
}

export function getFooterHTML() {
  return `
    <div class="container">
      <div class="footer-top">
        <div>
          <p class="footer-label">Email :</p>
          <a class="footer-value" href="${PROFILE.emailHref}">${PROFILE.email}</a>
        </div>
        <div>
          <p class="footer-label">Call Today :</p>
          <a class="footer-value" href="${PROFILE.phoneHref}">${PROFILE.phone}</a>
        </div>
        <div>
          <p class="footer-label">Location &amp; Connect :</p>
          <div class="footer-social-list">
            <a class="footer-social-link" href="${PROFILE.linkedinHref}" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a class="footer-social-link" href="/about.html#references">
              References
            </a>
            <span class="footer-social-link">${PROFILE.shortLocation}</span>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; 2026 ${PROFILE.name}. All Rights Reserved.</p>
        <p>Marketing (MIS Minor) &middot; Client Servicing &middot; 3D Product Visualization</p>
      </div>
    </div>
  `;
}

export function getThemeDockHTML() {
  return `
    <div class="theme-toggle-dock">
      <button type="button" class="theme-toggle-btn" id="theme-toggle-btn" aria-label="Toggle color theme">
        <span class="theme-state-light">
          ${SUN_ICON_SVG}
          <span class="visually-hidden">Current theme: Light. Switch to dark theme</span>
        </span>
        <span class="theme-state-dark">
          ${MOON_ICON_SVG}
          <span class="visually-hidden">Current theme: Dark. Switch to light theme</span>
        </span>
        <span class="toggle-track" aria-hidden="true">
          <span class="toggle-thumb"></span>
        </span>
      </button>
    </div>
  `;
}

export function getDialogHTML() {
  return `
    <dialog id="case-study-dialog" class="case-dialog" closedby="any" aria-labelledby="dialog-title">
      <div class="dialog-inner">
        <div class="dialog-header">
          <div>
            <span class="category-pill" id="dialog-category">Category</span>
            <h1 class="dialog-title" id="dialog-title" style="margin-block-start: 0.65rem;">Title</h1>
          </div>
          <form method="dialog">
            <button class="dialog-close-btn" value="close" aria-label="Close dialog">
              ${CLOSE_ICON_SVG}
            </button>
          </form>
        </div>

        <div class="dialog-media" id="dialog-media-box">
          <img id="dialog-image" src="" alt="" width="1280" height="720" hidden>
          <video id="dialog-video" controls playsinline preload="metadata" width="1280" height="720" hidden></video>
        </div>

        <div class="dialog-meta-grid" id="dialog-meta"></div>

        <p id="dialog-summary"></p>

        <div id="dialog-body"></div>

        <div class="tag-cloud" id="dialog-tools"></div>
      </div>
    </dialog>
  `;
}

export function initShell(currentPath) {
  const header = document.getElementById('site-header');
  const footer = document.getElementById('site-footer');

  if (header) header.innerHTML = getHeaderHTML(currentPath);
  if (footer) footer.innerHTML = getFooterHTML();

  document.body.insertAdjacentHTML('beforeend', getThemeDockHTML() + getDialogHTML());

  initResponsiveNav();
  initScrollMorph();
  initThemeToggle();
}

function initResponsiveNav() {
  if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
    import(/* @vite-ignore */ 'https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js').catch(() => {});
  }

  const header = document.querySelector('.site-header');
  const inner = header?.querySelector('.header-inner');
  const menu = document.getElementById('site-menu');
  if (!header || !inner || !menu) return;

  const measure = () => {
    const wasOpen = menu.matches(':popover-open') || menu.classList.contains(':popover-open');
    header.classList.add('is-measuring');
    header.classList.add('is-wide');
    menu.removeAttribute('popover');

    const fits = inner.scrollWidth <= inner.clientWidth + 2 && window.innerWidth >= 760;

    if (!fits) {
      header.classList.remove('is-wide');
      menu.setAttribute('popover', 'auto');
      if (wasOpen && typeof menu.showPopover === 'function') {
        try {
          menu.showPopover();
        } catch {
          // Ignore if already open
        }
      }
    }

    requestAnimationFrame(() => {
      header.classList.remove('is-measuring');
    });
  };

  const ro = new ResizeObserver(measure);
  ro.observe(document.documentElement);
  window.addEventListener('resize', measure, { passive: true });
  measure();

  // Close mobile popover when navigating to an anchor link
  menu.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (link && menu.hasAttribute('popover') && typeof menu.hidePopover === 'function') {
      try {
        menu.hidePopover();
      } catch {
        // Ignore
      }
    }
  });
}

function initScrollMorph() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 140);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initThemeToggle() {
  const btn = document.getElementById('theme-toggle-btn');
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (!btn || !meta) return;

  const getSystemTheme = () =>
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

  const getStoredTheme = () => {
    try {
      const val = localStorage.getItem('color-scheme');
      return val === 'light' || val === 'dark' ? val : null;
    } catch {
      return null;
    }
  };

  const syncMeta = () => {
    const stored = getStoredTheme();
    meta.content = stored ?? 'light dark';
  };

  syncMeta();

  btn.addEventListener('click', () => {
    const system = getSystemTheme();
    const current = getStoredTheme() ?? system;
    const target = current === 'dark' ? 'light' : 'dark';

    try {
      if (target !== system) {
        localStorage.setItem('color-scheme', target);
      } else {
        localStorage.removeItem('color-scheme');
      }
    } catch {
      // Proceed even if storage is blocked
    }

    meta.content = target !== system ? target : 'light dark';
  });

  window.addEventListener('storage', (e) => {
    if (e.key === 'color-scheme') {
      syncMeta();
    }
  });
}
