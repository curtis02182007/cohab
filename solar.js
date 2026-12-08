// Cohab: your profile's solar system. A home island combines the pop-up scenery of every
// world you've joined; the worlds themselves orbit it. Drag to spin, tap a world to bring it forward.
// Everything is staged in 3D like the cohort islands: pop-up layers sit at their own depth, the home island
// tilts like a diorama, and the worlds ride a perspective ring, turning as they swing around.
const SOL_PERSPECTIVE = 900;

function solarSystem(ids, o = {}) {
  const n = ids.length;
  const HOME_SCALE = 0.58; // the same size as a world at the front of the orbit
  const el = document.createElement('div');
  el.className = 'sol';
  el.innerHTML = `<div class="sol-stage" tabindex="0" aria-label="Your worlds orbiting your home island. Drag or use arrow keys to spin.">
      <svg class="sol-sky" aria-hidden="true"></svg>
      <svg class="sol-orbit" aria-hidden="true"><defs><linearGradient id="sol-band" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7d958a" stop-opacity=".07"/><stop offset=".5" stop-color="#7d958a" stop-opacity=".16"/><stop offset="1" stop-color="#7d958a" stop-opacity=".34"/></linearGradient></defs><g class="sol-orbit-live"></g></svg>
      <div class="sol-home">${homeIsland(ids, o.hue, o.added)}</div>
      ${ids.map((id, i) => {
        const c = cohortById(id);
        return `<button class="planet" type="button" data-i="${i}" aria-label="${esc(c.name)}" style="--c:${c.color}">${islandMarkup(id, true)}<span class="planet-name">${glyph(id, 12)}${esc(c.name)}</span></button>`;
      }).join('')}
      <p class="sol-hint"><strong>${esc(o.name ? o.name + "'s" : 'Your')} island</strong>${n ? ' · drag to spin, tap a world or your island' : ' · tap it for messages'}</p>
    </div>
    <div class="sol-card"></div>`;
  const stage = el.querySelector('.sol-stage');
  const sky = el.querySelector('.sol-sky');
  const planets = [...el.querySelectorAll('.planet')];
  const ctls = planets.map((pl, i) => mountIsland(pl.querySelector('.isl-scene'), ids[i], { depth: 18 }));
  const orbitSvg = el.querySelector('.sol-orbit'), orbitLive = el.querySelector('.sol-orbit-live');
  const card = el.querySelector('.sol-card');
  const homeEl = el.querySelector('.sol-home');
  const homeCtl = mountIsland(homeEl.querySelector('.isl-scene'), 'home', { depth: 18 });
  const sky3 = homeSkyPieces(ids);
  // The home island pops up as you arrive (a little later when a world has just joined, so you see it unfold).
  const timers = [setTimeout(() => homeCtl.setActive(true), o.added ? 700 : 260)];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let a = Math.PI / 2, v = 0, target = null, cur = -1, raf = 0, last = 0, dragging = null, W = 0, H = 0, idleAt = 0;

  // Stars and the orbit ring are drawn once per size.
  // The stage is sized around the island: worlds circle behind it and only come forward in the open space below.
  let HP = 0, HOMEC = 0, R = 0, RY = 0, RINGC = 0, UI = 1, HS = HOME_SCALE;
  const drawSky = () => {
    W = stage.clientWidth;
    // On wider screens (desktop) everything scales up with the stage; phones stay at 1.
    UI = Math.max(1, Math.min(1.55, W / 390)); HS = HOME_SCALE * UI;
    // Island box is 220 x 234; its art runs from about y 10 (tops of the scenery) to y 215 (tip of the rock).
    R = Math.min(W * 0.37, W / 2 - 56 * UI); RY = R * 0.42;
    HOMEC = 96 + (117 - 10) * HS;
    const homeBottom = HOMEC + (215 - 117) * HS;
    RINGC = homeBottom + 28 * UI;
    const want = Math.round(RINGC + RY + 82 * UI);
    if (Math.abs(stage.clientHeight - want) > 1) stage.style.height = want + 'px';
    H = want;
    HP = (215 - 10) * HS;
    stage.style.perspectiveOrigin = `50% ${HOMEC.toFixed(1)}px`;
    homeEl.style.top = `${HOMEC.toFixed(1)}px`;
    orbitSvg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const cx = W / 2, cy = RINGC, r = RY;
    let stars = '';
    let seed = 7;
    const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < 26; i++) stars += `<circle cx="${(rnd() * W).toFixed(1)}" cy="${(rnd() * H).toFixed(1)}" r="${(rnd() * 1.3 + .4).toFixed(2)}" style="animation-delay:${(rnd() * 3).toFixed(2)}s"/>`;
    sky.setAttribute('viewBox', `0 0 ${W} ${H}`);
    // Clouds drift on an inner group so the outer one keeps its place.
    const clouds = [[0.1, 0.16, 1.1], [0.9, 0.3, 0.85], [0.06, 0.58, 0.8], [0.94, 0.7, 0.95]].map(([x, y, sc], i) => `<g transform="translate(${(W * x).toFixed(1)} ${(H * y).toFixed(1)}) scale(${sc})"><g class="sol-cloud" style="animation-delay:${-i * 3}s"><ellipse cx="0" cy="0" rx="26" ry="8" fill="#fffdf6" opacity=".9"/><ellipse cx="-8" cy="-6" rx="12" ry="8" fill="#fffdf6" opacity=".9"/><ellipse cx="10" cy="-5" rx="10" ry="7" fill="#fffdf6" opacity=".9"/></g></g>`).join('');
    const spots = [[0.2, HOMEC - 34], [0.8, HOMEC - 46], [0.83, HOMEC + 30]];
    const pieces = sky3.map((p, i) => `<g transform="translate(${(W * spots[i][0]).toFixed(1)} ${spots[i][1].toFixed(1)}) scale(${(1.15 * UI).toFixed(2)})">${p.svg}</g>`).join('');
    sky.innerHTML = `<defs><linearGradient id="hc-comet" x1="0" x2="1"><stop offset="0" stop-color="#fff6cf" stop-opacity="0"/><stop offset="1" stop-color="#fff6cf"/></linearGradient></defs><g class="sol-stars">${stars}</g>${clouds}${pieces}
      ${n ? `<ellipse class="sol-ring faint" cx="${cx}" cy="${cy}" rx="${R * 0.72}" ry="${r * 0.72}"/>` : ''}`;
  };

  const showCard = i => {
    if (i < 0) {
      card.innerHTML = `<div class="sol-empty"><p>Your island is bare for now. Join a cohort and its scenery grows here, with the world itself in orbit.</p><button type="button" data-go="cohorts">Find your worlds</button></div>`;
      return;
    }
    const c = cohortById(ids[i]);
    card.innerHTML = `<div class="sol-info" style="--c:${c.color};--l:${c.light}">
      <span class="sol-glyph">${glyph(c.id, 20)}</span>
      <div class="sol-text"><p class="eyebrow">${esc(c.note)}</p><h3>${esc(c.name)}</h3><p class="tagline">${esc(c.tagline)} · ${c.members} students</p></div>
      <button class="ws-join is-in" type="button" data-leave="${c.id}">Leave</button>
    </div>`;
  };

  // Home island tilt (degrees), eased toward a target set by spin speed plus a slow idle sway.
  let yaw = 0, pitch = 4;
  const layout = (now = performance.now()) => {
    const cx = W / 2, cy = RINGC, homeBottom = HOMEC + (215 - 117) * HS;
    const bank = Math.max(-12, Math.min(12, -v * 2.4));
    let best = -1, bd = -2, live = '';
    if (n) {
      // The ring plane: a soft band, brighter where it comes toward you, with markers sweeping round as it turns.
      const ring = (rx, ry) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0Z`;
      live += `<path d="${ring(R + 9, RY + 3)}${ring(R - 9, RY - 3)}" fill="url(#sol-band)" fill-rule="evenodd"/>`;
      live += `<ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="${RY}" fill="none" stroke="#7d958a" stroke-width="1" stroke-dasharray="3 7" opacity=".45"/>`;
      for (let m = 0; m < 30; m++) {
        const u = a + (m / 30) * Math.PI * 2, d = (Math.sin(u) + 1) / 2;
        live += `<circle cx="${(cx + Math.cos(u) * R).toFixed(1)}" cy="${(cy + Math.sin(u) * RY).toFixed(1)}" r="${(0.7 + 1.5 * d).toFixed(2)}" fill="#6f877c" opacity="${(0.18 + 0.5 * d).toFixed(2)}"/>`;
      }
    }
    planets.forEach((pl, i) => {
      const t = a + (2 * Math.PI * i) / n;
      const depth = Math.sin(t); // 1 = front (bottom), -1 = back (top)
      const x = cx + Math.cos(t) * R, y = cy + depth * RY;
      const k = (depth + 1) / 2;
      const s = (0.36 + 0.2 * k) * UI;
      const yc = y - 46 * s; // each world hovers over its spot on the ring
      const turn = -Math.cos(t) * 26 + bank; // worlds turn as they swing round, and bank with the spin
      pl.style.transform = `translate(${(x - 110).toFixed(1)}px,${(yc - 117).toFixed(1)}px) scale(${s.toFixed(3)}) rotateY(${turn.toFixed(2)}deg) rotateX(${(-6 + 10 * (1 - k)).toFixed(2)}deg)`;
      // In front of the island only once the world is clear of it; otherwise it passes behind.
      pl.style.zIndex = yc - 107 * s > homeBottom - 10 ? 3 + Math.round(k * 10) : 1;
      pl.style.opacity = depth < 0 ? (0.6 + 0.4 * (1 + depth)).toFixed(3) : '';
      live += `<ellipse cx="${x.toFixed(1)}" cy="${(y + 4).toFixed(1)}" rx="${(62 * s).toFixed(1)}" ry="${(15 * s).toFixed(1)}" fill="#30413a" opacity="${(0.07 + 0.12 * k).toFixed(3)}"/>`;
      if (depth > bd) { bd = depth; best = i; }
    });
    orbitLive.innerHTML = live;
    if (best !== cur) {
      cur = best;
      planets.forEach((pl, i) => { pl.classList.toggle('is-front', i === cur); ctls[i].setActive(i === cur); });
      showCard(cur);
    }
    // The home island turns a little with the spin and sways when idle, showing its depth.
    if (!reduce) {
      const sway = Math.sin(now / 2600) * 5, nod = Math.sin(now / 3700) * 1.6;
      yaw += (Math.max(-14, Math.min(14, -v * 3.2)) + sway - yaw) * 0.08;
      pitch += (5 + nod - pitch) * 0.08;
    }
    homeEl.style.transform = `translate(-50%,-50%) scale(${HS.toFixed(3)}) rotateX(${pitch.toFixed(2)}deg) rotateY(${yaw.toFixed(2)}deg)`;
  };

  const nearest = (from, to) => { const T = 2 * Math.PI; return to + Math.round((from - to) / T) * T; };
  const focus = i => { target = nearest(a, Math.PI / 2 - (2 * Math.PI * i) / n); v = 0; };

  const tick = now => {
    raf = requestAnimationFrame(tick);
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60;
    last = now;
    if (!n) { layout(now); return; }
    if (dragging) { /* position set by pointer */ }
    else if (target !== null) {
      const d = target - a;
      a += d * Math.min(1, dt * 6);
      if (Math.abs(d) < 0.001) { a = target; target = null; idleAt = now; }
    } else if (Math.abs(v) > 0.002) {
      a += v * dt; v *= Math.pow(0.04, dt); // inertia
      if (Math.abs(v) <= 0.002) idleAt = now;
    } else if (!reduce && now - idleAt > 2600) {
      a += dt * 0.11; // slow drift when left alone
    }
    if (!dragging && target === null && Math.abs(v) <= 0.002) v = 0;
    layout(now);
  };

  stage.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    if (!n) { if (e.target.closest('.sol-home')) dragging = { x: e.clientX, x0: e.clientX, t: performance.now(), moved: 0, home: true }; return; }
    dragging = { x: e.clientX, x0: e.clientX, t: performance.now(), moved: 0, hit: e.target.closest('.planet'), home: !!e.target.closest('.sol-home') };
    target = null; v = 0;
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove', e => {
    const d = dragging; if (!d) return;
    const dx = e.clientX - d.x, now = performance.now();
    d.moved = Math.max(d.moved, Math.abs(e.clientX - d.x0));
    const da = -dx / (W * 0.42);
    a += da;
    v = da / Math.max((now - d.t) / 1000, 0.008);
    d.x = e.clientX; d.t = now;
  });
  const end = () => {
    const d = dragging; if (!d) return;
    dragging = null;
    idleAt = performance.now();
    if (performance.now() - d.t > 90) v = 0; // held still before letting go
    v = Math.max(-9, Math.min(9, v));
    // A tap (not a drag): a world opens Discover for that cohort; your home island opens Messages.
    if (d.moved < 6 && d.hit) return openWorld(ids[+d.hit.dataset.i], d.hit);
    if (d.moved < 6 && d.home) return show('messages', null, { zoomFrom: homeEl });
  };
  // The tapped island grows into the top card of that cohort's deck.
  const openWorld = (id, from) => { filter = id; show('discover', null, { zoomFrom: from || planets[ids.indexOf(id)], zoomTo: () => document.querySelector('#deck .disc-card.pos-0') }); };
  stage.addEventListener('pointerup', end);
  stage.addEventListener('pointercancel', end);
  stage.addEventListener('keydown', e => {
    if (!n) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); focus((cur + 1) % n); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); focus((cur - 1 + n) % n); }
    if (e.key === 'Enter' && cur >= 0) { e.preventDefault(); openWorld(ids[cur]); }
  });
  card.addEventListener('click', e => {
    const b = e.target.closest('[data-leave]');
    if (b) toggleJoin(b.dataset.leave);
  });

  const ro = 'ResizeObserver' in window ? new ResizeObserver(() => { drawSky(); layout(); }) : null;
  requestAnimationFrame(() => {
    drawSky();
    if (o.focus && ids.includes(o.focus)) { a = Math.PI / 2 - (2 * Math.PI * ids.indexOf(o.focus)) / n; }
    layout();
    if (!n) showCard(-1);
    if (ro) ro.observe(stage);
    raf = requestAnimationFrame(tick);
  });

  return {
    el,
    current: () => ids[cur],
    destroy() { timers.forEach(clearTimeout); homeCtl.destroy(); cancelAnimationFrame(raf); if (ro) ro.disconnect(); ctls.forEach(c => c.destroy()); },
  };
}
