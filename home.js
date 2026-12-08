// Cohab home island.
// A single island, the same size as every cohort island, drawn with the same three pop-up layers. With no
// worlds joined it's your cottage island; each world you join takes over one spot on it with that world's own
// animated element (the trail's mountains, the surf break, the studio easel, the market counter, the arcade,
// the record crate and guitar), so the island fills in as one scene and never changes size. Ground patches,
// rock strata and the sky beside it take on the combination of worlds you hold.

const HOME_P = { surface: '#a9b98a', surfaceLight: '#c5d2a8', rim: '#8c7458', rockLight: '#9a7d61', rockMid: '#7f644c', rockDark: '#634d3b', line: '#4b3a2d' };
PALETTES.home = HOME_P;
let HOME_HUE = '#5A8E98';
let HOME_IDS = [];      // worlds shown on the home island right now
let HOME_ADDED = null;  // the world that just joined, so its piece can sprout

// ---------- Your home's own pieces (island coordinates, same style as the cohort art) ----------
const HP_OAK = () => `<rect x="54" y="60" width="7" height="32" rx="2" fill="#6b4c37"/><path d="M57 70L46 60M58 66L70 58" stroke="#6b4c37" stroke-width="3" stroke-linecap="round"/>
  <g data-m="home:tree"><circle cx="58" cy="44" r="19" fill="#5e7f49" ${EDGE} stroke-opacity="0.35"/><circle cx="42" cy="54" r="12" fill="#6f9157"/><circle cx="74" cy="52" r="13" fill="#5a7a46"/>
    <circle cx="56" cy="34" r="12" fill="#7a9c60"/><circle cx="50" cy="40" r="5" fill="#8fb173" opacity=".8"/><circle cx="66" cy="47" r="1.6" fill="#e8705a"/><circle cx="47" cy="52" r="1.6" fill="#e8705a"/></g>
  <g data-m="home:swing"><path d="M67 59V80M77 58V80" stroke="#8a6a48" stroke-width=".9"/><rect x="65" y="79" width="14" height="3" rx="1" fill="#a7744b"/></g>`;
const HP_GREENHOUSE = () => `<path d="M140 92V72L160 58L180 72V92Z" fill="#d6eee8" opacity=".9"/><path d="M160 58L180 72V92H160Z" fill="#bfe0d8" opacity=".9"/>
  <path d="M140 72L160 58L180 72M150 65V92M160 58V92M170 65V92M140 82H180" fill="none" stroke="#7f9a7a" stroke-width="1"/>
  <circle cx="146" cy="88" r="3.4" fill="#6f9157"/><circle cx="154" cy="87" r="4" fill="#5e7f49"/><circle cx="166" cy="88" r="3.6" fill="#7a9c60"/><circle cx="174" cy="88" r="3" fill="#6f9157"/><circle cx="165" cy="85" r="1.2" fill="#e8705a"/>
  <path d="M140 92V72L160 58L180 72V92Z" fill="none" stroke="#7f9a7a" stroke-width="1.2"/>`;
const HP_COTTAGE = h => `<rect x="86" y="76" width="48" height="30" rx="1.5" fill="#fbf3e2" ${EDGE}/><rect x="86" y="76" width="16" height="30" fill="#efe2c8"/>
  <path d="M80 79L110 52L140 79Z" fill="${h}" ${EDGE}/><path d="M110 52L140 79H110Z" fill="#000" opacity=".16"/><path d="M84 79h52" stroke="#000" stroke-opacity=".12" stroke-width="2"/>
  <rect x="123" y="55" width="8" height="15" fill="#8c7458"/><rect x="122" y="54" width="10" height="3" fill="#6b5847"/>
  <rect x="103" y="88" width="14" height="18" rx="7" fill="${h}"/><rect x="103" y="88" width="14" height="18" rx="7" fill="#000" opacity=".18"/><circle cx="114" cy="98" r="1" fill="#f2c94c"/>
  <rect data-m="home:window" x="91" y="84" width="9" height="9" rx="1" fill="#ffd98a"/><rect data-m="home:window" x="121" y="84" width="9" height="9" rx="1" fill="#ffd98a"/>
  <path d="M95.5 84V93M91 88.5H100M125.5 84V93M121 88.5H130" stroke="#fbf3e2" stroke-width="1"/>
  <rect x="90" y="93" width="11" height="3" fill="#8a5d3c"/><rect x="120" y="93" width="11" height="3" fill="#8a5d3c"/>
  ${[92, 95, 98, 122, 125, 128].map((x, i) => `<circle cx="${x}" cy="92.5" r="1.4" fill="${['#e8705a', '#f2c94c', '#c76a8a'][i % 3]}"/>`).join('')}
  <circle data-m="home:smoke" cx="127" cy="51" r="3" fill="#f4f1e8" opacity="0"/><circle data-m="home:smoke" cx="127" cy="51" r="3" fill="#f4f1e8" opacity="0"/><circle data-m="home:smoke" cx="127" cy="51" r="3" fill="#f4f1e8" opacity="0"/>
  <path d="M110 52V43" stroke="#5b4636" stroke-width="1.2"/><g data-m="home:vane"><path d="M104 43H116M116 43l-3 -2v4Z" stroke="#5b4636" stroke-width="1" fill="#5b4636"/><path d="M104 43l-2 -2.5h3Z" fill="${h}"/></g>`;
