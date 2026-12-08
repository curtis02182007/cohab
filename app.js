// Cohab UI: cohorts, joins, the Discover card deck, and messages.
const cohorts = [
  { id: 'surf', name: 'Sunrise Surfers', tagline: 'First light, best waves', members: 184, color: '#4f8f96', light: '#bde3df', accent: '#f6c36b', people: ['J', 'E', 'L'], note: '12 new this week' },
  { id: 'trail', name: 'Trail Seekers', tagline: 'Weekends belong outside', members: 237, color: '#747d50', light: '#d9d49f', accent: '#b86b43', people: ['M', 'R', 'T'], note: 'Hike this Saturday' },
  { id: 'art', name: 'Studio After Dark', tagline: 'Make things, meet people', members: 129, color: '#9a6680', light: '#ead1dd', accent: '#e49c66', people: ['S', 'G', 'A'], note: 'Figure drawing tonight' },
  { id: 'food', name: 'Kitchen Table', tagline: 'Cook, share, stay awhile', members: 96, color: '#b66f4e', light: '#f4d6a7', accent: '#7e9c62', people: ['A', 'M', 'P'], note: 'Potluck in 3 days' },
  { id: 'games', name: 'Co-op Club', tagline: 'Good games, better company', members: 311, color: '#665d91', light: '#d7d1ee', accent: '#75a4a2', people: ['P', 'A', 'N'], note: 'Game night Friday' },
  { id: 'music', name: 'Side B Society', tagline: 'For people who make playlists', members: 208, color: '#426b78', light: '#b8d8d8', accent: '#d78161', people: ['L', 'D', 'J'], note: '4 shared playlists' },
];
const profiles = [
  { name: 'Maya', age: 20, major: 'Biology', year: 'Sophomore', score: 91, shared: ['trail', 'food', 'surf'], initials: 'M', hue: '#C98066', bio: 'Pre-med, early riser, and always looking for a new trail or a good farmers market.', tags: ['Tidy', 'Early bird', '$900–1,200'],
    notes: { trail: 'Cowles Mountain at sunrise, most Sundays. Always room for one more.', food: 'I bring the farmers market haul, you bring the appetite.', surf: 'Still learning! Mostly falling off at La Jolla Shores.' } },
  { name: 'Jordan', age: 21, major: 'Kinesiology', year: 'Junior', score: 87, shared: ['surf', 'music', 'games'], initials: 'J', hue: '#5A8E98', bio: 'Kines major, beach on weekends, gym in the morning. Easygoing and considerate.', tags: ['Social', 'Beach days', '$1,000–1,400'],
    notes: { surf: 'Dawn patrol at Pacific Beach before my 9am. Can lend a board.', music: 'Run the Friday night playlist swap. Strictly no skipping.', games: 'Mario Kart is a contact sport and I will not apologize.' } },
  { name: 'Sofia', age: 20, major: 'Psychology', year: 'Sophomore', score: 84, shared: ['art', 'music', 'food'], initials: 'S', hue: '#A96C88', bio: 'Psych major, weekend thrifter, and keeper of a very sweet cat named Mochi.', tags: ['Cozy', 'Cat person', '$900–1,250'],
    notes: { art: 'Figure drawing on Tuesdays, zines on the weekend. Mochi models sometimes.', music: 'Vinyl collector. Ask me about my record player.', food: 'I bake when I am stressed, so finals week is a treat for everyone.' } },
  { name: 'Alex', age: 21, major: 'Mechanical Engineering', year: 'Junior', score: 80, shared: ['games', 'food', 'music', 'trail'], initials: 'A', hue: '#6D6598', bio: 'I cook a lot and will feed you. Gaming most nights, headphones always on.', tags: ['Night owl', 'Cooking', '$850–1,150'],
    notes: { games: 'Hosting co-op nights on Fridays. Bring a controller or borrow one.', food: 'Sunday ramen night is a standing tradition. Broth takes eight hours.', music: 'Lo-fi while I study, synthwave while I cook.', trail: 'Occasional hiker. Mostly here for the post-hike tacos.' } },
];
const ICONS = {
  spark: '<path d="m12 3 1.2 4.2a5 5 0 0 0 3.5 3.5L21 12l-4.3 1.3a5 5 0 0 0-3.5 3.5L12 21l-1.2-4.2a5 5 0 0 0-3.5-3.5L3 12l4.3-1.3a5 5 0 0 0 3.5-3.5L12 3Z"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>',
  message: '<path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3"/><path d="M1 14h6M9 8h6M17 16h6"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  back: '<path d="m15 18-6-6 6-6"/>',
  send: '<path d="M12 19V5M5 12l7-7 7 7"/>',
};
const GLYPHS = {
  surf: '<path d="M2 16c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/><path d="M4 11c1.2-3.6 4.2-6 8-6 2.4 0 4 1.3 4 3s-1.4 2.6-2.8 2"/>',
  trail: '<path d="m2 20 7-12 4 6 3-4 6 10H2Z"/><circle cx="17.5" cy="5.5" r="2"/>',
  art: '<path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-.8 2-1.8 0-1.4-1.3-1.7-1.3-3 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4C21 6.4 17 3 12 3Z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
  food: '<path d="M4 11h16v2a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7v-2Z"/><path d="M2 11h20M9 3c-1 1.3 1 2.2 0 3.6M13 2.5c-1 1.3 1 2.2 0 3.6M17 3c-1 1.3 1 2.2 0 3.6"/>',
  games: '<path d="M7 8h10a5 5 0 0 1 4.6 7l-.6 1.4a2.6 2.6 0 0 1-4.3.8L14.5 15h-5l-2.2 2.2a2.6 2.6 0 0 1-4.3-.8L2.4 15A5 5 0 0 1 7 8Z"/><path d="M7.5 10.5v3M6 12h3"/>',
  music: '<path d="M3 17v-4a9 9 0 0 1 18 0v4"/><rect x="2.5" y="14" width="4.5" height="7" rx="1.6"/><rect x="17" y="14" width="4.5" height="7" rx="1.6"/>',
};
const icon = (n, s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;
const glyph = (id, s = 16) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${GLYPHS[id]}</svg>`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = id => document.getElementById(id);
const byName = n => profiles.find(p => p.name === n);
const cohortById = id => cohorts.find(c => c.id === id);
const KEY = 'bunkmate-cohorts-v1';
let state = { joined: ['trail', 'art'] };
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && Array.isArray(s.joined)) state = s; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };

// Chats: who you've liked or passed on, and one message thread per match.
const CHAT_KEY = 'bunkmate-chats-v1';
const SEED = {
  seen: ['Maya'],
  likes: ['Maya'],
  threads: { Maya: { msgs: [{ me: false, text: 'Hey! We both joined Trail Seekers. Are you going on the Saturday hike?', t: Date.now() - 3600e3 }], unread: true } },
};
let chats = SEED;
try { const s = JSON.parse(localStorage.getItem(CHAT_KEY)); if (s && s.threads && Array.isArray(s.seen)) chats = s; } catch (e) {}
const saveChats = () => { try { localStorage.setItem(CHAT_KEY, JSON.stringify(chats)); } catch (e) {} };
const REPLIES = [
  'Nice! What are you up to this week?',
  'Haha, that sounds fun. Are you on campus much?',
  'Totally. Want to grab coffee before class sometime?',
  'Sounds good to me. Send me your schedule and we can plan around it.',
];
const STARTERS = ['What trail do you like?', 'Want to grab food this week?', 'Which cohort event is next?'];
const typingNow = new Set();

let query = '', filter = null, tab = 'cohorts', openChat = null;
const cards = {};
const disc = { busy: false, drag: null };

function toast(msg) {
  const t = $('toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 1600);
}

function buildCard(c) {
  const el = document.createElement('article');
  el.className = 'cohort-card';
  el.innerHTML = `<div class="cohort-card-inner">
    <div class="cohort-scene">
      <button type="button" class="scene-toggle" aria-pressed="false"></button>
      <span class="touch-hint" aria-hidden="true">Tap to pop up</span>
      <span class="joined-badge" hidden>${icon('check', 13)} Joined</span>
    </div>
    <div class="island-copy">
      <div><p class="eyebrow">${esc(c.note)}</p><h3>${esc(c.name)}</h3><p class="tagline">${esc(c.tagline)}</p></div>
      <div class="island-meta"><div class="avatar-stack">${c.people.map((p, i) => `<span style="background:${i === 0 ? c.color : i === 1 ? c.accent : '#f2e7d7'}">${p}</span>`).join('')}<span class="avatar-more">+${Math.floor(c.members / 10)}</span></div><span>${c.members} students</span></div>
      <button class="join-button" type="button"></button>
    </div></div>`;
  const scene = el.querySelector('.cohort-scene');
  scene.insertAdjacentHTML('afterbegin', islandMarkup(c.id, false));
  const k = { el, toggle: el.querySelector('.scene-toggle'), hint: el.querySelector('.touch-hint'), badge: el.querySelector('.joined-badge'), join: el.querySelector('.join-button'), hovered: false, pinned: false, ptype: '', c };
  k.ctl = mountIsland(scene.querySelector('.isl-scene'), c.id);
  el.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') { k.hovered = true; updateCard(c.id); } });
  el.addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') { k.hovered = false; updateCard(c.id); } });
  k.toggle.addEventListener('pointerdown', e => { k.ptype = e.pointerType; });
  k.toggle.addEventListener('click', e => {
    if (e.detail > 0 && k.ptype === 'mouse') return;
    k.pinned = !k.pinned; updateCard(c.id);
  });
  k.join.addEventListener('click', () => toggleJoin(c.id));
  cards[c.id] = k;
  return el;
}

function updateCard(id) {
  const k = cards[id], j = state.joined.includes(id), active = k.hovered || k.pinned;
  k.el.classList.toggle('is-joined', j);
  k.el.classList.toggle('is-active', active);
  k.badge.hidden = !j;
  k.join.className = j ? 'leave-button' : 'join-button';
  k.join.innerHTML = j ? 'Leave cohort' : `Join cohort ${icon('arrow', 16)}`;
  k.toggle.setAttribute('aria-pressed', String(k.pinned));
  k.toggle.setAttribute('aria-label', `${k.pinned ? 'Fold' : 'Pop up'} the ${k.c.name} island`);
  k.hint.textContent = k.pinned ? 'Tap to fold' : 'Tap to pop up';
  k.ctl.setActive(active);
}

function renderYourWorlds() {
  const joined = state.joined.map(cohortById).filter(Boolean);
  const box = $('your-worlds');
  box.hidden = joined.length === 0;
  box.innerHTML = joined.length ? `<p class="section-label">Your worlds</p>
    <h2>You belong to ${joined.length} ${joined.length === 1 ? 'cohort' : 'cohorts'}</h2>
    <div class="pills">${joined.map(c => `<button class="pill" data-toggle="${c.id}"><span style="background:${c.light};color:${c.color}">${glyph(c.id, 14)}</span>${esc(c.name)}${icon('x', 12)}</button>`).join('')}</div>
    <button class="btn-ghost" data-go="discover">See your boosted matches ${icon('chevron', 18)}</button>` : '';
}

function renderGrid() {
  const q = query.trim().toLowerCase();
  let shown = 0;
  cohorts.forEach(c => {
    const match = `${c.name} ${c.tagline}`.toLowerCase().includes(q);
    cards[c.id].el.hidden = !match;
    if (match) shown++;
  });
  $('count').textContent = `${shown} communities around SDSU`;
  $('empty').hidden = shown !== 0;
}

function toggleJoin(id) {
  const c = cohortById(id); if (!c) return;
  if (state.joined.includes(id)) { state.joined = state.joined.filter(x => x !== id); toast('Left ' + c.name); }
  else { state.joined.push(id); toast('Joined ' + c.name); }
  save();
  updateCard(id);
  renderYourWorlds();
  renderDiscover();
  if (typeof refreshSheets === 'function') refreshSheets();
}

// Shared worlds: the cohorts you and a student both belong to, and the rest of theirs.
function worldsFor(p) {
  const shared = p.shared.filter(id => state.joined.includes(id)).map(cohortById);
  const other = p.shared.filter(id => !state.joined.includes(id)).map(cohortById);
  return { shared, other };
}
const pill = c => `<span class="world-pill" style="background:${c.light};color:${c.color}">${glyph(c.id, 13)}${esc(c.name)}</span>`;

// Discover: a Tinder-style card deck.
function discList() {
  return profiles.filter(p => !chats.seen.includes(p.name) && (!filter || p.shared.includes(filter)));
}

function discCard(p, pos) {
  const { shared, other } = worldsFor(p);
  const score = Math.min(99, p.score + shared.length * 3);
  const worlds = shared.length
    ? `<div class="world-row">${shared.map(pill).join('')}</div>`
    : `<p class="no-worlds">No shared worlds yet${other.length ? `. Join ${other.length > 1 ? other.slice(0, -1).map(c => esc(c.name)).join(', ') + ' or ' + esc(other[other.length - 1].name) : esc(other[0].name)} to connect` : ''}</p>`;
  return `<div class="disc-card pos-${pos}">
    <div class="disc-photo" style="background:linear-gradient(145deg,${p.hue},#25363a)"><span>${p.initials}</span></div>
    <div class="disc-shade"></div>
    <div class="disc-score">${icon('spark', 13)}<strong>${score}%</strong> match</div>
    <div class="disc-stamp is-like">Like</div>
    <div class="disc-stamp is-pass">Pass</div>
    <div class="disc-info">
      <div class="disc-name"><h2>${esc(p.name)}</h2><span class="disc-age">${p.age}</span>${pos === 0 ? `<button class="disc-more" data-open="${esc(p.name)}" aria-label="Open ${esc(p.name)}'s profile">${icon('chevron', 18)}</button>` : ''}</div>
      <p class="disc-sub">${esc(p.year)} · ${esc(p.major)}</p>
      <div class="disc-chips">${p.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
      ${pos === 0 ? `<div class="worlds"><p class="worlds-label">Shared worlds</p>${worlds}</div>` : ''}
    </div>
  </div>`;
}

// mode: 'step' after a swipe (the next cards step forward), 'swap' when the deck changes (cards ease in).
function renderDiscover(mode) {
  $('deck').className = 'disc-deck' + (mode && !reduceMotion.matches ? ` ${mode}` : '');
  const fc = filter && cohortById(filter);
  $('ic-compass').innerHTML = fc ? `${glyph(fc.id, 15)} ${esc(fc.name)}` : icon('compass', 15) + ' Roommate discovery';
  const filters = state.joined.map(cohortById).filter(Boolean);
  $('filters').innerHTML = `<button class="${!filter ? 'on' : ''}" data-filter="">All students</button>` +
    filters.map(c => `<button class="${filter === c.id ? 'on' : ''}" data-filter="${c.id}">${glyph(c.id, 14)}${esc(c.name)}</button>`).join('') +
    (filters.length ? '' : '<span class="hint-text">Join a cohort to filter</span>');
  const list = discList();
  if (!list.length) {
    $('deck').innerHTML = `<div class="disc-empty"><p>You've seen everyone here.</p><button class="disc-reset" data-reset-deck>Start over</button></div>`;
    $('disc-actions').hidden = true;
    return;
  }
  $('disc-actions').hidden = false;
  $('deck').innerHTML = list.slice(0, 3).map((p, i) => discCard(p, i)).reverse().join('');
}

