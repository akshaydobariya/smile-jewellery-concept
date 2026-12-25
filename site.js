(() => {
  const D = window.SHOP, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches, clamp = (v) => Math.min(1, Math.max(0, v)), rupees = (n) => '₹' + n.toLocaleString('en-IN');
  const wa = (text) => `https://wa.me/${D.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`, icon = (n) => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const COLOURS = ['#a8104f', '#00574f', '#d9480f', '#5b1a6e']; D.designs.forEach((d, i) => { d.id = i; d.c = COLOURS[i % 4]; });
  if (reduced) root.classList.add('calm');
  $$('[data-wa]').forEach((a) => { a.href = wa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });
  const R = D.rate; $('#rate').innerHTML = `<span>Gold rate per gram, sample from ${R.date}</span><strong>24K ${rupees(R.gold24)}</strong><strong>22K ${rupees(R.gold22)}</strong><strong>Silver ${rupees(R.silver)}</strong>`;

  /* ---- Shop: search, budget, type and saved ---- */
  let saved = new Set(); try { saved = new Set(JSON.parse(localStorage.getItem('saved-designs')) || []); } catch { /* private mode */ }
  const f = { budget: -1, type: '', q: '', saved: false }, grid = $('#grid'), q = $('#q');
  $('#budgets').innerHTML = ['All', ...D.budgets].map((n, i) => `<button type="button" data-b="${i - 1}">${n}</button>`).join('');
  $('#kinds').innerHTML = ['Everything', ...D.types.map((t) => t.name)].map((n, i) => `<button type="button" data-t="${i ? n : ''}">${n}</button>`).join('');
  $('.arches').innerHTML = D.types.map((t, i) => `<button type="button" class="arch${t.dark ? ' dark' : ''}" data-type="${t.name}" style="--fill:${t.arch};--lean:${i % 2 ? -24 : 24}deg"><svg aria-hidden="true"><use href="#arch"/></svg><img src="images/${t.image}.webp" alt="" loading="lazy"><span>${t.name}</span></button>`).join('');
  grid.innerHTML = D.designs.map((d) => `<article class="card" data-id="${d.id}"><button type="button" class="open" aria-label="Open ${d.name}, ${d.metal}"><span class="pic dots" style="--c:${d.c}"><img src="images/${d.image}.webp" alt="" loading="lazy"></span><span class="txt"><h3>${d.name}</h3><small>${d.metal}</small></span></button><button type="button" class="heart" aria-label="Save ${d.name}">${icon('heart')}</button></article>`).join('');
  const cards = $$('.card');
  function show() {
    const words = f.q.toLowerCase().split(/[\s-]+/).filter(Boolean).map((w) => (w.length > 3 ? w.replace(/s$/, '') : w));
    let n = 0;
    D.designs.forEach((d, i) => { const text = ` ${d.name} ${d.type} ${d.metal} ${d.stone} ${d.words}`.toLowerCase().replace(/-/g, ' '), ok = (f.budget < 0 || d.budget === f.budget) && (!f.type || d.type === f.type) && (!f.saved || saved.has(d.name)) && words.every((w) => text.includes(' ' + w)); cards[i].hidden = !ok; n += ok; });
    $$('#budgets button').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.b === f.budget)); $$('#kinds button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.t === f.type));
    const busy = f.budget >= 0 || f.type || f.q || f.saved, what = `${n} ${f.saved ? 'saved ' : ''}${n === 1 ? 'design' : 'designs'}${f.q ? ` for “${f.q.replace(/[<>&]/g, '')}”` : ''}`;
    $('#count').innerHTML = (n ? what : f.saved && !saved.size ? 'Nothing saved yet. Tap the heart on a design to keep it here.' : 'No design matches. Try another budget or type.') + (busy ? ' <button type="button">Show everything</button>' : '');
    $('#saved').setAttribute('aria-pressed', f.saved);
  }
  function hearts() {
    cards.forEach((c, i) => $('.heart', c).setAttribute('aria-pressed', saved.has(D.designs[i].name))); $$('#saved span, #saved2 span').forEach((s) => { s.textContent = saved.size ? `Saved (${saved.size})` : 'Saved'; });
    if (now) { const on = saved.has(now.name); $('#box-save').setAttribute('aria-pressed', on); $('#box-save span').textContent = on ? 'Saved' : 'Save this design'; }
  }
  const keep = (d) => { saved.has(d.name) ? saved.delete(d.name) : saved.add(d.name); try { localStorage.setItem('saved-designs', JSON.stringify([...saved])); } catch { /* private mode */ } hearts(); if (f.saved) show(); };
  const toShop = () => scrollTo(0, $('#shop').getBoundingClientRect().top + scrollY - $('#top').offsetHeight), only = (o) => { Object.assign(f, { budget: -1, type: '', q: '', saved: false }, o); q.value = f.q; show(); };
  $('#budgets').onclick = (e) => { const b = e.target.closest('button'); if (b) { f.budget = +b.dataset.b; show(); } };
  $('#kinds').onclick = (e) => { const b = e.target.closest('button'); if (b) { f.type = b.dataset.t; show(); } };
  $('#count').onclick = (e) => { if (e.target.closest('button')) { only({}); $('#budgets button').focus({ preventScroll: true }); } };
  q.oninput = () => { Object.assign(f, { q: q.value.trim(), saved: false }); show(); if (f.q) { const r = $('#shop').getBoundingClientRect(); if (Math.abs(r.top - $('#top').offsetHeight) > 40) toShop(); } };
  $('.search').onsubmit = (e) => { e.preventDefault(); toShop(); q.blur(); };
  for (const b of [$('#saved'), $('#saved2')]) b.onclick = () => { only({ saved: b.id === 'saved2' || !f.saved }); toShop(); };
  document.addEventListener('click', (e) => { const t = e.target.closest('[data-type]'); if (t) { e.preventDefault(); only({ type: t.dataset.type }); toShop(); } });

  /* ---- 3D: loaded once, right after the page ---- */
  let lib; const load = () => (lib ??= new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'scene.js?v=2'; s.onload = () => ok(window.HappyScene); s.onerror = no; document.head.append(s); }));

  /* ---- Product window ---- */
  const box = $('#box'), room = $('.room'); let now = null, viewer = null;
  function open(d) {
    now = d; $('#box-name').textContent = d.name; $('#box-metal').textContent = d.metal; $('#box-budget').textContent = `Budget: ${D.budgets[d.budget]}`; $('img', room).src = `images/${d.image}.webp`; $('img', room).alt = d.name; room.style.setProperty('--c', d.c);
    const a = $('#box-ask'); a.href = wa(`Hello, what is today's price for the ${d.name} (${d.metal})?`); a.target = '_blank'; a.rel = 'noopener'; hearts(); box.showModal(); let c;
    load().then((S) => { if (viewer) return viewer.show(d.model, d.colour, d.stone); c = document.createElement('canvas'); c.tabIndex = 0; c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'This design in 3D. Drag, or use the left and right arrow keys, to turn it.'); room.append(c); viewer = S.create({ canvas: c, mode: 'clear', piece: d.model, metal: d.colour, stone: d.stone, reduced, intro: false, frame: { k: 1.08, spin: 0.35 } }); viewer.draggable(c); room.classList.add('live'); }).catch(() => { c?.remove(); });
  }
  grid.onclick = (e) => { const c = e.target.closest('.card'); if (!c) return; const d = D.designs[c.dataset.id]; e.target.closest('.heart') ? keep(d) : open(d); };
  $('#box-save').onclick = () => keep(now); $('.shut').onclick = () => box.close(); $('#box-visit').onclick = () => box.close(); box.onclick = (e) => { if (e.target === box) box.close(); };

  /* ---- Showrooms ---- */
  let at = 0; $('.rooms').innerHTML = D.showrooms.map((s, i) => `<button type="button" data-i="${i}"><b>${s.name}</b><span>${s.address}</span><span>${s.phone}</span><span></span></button>`).join('');
  const pickRoom = (i) => { at = i; const s = D.showrooms[i]; $$('.rooms button').forEach((b, k) => { b.setAttribute('aria-pressed', k === i); b.lastElementChild.textContent = k === i ? 'Selected' : 'Choose'; }); $('#chosen').textContent = `Showroom chosen: ${s.name}`; Object.assign($('#book'), { href: wa(`Hello, I would like to visit your ${s.name} showroom.`), target: '_blank', rel: 'noopener' }); };
  $('.rooms').onclick = (e) => { const b = e.target.closest('button'); if (b) pickRoom(+b.dataset.i); };
  pickRoom(0); show(); hearts();

  /* ---- Scroll ---- */
  const walk = $('#walk'), wed = $('#wedding'), says = $$('[data-from]'), arches = $$('.arch'), hello = $('.hello'), holder = $('.arches'); let palace, bangles, queued = false;
  const through = (el) => { const r = el.getBoundingClientRect(), s = el.firstElementChild, room = r.height - s.offsetHeight; return room > 4 ? clamp((s.getBoundingClientRect().top - r.top) / room) : 0; }, near = (el) => { const r = el.getBoundingClientRect(); return r.bottom > -60 && r.top < innerHeight + 60; };
  const say = (p) => { for (const s of says) s.classList.toggle('on', p >= +s.dataset.from && p < +s.dataset.to); hello.style.transform = p > 0 && p < 0.2 ? `translateX(${-p * 260}%)` : ''; };
  function scroll() {
    queued = false;
    if (palace) { const on = near(walk); palace.run(on && !document.hidden); if (on || !scroll.was) palace.to(through(walk)); else palace.to(walk.getBoundingClientRect().top > 0 ? 0 : 1); scroll.was = true; }
    if (bangles) { bangles.run(near(wed) && !document.hidden); bangles.to(through(wed)); }
    if (!reduced) { const r = holder.getBoundingClientRect(), many = getComputedStyle(holder).gridTemplateColumns.split(' ').length; arches.forEach((a, i) => { const top = r.top + a.offsetTop - holder.offsetTop, v = clamp((innerHeight - top - (i % many) * innerHeight * 0.05) / (innerHeight * 0.42)); a.style.setProperty('--p', (1 - (1 - v) ** 3).toFixed(3)); }); }
  }
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(scroll); } }; addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); document.addEventListener('visibilitychange', ask);
  const flat = (el) => () => { el.classList.add('flat'); root.classList.add('flat'); say(0); scroll(); };
  say(0); scroll();
  load().then((S) => { palace = S.palace({ canvas: $('canvas', walk), reduced, onmove: reduced ? undefined : say }); palace.jump(reduced ? 0 : through(walk)); walk.classList.add('live'); scroll(); }).catch(flat(walk));
  const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); load().then((S) => { bangles = S.bangles({ canvas: $('canvas', wed), reduced }); bangles.jump(reduced ? 1 : through(wed)); wed.classList.add('live'); scroll(); }).catch(flat(wed)); }, { rootMargin: '1200px' }); io.observe(wed);
  window.FEST = { get palace() { return palace; } };
})();
