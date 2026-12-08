// Island artwork helpers plus the Trail and Surf scenes, ported from IslandArt.tsx.
const PALETTES = {
  trail: { surface: '#7e9461', surfaceLight: '#97ab76', rim: '#9b6c4a', rockLight: '#8f6a4c', rockMid: '#76533e', rockDark: '#5b3f30', line: '#4a3328' },
  surf: { surface: '#e8d1a0', surfaceLight: '#f4e3bc', rim: '#d1ab70', rockLight: '#c49a6a', rockMid: '#a97f55', rockDark: '#8a6342', line: '#6f4f33' },
  art: { surface: '#9a6f86', surfaceLight: '#b08aa0', rim: '#d39a72', rockLight: '#8b6679', rockMid: '#725264', rockDark: '#5a3f50', line: '#473241' },
  food: { surface: '#c08c5e', surfaceLight: '#d4a676', rim: '#7e9c62', rockLight: '#94694a', rockMid: '#7b563d', rockDark: '#5f4230', line: '#4e3527' },
  games: { surface: '#5f5890', surfaceLight: '#7169a6', rim: '#75a4a2', rockLight: '#564e80', rockMid: '#463f6a', rockDark: '#352f53', line: '#2a2544' },
  music: { surface: '#335b66', surfaceLight: '#3f6d79', rim: '#d38462', rockLight: '#3b5662', rockMid: '#2e4852', rockDark: '#233940', line: '#1a2c32' },
};
const EDGE = 'stroke="#fffaf0" stroke-opacity="0.5" stroke-width="1" stroke-linejoin="round"';
const ROCK = 'M14 116C14 132 24 142 38 150L52 166L66 170L76 188L90 186L100 206L110 218L120 204L132 192L144 194L154 172L168 168L182 150C196 142 206 132 206 116Z';
const ROCK_LIGHT = 'M14 116C14 132 24 142 38 150L52 166L66 170L76 188L90 186L100 206L110 218L106 170L86 152L52 138Z';
const ROCK_DARK = 'M206 116C206 132 196 142 182 150L168 168L154 172L144 194L132 192L120 204L110 218L118 172L142 154L172 138Z';
const STRATA = 'M40 150Q110 174 180 150M62 170Q110 188 158 170M96 194Q112 200 126 196';
const ROOTS = 'M60 169c-3 6 2 10 -1 16c-1 3 1 5 0 8M160 170c3 7 -2 10 1 17M100 206c-2 5 1 8 -1 12';
const CAST_W = [74, 86, 66];