function openingLine(p) {
  const names = worldsFor(p).shared.map(c => c.name);
  return names.length
    ? `Hey! Looks like we're both in ${names.join(' and ')}. What got you into it?`
    : 'Hey, nice to match! What do you like doing on weekends?';
}

function decide(name, like) {
  if (!chats.seen.includes(name)) chats.seen.push(name);
  if (like && !chats.likes.includes(name)) {
    chats.likes.push(name);
    chats.threads[name] = { msgs: [{ me: false, text: openingLine(byName(name)), t: Date.now() }], unread: true };
    toast(`Liked ${name}. Say hi in Messages`);
  }
  saveChats();
}

function swipe(dir) {
  const card = document.querySelector('#deck .disc-card.pos-0');
  const list = discList();
  if (!card || disc.busy || !list.length) return;
  const p = list[0];
  disc.busy = true;
  card.style.transition = 'transform .3s ease, opacity .3s ease';
  card.style.transform = `translateX(${dir === 'like' ? 520 : -520}px) rotate(${dir === 'like' ? 16 : -16}deg)`;
  card.style.opacity = '0';
  setTimeout(() => {
    decide(p.name, dir === 'like');
    disc.busy = false;
    renderDiscover('step');
    renderBadge();
  }, 300);
}

function setStamps(card, dx) {
  card.querySelector('.is-like').style.opacity = Math.min(1, Math.max(0, dx / 90));
  card.querySelector('.is-pass').style.opacity = Math.min(1, Math.max(0, -dx / 90));
}

