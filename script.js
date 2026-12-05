(() => {
  'use strict';

  /* ---------- Tactics Gallery Tabs ---------- */
  const tabRoots = document.querySelectorAll('[data-tabs]');
  tabRoots.forEach((root) => {
    const buttons = Array.from(root.querySelectorAll('[role="tab"]'));
    const panels = Array.from(root.querySelectorAll('[role="tabpanel"]'));

    const activate = (targetBtn) => {
      const targetId = targetBtn.getAttribute('aria-controls');
      buttons.forEach((btn) => {
        const selected = btn === targetBtn;
        btn.classList.toggle('is-active', selected);
        btn.setAttribute('aria-selected', String(selected));
      });
      panels.forEach((panel) => {
        const match = panel.id === targetId;
        panel.hidden = !match;
        panel.classList.toggle('is-active', match);
      });
    };

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => activate(btn));
    });
  });

  /* ---------- Alumia Interactive Live Family Timer Demo ---------- */
  const timerEl = document.getElementById('alumia-timer');
  const toggleBtn = document.getElementById('alumia-timer-toggle');
  const sideBtn = document.getElementById('alumia-side-toggle');
  const timerHeading = document.querySelector('.al-brand-block__top span:first-child');

  if (timerEl && toggleBtn && sideBtn && timerHeading) {
    let seconds = 8 * 60 + 42;
    let running = true;
    let side = 'Left';

    const format = (total) => {
      const m = String(Math.floor(total / 60)).padStart(2, '0');
      const s = String(total % 60).padStart(2, '0');
      return `${m}:${s}`;
    };

    setInterval(() => {
      if (!running) return;
      seconds += 1;
      timerEl.textContent = format(seconds);
    }, 1000);

    toggleBtn.addEventListener('click', () => {
      running = !running;
      toggleBtn.textContent = running ? 'Pause' : 'Resume';
      toggleBtn.setAttribute('aria-pressed', String(running));
    });

    sideBtn.addEventListener('click', () => {
      side = side === 'Left' ? 'Right' : 'Left';
      timerHeading.textContent = `Live Nursing Timer · ${side}`;
    });
  }

  /* ---------- Full-Resolution Lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbTitle = document.getElementById('lightbox-title');
  const lbCaption = document.getElementById('lightbox-caption');
  const lbCounter = document.getElementById('lightbox-counter');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');

  const triggers = Array.from(document.querySelectorAll('[data-lightbox]'));
  let activeGroup = [];
  let activeIndex = 0;
  let lastFocus = null;

  const renderLightbox = () => {
    const item = activeGroup[activeIndex];
    if (!item) return;
    lbImg.src = item.dataset.src || '';
    lbImg.alt = item.querySelector('img')?.alt || item.dataset.title || '';
    lbTitle.textContent = item.dataset.title || '';
    lbCaption.textContent = item.dataset.caption || '';
    lbCounter.textContent = `${activeIndex + 1} / ${activeGroup.length}`;
    lbPrev.disabled = activeGroup.length <= 1;
    lbNext.disabled = activeGroup.length <= 1;
  };

  const openLightbox = (trigger) => {
    const groupName = trigger.dataset.group;
    activeGroup = groupName
      ? triggers.filter((el) => el.dataset.group === groupName)
      : [trigger];
    activeIndex = Math.max(0, activeGroup.indexOf(trigger));
    lastFocus = document.activeElement;
    renderLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightbox.querySelector('[data-lightbox-close].lb-btn--close')?.focus();
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    lbImg.src = '';
    if (lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus();
    }
  };

  const stepLightbox = (delta) => {
    if (activeGroup.length <= 1) return;
    activeIndex = (activeIndex + delta + activeGroup.length) % activeGroup.length;
    renderLightbox();
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => openLightbox(trigger));
  });

  lightbox.querySelectorAll('[data-lightbox-close]').forEach((el) => {
    el.addEventListener('click', closeLightbox);
  });

  lbPrev.addEventListener('click', () => stepLightbox(-1));
  lbNext.addEventListener('click', () => stepLightbox(1));

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') stepLightbox(-1);
    else if (e.key === 'ArrowRight') stepLightbox(1);
  });

  /* ---------- Active Nav Spy ---------- */
  const navLinks = Array.from(document.querySelectorAll('.nav__link[data-nav]'));
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.nav))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.dataset.nav === entry.target.id);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => io.observe(sec));
  }
})();
