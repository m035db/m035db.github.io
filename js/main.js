
(() => {
  'use strict';

  const TG = { token: 'YOUR_BOT_TOKEN', chatId: 'YOUR_CHAT_ID' };
  const { PROFILE: P, FRIENDS: F = [], QUOTES: Q = [], BLOG: B = [] } = window;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const ico = n => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = d => new Date(d).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
  const hover = matchMedia('(hover:hover) and (pointer:fine)').matches;

  const pic = (src, alt = '') => {
    if (!src) return null;
    const im = new Image();
    im.className = 'im'; im.alt = alt; im.loading = 'lazy'; im.decoding = 'async';
    im.onload = () => im.classList.add('ld');
    im.onerror = () => im.remove();
    im.src = src;
    return im;
  };

  document.title = `${P.first} ${P.last} — ${P.role.split('·')[0].trim()}`;

  /* Статичные тексты */
  $('#logo').textContent = P.monogram;
  $('#pre-m').textContent = P.monogram;
  $('#hero-role').textContent = P.role;
  $('#hero-sub').textContent = P.tagline;
  $('#hero-status').textContent = P.status;
  $('#portrait').src = P.portrait;
  $('#copy').textContent = `© ${new Date().getFullYear()} ${P.first} ${P.last}`;

/* Нижняя навигация */
$('#dock').innerHTML = P.nav.map(n =>
  `<a class="fb" href="#${n.id}" data-nav="${n.id}" aria-label="${esc(n.label)}">${ico(n.icon)}<span class="lbl"><span>${esc(n.label)}</span></span></a>`
).join('');
  
  /* Обо мне */
  P.about.forEach(t => $('#about-text').append(el('p', '', t)));
  $('#facts').innerHTML = P.facts.map(f => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('');
  $('#stats').innerHTML = P.stats.map(s => `<div><b>${esc(s.n)}</b><span>${esc(s.l)}</span></div>`).join('');

  /* Друзья */
  const igUrl = v => /^https?:\/\//i.test(v) ? v : 'https://instagram.com/' + v.replace(/^@/, '');
  const initials = n => n.split(/\s+/).map(w => w[0]).slice(0, 2).join('');
  {
    const frag = document.createDocumentFragment();
    F.forEach((f, i) => {
      const c = el('article', 'fr rv');
      c.style.setProperty('--d', (i % 3) * 0.08 + 's');
      const ph = el('div', 'fp');
      ph.append(el('span', 'ini', initials(f.name)));
      const im = pic(f.photo, f.name); im && ph.append(im);
      const body = el('div', 'fi');
      body.append(el('h3', '', f.name), el('p', 'rl', f.role), el('p', 'op', f.opinion));
      if (f.instagram) {
        const a = el('a', 'ig');
        a.href = igUrl(f.instagram); a.target = '_blank'; a.rel = 'noopener noreferrer';
        a.setAttribute('aria-label', `Instagram: ${f.name}`);
        a.innerHTML = ico('instagram') + '<span>Instagram</span>';
        body.append(a);
      }
      c.append(ph, body); frag.append(c);
    });
    $('#fg').append(frag);
  }

  /* Цитаты */
  const store = {
    get() { try { return JSON.parse(localStorage.getItem('likes')) || []; } catch { return []; } },
    set(v) { try { localStorage.setItem('likes', JSON.stringify(v)); } catch {} }
  };
  const liked = new Set(store.get());
  {
    const frag = document.createDocumentFragment();
    Q.forEach((q, i) => {
      const id = q.id || 'q' + i, base = q.likes || 0;
      const c = el('article', 'qt rv');
      c.style.setProperty('--d', (i % 3) * 0.08 + 's');
      c.innerHTML =
        `<header class="qh"><span class="qa">${esc(P.monogram)}</span><div><b>${esc(P.handle)}</b>${q.place ? `<small>${esc(q.place)}</small>` : ''}</div></header>` +
        `<div class="qp"><span class="burst">${ico('heart')}</span></div>` +
        `<div class="qb"><button class="like" type="button" aria-pressed="false" aria-label="Нравится">${ico('heart')}</button><span class="lc"></span></div>` +
        `<p class="qx">${esc(q.text)}</p>` +
        `<time class="qd" datetime="${esc(q.date)}">${fmt(q.date)}</time>`;

      const qp = $('.qp', c), btn = $('.like', c), cnt = $('.lc', c), burst = $('.burst', c);
      const im = pic(q.photo, q.alt || 'Фото к цитате'); im && qp.prepend(im);

      const paint = () => {
        const on = liked.has(id);
        btn.classList.toggle('on', on); btn.setAttribute('aria-pressed', on);
        cnt.innerHTML = `Нравится: <b>${(base + (on ? 1 : 0)).toLocaleString('ru-RU')}</b>`;
      };
      const set = on => {
        on ? liked.add(id) : liked.delete(id);
        store.set([...liked]); paint();
        if (on) { btn.classList.add('pop'); setTimeout(() => btn.classList.remove('pop'), 650); }
      };
      btn.onclick = () => set(!liked.has(id));

      let last = 0;
      qp.addEventListener('pointerup', () => {
        const now = Date.now();
        if (now - last < 320) {
          last = 0; set(true);
          burst.classList.remove('go'); void burst.offsetWidth; burst.classList.add('go');
        } else last = now;
      });
      paint(); frag.append(c);
    });
    $('#qg').append(frag);
  }

  /* Блог */
  const posts = [...B].sort((a, b) => new Date(b.date) - new Date(a.date));
  {
    const frag = document.createDocumentFragment();
    posts.forEach((p, i) => {
      const b = el('button', 'bc rv');
      b.type = 'button'; b.style.setProperty('--d', (i % 3) * 0.08 + 's');
      b.setAttribute('aria-label', `Открыть запись: ${p.title}`);
      b.setAttribute('aria-haspopup', 'dialog');
      const im = pic(p.cover, ''); im && b.append(im);
      if (p.tags && p.tags[0]) b.append(el('span', 'bt', '#' + p.tags[0]));
      b.insertAdjacentHTML('beforeend',
        `<span class="ba">${ico('next')}</span><span class="bb"><time datetime="${esc(p.date)}">${fmt(p.date)}</time><strong>${esc(p.title)}</strong><span class="bx">${esc(p.excerpt)}</span></span>`);
      b.onclick = () => openPost(p, b);
      frag.append(b);
    });
    $('#bl').append(frag);
  }

  /* Контакты */
  const C = P.contact;
  $('#c-title').textContent = C.title;
  $('#c-text').textContent = C.text;
  $('#c-num').textContent = C.phone;
  $('#c-phone').href = 'tel:' + C.phoneHref;
  $('#c-phone').setAttribute('aria-label', 'Позвонить: ' + C.phone);
  $('#c-mail').textContent = C.email;
  $('#c-mail').href = 'mailto:' + C.email;
  $('#c-city').textContent = P.city;
  $('#soc').innerHTML = P.socials.map(s =>
    `<a class="sp" href="${esc(s.url)}"${/^https?:/.test(s.url) ? ' target="_blank" rel="noopener noreferrer"' : ''}>${ico(s.icon)}<span>${esc(s.name)}</span></a>`).join('');

  /* Оверлеи */
  let openEl = null, lastFocus = null;
  const FOCUSABLE = 'a[href],button:not([disabled]),input:not([tabindex="-1"]),textarea,select';
  const open = (ov, from) => {
    lastFocus = from || document.activeElement; openEl = ov;
    ov.classList.add('open'); ov.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock');
    $('.cl', ov).focus({ preventScroll: true });
  };
  const close = () => {
    if (!openEl) return;
    openEl.classList.remove('open'); openEl.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lock'); openEl = null;
    lastFocus && lastFocus.focus({ preventScroll: true });
  };
  $$('.ov').forEach(o => o.addEventListener('click', e => { if (e.target === o || e.target.closest('[data-close]')) close(); }));
  $$('[data-open]').forEach(b => b.addEventListener('click', () => open($('#' + b.dataset.open), b)));
  addEventListener('keydown', e => {
    if (!openEl) return;
    if (e.key === 'Escape') return close();
    if (e.key === 'Tab') {
      const f = $$(FOCUSABLE, openEl).filter(x => x.getClientRects().length);
      if (!f.length) return;
      const first = f[0], end = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); end.focus(); }
      else if (!e.shiftKey && document.activeElement === end) { e.preventDefault(); first.focus(); }
    }
  });

  function openPost(p, from) {
    const words = p.body.join(' ').split(/\s+/).length;
    $('#pv-cover').replaceChildren(...[pic(p.cover, p.title)].filter(Boolean));
    $('#pv-meta').textContent = `${fmt(p.date)} · ${Math.max(1, Math.round(words / 180))} мин чтения`;
    $('#pv-title').textContent = p.title;
    $('#pv-tags').replaceChildren(...(p.tags || []).map(t => el('span', '', '#' + t)));
    $('#pv-body').replaceChildren(...p.body.map(t => el('p', '', t)));
    $('#sc').scrollTop = 0;
    open($('#pv'), from);
  }

  /* Telegram */
  {
    const form = $('#tg-form'), status = $('#f-status'), send = $('#f-send');
    const f = { name: $('#f-name'), user: $('#f-user'), msg: $('#f-msg') };
    const errs = { name: $('#e-name'), user: $('#e-user'), msg: $('#e-msg') };
    let lastSent = 0;

    const fail = (k, text) => { f[k].setAttribute('aria-invalid', 'true'); errs[k].textContent = text; };
    const clear = k => { f[k].removeAttribute('aria-invalid'); errs[k].textContent = ''; };
    const say = (text, cls = '') => { status.className = 'fs ' + cls; status.innerHTML = text; };
    const cleanUser = v => v.trim().replace(/^(https?:\/\/)?(t\.me\/)?@?/i, '');

    Object.keys(f).forEach(k => f[k].addEventListener('input', () => { clear(k); say(''); }));
    f.msg.addEventListener('input', () => { $('#f-cnt').textContent = `${f.msg.value.length} / 1000`; });

    const validate = () => {
      let ok = true;
      const name = f.name.value.trim(), user = cleanUser(f.user.value), msg = f.msg.value.trim();
      if (name.length < 2) { fail('name', 'Укажите имя'); ok = false; }
      if (!/^[A-Za-z][A-Za-z0-9_]{4,31}$/.test(user)) { fail('user', 'Username: 5–32 символа, латиница, цифры и _'); ok = false; }
      if (msg.length < 5) { fail('msg', 'Напишите хотя бы пару слов'); ok = false; }
      if (!ok) form.querySelector('[aria-invalid]').focus();
      return ok && { name, user, msg };
    };

    const sendToTelegram = async ({ name, user, msg }) => {
      if (/^YOUR_/.test(TG.token) || /^YOUR_/.test(TG.chatId)) throw new Error('not-configured');
      const text = `📬 <b>Новое сообщение с сайта</b>\n\n👤 <b>Имя:</b> ${esc(name)}\n✈️ <b>Telegram:</b> @${esc(user)}\n\n💬 ${esc(msg)}`;
      const ctrl = new AbortController(), t = setTimeout(() => ctrl.abort(), 15000);
      try {
        const r = await fetch(`https://api.telegram.org/bot${TG.token}/sendMessage`, {
          method: 'POST', signal: ctrl.signal,
          body: new URLSearchParams({ chat_id: TG.chatId, text, parse_mode: 'HTML', disable_web_page_preview: 'true' })
        });
        const j = await r.json();
        if (!j.ok) throw new Error(j.description || 'telegram-error');
      } finally { clearTimeout(t); }
    };

    form.addEventListener('submit', async e => {
      e.preventDefault();
      const data = validate();
      if (!data) return;
      if (form.website.value) { say('Спасибо! Сообщение отправлено.', 'ok'); return; }
      if (Date.now() - lastSent < 15000) { say('Подождите несколько секунд перед повторной отправкой.', 'bad'); return; }

      send.disabled = true; send.classList.add('busy');
      $('span', send).textContent = 'Отправляю…'; say('');
      try {
        await sendToTelegram(data);
        lastSent = Date.now(); form.reset();
        $('#f-cnt').textContent = '0 / 1000';
        say('Спасибо! Сообщение отправлено — отвечу в Telegram.', 'ok');
      } catch (err) {
        if (err.message === 'not-configured') console.warn('Укажите TG.token и TG.chatId в js/main.js');
        const tgLink = (P.socials.find(s => s.icon === 'telegram') || {}).url;
        say('Не удалось отправить.' + (tgLink ? ` Напишите мне напрямую: <a href="${esc(tgLink)}" target="_blank" rel="noopener noreferrer">Telegram</a>` : ' Попробуйте позже.'), 'bad');
      } finally {
        send.disabled = false; send.classList.remove('busy');
        $('span', send).textContent = 'Отправить';
      }
    });
  }

  /* Скролл */
  const hd = $('#hd'), bar = $('#bar'), pw = $('.pw'), pimg = $('#portrait');
  let tick = false;
  const onScroll = () => {
    tick = false;
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    hd.classList.toggle('solid', y > 20);
    const r = pw.getBoundingClientRect();
    if (r.bottom > 0 && r.top < innerHeight) pimg.style.transform = `translateY(${-((r.top + r.height / 2 - innerHeight / 2) / innerHeight) * 7}%)`;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* Появление при прокрутке */
  $$('.sh h2').forEach(h => {
    const l = el('span', 'ln');
    l.append(el('span', '', h.textContent));
    h.replaceChildren(l);
  });
  const rvIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const t = e.target;
    rvIO.unobserve(t); t.classList.add('in');
    if (t.classList.contains('rv') && !t.classList.contains('sh')) {
      t.addEventListener('transitionend', function done(ev) {
        if (ev.target !== t || ev.propertyName !== 'opacity') return;
        t.removeEventListener('transitionend', done);
        t.classList.remove('rv', 'in');
      });
    }
  }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  $$('.rv, .sh').forEach(n => rvIO.observe(n));

  /* Анимации контактов */
  const contact = $('#contact');
  new IntersectionObserver(es => es.forEach(e => contact.classList.toggle('live', e.isIntersecting))).observe(contact);

  /* Активная навигация */
  const links = $$('[data-nav]');
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.dataset.nav === e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  P.nav.forEach(n => { const s = document.getElementById(n.id); s && spy.observe(s); });

  /* Курсор и магнитные кнопки */
  if (hover) {
    const curEl = el('div', 'cur');
    document.body.append(curEl);
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
    const loop = () => {
      x += (tx - x) * .2; y += (ty - y) * .2;
      curEl.style.transform = `translate(${x}px,${y}px)`;
      raf = Math.abs(tx - x) > .1 || Math.abs(ty - y) > .1 ? requestAnimationFrame(loop) : 0;
    };
    addEventListener('pointermove', e => {
      tx = e.clientX; ty = e.clientY;
      curEl.classList.add('v');
      raf || (raf = requestAnimationFrame(loop));
    }, { passive: true });
    document.addEventListener('pointerover', e => curEl.classList.toggle('big', !!e.target.closest('a,button')));
    $$('.btn').forEach(b => {
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .2}px,${(e.clientY - r.top - r.height / 2) * .3}px)`;
      });
      b.addEventListener('pointerleave', () => (b.style.transform = ''));
    });
  }

  /* Заставка */
  const gf = $('#gf');
  const cssReady = !gf || gf.dataset.l ? Promise.resolve() : new Promise(r => {
    gf.addEventListener('load', r);
    gf.addEventListener('error', r);
  });
  const fontsReady = cssReady.then(() => document.fonts && Promise.all([
    document.fonts.load('300 1em "Cormorant Garamond"', 'Аа'),
    document.fonts.load('italic 300 1em "Cormorant Garamond"', 'Аа'),
    document.fonts.load('400 1em Manrope', 'Аа')
  ])).catch(() => {});
  const wait = ms => new Promise(r => setTimeout(r, ms));
  Promise.race([Promise.all([fontsReady, wait(600)]), wait(2500)]).then(() => document.documentElement.classList.add('ready'));
})();