const deckEl = $('deck');
deckEl.addEventListener('pointerdown', e => {
  const card = e.target.closest('.disc-card.pos-0');
  if (!card || disc.busy || e.button !== 0) return;
  disc.drag = { card, x0: e.clientX, dx: 0 };
  card.classList.add('dragging');
  card.setPointerCapture(e.pointerId);
});
deckEl.addEventListener('pointermove', e => {
  const d = disc.drag; if (!d) return;
  d.dx = e.clientX - d.x0;
  d.card.style.transform = `translateX(${d.dx}px) rotate(${d.dx / 18}deg)`;
  setStamps(d.card, d.dx);
});
function endDrag() {
  const d = disc.drag; if (!d) return;
  disc.drag = null;
  d.card.classList.remove('dragging');
  if (Math.abs(d.dx) > 90) { swipe(d.dx > 0 ? 'like' : 'pass'); return; }
  d.card.style.transform = '';
  setStamps(d.card, 0);
  // A tap (not a drag) opens the full profile.
  if (Math.abs(d.dx) < 6) { const p = discList()[0]; if (p) openDetail(p, { from: d.card }); }
}
deckEl.addEventListener('pointerup', endDrag);
deckEl.addEventListener('pointercancel', endDrag);
$('disc-pass').innerHTML = icon('x', 26);
$('disc-like').innerHTML = icon('heart', 24);
$('disc-pass').addEventListener('click', () => swipe('pass'));
$('disc-like').addEventListener('click', () => swipe('like'));