const HP_FENCE = (x0, n) => Array.from({ length: n }, (_, i) => `<path d="M${x0 + i * 6} 106V96l1.5 -2l1.5 2V106Z" fill="#f6efe0"/>`).join('') + `<path d="M${x0 - 2} 99H${x0 + n * 6}M${x0 - 2} 103H${x0 + n * 6}" stroke="#e4d9c4" stroke-width="1.2"/>`;
const HP_BUSHES = () => `<circle cx="78" cy="118" r="7" fill="#5e7f49"/><circle cx="84" cy="120" r="6" fill="#6f9157"/><circle cx="73" cy="121" r="5" fill="#6f9157"/>
  ${[[76, 115, '#e8705a'], [82, 117, '#f2c94c'], [86, 121, '#c76a8a'], [72, 119, '#f6f1e2']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="${c}"/>`).join('')}`;
const HP_SHRUB = () => `<circle cx="140" cy="119" r="6.5" fill="#5e7f49"/><circle cx="146" cy="121" r="5" fill="#7a9c60"/>
  ${[[138, 116, '#c76a8a'], [143, 118, '#f6f1e2'], [147, 121, '#e8705a']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="${c}"/>`).join('')}`;
const HP_MAILBOX = h => `<rect x="45" y="106" width="3" height="16" fill="#7a5640"/><path d="M40 100h13a3 3 0 0 1 3 3v5H40Z" fill="${h}"/><path d="M40 108v-5a3 3 0 0 1 3 -3" fill="none" stroke="#000" stroke-opacity=".2"/>
  <g data-m="home:mailflag"><path d="M53 104V96h5v3h-3V104Z" fill="#e8705a"/></g>`;
const HP_LANTERN = () => `<rect x="167" y="96" width="2.6" height="26" fill="#46555a"/><path d="M163 96h10l-2 -8h-6Z" fill="#46555a"/><rect x="165" y="89" width="6" height="7" fill="#ffd98a"/>
  <circle data-m="home:lamp" cx="168" cy="92" r="12" fill="#ffe3a0" opacity="0"/>`;
const HP_CAN = () => `<path d="M94 122h9l1 -6h-11Z" fill="#7aa3a8"/><path d="M104 117l4 -3" stroke="#7aa3a8" stroke-width="1.6" stroke-linecap="round"/>
  <circle cx="114" cy="120" r="3.2" fill="#6f9157"/><circle cx="114" cy="117.5" r="1.4" fill="#f2c94c"/><circle cx="120" cy="121" r="2.6" fill="#7a9c60"/><circle cx="120" cy="119" r="1.2" fill="#e8705a"/>`;

// ---------- Where each world sits on the home island ----------
// Each world owns one spot. When it's joined, a real element from that world's own island art is lifted in
// (src: [cohort layer, element indices | 'all']), scaled about its base (anchor) onto the spot (to) in the
// given home layer (0 back, 1 middle, 2 front). When it isn't, one of your home's own pieces fills the spot.
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const HOME_SLOTS = {
  // Back row: a skyline across the whole island, one world's backdrop on each half.
  trail: { layer: 0, src: [[0, 'all']], anchor: [110, 92], to: [60, 92], s: 0.55, patch: [44, 9],
    filler: { art: () => HP_OAK(), anchor: [58, 92], s: 1.05 } },
  surf: { layer: 0, src: [[0, 'all'], [1, [3, 4]]], anchor: [110, 92], to: [160, 92], s: 0.52, patch: [42, 9],
    filler: { art: () => HP_GREENHOUSE(), anchor: [160, 92], s: 1.05 } },
  // Middle row: flanking the cottage.
  art: { layer: 1, src: [[1, [0, 3, 4, 5, 6, 7]]], anchor: [88, 106], to: [34, 106], s: 0.62, patch: [22, 6],
    filler: { art: () => HP_FENCE(64, 4), anchor: [75, 106], s: 1.1 } },
  games: { layer: 1, src: [[0, 'all']], anchor: [110, 92], to: [178, 106], s: 0.42, patch: [26, 6],
    filler: { art: () => HP_LANTERN(), anchor: [168, 122], s: 1.15 } },
  // Front row: short props.
  food: { layer: 2, src: [[1, range(0, 17)]], anchor: [110, 106], to: [104, 122], s: 0.4, patch: [32, 7],
    filler: { art: () => HP_CAN(), anchor: [106, 122], s: 1.2 } },
  music: { layer: 2, src: [[2, 'all']], anchor: [106, 122], to: [160, 122], s: 0.45, patch: [28, 7],
    filler: { art: h => HP_MAILBOX(h), anchor: [48, 122], s: 1.15 } },
};
// The trail also lights a campfire at the front left; otherwise that spot is a flower bed.
const HOME_FRONT_LEFT = { layer: 2, src: [[2, range(5, 11)]], anchor: [124, 121], to: [58, 122], s: 0.72,
  filler: { art: () => HP_BUSHES(), anchor: [79, 122], s: 1.05 } };

// Lift elements out of a cohort's layer art, renaming their animation hooks so that world's own scene can drive them.
let pickSvg = null;
function pickElements(id, srcs, u) {
  if (!pickSvg) { pickSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); pickSvg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden'; document.body.appendChild(pickSvg); }
  const art = ART[id](u);
  return srcs.map(([layer, which]) => {
    pickSvg.innerHTML = art.layers[layer];
    const kids = [...pickSvg.children];
    const chosen = which === 'all' ? kids : kids.filter((k, i) => which.includes(i) || k.tagName === 'defs');
    chosen.forEach(k => [k, ...k.querySelectorAll('[data-m]')].forEach(n => { const m = n.getAttribute('data-m'); if (m) n.setAttribute('data-m', `${id}:${m}`); }));
    return chosen.map(k => k.outerHTML).join('');
  }).join('');
}

const place = (body, anchor, to, s, cls = '') => `<g transform="translate(${to[0]} ${to[1]}) scale(${s}) translate(${-anchor[0]} ${-anchor[1]})"><g class="piece${cls}" style="transform-origin:${anchor[0]}px ${anchor[1]}px">${body}</g></g>`;

ART.home = function (u) {
  const h = HOME_HUE, ids = HOME_IDS, layers = ['', '', ''];
  // Your cottage always stands in the middle, in front of the skyline.
  layers[1] += place(HP_COTTAGE(h), [110, 106], [110, 106], 0.8);
  Object.entries(HOME_SLOTS).forEach(([id, sl]) => {
    const joined = ids.includes(id), isNew = joined && id === HOME_ADDED;
    layers[sl.layer] += joined
      ? place(pickElements(id, sl.src, `${u}${id}`), sl.anchor, sl.to, sl.s, isNew ? ' piece-new' : '')
      : place(sl.filler.art(h), sl.filler.anchor, sl.to, sl.filler.s);
  });
  const fl = HOME_FRONT_LEFT, trail = ids.includes('trail');
  layers[fl.layer] += trail ? place(pickElements('trail', fl.src, `${u}fire`), fl.anchor, fl.to, fl.s, HOME_ADDED === 'trail' ? ' piece-new' : '')
    : place(fl.filler.art(h), fl.filler.anchor, fl.to, fl.filler.s);

  // Ground: each joined world colours its own patch; the rock below is banded with their strata.
  const groundY = [90, 104, 120];
  const hexs = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const blend = (a, b, t) => `rgb(${hexs(a).map((v, i) => Math.round(v + (hexs(b)[i] - v) * t)).join(',')})`;
  const patches = ids.map(id => {
    const sl = HOME_SLOTS[id], P0 = PALETTES[id];
    // Darker grounds (the studio, arcade and stage floors) are blended toward the meadow so they read as ground, not holes.
    const dark = ['art', 'games', 'music'].includes(id);
    const q = { surface: blend(P0.surface, HOME_P.surface, dark ? 0.5 : 0.2), surfaceLight: blend(P0.surfaceLight, HOME_P.surfaceLight, dark ? 0.55 : 0.2) };
    return `<ellipse cx="${sl.to[0]}" cy="${groundY[sl.layer]}" rx="${sl.patch[0]}" ry="${sl.patch[1]}" fill="${q.surface}" opacity=".95"/><ellipse cx="${sl.to[0] - 3}" cy="${groundY[sl.layer] - 1.5}" rx="${sl.patch[0] * 0.66}" ry="${sl.patch[1] * 0.55}" fill="${q.surfaceLight}" opacity=".5"/>`;
  }).join('');
  const strata = ids.map((id, i) => `<path d="${STRATA}" fill="none" stroke="${PALETTES[id].rockMid}" stroke-width="1.6" stroke-linecap="round" opacity=".42" transform="translate(0 ${-4 + i * 4})" style="transform-origin:110px 160px"/>`).join('');
  return {
    roots: true,
    surface: `<g clip-path="url(#${u}-top)">${patches}</g>
      <path d="M110 106C109 114 112 122 110 136" fill="none" stroke="#d6c39b" stroke-width="6" stroke-linecap="round" opacity=".9"/>
      ${[112, 119, 126, 133].map((y, i) => `<ellipse cx="${110 + (i % 2 ? 1.5 : -1)}" cy="${y}" rx="3.6" ry="1.7" fill="#e8dcc0"/>`).join('')}
      <path d="${[tuft(30, 110), tuft(70, 132), tuft(150, 132), tuft(190, 110), tuft(126, 136), tuft(88, 98)].join('')}" fill="none" stroke="#6d8a55" stroke-width="1.2" stroke-linecap="round"/>
      ${[[82, 126, '#e8705a'], [138, 128, '#f2c94c'], [96, 134, '#f6f1e2'], [128, 112, '#c76a8a']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="1.5" fill="${c}"/>`).join('')}
      <clipPath id="${u}-rock"><path d="${ROCK}"/></clipPath><g clip-path="url(#${u}-rock)">${strata}</g>`,
    layers,
  };
};

// The home scene runs your home's own touches, then lets each joined world animate the elements it lent.
SCENES.home = function (f, emit) {
  const { t, e } = f;
  islandBase(f, emit);
  HOME_IDS.forEach(id => SCENES[id](f, (name, pose, i) => emit(`${id}:${name}`, pose, i)));
  emit('home:tree', { kx: e * 2.2 * sin(1.1 * t), ox: 58, oy: 62 });
  emit('home:swing', { r: e * 9 * sin(1.6 * t), ox: 72, oy: 59 });
  emit('home:vane', { r: e * 14 * sin(0.7 * t), ox: 110, oy: 43 });
  emit('home:mailflag', { r: e * 6 * sin(2.2 * t), ox: 53, oy: 104 });
  for (let i = 0; i < 2; i++) emit('home:window', { o: 0.8 + 0.2 * e * sin(3.1 * t + i * 2) }, i);
  emit('home:lamp', { o: e * (0.3 + 0.08 * sin(5 * t)) });
  for (let i = 0; i < 3; i++) {
    const p = frac(0.35 * t + i / 3), s = 1 + 1.1 * p;
    emit('home:smoke', { tx: 5 * sin(TAU * p + i), ty: -26 * p, sx: s, sy: s, ox: 127, oy: 51, o: e * 0.6 * bump(p) }, i);
  }
};

function homeIsland(ids, hue = '#5A8E98', added = null) {
  HOME_HUE = hue;
  HOME_IDS = ORDER.filter(id => ids.includes(id));
  HOME_ADDED = added;
  return islandMarkup('home', true);
}

const PAIRS = {
  'art+food': { bridge: 'arch', deco: 'bunting', drop: 'vines', sky: 'balloon', colors: ['#c76a8a', '#f29a3e', '#fbefdc'] },
  'art+games': { bridge: 'pixel', deco: 'none', drop: 'ladder', sky: 'planes', colors: ['#7fe0d4', '#c76a8a', '#f2c94c'] },
  'art+music': { bridge: 'rope', deco: 'lights', drop: 'lanterns', sky: 'aurora' },
  'art+surf': { bridge: 'boardwalk', deco: 'bunting', drop: 'waterfall', sky: 'kite', colors: ['#c76a8a', '#5fb1c0', '#fbefdc'] },
  'art+trail': { bridge: 'rope', deco: 'none', drop: 'vines', sky: 'birds' },
  'food+games': { bridge: 'boardwalk', deco: 'lights', drop: 'ladder', sky: 'blimp' },
  'food+music': { bridge: 'arch', deco: 'lights', drop: 'lanterns', sky: 'lanterns' },
  'food+surf': { bridge: 'boardwalk', deco: 'bunting', drop: 'waterfall', sky: 'gulls', colors: ['#df6b55', '#f6c36b', '#fbefdc'] },
  'food+trail': { bridge: 'rope', deco: 'bunting', drop: 'vines', sky: 'balloon', colors: ['#7d9c6a', '#df6b55', '#fbefdc'] },
  'games+music': { bridge: 'neon', deco: 'lights', drop: 'zipline', sky: 'notes', colors: ['#7fe0d4', '#c79bf2'] },
  'games+surf': { bridge: 'boardwalk', deco: 'none', drop: 'zipline', sky: 'kite', colors: ['#7169a6', '#7fe0d4'] },
  'games+trail': { bridge: 'rope', deco: 'none', drop: 'ladder', sky: 'comet' },
  'music+surf': { bridge: 'boardwalk', deco: 'bunting', drop: 'waterfall', sky: 'moon', colors: ['#5fb1c0', '#d38462', '#fbefdc'] },
  'music+trail': { bridge: 'rope', deco: 'lights', drop: 'lanterns', sky: 'stars' },
  'surf+trail': { bridge: 'arch', deco: 'none', drop: 'waterfall', sky: 'gulls' },
};
const SOLO_SKY = { trail: 'birds', surf: 'gulls', art: 'planes', food: 'balloon', games: 'comet', music: 'notes' };
const ORDER = ['trail', 'surf', 'art', 'food', 'games', 'music'];

const SKY = {
  balloon: c => `<g class="sky-bob"><path d="M0 -20c-12 0 -16 9 -15 16c1 8 9 13 15 19c6 -6 14 -11 15 -19c1 -7 -3 -16 -15 -16Z" fill="${c[0]}"/>
      <path d="M0 -20c-5 0 -6 9 -6 16c0 8 3 13 6 19c3 -6 6 -11 6 -19c0 -7 -1 -16 -6 -16Z" fill="${c[2]}"/><path d="M0 -20c-1.5 0 -2.2 9 -2.2 16s1.2 13 2.2 19c1 -6 2.2 -11 2.2 -19S1.5 -20 0 -20Z" fill="${c[1]}"/>
      <path d="M-4.5 14l1.5 7M4.5 14l-1.5 7" stroke="#8a6a48" stroke-width=".8"/><rect x="-3.6" y="21" width="7.2" height="5.6" rx="1.2" fill="#a7744b"/><path d="M-3.6 23h7.2" stroke="#8a5d3c" stroke-width=".7"/></g>`,
  kite: c => `<g class="sky-bob"><path d="M0 -16L11 0L0 12L-11 0Z" fill="${c[0]}"/><path d="M0 -16L11 0H-11Z" fill="${c[1]}"/><path d="M0 -16V12M-11 0H11" stroke="#fff" stroke-width=".8" opacity=".7"/>
      <path class="sky-tail" d="M0 12c5 6 -5 10 0 16c5 6 -5 10 0 16" fill="none" stroke="#8a6a48" stroke-width="1"/><path d="M-2.5 20l5 2.5M-2.5 32l5 2.5" stroke="${c[0]}" stroke-width="2"/></g>`,
  birds: () => `<g class="sky-drift" fill="none" stroke="#4d5c57" stroke-width="1.3" stroke-linecap="round"><path d="M-16 0q4 -4 8 0q4 -4 8 0"/><path d="M4 -9q3 -3 6 0q3 -3 6 0"/><path d="M-6 -18q2.5 -2.5 5 0q2.5 -2.5 5 0"/></g>`,
  gulls: () => `<g class="sky-drift" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M-16 0q4 -5 8 0q4 -5 8 0"/><path d="M5 -11q3 -4 6 0q3 -4 6 0"/></g>`,
  planes: () => `<g class="sky-drift"><path d="M-13 5L11 -5L-3 11Z" fill="#fff8ea"/><path d="M-13 5L11 -5L-5 5Z" fill="#e7dcc7"/><path d="M-16 8c-8 3 -13 0 -19 4" fill="none" stroke="#8b9a94" stroke-width=".9" stroke-dasharray="2.4 2.4"/></g>`,
  notes: () => `<g class="sky-notes"><path d="M-10 3v-12l7 -2v12" fill="none" stroke="#d38462" stroke-width="1.3"/><ellipse cx="-11.5" cy="3" rx="2.4" ry="1.7" fill="#d38462"/><ellipse cx="-4.5" cy="1" rx="2.4" ry="1.7" fill="#d38462"/><path d="M8 -8v-10q4 1 4 5" fill="none" stroke="#426b78" stroke-width="1.3"/><ellipse cx="6.5" cy="-8" rx="2.4" ry="1.7" fill="#426b78"/></g>`,
  lanterns: () => [[-14, 3, 0], [2, -9, 0.8], [15, 5, 1.6]].map(([x, y, d]) => `<g class="sky-lantern" style="animation-delay:${d}s"><rect x="${x - 4}" y="${y - 5}" width="8" height="11" rx="3" fill="#f29a3e"/><rect x="${x - 2.6}" y="${y - 3.4}" width="5.2" height="7.6" rx="2" fill="#ffd98a"/><circle cx="${x}" cy="${y}" r="9" fill="#ffe3a0" opacity=".22"/></g>`).join(''),
  blimp: () => `<g class="sky-drift"><ellipse cx="0" cy="0" rx="20" ry="8" fill="#e8a35a"/><ellipse cx="0" cy="-2.5" rx="17" ry="4" fill="#f3bb78"/><path d="M17 0l8 -7v14Z" fill="#df6b55"/><rect x="-5" y="7" width="10" height="4" rx="1.5" fill="#5f5890"/><path d="M-21 0h-14" stroke="#df6b55" stroke-width="1"/><path d="M-35 -5h-16l3 5l-3 5h16Z" fill="#fbefdc"/><circle cx="-43" cy="0" r="1.8" fill="#df6b55"/></g>`,
  comet: () => `<g class="sky-comet"><path d="M-24 10L8 -5" stroke="url(#hc-comet)" stroke-width="4" stroke-linecap="round"/><circle cx="8" cy="-5" r="3.4" fill="#fff6cf"/><circle cx="8" cy="-5" r="7" fill="#fff6cf" opacity=".25"/></g>`,
  moon: () => `<g class="sky-moon"><circle cx="0" cy="0" r="12" fill="#fbf1cf"/><circle cx="5" cy="-4" r="11" fill="#e8ede3"/><circle cx="-4" cy="4" r="1.6" fill="#efe2b8"/><circle cx="-7" cy="-2" r="1" fill="#efe2b8"/></g>`,
  stars: () => `<g class="sky-stars" stroke="#7d958a" stroke-width=".7"><path d="M-20 6L-7 -8L7 -3L20 -14" fill="none" stroke-dasharray="1.6 2.2"/><g fill="#fff6cf" stroke="none"><circle cx="-20" cy="6" r="2"/><circle cx="-7" cy="-8" r="2.6"/><circle cx="7" cy="-3" r="1.8"/><circle cx="20" cy="-14" r="2.3"/></g></g>`,
};

// Sky beside the island: one piece for each pair of worlds you hold (up to three), so every combination looks different.
function homeSkyPieces(ids) {
  const joined = ORDER.filter(id => ids.includes(id));
  const pairs = [];
  for (let i = 0; i < joined.length; i++) for (let j = i + 1; j < joined.length; j++) pairs.push(PAIRS[[joined[i], joined[j]].sort().join('+')]);
  let types = joined.length === 1 ? [SOLO_SKY[joined[0]]] : [];
  pairs.forEach(pr => { const t = pr.sky === 'aurora' ? 'stars' : pr.sky; if (!types.includes(t) && types.length < 3) types.push(t); });
  const colorsFor = t => (pairs.find(pr => pr.sky === t && pr.colors) || {}).colors || ['#e8705a', '#5fb1c0', '#fbefdc'];
  return types.map(t => ({ type: t, svg: SKY[t](colorsFor(t)) }));
}
