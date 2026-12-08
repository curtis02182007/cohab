// Cohab: a swipeable carousel of living islands, the full-profile sheet, and your own Profile page.

// ---------- World carousel ----------
// Swipe between islands; the one in the middle pops up on its own, tap it to fold it back down.
function worldSlide(id, o) {
  const c = cohortById(id);
  const note = o.notes && o.notes[id];
  return `<article class="ws" style="--c:${c.color};--l:${c.light};--a:${c.accent}">
    <div class="ws-scene">
      <button class="ws-toggle" type="button"></button>
      <span class="ws-badge"></span>
      <span class="ws-hint"></span>
    </div>
    <div class="ws-copy">
      <p class="eyebrow">${esc(c.note)}</p>
      <h3>${esc(c.name)}</h3>
      <p class="tagline">${esc(c.tagline)}</p>
      ${note ? `<blockquote class="ws-note"><span class="ws-quote" aria-hidden="true">“</span>${esc(note)}${o.owner ? `<cite>${esc(o.owner)}</cite>` : ''}</blockquote>` : ''}
      <div class="ws-meta"><span class="ws-count">${glyph(id, 14)} ${c.members} students</span><button class="ws-join" type="button" data-join="${id}"></button></div>
    </div>
  </article>`;
}

function worldCarousel(ids, o = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'wc';
  wrap.innerHTML = `<div class="wc-map" role="tablist" aria-label="Worlds">${ids.map((id, i) => {
      const c = cohortById(id);
      return `<button class="wc-chip" type="button" role="tab" data-i="${i}" style="--c:${c.color};--l:${c.light}"><span class="wc-glyph">${glyph(id, 14)}</span><span>${esc(c.name)}</span></button>`;
    }).join('')}</div>
    <div class="wc-track">${ids.map(id => worldSlide(id, o)).join('')}</div>
    <div class="wc-dots" aria-hidden="true">${ids.map(() => '<i></i>').join('')}</div>`;
  const track = wrap.querySelector('.wc-track');
  const slides = [...track.children];
  const chips = [...wrap.querySelectorAll('.wc-chip')];
  const dots = [...wrap.querySelectorAll('.wc-dots i')];
  const ctls = slides.map((s, i) => {
    s.querySelector('.ws-scene').insertAdjacentHTML('afterbegin', islandMarkup(ids[i], false));
    return mountIsland(s.querySelector('.isl-scene'), ids[i]);
  });
  const folded = new Set();
  let cur = -1, raf = 0;

  const apply = () => slides.forEach((s, i) => {
    const open = i === cur && !folded.has(i);
    ctls[i].setActive(open);
    s.classList.toggle('is-open', open);
    const c = cohortById(ids[i]);
    s.querySelector('.ws-hint').textContent = i !== cur ? 'Tap to visit' : open ? 'Tap to fold' : 'Tap to pop up';
    s.querySelector('.ws-toggle').setAttribute('aria-label', i !== cur ? `Go to ${c.name}` : `${open ? 'Fold' : 'Pop up'} the ${c.name} island`);
  });
  const setCur = i => {
    if (i === cur) return;
    cur = i;
    slides.forEach((s, j) => s.classList.toggle('is-current', j === i));
    chips.forEach((c, j) => { c.classList.toggle('on', j === i); c.setAttribute('aria-selected', String(j === i)); });
    dots.forEach((d, j) => d.classList.toggle('on', j === i));
    const chip = chips[i];
    if (chip) chip.parentNode.scrollTo({ left: chip.offsetLeft - 12, behavior: 'smooth' });
    apply();
    if (o.onChange) o.onChange(cohortById(ids[i]));
  };
  const measure = () => {
    raf = 0;
    const mid = track.scrollLeft + track.clientWidth / 2;
    let best = 0, bd = Infinity;
    slides.forEach((s, i) => { const d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = i; } });
    setCur(best);
  };
  const go = i => {
    const s = slides[i]; if (!s) return;
    track.scrollTo({ left: s.offsetLeft - (track.clientWidth - s.offsetWidth) / 2, behavior: 'smooth' });
  };
  track.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(measure); }, { passive: true });
  track.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(Math.min(cur + 1, slides.length - 1)); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(Math.max(cur - 1, 0)); }
  });
  track.tabIndex = 0;
  track.setAttribute('aria-label', 'World islands. Use arrow keys to move between them.');
  wrap.addEventListener('click', e => {
    const chip = e.target.closest('.wc-chip'); if (chip) return go(+chip.dataset.i);
    const tg = e.target.closest('.ws-toggle');
    if (tg) {
      const i = slides.indexOf(tg.closest('.ws'));
      if (i !== cur) return go(i);
      folded.has(i) ? folded.delete(i) : folded.add(i);
      return apply();
    }
    const j = e.target.closest('[data-join]');
    if (j) { e.stopPropagation(); toggleJoin(j.dataset.join); }
  });

  const refresh = () => slides.forEach((s, i) => {
    const id = ids[i], mine = state.joined.includes(id);
    s.classList.toggle('is-shared', mine);
    const badge = s.querySelector('.ws-badge');
    badge.innerHTML = o.self ? (mine ? `${icon('check', 12)} Your world` : '')
      : mine ? `${icon('spark', 12)} You're both here` : 'Their world';
    badge.hidden = !badge.innerHTML;
    const btn = s.querySelector('.ws-join');
    btn.className = 'ws-join' + (mine ? ' is-in' : '');
    btn.innerHTML = mine ? `${icon('check', 14)} ${o.self ? 'Leave' : 'Joined'}` : `Join ${icon('arrow', 14)}`;
    btn.setAttribute('aria-label', mine ? `Leave ${cohortById(id).name}` : `Join ${cohortById(id).name}`);
  });
  refresh();
  requestAnimationFrame(() => { measure(); if (cur < 0) setCur(0); });

  return { el: wrap, refresh, go, destroy() { cancelAnimationFrame(raf); ctls.forEach(c => c.destroy()); } };
}