// Messages
function lastMsg(name) { const m = chats.threads[name].msgs; return m[m.length - 1]; }
function ago(t) {
  const m = Math.round((Date.now() - t) / 60000);
  if (m < 1) return 'now';
  if (m < 60) return `${m}m`;
  if (m < 60 * 24) return `${Math.round(m / 60)}h`;
  return new Date(t).toLocaleDateString('en-US', { weekday: 'short' });
}

function renderMessages() {
  const names = Object.keys(chats.threads).filter(byName);
  const fresh = names.filter(n => !chats.threads[n].msgs.some(m => m.me));
  const sorted = names.slice().sort((a, b) => lastMsg(b).t - lastMsg(a).t);
  $('new-matches').innerHTML = fresh.length
    ? `<p class="section-label">New matches</p><div class="new-row">${fresh.map(n => { const p = byName(n); return `<button class="new-match" data-chat="${n}"><span class="nm-photo" style="background:linear-gradient(145deg,${p.hue},#25363a)"><span class="nm-init">${p.initials}</span></span><span class="nm-name">${esc(n)}</span><span class="nm-score">${p.score}% match</span></button>`; }).join('')}</div>`
    : '';
  $('convos').innerHTML = sorted.map(n => {
    const p = byName(n), th = chats.threads[n], last = lastMsg(n);
    return `<li><button class="convo${n === openChat ? ' sel' : ''}" data-chat="${n}">
      <span class="av" style="background:${p.hue}">${p.initials}</span>
      <span class="convo-text"><span class="convo-top"><strong>${esc(n)}</strong><span class="convo-time">${ago(last.t)}</span></span>
      <span class="convo-preview ${th.unread ? 'unread' : ''}">${last.me ? 'You: ' : ''}${esc(last.text)}</span></span>
      ${th.unread ? '<span class="unread-dot" aria-label="Unread"></span>' : ''}
    </button></li>`;
  }).join('');
  $('msg-empty').hidden = sorted.length > 0;
}

