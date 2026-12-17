/* Builds the header, footer and every reusable section. Pages mark slots with data-block="name". */
(function () {
  const S = window.SITE;
  const page = document.body.dataset.page || '';
  const img = (url) => url.replace(/&/g, '&amp;');
  const full = (s) => s.name.join(' ');
  const head = (label, title) => `<div class="center stack"><span class="pill" data-reveal>${label}</span><h2 class="h-l" data-split>${title}</h2></div>`;
  const ghost = (word, speed = 1) => `<div class="ghost" aria-hidden="true"><span data-slide="${speed}">${word}&nbsp;/&nbsp;${word}&nbsp;/&nbsp;${word}</span></div>`;
  const icon = {
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    spark: '<path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"/>',
    flag: '<path d="M5 21V4m0 1h12l-3 4 3 4H5"/>',
    x: '<path d="M4 4l16 16M20 4 4 20"/>',
    photo: '<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.5"/>',
    play: '<rect x="3" y="6" width="18" height="12" rx="4"/><path d="m10 9 5 3-5 3z"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>'
  };
  const svg = (k, size = 20) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon[k]}</svg>`;

  const links = [['services.html', 'Services'], ['about.html', 'About'], ['stories.html', 'Stories'], ['insights.html', 'Insights']];
  const logo = `<a class="logo" href="index.html"><b>${S.brand}</b><span>${S.tagline}</span></a>`;
  const current = (href) => (href.startsWith(page) && page ? ' aria-current="page"' : '');

  const header = `<a class="skip" href="#main">Skip to content</a>
  <header class="header">${logo}
    <nav class="nav" aria-label="Main">${links.map(([h, t]) => `<a href="${h}"${current(h)}><span data-t="${t}">${t}</span></a>`).join('')}<a class="btn" href="contact.html">Let's talk</a></nav>
    <button class="btn btn--white menu-btn" aria-expanded="false" aria-controls="menu">Menu</button>
  </header>
  <div class="menu" id="menu">${links.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}<a class="btn btn--white" href="contact.html">Let's talk</a></div>`;

  const sitemap = [['index.html', 'Home'], ['services.html', 'Services'], ['about.html', 'About'], ['stories.html', 'Stories'], ['story.html?s=maya', 'Client Story'], ['insights.html', 'Insights'], ['article.html?a=use-your-evidence', 'Article'], ['contact.html', 'Contact'], ['404.html', '404']];
  const legal = [['privacy.html', 'Privacy Policy'], ['terms.html', 'Terms of Use'], ['cookies.html', 'Cookie Policy']];
  const list = (a) => `<ul>${a.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul>`;
  const footer = `<footer class="footer">
    <div class="news" data-reveal>
      <h2 class="h-m">Notes for your<br><span class="red">next chapter.</span></h2>
      <form data-form="news" novalidate>
        <label class="sr-only" for="news-email">Email address</label>
        <input id="news-email" name="email" type="email" placeholder="Your email" autocomplete="email" required>
        <button class="btn" type="submit">Subscribe</button>
        <p class="sr-only">Subscription form</p>
      </form>
      <p class="form__status small" role="status"></p>
      <small>By subscribing you agree to receive occasional emails. Unsubscribe any time. <a href="privacy.html">Privacy Policy</a>.</small>
    </div>
    <div class="wrap">
      <div class="sitemap"><div><h2>Sitemap</h2>${list(sitemap)}</div><div><h2>Legal</h2>${list(legal)}</div></div>
      <div class="footer__base"><span>Made for people figuring out what is next.</span><span>Copyright ${new Date().getFullYear()} ${S.brand}. All rights reserved.</span></div>
    </div>
    ${ghost(S.brand)}
  </footer>`;

  const storyPanel = (key, blinds = true) => {
    const s = S.stories[key];
    return `<section class="story grad dark">${blinds ? '<div class="blinds" aria-hidden="true">' + '<i></i>'.repeat(6) + '</div>' : ''}
      <div class="story__art"><img src="${img(s.img)}" alt="Portrait for the sample story of ${s.name}"></div>
      <div class="story__body">
        <div class="story__tags">${s.tags.map((t) => `<span class="tag">${t}</span>`).join('')}</div>
        <blockquote class="quote h-l scrub">“${s.quote}”</blockquote>
        <p class="story__who">${s.name} — ${s.role}</p>
        <a class="btn btn--white" href="story.html?s=${key}">Read full story</a>
      </div>
    </section>`;
  };

  const blocks = {
    plans: (el) => `<section class="section grad dark">${'<div class="blinds blinds--out" data-from="0.75" aria-hidden="true">' + '<i></i>'.repeat(6) + '</div>'}<div class="wrap">${head('Services', el.dataset.title || 'Pick the support that matches the size of your question.')}
      <div class="plans" style="margin-top:80px">${S.services.map((s, i) => `<article class="plan"><span class="tag">${s.length}</span><h3 class="h-m">${s.name.join('<br>')}</h3><p class="small">${s.short}</p><p class="price">From ${s.price}</p><a class="btn btn--white" href="contact.html?service=${i}">Book now</a></article>`).join('')}</div></div></section>`,

    process: () => `<section class="section process"><div class="center stack"><span class="pill" data-reveal>The process</span><h2 class="h-l" data-split style="max-width:16em;margin-inline:auto">From a tangle of options to <span class="red">movement.</span></h2></div>
      ${ghost('The route', 0.6)}
      <div class="wrap cols-4">${S.process.map(([a, b, c], i) => `<article class="col step" data-reveal style="--d:${i * 0.1}s"><small>0${i + 1}</small><h3 class="h-s">${a}<br>${b}</h3><p class="small">${c}</p></article>`).join('')}</div></section>`,

    stats: () => `<div class="wrap stats">${S.stats.map(([n, suffix, label]) => `<div class="stat" data-reveal><b data-count="${n}" data-suffix="${suffix}">${n}${suffix}</b><span>${label}</span></div>`).join('')}</div>`,

    proof: () => `<section class="section proof"><div class="faces" aria-hidden="true"><i>AL</i><i>RS</i><i>KM</i><i>+90</i></div><div class="stars" aria-label="Five stars">★★★★★</div><p><b>Rated 4.9 out of 5</b> <span class="muted">(sample rating)</span></p>
      <p class="small muted">Prefer to chat first? <a class="inline" href="mailto:${S.email}">Send an email</a> or find us on social.</p>
      <div class="social"><a href="#" aria-label="X">${svg('x')}</a><a href="#" aria-label="Instagram">${svg('photo')}</a><a href="#" aria-label="YouTube">${svg('play')}</a><a href="#" aria-label="Community">${svg('chat')}</a></div></section>`,

    story: (el) => storyPanel(el.dataset.id, el.dataset.blinds !== 'false'),

    posts: (el) => {
      const skip = el.dataset.skip;
      const items = Object.entries(S.articles).filter(([k]) => k !== skip).slice(0, +el.dataset.limit || 3);
      return `<div class="wrap posts">${items.map(([k, a]) => `<a class="post" href="article.html?a=${k}" data-reveal><div><time>${a.date}</time><h3>${a.title}</h3><p>${a.intro}</p></div><div class="post__media"><img src="${img(a.img)}" alt="" loading="lazy"></div></a>`).join('')}</div>`;
    },

    contact: (el) => {
      const H = el.dataset.page === 'true' ? 'h1' : 'h2';
      return `<section class="section grad dark center"${el.dataset.page === 'true' ? ' style="padding-top:170px"' : ''}>${el.dataset.page === 'true' ? '' : '<div class="blinds" aria-hidden="true">' + '<i></i>'.repeat(6) + '</div>'}<div class="wrap" style="max-width:900px">
      <div class="stack"><span class="pill" data-reveal>Get started</span><${H} class="h-l" data-split>Start with <span class="mark">one hello.</span></${H}><p data-reveal>Tell us what is on your mind. A rough version is perfectly fine.</p></div>
      <form class="form" data-form="contact" novalidate>
        <div>
          <label class="field">Full name<input name="name" autocomplete="name" required><span class="error"></span></label>
          <label class="field">Email<input name="email" type="email" autocomplete="email" required><span class="error"></span></label>
          <fieldset><legend>What are you interested in?</legend>
            ${[...S.services.map(full), "I'm not sure yet"].map((n, i) => `<label class="check"><input type="radio" name="service" value="${n}"${i === 3 ? ' checked' : ''}>${n}</label>`).join('')}
          </fieldset>
        </div>
        <label class="field">Your situation<textarea name="message" required></textarea><span class="error"></span></label>
        <div class="form__end">
          <label class="check"><input type="checkbox" name="updates">Send me occasional career notes from ${S.brand}.</label>
          <p class="small">Unsubscribe any time. Read our <a href="privacy.html"><b>Privacy Policy</b></a>.</p>
          <button class="btn" type="submit">Send enquiry</button>
          <p class="form__status" role="status"></p>
        </div>
      </form></div></section>`;
    },

    faq: () => {
      const half = Math.ceil(S.faq.length / 2);
      const item = ([q, a], i) => `<div class="qa"><h3><button aria-expanded="false" aria-controls="a${i}">${q}<i aria-hidden="true"></i></button></h3><div class="qa__a" id="a${i}"><div><p>${a}</p></div></div></div>`;
      return `<section class="section"><div class="wrap">${head('Frequently asked questions', 'Good things to know <span class="red">before we begin.</span>')}
        <div class="faq"><div>${S.faq.slice(0, half).map(item).join('')}</div><div>${S.faq.slice(half).map((f, i) => item(f, i + half)).join('')}</div></div>
        <p class="center small muted" style="margin-top:50px">Still wondering? Write to us at<br><a class="inline" href="mailto:${S.email}">${S.email}</a></p></div></section>`;
    },

    serviceRows: () => `<section class="section grad dark">${ghost('Services', 0.5)}<div class="wrap">${S.services.map((s) => `<article class="service-row" data-reveal><img src="${img(s.img)}" alt="" loading="lazy"><div><span class="pill">${s.length}</span><h2 class="h-m">${s.name.join('<br>')}</h2>${s.long.map((p) => `<p>${p}</p>`).join('')}<ul>${s.points.map((p) => `<li>${p}</li>`).join('')}</ul><span class="price">From ${s.price}</span><a class="btn" href="contact.html?service=${S.services.indexOf(s)}">Book now</a></div></article>`).join('')}
      <p class="center small" style="margin-top:60px">Not sure yet? Write to <a href="mailto:${S.email}"><b>${S.email}</b></a> and we will help you choose.</p></div></section>`
  };

  /* Story and article templates are filled from the URL: story.html?s=maya, article.html?a=key */
  const params = new URLSearchParams(location.search);
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

  blocks.storyPage = () => {
    const key = has(S.stories, params.get('s')) ? params.get('s') : 'maya';
    const s = S.stories[key];
    const other = Object.keys(S.stories).find((k) => k !== key);
    document.title = `${s.name}'s story — ${S.brand}`;
    return `<article class="story grad dark"><div class="story__art"><img src="${img(s.img)}" alt="Portrait for the sample story of ${s.name}"></div>
      <div class="story__body" style="padding-top:28vh">
        <h1 class="h-xl" data-split>${s.name}</h1><p class="story__who">${s.role}</p>
        <div class="story__tags">${s.tags.map((t) => `<span class="tag">${t}</span>`).join('')}</div>
        <p class="lead" data-reveal>${s.summary}</p>
        <h2 class="h-m" style="margin:90px 0 20px" data-split>The starting point</h2>${s.start.map((p) => `<p data-reveal style="margin-bottom:16px">${p}</p>`).join('')}
        <h2 class="h-m" style="margin:80px 0 20px" data-split>What changed</h2>${s.change.map((p) => `<p data-reveal style="margin-bottom:16px">${p}</p>`).join('')}
        <blockquote class="quote h-l scrub" style="margin-top:90px;margin-bottom:90px">“${s.quote}”</blockquote>
        <h2 class="h-m" style="margin-bottom:20px" data-split>The outcome</h2><p data-reveal>${s.outcome}</p>
      </div></article>
      <section class="section center stack"><h2 class="h-l" data-split>More <span class="mark">stories</span></h2><p>See how someone else approached their turning point.</p></section>
      ${storyPanel(other, false)}`;
  };

  blocks.articlePage = () => {
    const key = has(S.articles, params.get('a')) ? params.get('a') : 'use-your-evidence';
    const a = S.articles[key];
    document.title = `${a.title} — ${S.brand}`;
    return `<article class="section article"><header><time class="pill">${a.date}</time><h1 class="h-l" data-split>${a.title}</h1></header>
      <img class="article__cover" src="${img(a.img)}" alt="" data-reveal>
      <div class="narrow prose"><p class="lead">${a.intro}</p>${a.sections.map(([h, p]) => `<div data-reveal><h2>${h}</h2><p>${p}</p></div>`).join('')}
      <p style="margin-top:40px"><a class="btn" href="contact.html">Talk it through</a></p></div></article>
      <section class="section">${head('Insights', 'Keep <span class="red">reading.</span>')}<div data-block="posts" data-skip="${key}" data-limit="2"></div></section>`;
  };

  const render = (root) => root.querySelectorAll('[data-block]').forEach((el) => {
    const make = blocks[el.dataset.block];
    if (!make) return;
    const tpl = document.createElement('template');
    tpl.innerHTML = make(el).trim();
    render(tpl.content); // blocks may contain further blocks
    el.replaceWith(tpl.content);
  });

  render(document);
  document.body.insertAdjacentHTML('afterbegin', header);
  document.body.insertAdjacentHTML('beforeend', footer + '<div class="curtain is-on" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>');
  document.querySelectorAll('[data-hero]').forEach((n) => { n.src = S.heroImage; });
  document.querySelectorAll('[data-brand]').forEach((n) => { n.textContent = S.brand; });
  document.querySelectorAll('[data-email]').forEach((n) => { n.textContent = S.email; n.href = `mailto:${S.email}`; });
  const chosen = params.get('service');
  if (chosen !== null) {
    const radio = document.querySelectorAll('input[name="service"]')[+chosen];
    if (radio) radio.checked = true;
  }
})();
