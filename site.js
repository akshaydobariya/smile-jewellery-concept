(() => {
  const D = window.SHOP, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = (tag, props = {}, ...kids) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(props)) k in n && !k.includes('-') ? (n[k] = v) : n.setAttribute(k, v); n.append(...kids.filter((k) => k != null)); return n; };
  const wa = (text) => `https://wa.me/${D.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`, rupees = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
  const clamp = (v) => Math.min(1, Math.max(0, v)), pic = (d) => `images/${d.model}-${d.colour}-${d.stone}.webp`;
  if (!D.isConcept) $('#concept').remove();

  const top = $('#top'), menu = $('.menu'), setMenu = (o) => { top.classList.toggle('open', o); menu.setAttribute('aria-expanded', o); menu.textContent = o ? 'Close' : 'Menu'; };
  menu.onclick = () => setMenu(!top.classList.contains('open')); $$('nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && top.classList.contains('open')) { setMenu(false); menu.focus(); } });

  /* One copy of the 3D file, loaded after the words */
  let engine = null; const load = () => (engine ??= new Promise((yes, no) => { const s = el('script', { src: 'scene.js', onload: () => yes(window.HappyScene), onerror: no }); requestAnimationFrame(() => setTimeout(() => document.body.append(s))); }));
  const nearby = (n, fn) => { const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); fn(); } }, { rootMargin: '500px' }); io.observe(n); };
  const failed = (host) => (e) => { console.warn('3D unavailable, showing pictures.', e); host.classList.add('no-3d'); };

  /* The smile */
  const stage = $('#stage'), says = $$('.say'); let face = null, look = 0;
  const follow = () => { if (stage.classList.contains('no-3d')) return; const r = stage.getBoundingClientRect(), t = clamp((top.offsetHeight - r.top) / (r.height - innerHeight)), i = Math.min(3, Math.floor(t * 4 + 0.02)); if (i === look) return; look = i; stage.dataset.look = i; says.forEach((s, n) => s.classList.toggle('on', n === i)); face?.look(i); };
  let waiting = false; const onScroll = () => { if (!waiting) { waiting = true; requestAnimationFrame(() => { waiting = false; follow(); }); } }; addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll);
  load().then((S) => { face = S.smile({ canvas: $('canvas', stage), reduced }); face.touch($('.view')); face.look(look); stage.classList.add('live'); }).catch(failed(stage)); follow();

  /* Budget */
  const tiles = $('#tiles'), bands = $('#bands'); let band = -1, turn = 0;
  const tile = (d) => { const b = el('button', { type: 'button', 'aria-haspopup': 'dialog' }, el('span', { className: 'pic' }, el('img', { src: pic(d), alt: '', width: 700, height: 700, loading: 'lazy' })), el('b', { textContent: d.name }), el('span', { textContent: d.metal })); b.onclick = () => open(d, b); return el('li', {}, b); };
  const pick = async (i, quiet) => {
    if (i === band) return; const dir = i > band ? 1 : -1, mine = ++turn; band = i; $$('button', bands).forEach((b, n) => b.setAttribute('aria-pressed', n === i));
    const list = D.designs.filter((d) => d.budget === i); if (!quiet) $('#found').textContent = `${list.length} sample designs, ${D.budgets[i]}`;
    const move = !reduced && !quiet && tiles.animate;
    if (move) { await Promise.allSettled([...tiles.children].map((n, k) => n.animate([{ transform: 'none', opacity: 1 }, { transform: `translateX(${-dir * 60}%) rotate(${-dir * 6}deg)`, opacity: 0 }], { duration: 220, delay: k * 25, easing: 'ease-in', fill: 'forwards' }).finished)); if (mine !== turn) return; }
    tiles.replaceChildren(...list.map(tile));
    if (move) [...tiles.children].forEach((n, k) => n.animate([{ transform: `translateX(${dir * 90}%) rotate(${dir * 9}deg)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 620, delay: (dir > 0 ? k : 3 - k) * 60, easing: 'cubic-bezier(.2,1.25,.4,1)', fill: 'backwards' }));
  };
  bands.append(...D.budgets.map((t, i) => el('button', { type: 'button', textContent: t, onclick: () => pick(i) }))); pick(1, true); $$('[data-budget]').forEach((a) => a.addEventListener('click', () => pick(+a.dataset.budget, true)));

  /* One design in 3D */
  const box = $('#look'), room = $('.look-view'); let viewer = null, from = null, canvas = null;
  const open = (d, button) => {
    from = button; $('img', room).src = pic(d); $('#look-name').textContent = d.name; $('#look-metal').textContent = d.metal; $('#look-budget').textContent = `Sample budget: ${D.budgets[d.budget]}`; $('.button', box).href = wa(`Hello Happy Gems, I like the ${d.name} (${d.metal}). Can you tell me more?`);
    room.style.setProperty('--tone', getComputedStyle($('.pic', button)).backgroundColor); box.showModal();
    load().then((S) => { if (viewer) return viewer.show(d.model, d.colour, d.stone); canvas = el('canvas', { tabIndex: 0, role: 'img', 'aria-label': 'This design in 3D. Drag, or use the left and right arrow keys, to turn it.' }); room.append(canvas); viewer = S.create({ canvas, mode: 'clear', piece: d.model, metal: d.colour, stone: d.stone, reduced, intro: false, frame: { k: 1.05, spin: 0.35 } }); viewer.draggable(canvas); room.classList.add('live'); }).catch((e) => { canvas?.remove(); room.classList.remove('live'); console.warn(e); });
  };
  $('.close').onclick = () => box.close(); box.onclick = (e) => { if (e.target === box) box.close(); }; box.onclose = () => from?.focus();

  /* Gold value */
  const R = D.rate, grams = $('#grams'), worth = $('#worth'); let shown = 0, raf = 0;
  $('#rates').append(...[['Gold 24K', R.gold24], ['Gold 22K', R.gold22], ['Silver', R.silver]].map(([n, v]) => el('div', {}, el('dt', { textContent: n }), el('dd', { textContent: `${rupees(v)} a gram` }))));
  $('#rate-note').textContent = R.isSample ? `Sample rates from ${R.date}, not today’s. Ask a showroom for the current rate.` : `Rates updated ${R.date}.`;
  const weigh = () => { const g = +grams.value, goal = g * R.gold22; $('#grams-text').textContent = `${g} ${g === 1 ? 'gram' : 'grams'}`; grams.setAttribute('aria-valuetext', `${g} grams, ${rupees(goal)}`); $('#coin').style.setProperty('--s', (0.3 + 0.7 * Math.cbrt((g - 1) / 49)).toFixed(3)); cancelAnimationFrame(raf); const run = () => { shown += (goal - shown) * (reduced ? 1 : 0.22); if (Math.abs(goal - shown) < 40) shown = goal; worth.textContent = rupees(shown); if (shown !== goal) raf = requestAnimationFrame(run); }; run(); };
  grams.oninput = weigh; shown = grams.value * R.gold22; weigh();

  /* Make your own */
  const maker = $('#maker'), mv = $('.make-view'); let mine = null;
  const ask = [['type', 'Type', [['pendant', 'Necklace'], ['jhumka', 'Earrings'], ['halo', 'Ring']]], ['karat', 'Gold', [['22K', '22K'], ['18K', '18K']]], ['colour', 'Colour', [['yellow', 'Yellow'], ['rose', 'Rose'], ['white', 'White']]], ['stone', 'Stone', [['emerald', 'Emerald'], ['ruby', 'Ruby'], ['sapphire', 'Sapphire'], ['diamond', 'Diamond']]], ['when', 'For', [['daily wear', 'Daily wear'], ['a party', 'Party'], ['a festival', 'Festival'], ['a wedding', 'Wedding']]]];
  $('#choices').append(...ask.map(([n, t, o]) => el('fieldset', {}, el('legend', { textContent: t }), el('div', { className: 'opts' }, ...o.map(([v, l], i) => el('label', {}, el('input', { type: 'radio', name: n, value: v, checked: !i }), el('span', { textContent: l })))))));
  const picked = () => Object.fromEntries(new FormData(maker)), paint = () => { const f = picked(); mine?.show(f.type, f.colour, f.stone); };
  maker.onchange = (e) => { $('#sent').textContent = ''; if (['type', 'colour', 'stone'].includes(e.target.name)) paint(); };
  maker.onsubmit = (e) => { e.preventDefault(); const f = picked(), name = (n) => $(`[name=${n}]:checked`, maker).nextSibling.textContent.toLowerCase(), idea = $('#idea').value.trim(); window.open(wa(`Hello Happy Gems, I’d like something made for me:\n\nType: ${name('type')}\nGold: ${f.karat} ${name('colour')}\nStone: ${name('stone')}\nFor: ${f.when}${idea ? '\nIdea: ' + idea : ''}`), '_blank', 'noopener'); $('#sent').textContent = 'Your message is ready in WhatsApp. Press send there to finish.'; };
  nearby(mv, () => load().then((S) => { const f = picked(), c = $('canvas', mv); mine = S.create({ canvas: c, mode: 'clear', piece: f.type, metal: f.colour, stone: f.stone, reduced, frame: { k: 1.12, spin: 0.35 } }); mine.draggable(c); mv.classList.add('live'); }).catch(failed(mv)));

  /* Showrooms */
  $('#rooms').append(...D.showrooms.map((r) => el('li', {}, el('h3', { textContent: r.name }), el('p', { textContent: r.since }), el('p', { textContent: r.address }), el('div', {}, ...r.phones.map((n) => el('a', { href: 'tel:' + n.replace(/[^\d+]/g, ''), textContent: n })), el('a', { href: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Happy Gems & Jewellers, ' + r.address), target: '_blank', rel: 'noopener', textContent: 'Directions', 'aria-label': `Directions to ${r.name}` })))));
})();