function renderChat(name) {
  const p = byName(name), th = chats.threads[name];
  const sh = worldsFor(p).shared.length;
  $('chat-av').style.background = p.hue;
  $('chat-av').textContent = p.initials;
  $('chat-name').textContent = p.name;
  $('chat-who').dataset.open = p.name;
  $('chat-sub').textContent = sh ? `${sh} shared ${sh === 1 ? 'world' : 'worlds'}` : 'Matched';
  const fromMe = th.msgs.some(m => m.me);
  const bubbles = th.msgs.map(m => `<div class="bubble-row ${m.me ? 'me' : ''}"><div class="bubble ${m.me ? 'me' : 'them'}">${esc(m.text)}</div></div>`).join('');
  const typing = typingNow.has(name) ? '<div class="bubble-row"><div class="bubble them typing"><i></i><i></i><i></i></div></div>' : '';
  const starters = fresh => !fresh ? `<div class="prompts"><p class="label">Start with</p><div class="prompt-row">${STARTERS.map(s => `<button class="prompt" data-prompt="${esc(s)}">${esc(s)}</button>`).join('')}</div></div>` : '';
  $('chat-scroll').innerHTML = `<div class="chat-intro"><span class="av big" style="background:${p.hue}">${p.initials}</span><p>You matched with ${esc(p.name)}. Say hi!</p></div>${bubbles}${typing}${starters(fromMe)}`;
  const sc = $('chat-scroll');
  sc.scrollTop = sc.scrollHeight;
}