function pine(x, base, h) {
  const w = h * 0.52;
  const pt = (kx, ky) => `${(x + w * kx).toFixed(1)} ${(base - h * ky).toFixed(1)}`;
  return `M${pt(0, 1)}L${pt(0.3, 0.64)}L${pt(0.17, 0.64)}L${pt(0.42, 0.32)}L${pt(0.26, 0.32)}L${pt(0.5, 0)}L${pt(-0.5, 0)}L${pt(-0.26, 0.32)}L${pt(-0.42, 0.32)}L${pt(-0.17, 0.64)}L${pt(-0.3, 0.64)}Z`;
}
function forest(from, to, step, base, heights) {
  let d = '';
  for (let x = from, i = 0; x <= to; x += step, i++) d += pine(x, base, heights[i % heights.length]);
  return d;
}
function sparkle(x, y, r) {
  const k = r * 0.28;
  return `M${x} ${y - r}Q${x + k} ${y - k} ${x + r} ${y}Q${x + k} ${y + k} ${x} ${y + r}Q${x - k} ${y + k} ${x - r} ${y}Q${x - k} ${y - k} ${x} ${y - r}Z`;
}
function waveLine(y, amp, len) {
  let d = `M-60 ${y}`;
  for (let x = -60; x < 700; x += len) d += `q${len / 4} ${-amp} ${len / 2} 0t${len / 2} 0`;
  return d;
}
function tuft(x, y) { return `M${x} ${y}l-2 -5M${x + 2} ${y}l0 -6M${x + 4} ${y}l2 -5`; }
function star5(cx, cy, outer, inner) {
  let d = '';
  for (let k = 0; k < 10; k++) {
    const r = k % 2 ? inner : outer, a = -Math.PI / 2 + (k * Math.PI) / 5;
    d += `${k ? 'L' : 'M'}${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
  }
  return `${d}Z`;
}
function cloud(x, y, s = 1, op = 0.85) {
  return `<g data-m="cloud"><g transform="translate(${x} ${y}) scale(${s})" fill="#fffdf6" opacity="${op}"><ellipse cx="0" cy="0" rx="26" ry="8"/><circle cx="-9" cy="-5" r="9"/><circle cx="5" cy="-8" r="11"/><circle cx="16" cy="-2" r="7"/></g></g>`;
}
function bird(color) {
  return `<path d="M-7 0Q-3.5 -4.5 0 0Q3.5 -4.5 7 0" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`;
}

const FAR_RANGE = 'M0 172L36 140L64 156L104 112L140 142L178 118L214 150L262 104L300 140L336 116L380 150L424 108L466 146L506 120L548 152L590 116L640 148V244H0Z';
const FAR_SNOW = [[104, 112], [262, 104], [424, 108], [590, 116]].map(([x, y]) => `M${x} ${y}L${x + 8} ${y + 9}L${x + 3} ${y + 7}L${x - 1} ${y + 11}L${x - 5} ${y + 7}L${x - 9} ${y + 10}Z`).join('');
const NEAR_RANGE = 'M0 196L48 158L92 184L146 140L198 182L250 150L300 186L352 146L404 182L456 144L512 180L566 152L640 182V244H0Z';
const TRAIL_PATH = 'M98 137C128 128 86 120 112 111C130 105 98 100 110 94';

const ART = {};

ART.trail = function (u) {
  return {
    roots: true,
    backdrop: `<defs><linearGradient id="${u}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e7c9"/><stop offset="0.55" stop-color="#d6dcb8"/><stop offset="1" stop-color="#b9c8a0"/></linearGradient><radialGradient id="${u}-mist"><stop offset="0" stop-color="#fbfbf1" stop-opacity="0.9"/><stop offset="1" stop-color="#fbfbf1" stop-opacity="0"/></radialGradient></defs>
      <rect width="640" height="244" fill="url(#${u}-sky)"/>
      <circle cx="436" cy="58" r="40" fill="#f8e9b0" opacity="0.4"/><circle cx="436" cy="58" r="23" fill="#f6e3a1"/>
      ${cloud(214, 46, 1)}${cloud(444, 112, 0.6)}
      <path d="${FAR_RANGE}" fill="#aebc9c"/><path d="${FAR_SNOW}" fill="#eff1e3"/><path d="${NEAR_RANGE}" fill="#94a689"/>
      <ellipse data-m="mist" cx="236" cy="172" rx="150" ry="16" fill="url(#${u}-mist)" opacity="0.7"/>
      <ellipse data-m="mist" cx="430" cy="190" rx="160" ry="15" fill="url(#${u}-mist)" opacity="0.6"/>
      <path d="${forest(-10, 650, 26, 246, [38, 50, 42, 56, 44, 34])}" fill="#72896f"/>
      <path d="${forest(3, 650, 34, 248, [26, 34, 30, 38])}" fill="#5b745f"/>
      ${TRAIL_BIRDS.map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><g data-m="bird">${bird('#3f5a4e')}</g></g>`).join('')}`,
    surface: `<path d="${TRAIL_PATH}" fill="none" stroke="#c4a068" stroke-width="6" stroke-linecap="round"/>
      <path d="${TRAIL_PATH}" fill="none" stroke="#e5d09f" stroke-width="2.6" stroke-linecap="round"/>
      <path d="${[tuft(42, 112), tuft(58, 126), tuft(150, 126), tuft(168, 110), tuft(132, 133), tuft(78, 99), tuft(140, 96)].join('')}" fill="none" stroke="#5d7848" stroke-width="1.2" stroke-linecap="round"/>
      <circle cx="56" cy="118" r="1.7" fill="#f2c96b"/><circle cx="63" cy="121" r="1.5" fill="#e9886a"/><circle cx="158" cy="118" r="1.7" fill="#f2c96b"/><circle cx="146" cy="128" r="1.4" fill="#f6f1e2"/><circle cx="72" cy="104" r="1.4" fill="#f6f1e2"/>`,
    layers: [
      `<path d="M66 92L104 36L112 42L124 10L146 48L156 42L180 92Z" fill="#627a6a" ${EDGE}/>
       <path d="M124 10L146 48L156 42L180 92L128 92L132 58Z" fill="#4f6558"/>
       <path d="M124 10L136.5 31.5L131 29L126 35L121 29L116.5 33L120 22Z" fill="#f3f1e6"/>
       <path d="M30 92L70 30L84 46L92 40L124 92Z" fill="#557060" ${EDGE}/>
       <path d="M70 30L84 46L92 40L124 92L80 92L78 58Z" fill="#445c4f"/>
       <path d="M70 30L78.5 40L74.5 38L70.5 43L66.5 38.5L63.8 41Z" fill="#f3f1e6"/>
       <path d="M132 92L166 38L190 92Z" fill="#6d8370" ${EDGE}/>
       <path d="M166 38L190 92L164 92L168 64Z" fill="#59705d"/>
       <path d="M166 38L170.5 48L167.5 46L165 50L162 46.5L159.8 48Z" fill="#f3f1e6"/>
       <path d="M70 31V14" stroke="#4b3b30" stroke-width="1.6" stroke-linecap="round"/>
       <g data-m="flag"><path d="M70.8 14L83 17.5L70.8 21Z" fill="#e2774f"/></g>`,
      `${TRAIL_PINES.map(([x, h, color]) => `<g data-m="pine"><rect x="${x - 1.2}" y="101" width="2.4" height="5" fill="#5b4030"/><path d="${pine(x, 103, h - 3)}" fill="${color}" ${EDGE} stroke-opacity="0.35"/></g>`).join('')}
       <path d="M82 106Q87.5 97 93 106Z" fill="#8c8a78"/><path d="M128 106Q134.5 95 141 106Z" fill="#7f7d6c"/>`,
      `<path d="M72 92L46 122H98Z" fill="#c8703f" ${EDGE}/><path d="M72 92L46 122H72Z" fill="#e48f5c"/><path d="M72 100L65 122H79Z" fill="#7d3f26"/>
       <path d="M72 92V88" stroke="#5b4030" stroke-width="1.4" stroke-linecap="round"/>
       <path d="M72 92L40 122M72 92L104 122" stroke="#6b5546" stroke-width="0.7" opacity="0.5"/>
       <circle data-m="glow" cx="124" cy="112" r="15" fill="#f8cf72" opacity="0"/>
       <path d="M114 121L134 115M114 115L134 121" stroke="#6a4632" stroke-width="3.6" stroke-linecap="round"/>
       <ellipse cx="111" cy="121" rx="3" ry="1.6" fill="#8c8a78"/><ellipse cx="137" cy="121" rx="3" ry="1.6" fill="#8c8a78"/>
       <g data-m="flame"><path d="M124 119C116 113 120 104 124 97C128 104 132 113 124 119Z" fill="#f09a45"/><path d="M124 118C120 114 122 109 124 104C126 109 128 114 124 118Z" fill="#fde28c"/></g>
       <circle data-m="smoke" cx="124" cy="94" r="3.2" fill="#eef0e6" opacity="0"/><circle data-m="smoke" cx="124" cy="94" r="3.2" fill="#eef0e6" opacity="0"/>
       <path d="M162 96V122" stroke="#7a5640" stroke-width="2.6" stroke-linecap="round"/>
       <path d="M150 99H171L176 103L171 107H150Z" fill="#ead6a9" stroke="#7a5640" stroke-width="0.9"/>
       <path d="M154 110H174V116.5H154L149 113.25Z" fill="#dcc28e" stroke="#7a5640" stroke-width="0.9"/>
       <path d="M36 122Q40.5 116 45 122Z" fill="#8c8a78"/><path d="M180 122Q183.5 117 187 122Z" fill="#7f7d6c"/>`,
    ],
  };
};

ART.surf = function (u) {
  return {
    backdrop: `<defs><linearGradient id="${u}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe2dc"/><stop offset="0.6" stop-color="#ece2c3"/><stop offset="1" stop-color="#f5cf9c"/></linearGradient><linearGradient id="${u}-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#86c5c6"/><stop offset="1" stop-color="#5fa6ad"/></linearGradient></defs>
      <rect width="640" height="152" fill="url(#${u}-sky)"/>
      <g transform="translate(420 150)"><g data-m="rays">${Array.from({ length: 12 }, (_, k) => `<path d="M-2.4 -44L2.4 -44L0 -64Z" transform="rotate(${k * 30})" fill="#f9d77f" opacity="0.75"/>`).join('')}</g>
        <circle r="54" fill="#fbdc95" opacity="0.4"/><circle r="36" fill="#f7c35f"/></g>
      ${cloud(222, 34, 0.85)}${cloud(350, 22, 0.6, 0.75)}
      <rect y="150" width="640" height="94" fill="url(#${u}-sea)"/>
      ${SURF_SEA.map(([y, amp, len, op]) => `<path data-m="sea" d="${waveLine(y, amp, len)}" fill="none" stroke="#eaf7f3" stroke-width="1.5" stroke-linecap="round" opacity="${op}"/>`).join('')}
      ${SURF_SHIMMER.map(([y, w]) => `<path data-m="shimmer" d="M${420 - w / 2} ${y}H${420 + w / 2}" stroke="#fbe3a6" stroke-width="2" stroke-linecap="round" opacity="0.6"/>`).join('')}
      ${SURF_GULLS.map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><g data-m="bird">${bird('#4e7477')}</g></g>`).join('')}`,
    surface: `<path d="M38 108q8 -3 16 0M52 124q8 -3 16 0M84 131q8 -3 16 0M168 104q8 -3 16 0M172 122q8 -3 16 0" fill="none" stroke="#d3b47b" stroke-width="1.1" stroke-linecap="round" opacity="0.8"/>
      <ellipse cx="150" cy="117" rx="20" ry="6.5" fill="#7cc4c4"/><ellipse cx="146" cy="115.5" rx="9" ry="2" fill="#c3ebe5" opacity="0.85"/>
      <path d="${star5(66, 116, 4.6, 2)}" fill="#e98a64"/>
      <path d="M100 120a3 3 0 0 1 6 0zM118 98a2.4 2.4 0 0 1 4.8 0z" fill="#f6efe2"/>`,
    layers: [
      `<g data-m="swell"><path d="M30 92C54 92 74 36 112 30C146 24 166 62 190 92Z" fill="#8fd0cb" ${EDGE}/>
        <path d="M62 66c6 -2 10 -2 14 0M140 46c5 1 9 3 12 6" fill="none" stroke="#f7fcf9" stroke-width="1.4" stroke-linecap="round" opacity="0.8"/>
        <g data-m="curl"><path d="M92 44C96 30 114 24 124 32C132 39 126 49 116 48C109 47 108 40 114 38" fill="none" stroke="#f7fcf9" stroke-width="3.4" stroke-linecap="round"/></g></g>
       <g data-m="swell2"><path d="M40 92C60 92 80 62 104 60C128 58 142 76 162 92Z" fill="#5aa9b0" ${EDGE}/>
        <path d="M86 68C90 60 100 58 106 62C111 66 107 72 101 71" fill="none" stroke="#f7fcf9" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="78" cy="72" r="1.6" fill="#f7fcf9"/><circle cx="122" cy="63" r="1.4" fill="#f7fcf9"/><circle cx="134" cy="69" r="1.2" fill="#f7fcf9"/></g>`,
      `<path d="M178 106C176 88 172 66 166 48" fill="none" stroke="#8a6440" stroke-width="4.5" stroke-linecap="round"/>
       <path d="M176.6 97l-4 -1M175 86l-4 -1M172.6 74l-4 -1M169.8 62l-4 -1" stroke="#6e4f32" stroke-width="1" stroke-linecap="round"/>
       <g data-m="fronds"><path d="M166 48C156 40 146 40 138 46C148 44 157 46 166 50Z" fill="#5c8d56"/><path d="M166 48C160 36 150 32 142 34C152 38 159 42 165 50Z" fill="#4c7a49"/><path d="M166 48C170 36 180 32 190 36C180 38 172 42 167 50Z" fill="#5c8d56"/><path d="M166 48C176 42 188 44 194 52C184 48 175 48 167 50Z" fill="#4c7a49"/><path d="M166 48C162 52 156 58 154 66C160 60 164 56 167 50Z" fill="#6a9b5f"/><circle cx="163" cy="51" r="2.6" fill="#7a5232"/><circle cx="168.4" cy="52" r="2.4" fill="#6b4729"/></g>
       <g data-m="plume"><path d="M92 106C96 98 101 90 108 85C115 90 119 98 123 106Z" fill="#c6ebe6"/><path d="M100 106C103 99 106 94 108 91C111 95 113 100 116 106Z" fill="#8fd0cb"/></g>
       <g data-m="rider"><path d="M88 87C96 81 122 79 132 83C124 88 98 91 88 87Z" fill="#f2a760"/><path d="M94 86.4C104 83.6 118 82.6 126 83.6" fill="none" stroke="#fbe2c2" stroke-width="1.1"/>
        <g fill="none" stroke="#2f4a4e" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M103 83L108 72L114 83"/><path d="M108 72L110 60"/><path d="M98 64L110 62L122 58"/></g><circle cx="111" cy="54.5" r="4.4" fill="#2f4a4e"/></g>`,
      `<defs><clipPath id="${u}-umbrella"><path d="M124 92C128 72 160 66 172 82Z"/></clipPath></defs>
       <path d="M52 122C45 110 45 84 54 70C63 84 63 110 56 122Z" fill="#f6c36b" ${EDGE}/>
       <path d="M54 74C57 88 57 108 54.6 120" fill="none" stroke="#e9775a" stroke-width="2.2"/>
       <path d="M150 122L145 84" stroke="#6f5a48" stroke-width="2" stroke-linecap="round"/>
       <path d="M124 92C128 72 160 66 172 82Z" fill="#e9775a" ${EDGE}/>
       <g clip-path="url(#${u}-umbrella)" fill="#fbeee0"><path d="M136 96L142 96L152 60L146 60Z"/><path d="M154 96L160 96L166 60L160 60Z"/></g>
       <circle cx="98" cy="117" r="5" fill="#fbeee0"/><path d="M98 112A5 5 0 0 1 103 117H98Z" fill="#e9775a"/><path d="M98 122A5 5 0 0 1 93 117H98Z" fill="#5aa9b0"/>`,
    ],
  };
};
