import { ALL_CASE_STUDIES, INSIGHTS, PROFILE } from '../data/portfolio.js';

export function initAccordions() {
  const lists = document.querySelectorAll('.accordion-list');
  for (const list of lists) {
    list.addEventListener('click', (e) => {
      const btn = e.target.closest('.accordion-trigger');
      if (!btn) return;

      const currentItem = btn.closest('.accordion-item');
      const isOpen = btn.getAttribute('aria-expanded') === 'true';

      // Single-open exclusive accordion behavior
      for (const item of list.querySelectorAll('.accordion-item')) {
        const trigger = item.querySelector('.accordion-trigger');
        if (!trigger) continue;
        const shouldOpen = item === currentItem ? !isOpen : false;
        trigger.setAttribute('aria-expanded', String(shouldOpen));
        item.dataset.open = String(shouldOpen);
      }
    });
  }
}

export function initCounters() {
  const counters = document.querySelectorAll('[data-count-to]');
  if (!counters.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    for (const el of counters) {
      el.textContent = `${el.dataset.countTo}${el.dataset.countSuffix ?? ''}`;
    }
    return;
  }

  const animateCount = (el) => {
    const target = Number(el.dataset.countTo);
    const suffix = el.dataset.countSuffix ?? '';
    const duration = 950;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(eased * target)}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          obs.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.35 }
  );

  for (const el of counters) observer.observe(el);
}

export function initScrollRevealFallback() {
  const supportsViewTimeline = CSS.supports(
    '(animation-timeline: view()) and (animation-range: entry)'
  );
  const noReducedMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

  if (supportsViewTimeline || !noReducedMotion) return;

  const items = document.querySelectorAll('.reveal-on-scroll');
  if (!items.length) return;

  for (const el of items) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1), transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)';
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          obs.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12 }
  );

  for (const el of items) observer.observe(el);
}

export function initCaseStudyDialog() {
  const dialog = document.getElementById('case-study-dialog');
  if (!dialog) return;

  // Fallback for browsers lacking dialog[closedby="any"]
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = outside(e);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e)) dialog.close();
    });
  }

  dialog.addEventListener('close', () => {
    dialog.returnValue = '';
    const videoEl = dialog.querySelector('#dialog-video');
    if (videoEl) {
      videoEl.pause();
      videoEl.removeAttribute('src');
      videoEl.load();
      videoEl.hidden = true;
    }
  });

  const openProject = (slug) => {
    const project = ALL_CASE_STUDIES.find((p) => p.slug === slug);
    if (!project) return;

    dialog.querySelector('#dialog-category').textContent = project.category;
    dialog.querySelector('#dialog-title').textContent = project.title;

    const mediaBox = dialog.querySelector('#dialog-media-box');
    const img = dialog.querySelector('#dialog-image');
    const video = dialog.querySelector('#dialog-video');

    if (project.video && video && img) {
      img.hidden = true;
      img.removeAttribute('src');
      video.hidden = false;
      video.src = project.video;
      video.setAttribute('aria-label', project.title);
      mediaBox.hidden = false;
    } else if (project.image && img && video) {
      video.pause();
      video.hidden = true;
      video.removeAttribute('src');
      img.hidden = false;
      img.src = project.image;
      img.alt = project.imageAlt;
      mediaBox.hidden = false;
    } else if (mediaBox) {
      mediaBox.hidden = true;
    }

    dialog.querySelector('#dialog-meta').innerHTML = `
      <div>
        <p class="contact-inline-label">Year</p>
        <p class="contact-inline-value">${project.year}</p>
      </div>
      <div>
        <p class="contact-inline-label">Organization</p>
        <p class="contact-inline-value">${project.organization}</p>
      </div>
      <div>
        <p class="contact-inline-label">Client / Scope</p>
        <p class="contact-inline-value">${project.client}</p>
      </div>
      <div>
        <p class="contact-inline-label">Role</p>
        <p class="contact-inline-value">${project.role}</p>
      </div>
    `;

    dialog.querySelector('#dialog-summary').textContent = project.summary;
    dialog.querySelector('#dialog-body').innerHTML = `
      <ul class="check-list">
        ${project.highlights
          .map(
            (h) => `
          <li>
            <svg class="check-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            <span>${h}</span>
          </li>`
          )
          .join('')}
      </ul>
    `;

    dialog.querySelector('#dialog-tools').innerHTML = project.tools
      .map((t) => `<span class="tag-chip">${t}</span>`)
      .join('');

    dialog.showModal();
  };

  const openInsight = (slug) => {
    const article = INSIGHTS.find((a) => a.slug === slug);
    if (!article) return;

    dialog.querySelector('#dialog-category').textContent = article.tag;
    dialog.querySelector('#dialog-title').textContent = article.title;

    const mediaBox = dialog.querySelector('#dialog-media-box');
    const img = dialog.querySelector('#dialog-image');
    const video = dialog.querySelector('#dialog-video');
    if (video) {
      video.pause();
      video.hidden = true;
      video.removeAttribute('src');
    }
    if (img) {
      img.hidden = false;
      img.src = article.image;
      img.alt = article.imageAlt;
    }
    if (mediaBox) mediaBox.hidden = false;

    dialog.querySelector('#dialog-meta').innerHTML = `
      <div>
        <p class="contact-inline-label">Topic</p>
        <p class="contact-inline-value">${article.tag}</p>
      </div>
      <div>
        <p class="contact-inline-label">Year</p>
        <p class="contact-inline-value">${article.date}</p>
      </div>
      <div>
        <p class="contact-inline-label">Reading Time</p>
        <p class="contact-inline-value">${article.readTime}</p>
      </div>
      <div>
        <p class="contact-inline-label">Author</p>
        <p class="contact-inline-value">${PROFILE.name}</p>
      </div>
    `;

    dialog.querySelector('#dialog-summary').textContent = article.excerpt;
    dialog.querySelector('#dialog-body').innerHTML = article.sections
      .map(
        (sec) => `
      <div style="margin-block-end: 1rem;">
        <h2 style="font-size: 1.2rem; margin-block-end: 0.4rem;">${sec.heading}</h2>
        <p style="color: var(--text-muted);">${sec.body}</p>
      </div>`
      )
      .join('');

    dialog.querySelector('#dialog-tools').innerHTML = '';
    dialog.showModal();
  };

  document.addEventListener('click', (e) => {
    const projBtn = e.target.closest('[data-project-slug]');
    if (projBtn) {
      openProject(projBtn.dataset.projectSlug);
      return;
    }

    const insightBtn = e.target.closest('[data-insight-slug]');
    if (insightBtn) {
      openInsight(insightBtn.dataset.insightSlug);
    }
  });
}