function sendMsg(name, text) {
  const th = chats.threads[name]; if (!th || !text) return;
  th.msgs.push({ me: true, text, t: Date.now() });
  th.unread = false;
  saveChats();
  renderChat(name);
  typingNow.add(name);
  setTimeout(() => {
    typingNow.delete(name);
    const reply = REPLIES[th.msgs.filter(m => m.me).length % REPLIES.length];
    th.msgs.push({ me: false, text: reply, t: Date.now() });
    if (openChat === name) th.unread = false; else th.unread = true;
    saveChats();
    if (openChat === name) renderChat(name);
    if (isSplit()) renderMessages();
    renderBadge();
  }, 1100 + Math.random() * 700);
  renderChat(name);
  if (isSplit()) renderMessages();
}

$('chat-form').addEventListener('submit', e => {
  e.preventDefault();
  const input = $('chat-input');
  const text = input.value.trim();
  if (!text || !openChat) return;
  input.value = '';
  sendMsg(openChat, text);
});

function renderBadge() {
  const n = Object.values(chats.threads).filter(t => t.unread).length;
  $('ni-message').innerHTML = icon('message', 20) + (n ? `<span class="nav-badge">${n}</span>` : '');
}

function renderNav() {
  $('ni-compass').innerHTML = icon('compass', 20);
  $('ni-users').innerHTML = icon('users', 20);
  $('ni-user').innerHTML = icon('user', 20);
  renderBadge();
  $('n-discover').classList.toggle('on', tab === 'discover');
  $('n-cohorts').classList.toggle('on', tab === 'cohorts');
  $('n-messages').classList.toggle('on', tab === 'messages');
  $('n-profile').classList.toggle('on', tab === 'profile');
  // The highlight slides to the active tab (across on phones, down the sidebar on desktop).
  $('nav-ind').style.setProperty('--i', ['discover', 'cohorts', 'messages', 'profile'].indexOf(tab));
}

// ---------- Navigation with transitions ----------
// Tabs slide in the direction of travel, chats push in and pop out, and tapping an island in the orbit
// grows it into the page it opens. Uses View Transitions where the browser has them, simple slides otherwise.
const TAB_ORDER = { discover: 0, cohorts: 1, messages: 2, chat: 2.5, profile: 3 };
const scrollMem = {};
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
// Desktop: a sidebar layout, and Messages shows the conversation list and the open chat side by side.
const desktopMQ = window.matchMedia('(min-width: 1000px)');
const isSplit = () => desktopMQ.matches && (view === 'messages' || view === 'chat');
let view = 'cohorts', navTimer = 0;

function show(t, arg, opts = {}) {
  const from = view;
  if (from === t && t !== 'chat') {
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    return;
  }
  const paneSwap = desktopMQ.matches && ['messages', 'chat'].includes(from) && ['messages', 'chat'].includes(t);
  const dir = opts.zoomFrom ? 'zoom'
    : paneSwap ? 'pane'
    : t === 'chat' && from !== 'chat' ? 'push'
    : from === 'chat' && t === 'messages' ? 'pop'
    : TAB_ORDER[t] > TAB_ORDER[from] ? 'fwd' : 'back';
  scrollMem[from] = window.scrollY;
  const apply = () => showNow(t, arg, dir === 'zoom' || t === 'discover' || t === 'chat' ? 0 : scrollMem[t] || 0);
  if (reduceMotion.matches) return apply();

  if (document.startViewTransition) {
    const root = document.documentElement;
    root.dataset.nav = dir;
    const named = [];
    if (opts.zoomFrom) { opts.zoomFrom.style.viewTransitionName = 'zoom'; named.push(opts.zoomFrom); }
    const vt = document.startViewTransition(() => {
      named.forEach(n => { n.style.viewTransitionName = ''; });
      apply();
      const to = opts.zoomTo && opts.zoomTo();
      if (to) { to.style.viewTransitionName = 'zoom'; named.push(to); }
    });
    vt.finished.finally(() => { named.forEach(n => { n.style.viewTransitionName = ''; }); if (root.dataset.nav === dir) delete root.dataset.nav; });
    return;
  }
  // Fallback: slide the new page in.
  apply();
  const v = $(`v-${t}`);
  v.classList.remove('nav-in-fwd', 'nav-in-back', 'nav-in-push', 'nav-in-pop', 'nav-in-zoom', 'nav-in-pane');
  void v.offsetWidth;
  v.classList.add(`nav-in-${dir}`);
  clearTimeout(navTimer);
  navTimer = setTimeout(() => v.classList.remove(`nav-in-${dir}`), 600);
}

