/* Animations and interactions. No dependencies. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* ---------- Page transition ---------- */
  const curtain = $('.curtain');
  const open = () => curtain.classList.remove('is-on');
  setTimeout(open, 60);
  addEventListener('pageshow', open);
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || reduced || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target) return;
    const url = new URL(a.href, location.href);
    if (url.protocol !== location.protocol || url.host !== location.host || a.getAttribute('href').startsWith('#')) return;
    e.preventDefault();
    curtain.classList.add('is-on');
    setTimeout(() => { location.href = a.href; }, 750);
  });

  /* ---------- Menu ---------- */
  const header = $('.header'), menu = $('.menu'), menuBtn = $('.menu-btn');
  const setMenu = (on) => {
    menu.classList.toggle('is-open', on);
    header.classList.toggle('is-open', on);
    menuBtn.setAttribute('aria-expanded', on);
    menuBtn.textContent = on ? 'Close' : 'Menu';
    document.documentElement.style.overflow = on ? 'hidden' : '';
  };
  menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  matchMedia('(min-width: 1100px)').addEventListener('change', () => setMenu(false));

  /* ---------- Split headings into letters ---------- */
  $$('[data-split]').forEach((el) => {
    el.setAttribute('aria-label', el.textContent.trim());
    let i = 0;
    const split = (node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === 1) { if (child.tagName !== 'BR') split(child); return; }
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(' '); return; }
          const word = document.createElement('span');
          word.className = 'word';
          word.setAttribute('aria-hidden', 'true');
          [...part].forEach((c) => {
            const ch = document.createElement('span');
            ch.className = 'ch';
            ch.style.setProperty('--i', Math.min(i++, 60));
            ch.textContent = c;
            word.append(ch);
          });
          frag.append(word);
        });
        child.replaceWith(frag);
      });
    };
    split(el);
    // Highlight blocks must be allowed to wrap with their words on small screens.
    $$('.mark', el).forEach((m) => { m.style.whiteSpace = m.textContent.length > 14 ? 'normal' : 'nowrap'; });
  });

  /* ---------- Reveal on view and counters ---------- */
  const count = (el) => {
    const end = +el.dataset.count, start = performance.now();
    const step = (t) => {
      const p = clamp((t - start) / 1600);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + el.dataset.suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const seen = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    el.classList.add('in');
    if (el.dataset.count && !reduced) count(el);
    seen.unobserve(el);
  }), { rootMargin: '0px 0px -8% 0px' });
  // The first screen animates in at once, even items close to the bottom edge.
  const first = '.hero__copy, .phero';
  $$('[data-reveal], [data-split], [data-count], .photo, .mark').forEach((el) => {
    if (el.closest(first)) requestAnimationFrame(() => el.classList.add('in'));
    else seen.observe(el);
  });

  /* ---------- Sticky number that follows the focus areas ---------- */
  const num = $('.areas__num');
  if (num) {
    let next = '1', timer;
    const watch = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting || entry.target.dataset.n === next) return;
      next = entry.target.dataset.n;
      clearTimeout(timer);
      num.classList.add('is-swap');
      timer = setTimeout(() => { num.textContent = next; num.classList.remove('is-swap'); }, 250);
    }), { rootMargin: '-50% 0px -50% 0px' });
    $$('.area').forEach((a) => watch.observe(a));
  }

  /* ---------- Scroll-linked effects ---------- */
  const scrubs = $$('.scrub').map((el) => {
    el.setAttribute('aria-label', el.textContent.trim());
    el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="w" aria-hidden="true">${w}</span>`).join(' ');
    return { el, words: $$('.w', el) };
  });
  const slides = $$('[data-slide]'), blinds = $$('.blinds'), cards = $$('.qcard'), planRows = $$('.plans');
  const question = $('.question'), blurred = $('.hero__img--blur');

  const update = () => {
    const vh = innerHeight, y = scrollY;

    // "in" slats are white and open onto a dark section; "out" slats close it back to white.
    blinds.forEach((b) => {
      const box = b.parentElement.getBoundingClientRect();
      const out = b.classList.contains('blinds--out');
      const from = +b.dataset.from || 0.8;
      const p = out ? clamp((vh * from - box.bottom) / (vh * 0.65)) : clamp((vh * 0.85 - box.top) / (vh * 0.85));
      b.dataset.p = out ? 1 - p : p;
      [...b.children].forEach((strip, i) => {
        const local = clamp(p * 1.5 - i * 0.1);
        strip.style.transform = `scaleX(${out ? local * 1.01 : 1 - local})`;
      });
    });
    // Header colour follows whatever sits underneath it (read after the slats have moved).
    const dark = $$('.dark').some((s) => {
      if (s === header) return false;
      const r = s.getBoundingClientRect();
      return r.top <= 38 && r.bottom > 38;
    });
    const covered = blinds.some((b) => {
      const r = b.getBoundingClientRect();
      return r.top <= 38 && r.bottom > 38 && +b.dataset.p < 0.6;
    });
    header.classList.toggle('on-dark', dark && !covered);
    header.classList.toggle('is-solid', y > 20);

    slides.forEach((s) => {
      const r = s.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh || reduced) return;
      const p = (vh - r.top) / (vh + r.height);
      s.style.transform = `translate3d(${-p * 30 * +s.dataset.slide}%,0,0)`;
    });

    if (question) {
      const r = question.getBoundingClientRect();
      const p = clamp(-r.top / (r.height - vh));
      blurred.style.opacity = clamp((vh - r.top) / vh);
      // A deck, dealt one card at a time: each rises to the centre and settles on the one before,
      // leaving a strip of it showing. When all three have landed, the deck lifts away.
      const ease = (t) => 1 - Math.pow(1 - t, 3);
      const exit = clamp((p - 0.8) / 0.2);
      const lift = exit * exit * vh * 1.1;
      const h = Math.max(...cards.map((c) => c.offsetHeight)), peek = 34;
      const landed = cards.map((_, i) => ease(clamp((p - 0.04 - i * 0.25) / 0.2)));
      cards.forEach((c, i) => {
        const rest = -(vh + h) / 2 + (i - 1) * peek; // offset from the card's start just below the screen
        const y = rest * landed[i] - lift;
        const covered = landed.slice(i + 1).reduce((sum, v) => sum + v, 0);
        const tilt = (i % 2 ? 1 : -1) * 6 * (1 - landed[i]);
        c.style.minHeight = `${h}px`;
        c.style.transform = `translate3d(0,${y}px,0) rotate(calc(var(--r) + ${tilt}deg)) scale(${1 - covered * 0.05})`;
      });
    }
    scrubs.forEach(({ el, words }) => {
      const r = el.getBoundingClientRect();
      const p = clamp((vh * 0.85 - r.top) / (vh * 0.65));
      words.forEach((w, i) => w.classList.toggle('on', reduced || i < p * words.length));
    });

    // Plan cards rise from below, one after another, and finish level.
    planRows.forEach((row) => {
      const p = clamp((vh - row.getBoundingClientRect().top) / (vh * 0.82));
      const wide = innerWidth >= 640 && !reduced;
      [...row.children].forEach((card, i) => {
        const left = 1 - clamp(p * (1.25 - i * 0.1));
        card.style.transform = wide ? `translate3d(0,${left * (160 + i * 130)}px,0)` : '';
      });
    });
  };  let queued = false;
  const request = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; update(); });
  };
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', request);
  update();

  /* ---------- Smooth wheel scrolling (mouse and trackpad) ---------- */
  if (fine && !reduced) {
    let target = scrollY, pos = scrollY, running = false, last = 0;
    const run = (now) => {
      const frames = Math.min((now - last) / 16.7, 4); // same speed at 60Hz and 144Hz
      last = now;
      pos += (target - pos) * (1 - Math.pow(0.915, frames));
      if (Math.abs(target - pos) < 0.4) { pos = target; running = false; }
      scrollTo({ top: pos, behavior: 'instant' });
      update(); // effects move in the same frame as the page
      if (running) requestAnimationFrame(run);
    };
    addEventListener('wheel', (e) => {
      if (e.ctrlKey || e.target.closest('textarea') || menu.classList.contains('is-open') || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (!running) target = pos = scrollY;
      const unit = e.deltaMode === 1 ? 40 : 1;
      target = clamp(target + e.deltaY * unit, 0, document.documentElement.scrollHeight - innerHeight);
      if (!running) { running = true; last = performance.now(); requestAnimationFrame(run); }
    }, { passive: false });
  }
  /* ---------- FAQ ---------- */
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.qa button');
    if (!btn) return;
    const on = btn.closest('.qa').classList.toggle('is-open');
    btn.setAttribute('aria-expanded', on);
  });

  /* ---------- Forms ---------- */
  const problem = (input) => {
    if (input.validity.valueMissing || (input.required && !input.value.trim())) return 'This field is required.';
    if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) return 'Enter a valid email address.';
    return '';
  };
  $$('form[data-form]').forEach((form) => {
    const status = form.querySelector('.form__status') || form.parentElement.querySelector('.form__status');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      let first = null;
      $$('input[required], textarea[required]', form).forEach((input) => {
        const msg = problem(input), field = input.closest('.field');
        input.setAttribute('aria-invalid', Boolean(msg));
        if (field) { field.classList.toggle('has-error', Boolean(msg)); field.querySelector('.error').textContent = msg; }
        if (msg && !first) first = { input, msg };
      });
      if (first) { status.textContent = first.input.closest('.field') ? '' : first.msg; first.input.focus(); return; }
      const endpoint = window.SITE.formEndpoint;
      if (!endpoint) { status.textContent = 'Demo mode: your details look good, but nothing was sent.'; form.reset(); return; }
      status.textContent = 'Sending…';
      try {
        const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
        if (!res.ok) throw new Error(res.status);
        status.textContent = 'Thank you. We will reply soon.';
        form.reset();
      } catch {
        status.textContent = `That did not send. Please email ${window.SITE.email}.`;
      }
    });
  });

  $$('a[href="#"]').forEach((a) => a.addEventListener('click', (e) => e.preventDefault()));
})();
