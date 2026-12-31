const LEAD_ENDPOINT = 'https://lead-relay.leestygpt.workers.dev/lead/GG6EQ59VUK';

// Add the label of the published link, never raw visitor parameters.
function withChecklistSource(lead) {
  if (typeof URLSearchParams !== 'function') return lead;
  const params = new URLSearchParams(location.search);
  const one = key => params.getAll(key).length === 1 ? params.get(key) : '';
  if (one('utm_campaign') !== 'start27') return lead;
  const labels = new Map([
    ["max_1/channel", "MAX · Афиша Москва"],
    ["max_2/channel", "MAX · Москвичка · Московская Афиша"],
    ["max_3/channel", "MAX · Куда сходить в Москве Афиша Москвы"],
    ["max_4/channel", "MAX · ПОДРУГА РЯДОМ · красота,быт и уют"],
    ["qr/offline", "QR-код"],
    ["vk/post", "ВКонтакте"],
    ["partner/referral", "Партнёр"],
    ["maps/profile", "Карты"],
    ["message/reply", "Личное сообщение"],
    ["checklist/referral", "Памятка без метки площадки"]
  ]);
  const channel = labels.get(one('utm_source') + '/' + one('utm_medium'));
  return channel ? { ...lead, 'Метка источника': channel } : lead;
}
const TG_LINK = 'https://t.me/edemsparmoscow';
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const safe = fn => { try { fn(); } catch (e) { console.error(e); } };
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const fit = cv => {
    const d = Math.min(devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight;
    cv.width = w * d; cv.height = h * d;
    const x = cv.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0);
    return { x, w, h };
  };

  // запотевшее стекло: стирается пальцем и медленно запотевает снова
  safe(() => {
    const box = $('#glass'), cv = $('#fog');
    let g, last = null, auto = 0, idle = 0, raf = 0, vis = true, W = 0;
    const mist = a => {
      const { x, w, h } = g;
      x.globalCompositeOperation = 'source-over';
      x.fillStyle = `rgba(236,244,243,${a})`; x.fillRect(0, 0, w, h);
    };
    const wipe = (px, py) => {
      const { x, w } = g, r = Math.max(36, w * .11);
      x.globalCompositeOperation = 'destination-out';
      const from = last || [px, py], n = Math.max(1, Math.ceil(Math.hypot(px - from[0], py - from[1]) / (r / 4)));
      for (let i = 1; i <= n; i++) {
        const cx = from[0] + (px - from[0]) * i / n, cy = from[1] + (py - from[1]) * i / n;
        const gr = x.createRadialGradient(cx, cy, 0, cx, cy, r);
        gr.addColorStop(0, 'rgba(0,0,0,.7)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
        x.fillStyle = gr; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
      }
      last = [px, py];
    };
    const reset = () => {
      if (box.clientWidth === W) return;
      W = box.clientWidth; g = fit(cv); mist(reduce ? .6 : .82);
      if (reduce) { // без анимации: сразу приоткрытое окошко
        for (const row of [.3, .46, .62]) { last = null; for (let t = 0; t <= 1; t += .04) wipe(g.w * (.25 + .6 * t), g.h * (row - .06 * Math.sin(t * 3.14))); }
        last = null;
      }
    };
    const loop = () => {
      raf = 0; if (!vis) return;
      if (auto < 1) {
        auto += .012;
        wipe(g.w * (.18 + .66 * auto), g.h * (.52 + .2 * Math.sin(auto * 9)));
        if (auto >= 1) last = null;
      } else if (++idle % 6 === 0) mist(.018);
      raf = requestAnimationFrame(loop);
    };
    reset(); addEventListener('resize', reset);
    const move = e => {
      const r = cv.getBoundingClientRect();
      auto = 1; box.classList.add('used'); wipe(e.clientX - r.left, e.clientY - r.top);
    };
    box.addEventListener('pointermove', move);
    box.addEventListener('pointerdown', e => { last = null; move(e); });
    ['pointerleave', 'pointerup', 'pointercancel'].forEach(n => box.addEventListener(n, () => { last = null; }));
    if (!reduce) new IntersectionObserver(en => { vis = en[0].isIntersecting; if (vis && !raf) raf = requestAnimationFrame(loop); }).observe(box);
  });

  safe(() => $$('#pairs button').forEach(b => b.addEventListener('click', () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'))));

  // час в салоне: одни и те же капли перестраиваются под каждый этап
  safe(() => {
    const sec = $('#hour'), cv = $('#steam');
    if (reduce) { sec.classList.add('static'); return; }
    const pin = $('.hour__pin', sec), items = $$('#stages li'), bar = $('#clockBar');
    const BG = ['#d9ecea', '#cfe3ee', '#fbe9cf', '#e2eede'];
    const N = 420, P = [];
    for (let i = 0; i < N; i++) P.push({ x: Math.random(), y: Math.random(), s: Math.random(), q: Math.random() });
    let g = fit(cv), stage = 0, vis = false, raf = 0;
    addEventListener('resize', () => { g = fit(cv); });
    const target = (p, i, t) => {
      const { w, h } = g, k = i / N, m = Math.min(w, h);
      if (stage === 0) { // два круга: гость и консультант
        const side = i % 2, a = p.q * 6.283 + t * (side ? -.25 : .25), r = m * .17 * Math.sqrt(p.s);
        return [w * (side ? .68 : .32) + Math.cos(a) * r, h * .5 + Math.sin(a) * r, 3 + p.s * 3, side ? '29,111,106' : '217,130,43', .55];
      }
      if (stage === 1) { // облако пара поднимается
        const rise = (p.y + t * (.04 + p.s * .05)) % 1, spread = .12 + rise * .34;
        return [w * .5 + (p.x - .5) * 2 * w * spread + Math.sin(t + p.q * 9) * 14, h * (1 - rise), 4 + rise * 18 * p.s, i % 9 ? '255,255,255' : '29,111,106', i % 9 ? .5 * (1 - rise * .6) : .85];
      }
      if (stage === 2) { // чашка и три струйки
        if (i < N * .65) {
          const u = k / .65, a = u * 3.1416, r = m * .24;
          if (i % 5 === 0) return [w * .5 + r + Math.sin(a) * r * .38, h * .56 + (1 - Math.cos(a)) * r * .25, 5, '20,84,80', .9];
          return [w * .5 + Math.cos(a) * r * (1 - p.s * .12), h * .56 + Math.sin(a) * r * .8 * (i % 2 ? 1 : p.s), 5, '29,111,106', .75];
        }
        const line = i % 3, rise = (p.y + t * .1) % 1;
        return [w * .5 + (line - 1) * m * .12 + Math.sin(rise * 7 + t + line) * 14, h * .52 - rise * h * .4, 3 + rise * 5, '217,130,43', .7 * (1 - rise)];
      }
      const row = i % 3, u = ((i / 3) | 0) / (N / 3);
      return [w * (.04 + .92 * u), h * (.42 + row * .09) + Math.sin(u * 12.56 - t * 2.4) * h * .13, 6 - row, row === 1 ? '217,130,43' : '29,111,106', .85 - row * .18];
    };
    P.forEach(p => { p.cx = Math.random() * g.w; p.cy = Math.random() * g.h; });
    const draw = now => {
      raf = 0; if (!vis) return;
      const t = now / 1000, { x, w, h } = g;
      x.clearRect(0, 0, w, h);
      P.forEach((p, i) => {
        const [tx, ty, r, c, a] = target(p, i, t);
        const jump = stage === 1 && Math.abs(ty - p.cy) > h * .6;
        const f = jump ? 1 : .04 + p.s * .07;
        p.cx += (tx - p.cx) * f; p.cy += (ty - p.cy) * f;
        x.fillStyle = `rgba(${c},${a})`; x.beginPath(); x.arc(p.cx, p.cy, r, 0, 7); x.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    const upd = () => {
      const r = sec.getBoundingClientRect(), pr = clamp(-r.top / Math.max(1, r.height - innerHeight));
      bar.style.transform = `scaleX(${pr})`;
      const s = Math.min(3, Math.floor(pr * 4));
      if (s !== stage) { stage = s; items.forEach((l, i) => l.classList.toggle('on', i === s)); pin.style.background = BG[s]; }
    };
    addEventListener('scroll', upd, { passive: true }); upd();
    new IntersectionObserver(en => { vis = en[0].isIntersecting; if (vis && !raf) raf = requestAnimationFrame(draw); }).observe(sec);
  });

  safe(() => {
    const r = $('#t'), n = $('#tNum'), v = $('#verdict'), circle = n.parentElement;
    const set = () => {
      const t = +r.value;
      n.textContent = t;
      circle.style.setProperty('--heat', `hsl(${Math.round(175 - clamp((t - 36) / 54) * 163)} 62% ${t > 60 ? 74 : 84}%)`);
      v.textContent = t <= 42 ? 'Так тепло в кабине «Живого пара»: мягкое облако, в котором спокойно дышится.'
        : t < 60 ? 'Уже горячее, чем у нас: в «Живом паре» не выше 42 °C.'
          : 'Это диапазон классической бани и сауны. У нас 30-42 °C.';
    };
    r.addEventListener('input', set); set();
  });

  safe(() => {
    const btns = $$('#gifts button'), sel = $('#giftSel');
    const mark = v => btns.forEach(b => b.setAttribute('aria-pressed', b.dataset.g === v));
    btns.forEach(b => b.addEventListener('click', () => {
      sel.value = b.dataset.g; mark(sel.value);
      setTimeout(() => $('#form').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }), 450);
    }));
    sel.addEventListener('change', () => mark(sel.value));
    mark('');
  });

  const form = $('#leadForm');
  // No form values in links or storage. The visitor edits and copies the message locally.
  const direct = form.querySelector('#direct31');
  const intro = direct.querySelector('span');
  const introText = intro.textContent;
  const firstContact = direct.querySelector('a');
  const startUrl = firstContact.getAttribute('href');
  const deliveryNote = document.getElementById('msg');
  function clearDraft() {
    const draft = direct.querySelector('.contact-draft');
    if (!draft) return;
    draft.remove();
    firstContact.setAttribute('href', startUrl);
    intro.textContent = introText;
    deliveryNote.textContent = '';
  }
  form.addEventListener('input', e => {
    if (!direct.contains(e.target)) clearDraft();
  });
  form.addEventListener('reset', clearDraft);
  function showDraft() {
    const fields = Object.fromEntries(new FormData(form));
    const box = document.createElement('div');
    box.className = 'contact-draft';
    const editor = document.createElement('textarea');
    editor.setAttribute('aria-label', 'Текст для отправки в Telegram');
    editor.autocomplete = 'off';
    editor.rows = 5;
    editor.value = [
      'Здравствуйте! Меня зовут ' + fields.name.trim() + '.',
      'Подскажите, пожалуйста, когда можно записаться в «Живой пар»?',
      'Интересует: ' + fields.service,
      fields.gift !== 'Выберу позже' && 'Подарок: ' + fields.gift,
      'Для связи со мной: ' + fields.contact.trim()
    ].filter(Boolean).join('\n');
    const copy = document.createElement('button');
    copy.type = 'button';
    copy.textContent = 'Скопировать текст';
    const result = document.createElement('div');
    result.setAttribute('role','status');
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(editor.value);
        result.textContent = 'Скопировано. Откройте Telegram, вставьте текст и отправьте его.';
      } catch {
        editor.focus();
        editor.select();
        result.textContent = 'Текст выделен. Выберите «Копировать» и вставьте его в Telegram.';
      }
    });
    editor.addEventListener('input', () => { result.textContent = ''; });
    box.append(editor, copy, result);
    const chat = document.createElement('a');
    chat.href = TG_LINK;
    chat.target = '_blank';
    chat.rel = 'noopener noreferrer';
    chat.textContent = 'Написать в салон в Telegram ↗';
    box.append(chat);
    intro.textContent = 'Для записи через Telegram скопируйте сообщение и отправьте его в салон.';
    intro.after(box);
    deliveryNote.textContent = 'Не удалось подтвердить отправку. Можно выбрать время в DIKIDI или позвонить в салон.';
    if (form.contains(document.activeElement) || document.activeElement === document.body) {
      direct.scrollIntoView({block:'nearest'});
    }
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    {
      const fields = e.currentTarget.elements;
      if (fields._gotcha.value || e.currentTarget.querySelector('button[type="submit"]').disabled) return;
      clearDraft();
      const feedback = document.getElementById('msg');
      const contactField = fields.contact;
      const value = contactField.value.trim();
      const digits = value.replace(/\D/g, '');
      const phone = /^\+?[\d\s().–—-]+$/.test(value) && digits.length >= 8 && digits.length <= 15
        && (!/^\+7/.test(value) || digits.length === 11);
      const handle = /[\p{L}]/u.test(value) && value.length >= 3 && !/^(?:https?:\/\/)?t\.me\/?$/i.test(value);
      if (!fields.name.value.trim()) {
        feedback.textContent = 'Укажите, как к вам обращаться.';
        fields.name.focus();
        return;
      }
      if (!phone && !handle) {
        feedback.textContent = 'Укажите полный номер телефона или ник в Telegram.';
        contactField.focus();
        return;
      }
    }
    const btn = $('button[type="submit"]', form), orig = btn.textContent, msg = $('#msg');
    const d = Object.fromEntries(new FormData(form));
    if (d._gotcha) return;
    msg.textContent = '';
    if (!d.name.trim() || !d.contact.trim()) { msg.textContent = 'Укажите имя и телефон или Telegram.'; return; }
    if (!form.consent.checked) { msg.textContent = 'Отметьте согласие на обработку персональных данных.'; return; }
    const payload = { name: d.name, contact: d.contact, phone: d.contact, service: d.service, comment: 'Интерес: ' + d.service + '. Подарок: ' + d.gift };
    btn.disabled = true; btn.textContent = 'Отправляем...';
    const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 8000);
    try {
      const r = await fetch(LEAD_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(withChecklistSource(payload)), signal: ctrl.signal });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const receipt = await r.json();
      if (receipt.ok !== true) throw new Error('Unconfirmed delivery');
      msg.textContent = 'Заявка отправлена. Скоро свяжемся.'; form.reset();
    } catch {
      showDraft();
    } finally {
      clearTimeout(timer);
      btn.disabled = false;
      btn.textContent = orig;
    }
  });
})();