function showNow(t, arg, scrollTo = 0) {
  view = t;
  if (typeof closeDetail === 'function') closeDetail(true);
  tab = t === 'chat' ? 'messages' : t;
  // On desktop, Messages always opens a chat beside the list: the one asked for, the one already open, or the latest.
  const split = isSplit();
  let chatName = t === 'chat' ? arg : null;
  if (split && !chatName) {
    const names = Object.keys(chats.threads).filter(byName).sort((a, b) => lastMsg(b).t - lastMsg(a).t);
    chatName = openChat && chats.threads[openChat] ? openChat : names[0] || null;
  }
  document.querySelector('.phone').classList.toggle('split', split);
  $('v-cohorts').hidden = t !== 'cohorts';
  $('v-discover').hidden = t !== 'discover';
  $('v-messages').hidden = !(t === 'messages' || (split && t === 'chat'));
  $('v-chat').hidden = !chatName;
  $('v-profile').hidden = t !== 'profile';
  if (t === 'discover') renderDiscover();
  if (t === 'profile') renderProfile(); else if (typeof unmountProfile === 'function') unmountProfile();
  if (chatName) {
    openChat = chatName;
    chats.threads[chatName].unread = false;
    saveChats();
    renderChat(chatName);
  } else {
    openChat = null;
  }
  if (!$('v-messages').hidden) renderMessages();
  renderNav();
  window.scrollTo(0, scrollTo);
}

document.addEventListener('click', e => {
  const tg = e.target.closest('[data-toggle]'); if (tg) return toggleJoin(tg.dataset.toggle);
  const f = e.target.closest('[data-filter]'); if (f) { const next = f.dataset.filter || null; if (next === filter) return; filter = next; return renderDiscover('swap'); }
  const ch = e.target.closest('[data-chat]'); if (ch) return show('chat', ch.dataset.chat);
  const pr = e.target.closest('[data-prompt]'); if (pr && openChat) return sendMsg(openChat, pr.dataset.prompt);
  if (e.target.closest('[data-reset-deck]')) { chats.seen = []; saveChats(); return renderDiscover('swap'); }
  const op = e.target.closest('[data-open]'); if (op) { const p = byName(op.dataset.open); if (p) openDetail(p); return; }
  const g = e.target.closest('[data-go]'); if (g) return show(g.dataset.go);
});
// Keyboard on Discover: ← passes, → likes (handy on desktop).
document.addEventListener('keydown', e => {
  if (view !== 'discover' || e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey) return;
  if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable]')) return;
  if (typeof sheet !== 'undefined' && sheet) return;
  if (e.key === 'ArrowLeft') { e.preventDefault(); swipe('pass'); }
  if (e.key === 'ArrowRight') { e.preventDefault(); swipe('like'); }
});
// Crossing between phone and desktop widths re-lays out Messages (one pane or two).
desktopMQ.addEventListener('change', () => { if (view === 'messages' || view === 'chat') showNow(view, openChat, window.scrollY); });
$('q').addEventListener('input', e => { query = e.target.value; renderGrid(); });
$('explore').addEventListener('click', () => $('grid').scrollIntoView({ behavior: 'smooth' }));

// Initial build
$('ic-spark').innerHTML = icon('spark', 15) + ' Find your people';
$('ic-search').innerHTML = icon('search', 18);
$('ic-message').innerHTML = icon('message', 15) + ' Messages';
$('chat-back').innerHTML = icon('back', 22);
$('chat-send').innerHTML = icon('send', 20);
$('orb-art').innerHTML = glyph('art', 22);
$('orb-surf').innerHTML = glyph('surf', 22);
const grid = $('grid');
cohorts.forEach(c => grid.appendChild(buildCard(c)));
cohorts.forEach(c => updateCard(c.id));
$('hero-island').innerHTML = islandMarkup('trail', true);
mountIsland($('hero-island').querySelector('.isl-scene'), 'trail').setActive(true);
renderYourWorlds();
renderGrid();
renderNav();
