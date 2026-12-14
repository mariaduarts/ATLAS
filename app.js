(function () {
  'use strict';
  window.ATLAS_APP_VERSION = 9;
  if (typeof L === 'undefined') { (window.atlasAviso || alert)('Não foi possível carregar o mapa (biblioteca Leaflet). Verifique sua conexão com a internet e recarregue.'); return; }
  if (!window.ATLAS) { (window.atlasAviso || alert)('O arquivo data.js não foi carregado. Confirme que ele está na mesma pasta do index.html.'); return; }
  if (document.documentElement.dataset.atlas !== '9') { (window.atlasAviso || alert)('O index.html é de uma versão antiga. Substitua index.html, app.js, data.js e styles.css juntos (de preferência pelo .zip) e recarregue com Ctrl+F5.'); return; }
  const { destinations, guides, categoryLabel, regions, styles, USD_BRL } = window.ATLAS;

  /* Chave gratuita da CARTO (https://carto.com/basemaps/apikey). Cole aqui para usar o mapa Voyager. */
  const CARTO_KEY = '';

  /* ------------------------------ Utilidades ------------------------------ */
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const unsplash = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
  const fmtCoord = (n, pos, neg) => `${Math.abs(n).toFixed(5)}° ${n >= 0 ? pos : neg}`;
  const brl = (v) => Math.round(v * USD_BRL).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
  const usd = (v) => v.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

  const ICONS = {
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    shuffle: '<path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"/><path d="m18 2 4 4-4 4"/><path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2"/><path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"/><path d="m18 14 4 4-4 4"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    pinoff: '<path d="M12.75 7.09a3 3 0 0 1 2.16 2.16"/><path d="M17.072 17.072c-1.634 2.17-3.527 3.912-4.471 4.727a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 1.432-4.568"/><path d="m2 2 20 20"/><path d="M8.475 2.818A8 8 0 0 1 20 10c0 1.183-.31 2.377-.81 3.533"/><path d="M9.13 9.13a3 3 0 0 0 3.74 3.74"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><path d="M10 11v6"/><path d="M14 11v6"/>',
    loader: '<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',
    star: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
    sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',
    book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    image: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
    back: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    cidade: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
    patrimonio: '<path d="M3 22h18"/><path d="M6 18v-7"/><path d="M10 18v-7"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M12 2 20 7H4z"/><path d="M2 18h20"/>',
    natureza: '<path d="m8 3 4 8 5-5 5 15H2L8 3z"/>',
    praia: '<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>',
    calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    coins: '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',
    languages: '<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    plug: '<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',
    bus: '<path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    food: '<path d="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8"/><path d="M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7"/><path d="m2.1 21.8 6.4-6.3"/><path d="m19 5-7 7"/>',
    compass: '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z"/>',
    external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  };
  const icon = (name, size = 18, fill = 'none', cls = '') =>
    `<svg class="${cls}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="${fill}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;

  document.querySelectorAll('[data-icon]').forEach((el) => { el.innerHTML = icon(el.dataset.icon); });
  $('#qclear').innerHTML = icon('x', 17);
  $('#drawerClose').innerHTML = icon('x', 20);
  $('#diaryClose').innerHTML = icon('x', 20);
  $('#quizClose').innerHTML = icon('x', 20);
  $('#quizBack').innerHTML = icon('back', 20);
  $('#diaryBack').innerHTML = icon('back', 20);
  $('#lightboxClose').innerHTML = icon('x', 22);


  // Segurança: focar um elemento dentro de um painel fora da tela não pode deslocar o layout.
  const appEl = $('#app');
  appEl.addEventListener('scroll', () => { appEl.scrollLeft = 0; appEl.scrollTop = 0; });

  /* ------------------------------ Estado ------------------------------ */
  let selection = null;           // {kind:'dest', d} | {kind:'free', lat, lng, status, place, zoom}
  let region = null, style = null, tab = 'overview', savedOpen = false, diaryOpen = false;
  let favorites = new Set();
  try { favorites = new Set(JSON.parse(localStorage.getItem('atlas:favorites') || '[]')); } catch (e) { /* sem storage */ }
  const saveFavs = () => { try { localStorage.setItem('atlas:favorites', JSON.stringify([...favorites])); } catch (e) { /* sem storage */ } };
  let reverseCtrl = null;

  const filtered = () => destinations.filter((d) => (!region || d.region === region) && (!style || d.styles.includes(style)));
  const activeId = () => (selection && selection.kind === 'dest' ? selection.d.id : null);

  /* ------------------------------ Mapa ------------------------------ */
  const WORLD = [[-85, -180], [85, 180]];
  const CENTER = [20, 0];
  const map = L.map('map', { center: CENTER, zoom: 2, minZoom: 1, maxZoom: 18, maxBounds: WORLD, maxBoundsViscosity: 1, worldCopyJump: false, zoomControl: false });
  // A CARTO passou a exigir chave de API nos tiles raster (sem ela, aparece "API KEY REQUIRED").
  // Com chave: tiles CARTO Voyager. Sem chave: tiles padrão do OpenStreetMap, que funcionam na hora.
  const OSM_CREDIT = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
  const tileLayer = CARTO_KEY
    ? L.tileLayer('https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=' + encodeURIComponent(CARTO_KEY), {
        attribution: OSM_CREDIT + ' contributors, &copy; <a href="https://carto.com/attributions">CARTO</a>', noWrap: true, bounds: WORLD, maxZoom: 19,
      })
    : L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: OSM_CREDIT + ' contributors', noWrap: true, bounds: WORLD, maxZoom: 19 });
  tileLayer.addTo(map);
  if (!CARTO_KEY) $('#map').classList.add('map--osm');   // suaviza as cores do OSM (ver styles.css)
  L.control.zoom({ position: 'bottomleft' }).addTo(map);

  // O zoom mínimo faz o mapa sempre cobrir a tela (sem faixas vazias nas laterais).
  const fitMin = () => { const z = map.getBoundsZoom(WORLD, true); map.setMinZoom(z); return z; };
  map.setView(CENTER, fitMin(), { animate: false });
  map.on('resize', fitMin);

  const iconCache = {};
  function pinIcon(cat, state, visited, pick) {
    const key = `${cat}|${state}|${visited ? 1 : 0}|${pick ? 1 : 0}`;
    return iconCache[key] || (iconCache[key] = L.divIcon({
      className: 'pin-wrapper',
      html: `<div class="pin pin--${state}${cat ? ' pin--cat-' + cat : ''}${visited ? ' pin--visited' : ''}${pick ? ' pin--pick' : ''}">${icon(cat === 'diario' ? 'book' : (cat || 'pin'), 18)}</div>`,
      iconSize: [38, 38], iconAnchor: [19, 19],
    }));
  }

  const markers = {};
  destinations.forEach((d) => {
    const m = L.marker([d.lat, d.lng], { icon: pinIcon(d.category, 'default'), alt: d.name });
    m.bindTooltip(d.name, { direction: 'top', offset: [0, -20], className: 'pin-tip' });
    m.on('click', () => selectDestination(d));
    markers[d.id] = m;
  });

  function syncMarkers() {
    const ids = new Set(filtered().map((d) => d.id));
    const act = activeId();
    destinations.forEach((d) => {
      const m = markers[d.id];
      if (ids.has(d.id) || d.id === act) {
        if (!map.hasLayer(m)) m.addTo(map);
        m.setIcon(pinIcon(d.category, d.id === act ? 'active' : 'default', isVisited('d:' + d.id), quizPicks.has(d.id)));
      } else if (map.hasLayer(m)) m.remove();
    });
  }

  let freeMarker = null;
  function syncFree() {
    if (selection && selection.kind === 'free') {
      if (!freeMarker) freeMarker = L.marker([selection.lat, selection.lng], { icon: pinIcon(null, 'free'), interactive: false }).addTo(map);
      else freeMarker.setLatLng([selection.lat, selection.lng]);
    } else if (freeMarker) { freeMarker.remove(); freeMarker = null; }
  }

  // Voa até o ponto deixando-o visível ao lado do painel (desktop) ou acima dele (celular).
  function flyToPoint(lat, lng, zoom, duration = 1.4) {
    const size = map.getSize();
    const p = map.project([lat, lng], zoom);
    if (size.x >= 768) p.x += 210; else p.y += size.y * 0.22;
    map.flyTo(map.unproject(p, zoom), zoom, { duration });
  }
  const goGlobal = (d = 1.4) => map.flyTo(CENTER, map.getMinZoom(), { duration: d });

  map.on('click', (e) => clickFree(e.latlng.lat, ((e.latlng.lng + 540) % 360) - 180));

  /* ------------------------------ Seleção ------------------------------ */
  function afterSelect() {
    renderPanel(); renderDrawer(); syncMarkers(); syncFree();
    updateShift();
  }

  function selectDestination(d) {
    if (reverseCtrl) reverseCtrl.abort();
    if (!leaveDiary()) return;
    closeQuiz();
    savedOpen = false; tab = 'overview';
    selection = { kind: 'dest', d };
    afterSelect();
    flyToPoint(d.lat, d.lng, Math.max(map.getZoom(), 5));
  }

  function pickPlace(p) {
    if (reverseCtrl) reverseCtrl.abort();
    if (!leaveDiary()) return;
    closeQuiz();
    savedOpen = false;
    selection = { kind: 'free', lat: p.lat, lng: p.lng, zoom: p.zoom, status: 'done', place: p.place };
    afterSelect();
    flyToPoint(p.lat, p.lng, p.zoom);
  }

  function placeFromNominatim(a, displayName) {
    a = a || {};
    return { city: a.city || a.town || a.village || a.municipality || a.county, state: a.state || a.region, country: a.country, displayName };
  }

  async function clickFree(lat, lng) {
    if (reverseCtrl) reverseCtrl.abort();
    const ctrl = reverseCtrl = new AbortController();
    if (!leaveDiary()) return;
    closeQuiz();
    savedOpen = false;
    const sel = selection = { kind: 'free', lat, lng, status: 'loading' };
    afterSelect();
    flyToPoint(lat, lng, Math.max(map.getZoom(), 5));
    try {
      const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=10&accept-language=pt-BR`;
      const res = await fetch(url, { signal: ctrl.signal, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(res.status);
      const json = await res.json();
      if (selection !== sel) return;
      if (json.error || !json.address) sel.status = 'empty';
      else { sel.status = 'done'; sel.place = placeFromNominatim(json.address, json.display_name); }
    } catch (err) {
      if (err.name === 'AbortError' || selection !== sel) return;
      sel.status = 'error';
    }
    renderPanel();
  }

  function closeSelection() {
    if (reverseCtrl) reverseCtrl.abort();
    selection = null;
    afterSelect();
  }

  /* ------------------------------ Painel ------------------------------ */
  const panel = $('#panel');
  const TABS = [['overview', 'Visão geral'], ['todo', 'O que fazer'], ['food', 'Gastronomia'], ['budget', 'Orçamento']];

  function renderPanel() {
    if (!selection) { panel.classList.remove('panel--open'); panel.setAttribute('aria-hidden', 'true'); return; }
    panel.innerHTML = selection.kind === 'dest' ? destHTML(selection.d) : freeHTML(selection);
    panel.scrollTop = 0;
    panel.classList.add('panel--open');
    panel.setAttribute('aria-hidden', 'false');
    if (selection.kind === 'dest') {
      syncFav(); syncDiaryBtn(); renderTab();
      const img = $('.cover__img', panel);
      if (img) img.addEventListener('error', () => img.remove());
    }
  }

  function destHTML(d) {
    const g = guides[d.id];
    return `
      <header class="cover">
        <div class="cover__fallback"></div>
        ${g ? `<img class="cover__img" src="${unsplash(g.photo)}" alt="${esc(d.name)}, ${esc(d.country)}">` : ''}
        <div class="cover__shade"></div>
        <button class="round-btn round-btn--left" id="favBtn" data-act="fav"></button>
        <button class="round-btn round-btn--left2" id="diaryBtn" data-act="diary"></button>
        <button class="round-btn round-btn--right" data-act="close" aria-label="Fechar painel">${icon('x', 20)}</button>
        <div class="cover__text">
          <div class="badges">
            <span class="badge">${esc(d.continent)}</span>
            ${g ? `<span class="badge badge--rating">${icon('star', 13, 'currentColor')} ${g.rating.toFixed(1)}</span>` : ''}
          </div>
          <h2>${esc(d.name)}</h2><p>${esc(d.country)}</p>
        </div>
      </header>
      <div class="tabs" role="tablist" aria-label="Seções do guia">
        ${TABS.map(([id, label]) => `<button class="tab" role="tab" id="tab-${id}" data-act="tab" data-tab="${id}" aria-controls="pane">${label}</button>`).join('')}
      </div>
      <div class="pane" role="tabpanel" id="pane"></div>`;
  }

  function syncFav() {
    const btn = $('#favBtn');
    if (!btn || !selection || selection.kind !== 'dest') return;
    const fav = favorites.has(selection.d.id);
    btn.classList.toggle('is-fav', fav);
    btn.setAttribute('aria-pressed', fav);
    btn.setAttribute('aria-label', fav ? 'Remover dos favoritos' : 'Salvar nos favoritos');
    btn.innerHTML = icon('heart', 20, fav ? 'currentColor' : 'none');
  }

  function renderTab() {
    const d = selection.d, g = guides[d.id];
    panel.querySelectorAll('.tab').forEach((b) => {
      const on = b.dataset.tab === tab;
      b.classList.toggle('tab--on', on); b.setAttribute('aria-selected', on);
    });
    const pane = $('#pane', panel);
    pane.setAttribute('aria-labelledby', `tab-${tab}`);
    if (!g) { pane.innerHTML = `<p class="lead">${esc(d.tagline)}</p>`; return; }
    pane.innerHTML = { overview: overviewHTML, todo: todoHTML, food: foodHTML, budget: budgetHTML }[tab](d, g);
  }

  function overviewHTML(d, g) {
    const facts = [['calendar', 'Melhor época para ir', g.bestTime], ['coins', 'Moeda local', g.currency], ['languages', 'Idioma oficial', g.language], ['clock', 'Fuso horário', g.timezone]];
    const tips = [['plug', 'Voltagem e tomada', g.tips.plug], ['bus', 'Transporte público', g.tips.transit], ['shield', 'Segurança', g.tips.safety]];
    return `
      <p class="kicker" data-cat="${d.category}">${esc(categoryLabel[d.category])}</p>
      <p class="lead">${esc(g.description)}</p>
      <div class="facts">${facts.map(([i, l, v]) => `<div class="fact">${icon(i)}<span class="fact__label">${l}</span><strong>${esc(v)}</strong></div>`).join('')}</div>
      <h3 class="h3">Dicas práticas</h3>
      <ul class="tips">${tips.map(([i, l, v]) => `<li>${icon(i)}<div><strong>${l}</strong><p>${esc(v)}</p></div></li>`).join('')}</ul>`;
  }

  function todoHTML(d, g) {
    const cls = { 'História': 'hist', 'Natureza': 'nat', 'Cultura': 'cult' };
    return `<ul class="cards">${g.attractions.map((a) => `
      <li class="card">
        <div class="card__row"><h3>${esc(a.name)}</h3><span class="tag tag--${cls[a.type]}">${esc(a.type)}</span></div>
        <p class="card__meta">${icon('clock', 14)} Visita média: ${esc(a.time)}</p>
        <p class="card__tip">${icon('bulb', 15)} ${esc(a.tip)}</p>
      </li>`).join('')}</ul>`;
  }

  function foodHTML(d, g) {
    return `<ul class="cards">${g.food.map((f) => `
      <li class="card card--food">${icon('food', 20)}<div><h3>${esc(f.name)}</h3><p>${esc(f.desc)}</p></div></li>`).join('')}</ul>`;
  }

  function budgetHTML(d, g) {
    const tiers = [['Mochileiro', 'Hostel, comida de rua, transporte público', g.budget.backpacker], ['Conforto', 'Hotel 3–4 estrelas, restaurantes, passeios', g.budget.comfort], ['Luxo', 'Hotel 5 estrelas, alta gastronomia, transfers privados', g.budget.luxury]];
    const max = g.budget.luxury;
    return `<ul class="cards">${tiers.map(([n, note, v]) => `
      <li class="card">
        <div class="card__row"><h3>${n}</h3><div class="price"><strong>${brl(v)}</strong><span>${usd(v)}</span></div></div>
        <p class="card__meta">${note}</p>
        <div class="bar" aria-hidden="true"><div style="width:${(v / max) * 100}%"></div></div>
      </li>`).join('')}</ul>
      <p class="footnote">Estimativa por pessoa, por dia, sem passagens aéreas. Conversão a US$ 1 = R$ ${USD_BRL.toFixed(2).replace('.', ',')}; os valores reais variam.</p>`;
  }

  function freeHTML(s) {
    const p = s.place || {};
    const name = p.name || p.city || p.state || p.country;
    let head = '';
    if (s.status === 'loading') head = `<p class="status">${icon('loader', 18, 'none', 'spin')} Identificando o local…</p>`;
    else if (s.status === 'done') head = `<h2 class="free-title">${esc(name)}</h2><p class="lead">${esc(p.displayName)}</p>`;
    else head = `<h2 class="free-title">Sem endereço aqui</h2><p class="lead">${icon('pinoff', 16)} ${s.status === 'empty' ? 'Este ponto fica no oceano ou em uma área sem registro. Clique em outro lugar.' : 'Não foi possível consultar o Nominatim. Tente novamente.'}</p>`;
    const row = (l, v) => `<div><dt>${l}</dt><dd>${esc(v)}</dd></div>`;
    return `
      <button class="round-btn round-btn--right round-btn--plain" data-act="close" aria-label="Fechar painel">${icon('x', 20)}</button>
      <div class="pane pane--free">
        <p class="kicker">Local escolhido no mapa</p>
        ${head}
        <dl class="dl">
          ${p.city ? row('Cidade', p.city) : ''}${p.state ? row('Estado', p.state) : ''}${p.country ? row('País', p.country) : ''}
          ${row('Latitude', fmtCoord(s.lat, 'N', 'S'))}${row('Longitude', fmtCoord(s.lng, 'L', 'O'))}
        </dl>
        <div class="actions">
          <button class="btn btn--primary" data-act="explore">${icon('compass', 16)} Explorar região</button>
          <button class="btn" data-act="diary">${icon('book', 16)} ${isVisited(entryKey(s)) ? 'Editar no diário' : 'Registrar no diário'}</button>
          <a class="btn" target="_blank" rel="noreferrer" href="https://www.google.com/maps?q=${s.lat},${s.lng}">Abrir no Google Maps ${icon('external', 15)}</a>
        </div>
      </div>`;
  }

  panel.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]');
    if (!el || !selection) return;
    const act = el.dataset.act;
    if (act === 'close') closeSelection();
    else if (act === 'tab') { tab = el.dataset.tab; renderTab(); }
    else if (act === 'fav') { toggleFavorite(selection.d.id); }
    else if (act === 'explore') flyToPoint(selection.lat, selection.lng, 11, 1.6);
    else if (act === 'diary') openDiaryForSelection();
  });

  /* ------------------------------ Favoritos e gaveta ------------------------------ */
  function toggleFavorite(id) {
    favorites.has(id) ? favorites.delete(id) : favorites.add(id);
    saveFavs(); syncFav(); renderDrawer(); updateCount();
  }

  function updateCount() {
    const n = favorites.size, c = $('#savedCount'), b = $('#btnSaved');
    c.textContent = n; c.hidden = n === 0;
    b.setAttribute('aria-label', `Meus salvos, ${n} ${n === 1 ? 'destino' : 'destinos'}`);
  }

  const drawer = $('#drawer');
  function renderDrawer() {
    const items = destinations.filter((d) => favorites.has(d.id));
    $('#drawerBody').innerHTML = items.length === 0
      ? `<div class="drawer__empty">${icon('heart', 28)}<p>Você ainda não salvou nenhum destino. Abra o guia de um lugar e toque no coração para guardá-lo aqui.</p></div>`
      : `<ul class="saved">${items.map((d) => `
          <li class="saved__item">
            <button class="saved__go" data-go="${d.id}"><span class="saved__icon">${icon(d.category)}</span><span><strong>${esc(d.name)}</strong><small>${esc(d.country)}, ${esc(d.continent)}</small></span></button>
            <button class="saved__remove" data-remove="${d.id}" aria-label="Remover ${esc(d.name)} dos salvos">${icon('trash')}</button>
          </li>`).join('')}</ul>`;
    drawer.classList.toggle('drawer--open', savedOpen);
    drawer.setAttribute('aria-hidden', !savedOpen);
  }

  function openSaved() {
    if (!leaveDiary()) return;
    closeQuiz();
    savedOpen = true; renderDrawer();
    updateShift();
    $('#drawerClose').focus({ preventScroll: true });
  }
  function closeSaved() {
    savedOpen = false; renderDrawer();
    updateShift();
  }

  $('#drawerBody').addEventListener('click', (e) => {
    const go = e.target.closest('[data-go]'), rm = e.target.closest('[data-remove]');
    if (go) selectDestination(destinations.find((d) => d.id === go.dataset.go));
    else if (rm) toggleFavorite(rm.dataset.remove);
  });
  $('#drawerClose').addEventListener('click', closeSaved);
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!$('#lightbox').hidden) closeLightbox();
    else if (quizOpen) closeQuiz();
    else if (diaryOpen) closeDiary();
    else if (savedOpen) closeSaved();
  });

  /* ------------------------------ Ações rápidas ------------------------------ */
  $('#btnSaved').addEventListener('click', openSaved);
  $('#btnReset').addEventListener('click', () => { if (!leaveDiary()) return; closeQuiz(); closeSelection(); closeSaved(); goGlobal(); });
  $('#btnSurprise').addEventListener('click', () => {
    const f = filtered();
    const pool = f.length ? f : destinations;                  // respeita os filtros ativos
    const others = pool.filter((d) => d.id !== activeId());
    const list = others.length ? others : pool;
    selectDestination(list[Math.floor(Math.random() * list.length)]);
  });

  /* ------------------------------ Filtros ------------------------------ */
  const chips = $('#chips');
  function renderChips() {
    const chip = (label, pressed, attrs) => `<button class="chip" aria-pressed="${pressed}" ${attrs}>${esc(label)}</button>`;
    chips.innerHTML =
      chip('Todos', !region && !style, 'data-all="1"') +
      regions.map((r) => chip(r.label, region === r.id, `data-region="${r.id}"`)).join('') +
      '<span class="chip-sep" aria-hidden="true"></span>' +
      styles.map((s) => chip(s.label, style === s.id, `data-style="${s.id}"`)).join('');
  }

  function applyFilters() {
    renderChips(); syncMarkers();
    const list = filtered();
    $('#emptyHint').hidden = list.length > 0;
    if (!region && !style) { goGlobal(1.2); return; }
    if (!list.length) return;
    map.flyToBounds(L.latLngBounds(list.map((d) => [d.lat, d.lng])), { paddingTopLeft: [60, 130], paddingBottomRight: [60, 60], maxZoom: 5, duration: 1.2 });
  }
  const clearFilters = () => { region = null; style = null; applyFilters(); };

  chips.addEventListener('click', (e) => {
    const b = e.target.closest('.chip');
    if (!b) return;
    if (b.dataset.all) { region = null; style = null; }
    else if (b.dataset.region) region = region === b.dataset.region ? null : b.dataset.region;
    else if (b.dataset.style) style = style === b.dataset.style ? null : b.dataset.style;
    applyFilters();
  });
  $('#emptyClear').addEventListener('click', clearFilters);

  /* ------------------------------ Busca ------------------------------ */
  const input = $('#q'), list = $('#qlist');
  let local = [], remote = [], loading = false, errored = false, open = false, activeIdx = -1;
  let searchCtrl = null, searchTimer = null;

  function localMatches(q) {
    const n = norm(q);
    if (!n) return [];
    const out = [];
    for (const d of destinations) {
      let hint;
      if (!(norm(d.name).includes(n) || norm(d.country).includes(n))) {
        const a = (guides[d.id] ? guides[d.id].attractions : []).find((x) => norm(x.name).includes(n));
        if (!a) continue;
        hint = a.name;
      }
      out.push({ kind: 'local', d, hint });
    }
    return out.slice(0, 5);
  }

  function zoomForRank(r) { return !r || r <= 4 ? 4 : r <= 8 ? 5 : r <= 12 ? 7 : r <= 16 ? 10 : 12; }

  function scheduleRemote(q) {
    clearTimeout(searchTimer);
    if (searchCtrl) searchCtrl.abort();
    errored = false;
    if (q.length < 3) { remote = []; loading = false; return; }
    loading = true;
    const ctrl = searchCtrl = new AbortController();
    // O Nominatim pede no máximo 1 requisição por segundo: por isso o debounce de 500 ms.
    searchTimer = setTimeout(async () => {
      try {
        const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(q)}&accept-language=pt-BR&addressdetails=1&limit=5`;
        const res = await fetch(url, { signal: ctrl.signal, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(res.status);
        const arr = await res.json();
        remote = arr.map((j) => ({
          kind: 'remote', id: j.place_id,
          title: j.name || String(j.display_name).split(',')[0], subtitle: j.display_name,
          pick: { lat: parseFloat(j.lat), lng: parseFloat(j.lon), zoom: zoomForRank(j.place_rank), place: { ...placeFromNominatim(j.address, j.display_name), name: j.name || undefined } },
        }));
      } catch (err) {
        if (err.name === 'AbortError') return;
        errored = true; remote = [];
      }
      loading = false; renderList();
    }, 500);
  }

  function renderList() {
    const q = input.value.trim();
    const items = [...local, ...remote];
    const show = open && q.length > 0;
    list.hidden = !show;
    input.setAttribute('aria-expanded', show);
    $('#searchIcon').innerHTML = loading ? icon('loader', 19, 'none', 'spin') : icon('search', 19);
    $('#qclear').hidden = !input.value;
    if (!show) return;

    const opt = (it, i) => `
      <li class="opt ${i === activeIdx ? 'opt--on' : ''}" id="opt-${i}" role="option" aria-selected="${i === activeIdx}" data-i="${i}">
        ${icon('pin', 17)}
        ${it.kind === 'local'
          ? `<span><strong>${esc(it.d.name)}</strong><small>${it.hint ? 'Atração: ' + esc(it.hint) + ', ' : ''}${esc(it.d.country)}</small></span>`
          : `<span><strong>${esc(it.title)}</strong><small>${esc(it.subtitle)}</small></span>`}
      </li>`;

    let html = '';
    if (local.length) html += '<li role="presentation" class="group">No guia</li>' + local.map((it, i) => opt(it, i)).join('');
    if (remote.length) html += '<li role="presentation" class="group">Todo o mundo</li>' + remote.map((it, i) => opt(it, local.length + i)).join('');
    if (loading && !items.length) html += '<li role="presentation" class="note">Buscando…</li>';
    if (q.length >= 3 && !loading && !errored && !items.length) html += `<li role="presentation" class="note">Nenhum lugar encontrado para “${esc(q)}”.</li>`;
    if (errored) html += '<li role="presentation" class="note">Não foi possível buscar agora. Tente de novo em instantes.</li>';
    list.innerHTML = html;
    if (activeIdx >= 0) input.setAttribute('aria-activedescendant', `opt-${activeIdx}`); else input.removeAttribute('aria-activedescendant');
  }

  function pick(it) {
    open = false; activeIdx = -1;
    input.blur();
    if (it.kind === 'local') { input.value = it.d.name; selectDestination(it.d); }
    else { input.value = it.title; pickPlace({ ...it.pick, place: { ...it.pick.place } }); }
    renderList();
  }

  input.addEventListener('input', () => {
    open = true; activeIdx = -1;
    const q = input.value.trim();
    local = localMatches(q);
    scheduleRemote(q);
    renderList();
  });
  input.addEventListener('focus', () => { open = true; renderList(); });
  input.addEventListener('keydown', (e) => {
    const items = [...local, ...remote];
    if (e.key === 'ArrowDown') { e.preventDefault(); open = true; activeIdx = (activeIdx + 1) % Math.max(items.length, 1); renderList(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); activeIdx = activeIdx <= 0 ? items.length - 1 : activeIdx - 1; renderList(); }
    else if (e.key === 'Enter' && items.length) { e.preventDefault(); pick(items[activeIdx >= 0 ? activeIdx : 0]); }
    else if (e.key === 'Escape') { open = false; renderList(); }
  });
  list.addEventListener('mousedown', (e) => e.preventDefault());       // mantém o foco no campo
  list.addEventListener('click', (e) => {
    const li = e.target.closest('[data-i]');
    if (li) pick([...local, ...remote][Number(li.dataset.i)]);
  });
  list.addEventListener('mouseover', (e) => {
    const li = e.target.closest('[data-i]');
    if (li && Number(li.dataset.i) !== activeIdx) {
      activeIdx = Number(li.dataset.i);
      list.querySelectorAll('.opt').forEach((o) => o.classList.toggle('opt--on', o === li));
    }
  });
  $('#qclear').addEventListener('click', () => {
    input.value = ''; local = []; remote = []; loading = false; open = false;
    if (searchCtrl) searchCtrl.abort(); clearTimeout(searchTimer);
    renderList(); input.focus({ preventScroll: true });
  });
  document.addEventListener('pointerdown', (e) => {
    if (!$('#search').contains(e.target) && open) { open = false; renderList(); }
  });

  /* ------------------------------ Diário de viagem ------------------------------ */
  // Entradas ficam no IndexedDB do navegador (cabe muito mais que o localStorage, ideal para fotos).
  const diary = new Map();                       // id -> entrada
  let diaryView = 'list', draft = null, dirty = false, diaryError = false;
  const diaryEl = $('#diary'), diaryBody = $('#diaryBody');
  const isVisited = (id) => diary.has(id);
  const MAX_PHOTOS = 12;

  const idb = (() => {
    let dbp;
    const open = () => dbp || (dbp = new Promise((res, rej) => {
      const r = indexedDB.open('atlas', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('diary', { keyPath: 'id' });
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    }));
    const run = async (mode, fn) => {
      const db = await open();
      return new Promise((res, rej) => {
        const t = db.transaction('diary', mode);
        const rq = fn(t.objectStore('diary'));
        t.oncomplete = () => res(rq && rq.result); t.onerror = t.onabort = () => rej(t.error);
      });
    };
    return { all: () => run('readonly', (s) => s.getAll()), put: (e) => run('readwrite', (s) => s.put(e)), del: (id) => run('readwrite', (s) => s.delete(id)) };
  })();

  const updateShift = () => $('#app').classList.toggle('app--shift', !!selection || savedOpen || diaryOpen || quizOpen);
  const entryKey = (s) => (s.kind === 'dest' ? 'd:' + s.d.id : `p:${s.lat.toFixed(3)},${s.lng.toFixed(3)}`);
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const prettyDate = (d) => (d ? new Date(d + 'T00:00').toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Sem data');

  function draftFromSelection(s) {
    const id = entryKey(s);
    if (diary.has(id)) return clone(diary.get(id));
    if (s.kind === 'dest') return { id, kind: 'd', name: s.d.name, country: s.d.country, lat: s.d.lat, lng: s.d.lng, date: '', note: '', photos: [] };
    const p = s.place || {};
    return { id, kind: 'p', name: p.name || p.city || p.state || p.country || 'Local no mapa', country: p.country || '', lat: s.lat, lng: s.lng, date: '', note: '', photos: [] };
  }

  /* pins do diário (lugares livres) */
  const diaryMarkers = {};
  function syncDiaryMarkers() {
    diary.forEach((e) => {
      if (e.kind !== 'p') return;
      let m = diaryMarkers[e.id];
      if (!m) {
        m = diaryMarkers[e.id] = L.marker([e.lat, e.lng], { icon: pinIcon('diario', 'default', false), alt: e.name }).addTo(map);
        m.on('click', () => openDiaryEditor(e.id));
      }
      m.unbindTooltip(); m.bindTooltip(e.name, { direction: 'top', offset: [0, -20], className: 'pin-tip' });
    });
    Object.keys(diaryMarkers).forEach((id) => { if (!diary.has(id)) { diaryMarkers[id].remove(); delete diaryMarkers[id]; } });
  }

  function updateDiaryCount() {
    const n = diary.size, c = $('#diaryCount');
    c.textContent = n; c.hidden = n === 0;
    $('#btnDiary').setAttribute('aria-label', `Diário de viagem, ${n} ${n === 1 ? 'lugar' : 'lugares'}`);
  }

  function syncDiaryBtn() {
    const b = $('#diaryBtn');
    if (!b || !selection || selection.kind !== 'dest') return;
    const v = isVisited('d:' + selection.d.id);
    const label = v ? 'Ver no diário (já visitei)' : 'Registrar no diário';
    b.classList.toggle('is-visited', v);
    b.setAttribute('aria-label', label); b.title = label;
    b.innerHTML = icon(v ? 'check' : 'book', 20);
  }

  function afterDiaryChange() {
    syncMarkers(); syncDiaryMarkers(); updateDiaryCount(); syncDiaryBtn();
    if (selection && selection.kind === 'free') renderPanel();
  }

  /* abrir / fechar */
  function openDiary() {
    closeQuiz();
    savedOpen = false; renderDrawer();
    diaryOpen = true; renderDiary(); updateShift();
    $('#diaryClose').focus({ preventScroll: true });
  }
  function openDiaryForSelection() { draft = draftFromSelection(selection); diaryView = 'edit'; dirty = false; openDiary(); }
  function openDiaryEditor(id) { draft = clone(diary.get(id)); diaryView = 'edit'; dirty = false; openDiary(); }
  const confirmDiscard = () => !dirty || confirm('Descartar as alterações não salvas?');
  function closeDiary() {
    if (!confirmDiscard()) return false;
    dirty = false; draft = null; diaryView = 'list'; diaryOpen = false;
    renderDiary(); updateShift();
    return true;
  }
  const leaveDiary = () => !diaryOpen || closeDiary();

  /* renderização */
  function renderDiary() {
    diaryEl.classList.toggle('drawer--open', diaryOpen);
    diaryEl.setAttribute('aria-hidden', !diaryOpen);
    if (!diaryOpen) return;
    const editing = diaryView === 'edit' && draft;
    $('#diaryBack').hidden = !editing;
    $('#diaryTitle').textContent = editing ? (diary.has(draft.id) ? 'Editar lugar' : 'Novo lugar no diário') : 'Meu diário';
    diaryBody.innerHTML = editing ? editHTML() : listHTML();
  }

  function listHTML() {
    const items = [...diary.values()].sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.updatedAt || 0) - (a.updatedAt || 0));
    const warn = diaryError ? '<p class="diary-warn">Seu navegador bloqueou o armazenamento local. O diário não será salvo.</p>' : '';
    if (!items.length) {
      return warn + `<div class="drawer__empty">${icon('book', 28)}<p>Seu diário está vazio. Abra um destino (ou clique em qualquer ponto do mapa) e use <strong>Registrar no diário</strong> para guardar datas, notas e fotos.</p></div>`;
    }
    const countries = new Set(items.map((e) => norm(e.country)).filter(Boolean)).size;
    const photos = items.reduce((n, e) => n + e.photos.length, 0);
    const stat = (n, one, many) => `<div><strong>${n}</strong><span>${n === 1 ? one : many}</span></div>`;
    return warn + `
      <div class="diary-stats">${stat(items.length, 'lugar', 'lugares')}${stat(countries, 'país', 'países')}${stat(photos, 'foto', 'fotos')}</div>
      <ul class="diary-list">${items.map((e) => `
        <li><button class="diary-card" data-open="${esc(e.id)}">
          <span class="diary-card__thumb">${e.photos[0] ? `<img src="${e.photos[0]}" alt="">` : icon('image', 22)}</span>
          <span class="diary-card__text"><strong>${esc(e.name)}</strong><small>${esc(e.country || 'País não informado')}</small><small>${prettyDate(e.date)}</small></span>
        </button></li>`).join('')}</ul>`;
  }

  function editHTML() {
    const d = draft, exists = diary.has(d.id);
    return `
      <div class="diary-form">
        <label class="field"><span>Local</span><input id="dName" type="text" maxlength="80" value="${esc(d.name)}"></label>
        <p class="field-hint">${esc(d.country || 'País não informado')}, ${fmtCoord(d.lat, 'N', 'S')}, ${fmtCoord(d.lng, 'L', 'O')}</p>
        <label class="field"><span>Quando você foi</span><input id="dDate" type="date" value="${esc(d.date)}"></label>
        <label class="field"><span>Como foi?</span><textarea id="dNote" rows="5" maxlength="2000" placeholder="Lugares, comidas, pessoas, o que você não quer esquecer…">${esc(d.note)}</textarea></label>
        <div class="field"><span>Fotos (${d.photos.length}/${MAX_PHOTOS})</span>
          <div class="photos">
            ${d.photos.map((src, i) => `
              <div class="photo">
                <button class="photo__view" data-view="${i}" aria-label="Ampliar foto ${i + 1}"><img src="${src}" alt="Foto ${i + 1} de ${esc(d.name)}"></button>
                <button class="photo__rm" data-rm="${i}" aria-label="Remover foto ${i + 1}">${icon('x', 14)}</button>
              </div>`).join('')}
            ${d.photos.length < MAX_PHOTOS ? `<label class="photo-add">${icon('image', 22)}<span>Adicionar fotos</span><input id="dFiles" type="file" accept="image/*" multiple hidden></label>` : ''}
          </div>
        </div>
        <p id="dMsg" class="field-hint" role="status"></p>
        <div class="actions">
          <button class="btn btn--primary" data-do="save">Salvar no diário</button>
          <button class="btn" data-do="map">Ver no mapa</button>
          ${exists ? '<button class="btn btn--danger" data-do="del">Excluir</button>' : ''}
        </div>
      </div>`;
  }

  /* fotos: reduz para no máximo 1400 px antes de guardar */
  function resizeImage(file, max = 1400) {
    return new Promise((res, rej) => {
      const url = URL.createObjectURL(file), img = new Image();
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url); res(c.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('img')); };
      img.src = url;
    });
  }

  async function addPhotos(files) {
    let fails = 0;
    for (const f of files) {
      if (draft.photos.length >= MAX_PHOTOS) break;
      try { draft.photos.push(await resizeImage(f)); } catch (e) { fails++; }
    }
    dirty = true; renderDiary();
    if (fails) $('#dMsg').textContent = `${fails} arquivo(s) não puderam ser lidos. Use JPG, PNG ou WebP.`;
  }

  /* ações */
  async function saveDraft() {
    draft.name = draft.name.trim() || 'Sem nome';
    draft.updatedAt = Date.now();
    try { await idb.put(draft); }
    catch (e) { $('#dMsg').textContent = 'Não foi possível salvar (armazenamento cheio ou bloqueado). Tente remover algumas fotos.'; return; }
    diary.set(draft.id, draft);
    dirty = false; draft = null; diaryView = 'list';
    afterDiaryChange(); renderDiary();
  }

  async function deleteDraft() {
    if (!confirm('Excluir este lugar do diário, com todas as fotos?')) return;
    try { await idb.del(draft.id); } catch (e) { $('#dMsg').textContent = 'Não foi possível excluir agora.'; return; }
    diary.delete(draft.id);
    dirty = false; draft = null; diaryView = 'list';
    afterDiaryChange(); renderDiary();
  }

  function showOnMap() {
    if (!confirmDiscard()) return;
    const d = draft;
    dirty = false; draft = null; diaryView = 'list'; diaryOpen = false; renderDiary(); updateShift();
    if (d.kind === 'd') selectDestination(destinations.find((x) => 'd:' + x.id === d.id));
    else pickPlace({ lat: d.lat, lng: d.lng, zoom: 8, place: { name: d.name, country: d.country } });
  }

  /* lightbox */
  const lightbox = $('#lightbox');
  function openLightbox(src) { $('img', lightbox).src = src; lightbox.hidden = false; $('#lightboxClose').focus({ preventScroll: true }); }
  function closeLightbox() { lightbox.hidden = true; $('img', lightbox).removeAttribute('src'); }
  lightbox.addEventListener('click', closeLightbox);

  /* eventos */
  $('#btnDiary').addEventListener('click', () => { if (diaryOpen && diaryView === 'list') return closeDiary(); if (!leaveDiary()) return; draft = null; diaryView = 'list'; openDiary(); });
  $('#diaryClose').addEventListener('click', closeDiary);
  $('#diaryBack').addEventListener('click', () => { if (!confirmDiscard()) return; dirty = false; draft = null; diaryView = 'list'; renderDiary(); });
  diaryBody.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.open) { draft = clone(diary.get(b.dataset.open)); diaryView = 'edit'; dirty = false; renderDiary(); }
    else if (b.dataset.view !== undefined) openLightbox(draft.photos[Number(b.dataset.view)]);
    else if (b.dataset.rm !== undefined) { draft.photos.splice(Number(b.dataset.rm), 1); dirty = true; renderDiary(); }
    else if (b.dataset.do === 'save') saveDraft();
    else if (b.dataset.do === 'map') showOnMap();
    else if (b.dataset.do === 'del') deleteDraft();
  });
  diaryBody.addEventListener('input', (e) => {
    if (!draft) return;
    if (e.target.id === 'dName') draft.name = e.target.value;
    else if (e.target.id === 'dDate') draft.date = e.target.value;
    else if (e.target.id === 'dNote') draft.note = e.target.value;
    else return;
    dirty = true;
  });
  diaryBody.addEventListener('change', (e) => {
    if (e.target.id === 'dFiles' && e.target.files.length) addPhotos([...e.target.files]);
  });

  async function loadDiary() {
    try { (await idb.all()).forEach((e) => diary.set(e.id, e)); } catch (e) { diaryError = true; }
    syncMarkers(); syncDiaryMarkers(); updateDiaryCount(); renderDiary();
  }

  /* ------------------------------ Quiz de viagem ------------------------------ */
  // Seis eixos de personalidade, na mesma ordem em perguntas, destinos e barras do resultado.
  const DIMS = [
    ['cultura', 'Cultura e história'], ['natureza', 'Natureza'], ['praia', 'Praia e descanso'],
    ['gastro', 'Gastronomia'], ['agito', 'Cidade e agito'], ['aventura', 'Aventura'],
  ];
  // Quanto cada destino entrega em cada eixo (0 a 3). Edite à vontade.
  const TRAITS = {
    'rio': [2, 2, 3, 2, 3, 2], 'machu-picchu': [3, 3, 0, 1, 0, 3], 'nova-york': [3, 0, 0, 3, 3, 0],
    'cidade-do-mexico': [3, 0, 0, 3, 3, 1], 'paris': [3, 0, 0, 3, 2, 0], 'roma': [3, 0, 0, 3, 2, 0],
    'lisboa': [3, 0, 1, 3, 2, 0], 'reykjavik': [1, 3, 0, 1, 1, 3], 'toquio': [3, 1, 0, 3, 3, 1],
    'kyoto': [3, 2, 0, 3, 0, 0], 'bangkok': [3, 1, 1, 3, 3, 1], 'cairo': [3, 0, 0, 2, 2, 1],
    'cidade-do-cabo': [1, 3, 2, 2, 2, 3], 'marrakech': [3, 0, 0, 3, 2, 1], 'sydney': [2, 2, 3, 2, 3, 2],
    'queenstown': [0, 3, 0, 1, 1, 3],
  };
  const traitsOf = (d) => TRAITS[d.id] || [
    d.styles.includes('cultura') ? 2 : 0, d.styles.includes('natureza') ? 2 : 0, d.styles.includes('praia') ? 2 : 0,
    d.styles.includes('gastronomia') ? 2 : 0, d.category === 'cidade' ? 2 : 0, d.category === 'natureza' ? 2 : 0,
  ];

  const QUESTIONS = [
    { q: 'Seu dia livre ideal começa com…', opts: [
      ['Um café da manhã demorado e uma feira local', [1, 0, 0, 2, 0, 0]],
      ['Uma trilha ao nascer do sol', [0, 2, 0, 0, 0, 2]],
      ['Pé na areia e nenhum compromisso', [0, 0, 3, 0, 0, 0]],
      ['Um museu ou um bairro histórico', [3, 0, 0, 0, 0, 0]] ] },
    { q: 'Em um lugar novo, você é do tipo que…', opts: [
      ['Segue um roteiro cheio, com tudo marcado', [2, 0, 0, 0, 1, 0]],
      ['Se perde de propósito pelas ruas', [1, 0, 0, 1, 2, 0]],
      ['Procura a atividade mais radical da região', [0, 0, 0, 0, 0, 3]],
      ['Escolhe um canto bonito e fica por lá', [0, 1, 2, 0, 0, 0]] ] },
    { q: 'A trilha sonora da sua viagem seria…', opts: [
      ['Cidade grande: buzinas, música e gente', [0, 0, 0, 0, 3, 0]],
      ['Ondas quebrando e vento no rosto', [0, 1, 2, 0, 0, 0]],
      ['O silêncio de uma montanha', [0, 3, 0, 0, 0, 1]],
      ['Conversa alta em volta de uma mesa farta', [0, 0, 0, 3, 1, 0]] ] },
    { q: 'Qual paisagem faz você parar para fotografar?', opts: [
      ['O skyline de uma metrópole à noite', [0, 0, 0, 0, 3, 0]],
      ['Ruínas, templos e ruelas antigas', [3, 0, 0, 0, 0, 0]],
      ['Cachoeiras, vulcões e montanhas', [0, 3, 0, 0, 0, 1]],
      ['Mar azul e litoral', [0, 0, 3, 0, 0, 0]] ] },
    { q: 'Em que você mais gostaria de gastar na viagem?', opts: [
      ['Refeições memoráveis', [0, 0, 0, 3, 0, 0]],
      ['Ingressos, museus e passeios guiados', [2, 0, 0, 0, 0, 1]],
      ['Uma hospedagem confortável, com vista', [0, 1, 2, 0, 0, 0]],
      ['Experiências de adrenalina', [0, 0, 0, 0, 0, 3]] ] },
    { q: 'Qual é o seu estilo de viagem?', budget: true, opts: [
      ['Mochileiro: hostel, comida de rua e transporte público', 'backpacker'],
      ['Conforto: hotel 3 a 4 estrelas e bons restaurantes', 'comfort'],
      ['Luxo: o melhor que o dinheiro compra', 'luxury'] ] },
  ];

  const PERSONAS = {
    cultura: ['O Explorador de Histórias', 'Você viaja para entender de onde as coisas vêm. Museus, ruínas e bairros antigos são o seu território.'],
    natureza: ['O Desbravador de Paisagens', 'Seu lugar é longe do asfalto. Montanhas, vulcões e horizontes abertos recarregam você.'],
    praia: ['A Alma de Maré', 'Para você, viajar é desacelerar. Mar, sol e tempo de sobra valem mais que qualquer roteiro cheio.'],
    gastro: ['O Viajante de Garfo e Faca', 'Você conhece um lugar pelo prato. Mercados, mesas cheias e receitas locais desenham o seu mapa.'],
    agito: ['O Urbanista Incansável', 'Cidades grandes, ruas vivas e noites longas dão energia a você. Quanto mais movimento, melhor.'],
    aventura: ['O Caçador de Adrenalina', 'Você quer sentir a viagem no corpo: trilhas difíceis, esportes e paisagens que pedem coragem.'],
  };
  const SECOND = {
    cultura: 'sua curiosidade pela história pede espaço', natureza: 'a natureza sempre pede um passeio',
    praia: 'um dia de mar nunca é recusado', gastro: 'a mesa nunca fica de fora',
    agito: 'a energia da cidade chama', aventura: 'um pouco de adrenalina completa o roteiro',
  };

  const quizPicks = new Set();
  const quizEl = $('#quiz'), quizBody = $('#quizBody');
  let quizOpen = false;
  let quiz = { view: 'intro', step: 0, answers: [] };
  let lastAnswers = null;
  try { const a = JSON.parse(localStorage.getItem('atlas:quiz') || 'null'); if (Array.isArray(a) && a.length === QUESTIONS.length) lastAnswers = a; } catch (e) { /* sem storage */ }

  function scoreQuiz(answers) {
    const user = [0, 0, 0, 0, 0, 0]; let tier = 'comfort';
    QUESTIONS.forEach((q, i) => {
      const o = q.opts[answers[i]];
      if (!o) return;
      if (q.budget) tier = o[1]; else o[1].forEach((w, k) => { user[k] += w; });
    });
    const sum = user.reduce((a, b) => a + b, 0) || 1;
    const order = user.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
    const top = DIMS[order[0][1]][0], second = DIMS[order[1][1]][0];

    const picks = destinations.map((d) => {
      const t = traitsOf(d);
      const affinity = t.reduce((a, v, k) => a + v * user[k], 0) / (3 * sum);
      // Orçamento: quanto o estilo escolhido pesa no bolso neste destino (0 a 1)
      const cost = (guides[d.id] && guides[d.id].budget[tier]) || 0;
      const f = tier === 'backpacker' ? (120 - cost) / 70 : tier === 'comfort' ? (280 - cost) / 160 : 1;
      const fit = Math.max(0, Math.min(1, f));
      const why = t.map((v, k) => [v * user[k], k]).filter(([s]) => s > 0).sort((a, b) => b[0] - a[0]).slice(0, 2).map(([, k]) => DIMS[k][1].toLowerCase());
      return { d, score: affinity * (0.8 + 0.2 * fit), fit, why };
    }).sort((a, b) => b.score - a.score).slice(0, 3);
    return { user, tier, top, second, picks };
  }

  function renderQuiz() {
    quizEl.classList.toggle('drawer--open', quizOpen);
    quizEl.setAttribute('aria-hidden', !quizOpen);
    if (!quizOpen) return;
    const inQ = quiz.view === 'q';
    $('#quizBack').hidden = !inQ;
    $('#quizTitle').textContent = quiz.view === 'result' ? 'Seu perfil de viajante' : 'Quiz de viagem';
    quizBody.innerHTML = quiz.view === 'intro' ? introHTML() : inQ ? questionHTML() : resultHTML();
    quizEl.scrollTop = 0;
  }

  function introHTML() {
    return `
      <div class="quiz-pad">
        <p class="lead">Seis perguntas rápidas sobre o seu jeito de viajar. No fim, você vê o seu perfil e os três destinos do mapa que mais combinam com ele.</p>
        <div class="actions">
          <button class="btn btn--primary" data-q="start">Começar o quiz</button>
          ${lastAnswers ? '<button class="btn" data-q="last">Ver meu último resultado</button>' : ''}
        </div>
      </div>`;
  }

  function questionHTML() {
    const i = quiz.step, q = QUESTIONS[i], chosen = quiz.answers[i];
    return `
      <div class="quiz-pad">
        <div class="quiz-progress" role="progressbar" aria-valuemin="1" aria-valuemax="${QUESTIONS.length}" aria-valuenow="${i + 1}" aria-label="Pergunta ${i + 1} de ${QUESTIONS.length}">
          ${QUESTIONS.map((_, k) => `<span class="${k <= i ? 'on' : ''}"></span>`).join('')}
        </div>
        <p class="quiz-count">Pergunta ${i + 1} de ${QUESTIONS.length}</p>
        <h3 class="quiz-title" id="quizQ">${esc(q.q)}</h3>
        <div class="quiz-opts" role="radiogroup" aria-labelledby="quizQ">
          ${q.opts.map((o, k) => `<button class="quiz-opt" role="radio" aria-checked="${chosen === k}" data-opt="${k}">${esc(o[0])}</button>`).join('')}
        </div>
      </div>`;
  }

  function resultHTML() {
    const r = scoreQuiz(quiz.answers);
    const max = Math.max(...r.user) || 1;
    const allSaved = r.picks.every((p) => favorites.has(p.d.id));
    return `
      <div class="quiz-pad">
        <h3 class="quiz-persona">${esc(PERSONAS[r.top][0])}</h3>
        <p class="lead">${esc(PERSONAS[r.top][1])} Em segundo plano, ${esc(SECOND[r.second])}.</p>
        <ul class="quiz-bars">
          ${DIMS.map(([, label], k) => `<li><span>${label}</span><div class="bar" aria-hidden="true"><div style="width:${Math.round((r.user[k] / max) * 100)}%"></div></div></li>`).join('')}
        </ul>
        <h3 class="h3">Seus três destinos</h3>
        <ul class="quiz-picks">
          ${r.picks.map((p) => `
            <li><button class="quiz-pick" data-pick="${p.d.id}">
              <span class="quiz-match"><strong>${Math.min(98, Math.round(p.score * 100))}%</strong><small>afinidade</small></span>
              <span class="quiz-pick__text">
                <strong>${esc(p.d.name)}</strong><small>${esc(p.d.country)}</small>
                <small class="why">Combina com ${p.why.length ? esc(p.why.join(' e ')) : 'o seu jeito de viajar'}${p.fit < 0.4 ? '. Pesa mais no bolso para o seu estilo.' : '.'}</small>
              </span>
            </button></li>`).join('')}
        </ul>
        <div class="actions">
          <button class="btn btn--primary" data-q="map">Ver no mapa</button>
          <button class="btn" data-q="save" ${allSaved ? 'disabled' : ''}>${allSaved ? 'Já estão nos salvos' : 'Salvar os 3'}</button>
          <button class="btn" data-q="restart">Refazer</button>
        </div>
      </div>`;
  }

  function showResult(answers) {
    quiz = { view: 'result', step: QUESTIONS.length - 1, answers };
    lastAnswers = answers.slice();
    try { localStorage.setItem('atlas:quiz', JSON.stringify(answers)); } catch (e) { /* sem storage */ }
    const r = scoreQuiz(answers);
    quizPicks.clear(); r.picks.forEach((p) => quizPicks.add(p.d.id));
    $('#legendPick').hidden = false;
    syncMarkers(); renderQuiz();
  }

  function fitPicks() {
    const pts = destinations.filter((d) => quizPicks.has(d.id)).map((d) => [d.lat, d.lng]);
    if (!pts.length) return;
    map.flyToBounds(L.latLngBounds(pts), {
      paddingTopLeft: [100, 140], paddingBottomRight: [100, 100],
      maxZoom: 4, duration: 1.4,
    });
  }

  function openQuiz() {
    if (!leaveDiary()) return;
    savedOpen = false; renderDrawer(); diaryOpen = false; renderDiary();
    quizOpen = true; renderQuiz(); updateShift();
    $('#quizClose').focus({ preventScroll: true });
  }
  function closeQuiz() {
    if (!quizOpen) return;
    quizOpen = false; renderQuiz(); updateShift();
  }

  $('#btnQuiz').addEventListener('click', () => (quizOpen ? closeQuiz() : openQuiz()));
  $('#quizClose').addEventListener('click', closeQuiz);
  $('#quizBack').addEventListener('click', () => {
    if (quiz.step === 0) quiz = { view: 'intro', step: 0, answers: [] };
    else quiz.step -= 1;
    renderQuiz();
  });
  quizBody.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    if (b.dataset.opt !== undefined) {
      quiz.answers[quiz.step] = Number(b.dataset.opt);
      quizBody.querySelectorAll('.quiz-opt').forEach((x) => x.setAttribute('aria-checked', x === b));
      setTimeout(() => {
        if (!quizOpen || quiz.view !== 'q') return;
        if (quiz.step < QUESTIONS.length - 1) { quiz.step += 1; renderQuiz(); } else showResult(quiz.answers.slice());
      }, 260);
    } else if (b.dataset.pick) {
      selectDestination(destinations.find((d) => d.id === b.dataset.pick));
    } else if (b.dataset.q === 'start') { quiz = { view: 'q', step: 0, answers: [] }; quizPicks.clear(); $('#legendPick').hidden = true; syncMarkers(); renderQuiz(); }
    else if (b.dataset.q === 'last') showResult(lastAnswers.slice());
    else if (b.dataset.q === 'restart') { quiz = { view: 'q', step: 0, answers: [] }; quizPicks.clear(); $('#legendPick').hidden = true; syncMarkers(); renderQuiz(); }
    else if (b.dataset.q === 'map') { closeQuiz(); fitPicks(); }   // fecha a gaveta para ver os três pins sem nada na frente
    else if (b.dataset.q === 'save') {
      scoreQuiz(quiz.answers).picks.forEach((p) => favorites.add(p.d.id));
      saveFavs(); syncFav(); renderDrawer(); updateCount(); renderQuiz();
    }
  });

  /* ------------------------------ Início ------------------------------ */
  renderChips(); syncMarkers(); renderDrawer(); updateCount(); renderList(); updateDiaryCount(); loadDiary();
})();