// ---------- Your own profile data ----------
const ME_KEY = 'cohab-me-v1';
const PREF_OPTIONS = ['Tidy', 'Relaxed', 'Early bird', 'Night owl', 'Quiet', 'Social', 'Pets OK', 'No pets', 'Cooks a lot', 'Guests welcome', 'Gym regular', 'Studies at home'];
const SWATCHES = ['#C98066', '#5A8E98', '#A96C88', '#6D6598', '#747d50', '#b66f4e'];
let me = { name: 'Casey', age: 20, year: 'Sophomore', major: 'Business Administration', bio: 'Looking for a chill roommate near campus. I keep things clean and love a good weekend plan.', hue: '#5A8E98', prefs: ['Tidy', 'Social', 'Cooks a lot'], budget: '$900–1,300' };
try { const s = JSON.parse(localStorage.getItem(ME_KEY)); if (s && s.name) me = Object.assign(me, s); } catch (e) {}
const saveMe = () => { try { localStorage.setItem(ME_KEY, JSON.stringify(me)); } catch (e) {} };
const initialsOf = n => (n.trim().split(/\s+/).map(w => w[0]).join('').slice(0, 2) || '?').toUpperCase();
const meAsProfile = () => ({ name: me.name, age: me.age, year: me.year, major: me.major, bio: me.bio, hue: me.hue, initials: initialsOf(me.name).slice(0, 1), shared: state.joined.slice(), tags: [...me.prefs.slice(0, 3), me.budget].filter(Boolean), score: 100, notes: {} });
function paintAvatar() { const a = $('hdr-avatar'); a.textContent = initialsOf(me.name); a.style.background = `linear-gradient(140deg,${me.hue},#2f3e3a)`; }

// ---------- Full-profile sheet ----------
let sheet = null;

