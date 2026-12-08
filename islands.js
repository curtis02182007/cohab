// Builds an island scene and drives it with the motion engine (ports IslandArt and useIslandMotion).
let islandUid = 0;
const REST = 1e-4, MAX_STEP = 1 / 20;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function islandMarkup(id, bare) {
  const u = 'isl' + (++islandUid);
  const art = ART[id](u);
  const p = PALETTES[id];
  const base = `<defs>
      <radialGradient id="${u}-cast"><stop offset="0" stop-color="#1d1a14" stop-opacity="0.45"/><stop offset="1" stop-color="#1d1a14" stop-opacity="0"/></radialGradient>
      <clipPath id="${u}-top"><ellipse cx="110" cy="108" rx="96" ry="30"/></clipPath></defs>
    <g data-m="pebble"><path d="M14 182L22 177L30 181L27 189L18 190Z" fill="${p.rockMid}"/><path d="M14 182L22 177L30 181L22 184Z" fill="${p.rim}"/></g>
    <g data-m="pebble"><path d="M190 175L197 171L204 175L202 182L194 183Z" fill="${p.rockMid}"/><path d="M190 175L197 171L204 175L197 177.5Z" fill="${p.rim}"/></g>
    <path d="${ROCK}" fill="${p.rockMid}"/><path d="${ROCK_LIGHT}" fill="${p.rockLight}"/><path d="${ROCK_DARK}" fill="${p.rockDark}"/>
    <path d="${STRATA}" fill="none" stroke="${p.line}" stroke-width="1.2" stroke-linecap="round" opacity="0.35"/>
    ${art.roots ? `<path d="${ROOTS}" fill="none" stroke="${p.line}" stroke-width="1.3" stroke-linecap="round" opacity="0.8"/>` : ''}
    <ellipse cx="110" cy="116" rx="96" ry="30" fill="${p.rim}"/>
    <ellipse cx="110" cy="108" rx="96" ry="30" fill="${p.surface}"/>
    <ellipse cx="104" cy="103" rx="80" ry="21" fill="${p.surfaceLight}" opacity="0.5"/>
    ${art.surface}
    ${LAYERS.map((l, i) => `<ellipse data-m="cast" cx="110" cy="${l.hinge - 1}" rx="${CAST_W[i]}" ry="6" fill="url(#${u}-cast)" opacity="0"/>`).join('')}`;
  const layers = art.layers.map((svg, i) => `<div class="isl-layer" data-layer="${i}" style="transform-origin:110px ${LAYERS[i].hinge}px"><svg viewBox="0 0 220 224" width="220" height="224">${svg}</svg></div>`).join('');
  const backdrop = !bare && art.backdrop ? `<svg class="isl-backdrop" viewBox="0 0 640 244" preserveAspectRatio="xMidYMid slice">${art.backdrop}</svg>` : '';
  const foreground = !bare && art.foreground ? `<svg class="isl-foreground" viewBox="0 0 640 244" preserveAspectRatio="xMidYMid slice">${art.foreground}</svg>` : '';
  return `<div class="isl-scene${bare ? ' isl-scene--bare' : ''}" aria-hidden="true">${backdrop}<div class="isl"><div class="isl-body" data-body><svg class="isl-base" viewBox="0 0 220 224" width="220" height="224">${base}</svg>${layers}</div></div>${foreground}</div>`;
}

// Mounts a rendered scene and returns a controller with setActive(bool).
// opts.depth spaces the pop-up layers toward the viewer (px per layer) for a diorama effect inside 3D scenes.
function mountIsland(root, id, opts = {}) {
  const named = new Map();
  root.querySelectorAll('[data-m]').forEach(el => {
    const n = el.getAttribute('data-m');
    if (!named.has(n)) named.set(n, []);
    named.get(n).push(el);
  });
  const layers = [...root.querySelectorAll('[data-layer]')];
  const zs = layers.map((_, i) => (opts.depth ? `translateZ(${((i + 1) * opts.depth).toFixed(1)}px) ` : ''));
  if (opts.depth) root.classList.add('isl-3d');
  const body = root.querySelector('[data-body]');
  const scene = SCENES[id];
  const transforms = new Map(), opacities = new Map();
  const st = { open: 0, vOpen: 0, e: 0, vE: 0, t: 0, spin: 0 };
  let target = 0, frame = 0, last = 0, visible = true;

  const setT = (el, v) => {
    if (transforms.get(el) === v) return;
    transforms.set(el, v);
    if (el instanceof HTMLElement) el.style.transform = v; else el.setAttribute('transform', v);
  };
  const setO = (el, v) => { if (opacities.get(el) === v) return; opacities.set(el, v); el.setAttribute('opacity', v); };
  const emit = (name, pose, index = 0) => {
    const el = named.get(name)?.[index];
    if (!el) return;
    const t = svgTransform(pose);
    if (t !== null) setT(el, t);
    if (pose.o !== undefined) setO(el, clamp01(pose.o).toFixed(3));
  };
  const render = () => {
    const f = { t: st.t, e: clamp01(st.e), open: clamp01(st.open), spin: st.spin };
    layers.forEach((L, i) => setT(L, `${zs[i]}perspective(560px) rotateX(${layerAngle(f.open, i).toFixed(3)}deg)`));
    if (body) setT(body, `translate3d(0, ${bodyLift(f).toFixed(3)}px, 0)`);
    scene(f, emit);
  };
  const step = dt => {
    [st.open, st.vOpen] = springStep(st.open, st.vOpen, target, OPEN_STIFFNESS, dt);
    [st.e, st.vE] = springStep(st.e, st.vE, target, ENERGY_STIFFNESS, dt);
    st.t += dt;
    st.spin += dt * clamp01(st.e);
    const resting = target === 0 && Math.abs(st.open) < REST && Math.abs(st.vOpen) < REST && Math.abs(st.e) < REST && Math.abs(st.vE) < REST;
    if (resting) st.open = st.vOpen = st.e = st.vE = 0;
    return !resting;
  };
  const stop = () => { cancelAnimationFrame(frame); frame = 0; last = 0; };
  const tick = now => {
    frame = 0;
    const dt = last ? Math.min((now - last) / 1000, MAX_STEP) : 1 / 60;
    last = now;
    const moving = step(dt);
    render();
    if (moving && visible) frame = requestAnimationFrame(tick); else last = 0;
  };
  const wake = () => {
    if (reducedMotion.matches) {
      stop();
      Object.assign(st, { open: 1, vOpen: 0, e: 0, vE: 0 });
      render();
      return;
    }
    if (!frame && visible) frame = requestAnimationFrame(tick);
  };

  if (reducedMotion.matches) st.open = 1;
  render();
  wake();
  let io = null, dead = false;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(entries => {
      visible = !dead && (entries[entries.length - 1]?.isIntersecting ?? true);
      if (visible) wake(); else stop();
    });
    io.observe(root);
  }
  reducedMotion.addEventListener('change', wake);
  return {
    setActive(v) { if (!dead) { target = v ? 1 : 0; wake(); } },
    destroy() { dead = true; visible = false; stop(); if (io) io.disconnect(); reducedMotion.removeEventListener('change', wake); },
  };
}