export function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const statusBox = document.getElementById('form-status');
  const mailtoAnchor = document.getElementById('form-mailto-link');
  const copyBtn = document.getElementById('form-copy-btn');
  const copyFeedback = document.getElementById('form-copy-feedback');

  const fields = Array.from(form.querySelectorAll('input, select, textarea'));
  let lastCompiledBody = '';

  const getErrorEl = (input) => {
    const id = input.getAttribute('aria-describedby');
    return id ? document.getElementById(id) : null;
  };

  const validateField = (input) => {
    const errorEl = getErrorEl(input);
    let message = '';

    if (input.validity.valueMissing) {
      message = 'This field is required.';
    } else if (input.validity.typeMismatch && input.type === 'email') {
      message = 'Please enter a valid email address.';
    } else if (input.validity.tooShort) {
      message = `Please enter at least ${input.minLength} characters.`;
    }

    if (message) {
      input.setAttribute('aria-invalid', 'true');
      if (errorEl) errorEl.textContent = message;
      return false;
    }

    input.removeAttribute('aria-invalid');
    if (errorEl) errorEl.textContent = '';
    return true;
  };

  for (const field of fields) {
    field.dataset.edited = 'false';

    field.addEventListener('input', () => {
      field.dataset.edited = 'true';
      if (field.getAttribute('aria-invalid') === 'true') {
        validateField(field);
      }
    });

    field.addEventListener('blur', () => {
      if (field.dataset.edited === 'true') {
        validateField(field);
      }
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let firstInvalid = null;
    for (const field of fields) {
      const ok = validateField(field);
      if (!ok && !firstInvalid) {
        firstInvalid = field;
      }
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const service = String(data.get('service') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    const subject = encodeURIComponent(`Portfolio Inquiry (${service}) — from ${name}`);
    lastCompiledBody = `Name: ${name}\nEmail: ${email}\nInquiry Type: ${service}\n\nMessage:\n${message}`;
    const bodyParam = encodeURIComponent(lastCompiledBody);

    if (mailtoAnchor) {
      mailtoAnchor.href = `mailto:${PROFILE.email}?subject=${subject}&body=${bodyParam}`;
    }

    if (statusBox) {
      statusBox.hidden = false;
      if (copyFeedback) copyFeedback.textContent = '';
    }
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      if (!lastCompiledBody) return;
      try {
        await navigator.clipboard.writeText(lastCompiledBody);
        if (copyFeedback) copyFeedback.textContent = 'Message copied to clipboard.';
      } catch {
        if (copyFeedback) {
          copyFeedback.textContent = `Copy unavailable — email ${PROFILE.email} directly.`;
        }
      }
    });
  }
}