function openDetail(p, opts = {}) {
  if (sheet) return;
  const self = !!opts.self;
  const { shared, other } = self ? { shared: [], other: [] } : worldsFor(p);
  const score = Math.min(99, p.score + shared.length * 3);
  const ids = self ? state.joined.slice() : [...shared.map(c => c.id), ...other.map(c => c.id)];
  const liked = !self && chats.likes.includes(p.name);
  const lifestyle = p.score, overlap = p.shared.length ? Math.round(shared.length / p.shared.length * 100) : 0;
  const names = shared.map(c => `<strong>${esc(c.name)}</strong>`);
  const overlapLine = shared.length
    ? `You and ${esc(p.name)} both belong to ${names.length > 1 ? names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1] : names[0]}.`
    : `No shared worlds yet. Join one of ${esc(p.name)}'s below to boost this match.`;

  const el = document.createElement('div');
  el.className = 'pd';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', self ? 'Preview of your profile' : `${p.name}'s profile`);
  el.innerHTML = `<div class="pd-scrim" data-close></div>
    <div class="pd-sheet">
      <div class="pd-scroll">
        <header class="pd-hero" style="--h:${p.hue}">
          <div class="pd-tint"></div>
          <span class="pd-init">${esc(p.initials)}</span>
          <div class="pd-shade"></div>
          <button class="pd-close" type="button" data-close aria-label="Close">${icon('x', 20)}</button>
          ${self ? `<span class="pd-flag">${icon('user', 13)} Preview: how others see you</span>` : `<div class="disc-score pd-score">${icon('spark', 13)}<strong>${score}%</strong> match</div>`}
          <div class="pd-id">
            <h2>${esc(p.name)} <span>${p.age}</span></h2>
            <p>${esc(p.year)} · ${esc(p.major)}</p>
          </div>
        </header>
        <div class="pd-body">
          ${self ? '' : `<section class="pd-card pd-overlap">
            <div class="pd-orbs" aria-hidden="true">${(shared.length ? shared : other.slice(0, 1)).map(c => `<span style="background:${c.light};color:${c.color}">${glyph(c.id, 18)}</span>`).join('')}</div>
            <p>${overlapLine}</p>
            <div class="pd-bars">
              ${[['Lifestyle fit', lifestyle], ['Shared worlds', overlap], ['Overall', score]].map(([l, v]) => `<div><div class="pd-bar-top"><span>${l}</span><strong>${v}%</strong></div><div class="pd-track"><span style="--v:${v}%"></span></div></div>`).join('')}
            </div>
          </section>`}
          <section class="pd-section">
            <p class="pd-label">${self ? 'Your worlds' : `${esc(p.name)}'s worlds`}</p>
            <h3 class="pd-h">${self ? 'Where people will find you' : `Step into ${esc(p.name)}'s worlds`}</h3>
            <p class="pd-sub">Swipe between islands. Tap the one in front to fold it or pop it up.</p>
            <div class="pd-car"></div>
          </section>
          <section class="pd-section">
            <p class="pd-label">About</p>
            <p class="pd-bio">${esc(p.bio)}</p>
            <div class="pd-tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
          </section>
        </div>
      </div>
      ${self ? '' : `<div class="pd-actions">${liked
        ? `<button class="pd-msg" type="button" data-chat="${esc(p.name)}">${icon('message', 18)} Message ${esc(p.name)}</button>`
        : `<button class="disc-round pass" type="button" data-pd="pass" aria-label="Pass">${icon('x', 26)}</button>
           <button class="disc-round like" type="button" data-pd="like" aria-label="Like">${icon('heart', 24)}</button>`}</div>`}
    </div>`;
  document.body.appendChild(el);
  document.body.style.overflow = 'hidden';

  const hero = el.querySelector('.pd-hero');
  const car = ids.length ? worldCarousel(ids, { owner: self ? '' : p.name, notes: p.notes, self, onChange: c => hero.style.setProperty('--w', c.color) }) : null;
  const holder = el.querySelector('.pd-car');
  if (car) holder.appendChild(car.el);
  else holder.innerHTML = `<div class="pd-none"><p>${self ? "You haven't joined any worlds yet." : 'No worlds yet.'}</p>${self ? '<button type="button" data-go="cohorts">Explore worlds</button>' : ''}</div>`;

  // Light parallax: the big initial drifts and the hero tint deepens as you scroll.
  const scroller = el.querySelector('.pd-scroll'), init = el.querySelector('.pd-init');
  scroller.addEventListener('scroll', () => {
    const y = Math.min(scroller.scrollTop, 400);
    init.style.transform = `translateY(${y * 0.35 - 14}%) scale(${1 + y / 1600})`;
  }, { passive: true });

  el.addEventListener('click', e => {
    if (e.target.closest('[data-close]')) return closeDetail();
    const d = e.target.closest('[data-pd]');
    if (d) pdDecide(p, d.dataset.pd === 'like');
  });
  const prevFocus = document.activeElement;
  sheet = { el, car, p, self, prevFocus };
  requestAnimationFrame(() => el.querySelector('.pd-close').focus({ preventScroll: true }));
}

function closeDetail(instant) {
  if (!sheet) return;
  const { el, car, prevFocus } = sheet;
  sheet = null;
  document.body.style.overflow = '';
  const done = () => { if (car) car.destroy(); el.remove(); };
  if (instant) done();
  else { el.classList.add('closing'); setTimeout(done, 260); }
  if (prevFocus && prevFocus.focus && document.contains(prevFocus)) prevFocus.focus({ preventScroll: true });
}

function pdDecide(p, like) {
  const top = discList()[0];
  closeDetail();
  if (tab === 'discover' && top && top.name === p.name) { setTimeout(() => swipe(like ? 'like' : 'pass'), 240); return; }
  decide(p.name, like);
  renderDiscover();
  renderBadge();
}

function refreshSheets() {
  if (sheet && sheet.car) sheet.car.refresh();
  if (tab === 'profile') renderProfile();
}

document.addEventListener('keydown', e => { if (e.key === 'Escape' && sheet) closeDetail(); });

// ---------- Profile page ----------
const prof = { car: null, editing: false, confirmReset: false, prevIds: null, focus: null };

function unmountProfile() { if (prof.car) { prof.focus = prof.car.current ? prof.car.current() : null; prof.car.destroy(); prof.car = null; } }

function renderProfile() {
  unmountProfile();
  $('ic-user').innerHTML = icon('user', 15) + ' Your profile';
  const likes = chats.likes.length, convos = Object.keys(chats.threads).length;
  const box = $('prof');
  box.innerHTML = `
    <section class="me-section me-solar">
      <p class="section-label">Your worlds</p>
      <h3 class="pd-h">${state.joined.length ? 'Your little solar system' : 'An island waiting for worlds'}</h3>
      <p class="pd-sub">${state.joined.length ? 'Your home island grows a piece of every world you join. Spin the orbit to visit each one.' : 'Every cohort you join adds its scenery here.'}</p>
      <div id="me-car"></div>
      <button class="me-link" type="button" data-go="cohorts">Explore more worlds ${icon('chevron', 16)}</button>
    </section>
    <p class="section-label me-settings-label">Profile settings</p>
    <section class="me-card" style="--h:${me.hue}">
      <div class="me-photo"><span>${esc(initialsOf(me.name))}</span></div>
      <div class="me-info">
        <h2>${esc(me.name)}, <span>${me.age}</span></h2>
        <p>${esc(me.year)} · ${esc(me.major)}</p>
        <p class="me-bio">${esc(me.bio)}</p>
      </div>
    </section>
    <div class="me-buttons">
      <button class="me-btn" type="button" data-me="edit">${icon('sliders', 16)} ${prof.editing ? 'Close editor' : 'Edit profile'}</button>
      <button class="me-btn primary" type="button" data-me="preview">${icon('spark', 16)} Preview</button>
    </div>
    ${prof.editing ? editForm() : ''}
    <div class="me-stats">
      <div><strong>${state.joined.length}</strong><span>Worlds</span></div>
      <div><strong>${likes}</strong><span>Liked</span></div>
      <div><strong>${convos}</strong><span>Chats</span></div>
    </div>
    <section class="me-section">
      <p class="section-label">Living style</p>
      <h3 class="pd-h">How you like to live</h3>
      <p class="pd-sub">Pick what fits. Matches use these to score lifestyle fit.</p>
      <div class="me-chips">${PREF_OPTIONS.map(o => `<button type="button" class="me-chip" data-pref="${esc(o)}" aria-pressed="${me.prefs.includes(o)}">${esc(o)}</button>`).join('')}</div>
    </section>
    <section class="me-section">
      <p class="section-label">Demo</p>
      <button class="me-reset" type="button" data-me="reset">${prof.confirmReset ? 'Tap again to reset everything' : 'Reset demo data'}</button>
      <p class="me-fine">Clears your worlds, likes and chats in this browser.</p>
    </section>`;
  const holder = $('me-car');
  const ids = state.joined.slice();
  const added = prof.prevIds ? ids.find(id => !prof.prevIds.includes(id)) : null;
  prof.prevIds = ids;
  prof.car = solarSystem(ids, { name: me.name, hue: me.hue, added, focus: added || prof.focus });
  holder.appendChild(prof.car.el);
  if (added) {
    toast(`${cohortById(added).name} joined your island`);
  }
}

function editForm() {
  return `<form class="me-edit" id="me-edit">
    <label>Name<input name="name" maxlength="30" value="${esc(me.name)}" required></label>
    <div class="me-row">
      <label>Year<select name="year">${['Freshman', 'Sophomore', 'Junior', 'Senior', 'Grad'].map(y => `<option${y === me.year ? ' selected' : ''}>${y}</option>`).join('')}</select></label>
      <label>Age<input name="age" type="number" min="17" max="99" value="${me.age}"></label>
    </div>
    <label>Major<input name="major" maxlength="40" value="${esc(me.major)}"></label>
    <label>Budget<input name="budget" maxlength="20" value="${esc(me.budget)}"></label>
    <label>Bio<textarea name="bio" rows="3" maxlength="200">${esc(me.bio)}</textarea></label>
    <div><p class="me-lbl">Card color</p><div class="me-swatches">${SWATCHES.map(s => `<button type="button" class="me-swatch" data-swatch="${s}" style="background:${s}" aria-label="Color ${s}" aria-pressed="${s === me.hue}"></button>`).join('')}</div></div>
    <button class="me-btn primary" type="submit">Save profile</button>
  </form>`;
}

$('prof').addEventListener('click', e => {
  const b = e.target.closest('[data-me]');
  if (b) {
    const a = b.dataset.me;
    if (a === 'edit') { prof.editing = !prof.editing; return renderProfile(); }
    if (a === 'preview') return openDetail(meAsProfile(), { self: true });
    if (a === 'reset') {
      if (!prof.confirmReset) { prof.confirmReset = true; return renderProfile(); }
      prof.confirmReset = false;
      state = { joined: [] }; save();
      chats = JSON.parse(JSON.stringify(SEED)); chats.threads.Maya.msgs[0].t = Date.now(); saveChats();
      cohorts.forEach(c => updateCard(c.id));
      renderYourWorlds(); renderBadge(); renderProfile();
      return toast('Demo data reset');
    }
  }
  const pr = e.target.closest('[data-pref]');
  if (pr) {
    const v = pr.dataset.pref;
    me.prefs = me.prefs.includes(v) ? me.prefs.filter(x => x !== v) : [...me.prefs, v];
    saveMe();
    pr.setAttribute('aria-pressed', String(me.prefs.includes(v)));
    return;
  }
  const sw = e.target.closest('[data-swatch]');
  if (sw) {
    me.hue = sw.dataset.swatch;
    document.querySelectorAll('.me-swatch').forEach(x => x.setAttribute('aria-pressed', String(x === sw)));
    document.querySelector('.me-card').style.setProperty('--h', me.hue);
  }
});

$('prof').addEventListener('submit', e => {
  if (e.target.id !== 'me-edit') return;
  e.preventDefault();
  const f = new FormData(e.target);
  me.name = (f.get('name') || '').trim() || me.name;
  me.year = f.get('year');
  me.age = Math.max(17, Math.min(99, parseInt(f.get('age'), 10) || me.age));
  me.major = (f.get('major') || '').trim();
  me.budget = (f.get('budget') || '').trim();
  me.bio = (f.get('bio') || '').trim();
  saveMe();
  paintAvatar();
  prof.editing = false;
  renderProfile();
  toast('Profile saved');
});

paintAvatar();
