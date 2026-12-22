/* Jatin Verma — portfolio interactions (no dependencies) */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasIO = 'IntersectionObserver' in window;

  /* Year */
  $$('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

  /* Nav state + scroll progress */
  const nav = $('#nav');
  const progress = $('.progress');
  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 24);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  /* Mobile menu */
  const toggle = $('.nav__toggle');
  const setMenu = open => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('no-scroll', open);
  };
  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  $$('#navLinks a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  window.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  window.matchMedia('(min-width: 901px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

  /* Active nav link */
  const links = $$('[data-link]');
  if (hasIO) {
    const secObs = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const key = en.target.dataset.nav;
        links.forEach(l => l.classList.toggle('is-active', l.dataset.link === key));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('[data-nav]').forEach(s => secObs.observe(s));
  }

  /* Reveal on scroll */
  const revealEls = $$('[data-reveal]');
  if (hasIO && !reduceMotion) {
    const ro = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('in'); ro.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => ro.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* Animated numbers */
  const fmt = (n, dec) => n.toLocaleString('en-IN', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  const renderNum = (el, value) => {
    const dec = Number(el.dataset.decimals || 0);
    const suffix = el.dataset.suffix ? `<span class="acc">${el.dataset.suffix}</span>` : '';
    el.innerHTML = (el.dataset.prefix || '') + fmt(value, dec) + suffix;
  };
  const counters = $$('[data-count]');
  counters.forEach(el => renderNum(el, Number(el.dataset.count)));
  if (hasIO && !reduceMotion) {
    const co = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        co.unobserve(en.target);
        const el = en.target;
        const target = Number(el.dataset.count);
        const dur = 1700;
        const t0 = performance.now();
        const tick = now => {
          const p = Math.min((now - t0) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 4);
          renderNum(el, p < 1 ? target * eased : target);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.5 });
    counters.forEach(el => { renderNum(el, 0); co.observe(el); });
  }

  /* Capabilities ecosystem */
  const capItems = $$('.cap__item');
  const nodes = $$('.eco__node');
  const lines = $$('.eco__line');
  const setCap = i => {
    capItems.forEach((b, k) => { b.classList.toggle('is-active', k === i); b.setAttribute('aria-expanded', String(k === i)); });
    nodes.forEach((n, k) => n.classList.toggle('is-active', k === i));
    lines.forEach((l, k) => l.classList.toggle('is-active', k === i));
  };
  [capItems, nodes].forEach(group => group.forEach((el, i) => {
    el.addEventListener('click', () => setCap(i));
    el.addEventListener('mouseenter', () => setCap(i));
  }));
  if (capItems.length) setCap(0);

  /* Copy email */
  $$('[data-copy]').forEach(btn => {
    const label = $('.copy-label', btn) || btn;
    const original = label.textContent;
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        label.textContent = 'Copied ✓';
      } catch {
        window.location.href = `mailto:${btn.dataset.copy}`;
        return;
      }
      setTimeout(() => { label.textContent = original; }, 1800);
    });
  });

  /* Contact form -> opens the visitor's email app */
  const form = $('#contactForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const type = String(data.get('type') || 'Hello');
      const msg = String(data.get('message') || '').trim();
      const subject = `[Portfolio] ${type}${name ? ' from ' + name : ''}`;
      const body = `${msg}\n\n${name}`;
      window.location.href = `mailto:${form.dataset.to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      $('.form__status', form).textContent = `Opening your email app… If nothing happens, write to ${form.dataset.to}`;
    });
  }

  /* Folded details: links that point inside one open it first; printing opens all */
  const openTo = hash => {
    if (!hash || hash.length < 2) return;
    const el = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!el) return;
    let opened = false;
    for (let d = el.closest('details'); d; d = d.parentElement && d.parentElement.closest('details')) {
      if (!d.open) { d.open = true; opened = true; }
    }
    if (opened) requestAnimationFrame(() => el.scrollIntoView());
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (a) openTo(a.getAttribute('href'));
  });
  window.addEventListener('hashchange', () => openTo(location.hash));
  openTo(location.hash);
  window.addEventListener('beforeprint', () => $$('details').forEach(d => { d.open = true; }));

  /* Custom cursor (desktop only) */
  const cursor = $('.cursor');
  if (cursor && !reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let x = -100, y = -100, cx = -100, cy = -100;
    window.addEventListener('mousemove', e => {
      x = e.clientX; y = e.clientY;
      document.body.classList.add('has-cursor');
    }, { passive: true });
    document.addEventListener('mouseleave', () => document.body.classList.remove('has-cursor'));
    document.addEventListener('mouseover', e => {
      cursor.classList.toggle('is-hover', !!e.target.closest('a, button, summary, .principle, .eco__node, .skill, .media'));
    });
    const loop = () => {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    };
    loop();
  }
})();
