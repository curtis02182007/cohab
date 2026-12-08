// Co-op Club and Side B Society artwork, ported from IslandArt.tsx.
function satellite(accent) {
  return `<path d="M-7 0H7" stroke="#3b3762" stroke-width="1.2"/>
    <rect x="-16" y="-3.6" width="9" height="7.2" rx="1" fill="#7fb1ad" stroke="#3b3762" stroke-width="1"/>
    <rect x="7" y="-3.6" width="9" height="7.2" rx="1" fill="#7fb1ad" stroke="#3b3762" stroke-width="1"/>
    <path d="M-13 -3.6V3.6M-10 -3.6V3.6M10 -3.6V3.6M13 -3.6V3.6" stroke="#3b3762" stroke-width="0.6"/>
    <rect x="-5" y="-5" width="10" height="10" rx="2" fill="#e4dff3" stroke="#3b3762" stroke-width="1"/>
    <path d="M0 -5V-9" stroke="#e4dff3" stroke-width="1"/>
    <circle cy="-10.2" r="1.5" fill="none" stroke="#e4dff3" stroke-width="0.9"/>
    <circle data-m="satlight" r="1.8" fill="${accent}"/>`;
}
function arcade(x, body, accent, screen, u, index) {
  const screenArt = index === 0
    ? `<rect x="${x + 10.5}" y="42.5" width="25" height="2" fill="#4f8f86"/><rect x="${x + 27}" y="34.5" width="3" height="3" fill="#f2c66d"/>
       <g data-m="sprite"><rect x="${x + 20.5}" y="37.5" width="5" height="5" fill="#3b3762"/><rect x="${x + 21.5}" y="38.8" width="1.1" height="1.1" fill="#e9fff8"/><rect x="${x + 23.5}" y="38.8" width="1.1" height="1.1" fill="#e9fff8"/></g>`
    : `<path d="M${x + 23} 33V44" stroke="#3b3762" stroke-width="0.8" stroke-dasharray="1.5 1.5"/>
       <rect data-m="paddle" x="${x + 12}" y="35.5" width="1.6" height="5" fill="#3b3762"/>
       <rect data-m="paddle" x="${x + 32.4}" y="36.5" width="1.6" height="5" fill="#3b3762"/>
       <rect data-m="sprite" x="${x + 22}" y="37.5" width="2.2" height="2.2" fill="#ef8b72"/>`;
  return `<path d="M${x} 92V54L${x + 4} 48V24Q${x + 4} 17 ${x + 11} 17H${x + 35}Q${x + 42} 17 ${x + 42} 24V48L${x + 46} 54V92Z" fill="${body}" ${EDGE}/>
    <rect x="${x + 8}" y="20" width="30" height="7" rx="1.5" fill="${accent}"/>
    <rect data-m="marquee" x="${x + 8}" y="20" width="30" height="7" rx="1.5" fill="#fffbe8" opacity="0"/>
    <rect x="${x + 8}" y="30" width="30" height="17" rx="2" fill="#1d1a36"/>
    <defs><clipPath id="${u}-screen${index}"><rect x="${x + 10.5}" y="32.5" width="25" height="12"/></clipPath></defs>
    <g clip-path="url(#${u}-screen${index})"><rect x="${x + 10.5}" y="32.5" width="25" height="12" fill="${screen}"/>${screenArt}</g>
    <path d="M${x + 4} 48H${x + 42}L${x + 46} 54H${x}Z" fill="#2b2645"/>
    <ellipse cx="${x + 14}" cy="52" rx="3" ry="1.2" fill="#15132a"/>
    <g data-m="stick"><path d="M${x + 14} 52V45.5" stroke="#15132a" stroke-width="1.8" stroke-linecap="round"/><circle cx="${x + 14}" cy="44.6" r="2.4" fill="${accent}"/></g>
    <circle cx="${x + 28}" cy="51.4" r="1.8" fill="#f2c66d"/><circle cx="${x + 33.5}" cy="51" r="1.8" fill="#ef8b72"/>
    <path d="M${x} 84L${x + 46} 70V76L${x} 90Z" fill="${accent}" opacity="0.45"/>
    <rect x="${x + 17}" y="64" width="12" height="13" rx="1" fill="#2b2645"/>
    <rect x="${x + 20.5}" y="67" width="1.2" height="4" fill="#f2c66d"/><rect x="${x + 24.5}" y="67" width="1.2" height="4" fill="#f2c66d"/>`;
}
function player(p, body, head, hat) {
  return `<path d="M${p - 10} 92Q${p - 10} 80 ${p} 80Q${p + 10} 80 ${p + 10} 92Z" fill="${body}"/>` + head;
}

ART.games = function (u) {
  const orbitPath = (o, sweep) => `M${o.cx - o.rx} ${o.cy}A${o.rx} ${o.ry} 0 0 ${sweep} ${o.cx + o.rx} ${o.cy}`;
  const sat = (k, i) => `<g data-m="${k}">${satellite(i ? '#ef8b72' : '#f2c66d')}</g>`;
  return {
    backdrop: `<defs><linearGradient id="${u}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#29264f"/><stop offset="1" stop-color="#5e5592"/></linearGradient><radialGradient id="${u}-glow"><stop offset="0" stop-color="#a69bdd" stop-opacity="0.55"/><stop offset="1" stop-color="#a69bdd" stop-opacity="0"/></radialGradient><linearGradient id="${u}-meteor" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#ffffff" stop-opacity="0.9"/></linearGradient></defs>
      <rect width="640" height="244" fill="url(#${u}-sky)"/>
      <ellipse cx="320" cy="120" rx="190" ry="110" fill="url(#${u}-glow)"/>
      ${GAMES_STARS.map(([x, y, r]) => `<circle data-m="star" cx="${x}" cy="${y}" r="${r}" fill="#f6e9c4" opacity="0.85"/>`).join('')}
      <g transform="translate(428 54) rotate(-16)"><path d="M-28 0A28 7 0 0 1 28 0" fill="none" stroke="#f3d7a1" stroke-width="2.4"/><circle r="14" fill="#e7a77a"/><path d="M-13 -3.5Q0 -7 13 -3.5M-12 4Q0 7 12 4" fill="none" stroke="#d48e63" stroke-width="1.8"/><path d="M-28 0A28 7 0 0 0 28 0" fill="none" stroke="#f3d7a1" stroke-width="2.4"/></g>
      <circle cx="204" cy="198" r="7" fill="#8fc3bd"/><circle cx="202" cy="196" r="1.6" fill="#76aaa4"/><circle cx="206.5" cy="200.5" r="1.1" fill="#76aaa4"/>
      ${GAMES_ORBITS.map(o => `<path d="${orbitPath(o, 1)}" fill="none" stroke="#d9d3f5" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="3 4"/>`).join('')}
      ${sat('satB', 0)}${sat('satB', 1)}
      <g data-m="meteor" opacity="0"><path d="M-26 -9L0 0" stroke="url(#${u}-meteor)" stroke-width="1.6" stroke-linecap="round"/><circle r="1.6" fill="#ffffff"/></g>`,
    foreground: `${GAMES_ORBITS.map(o => `<path d="${orbitPath(o, 0)}" fill="none" stroke="#d9d3f5" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="3 4"/>`).join('')}
      <g data-m="satF" opacity="0">${satellite('#f2c66d')}</g><g data-m="satF" opacity="0">${satellite('#ef8b72')}</g>`,
    surface: `<g clip-path="url(#${u}-top)" fill="none" stroke="#8a82c4" stroke-width="0.8" opacity="0.55"><path d="M0 92H220M0 101H220M0 112H220M0 125H220"/><path d="M14 78L-26 138M38 78L8 138M62 78L42 138M86 78L76 138M110 78V138M134 78L144 138M158 78L178 138M182 78L212 138M206 78L246 138"/></g>
      <path data-m="tile" d="M66 113L77 113L75 119L63 119Z" fill="#ef8b72" opacity="${GAMES_TILES[0]}"/>
      <path data-m="tile" d="M140 102L149 102L148 108L138 108Z" fill="#75a4a2" opacity="${GAMES_TILES[1]}"/>
      <path data-m="tile" d="M120 126L132 126L131 133L118 133Z" fill="#f2c66d" opacity="${GAMES_TILES[2]}"/>`,
    layers: [
      `${arcade(GAMES_ARCADES[0], '#4b4486', '#ef8b72', '#86d0c4', u, 0)}${arcade(GAMES_ARCADES[1], '#3c6f7d', '#f2c66d', '#b9a8f0', u, 1)}`,
      `<g data-m="player"><path d="M${GAMES_PLAYERS[0] - 10} 92Q${GAMES_PLAYERS[0] - 10} 80 ${GAMES_PLAYERS[0]} 80Q${GAMES_PLAYERS[0] + 10} 80 ${GAMES_PLAYERS[0] + 10} 92Z" fill="#3b3560"/><circle cx="${GAMES_PLAYERS[0]}" cy="74" r="7.5" fill="#2e2a4f"/><path d="M${GAMES_PLAYERS[0] - 7} 72Q${GAMES_PLAYERS[0]} 64 ${GAMES_PLAYERS[0] + 7} 72" fill="none" stroke="#75a4a2" stroke-width="2.2"/><rect x="${GAMES_PLAYERS[0] - 9}" y="72" width="3.4" height="6" rx="1.5" fill="#75a4a2"/><rect x="${GAMES_PLAYERS[0] + 5.6}" y="72" width="3.4" height="6" rx="1.5" fill="#75a4a2"/></g>
       <g data-m="player"><path d="M${GAMES_PLAYERS[1] - 10} 92Q${GAMES_PLAYERS[1] - 10} 80 ${GAMES_PLAYERS[1]} 80Q${GAMES_PLAYERS[1] + 10} 80 ${GAMES_PLAYERS[1] + 10} 92Z" fill="#3b3560"/><circle cx="${GAMES_PLAYERS[1]}" cy="74" r="7.5" fill="#4a3a32"/><path d="M${GAMES_PLAYERS[1] - 7.5} 72Q${GAMES_PLAYERS[1]} 62 ${GAMES_PLAYERS[1] + 7.5} 72Z" fill="#ef8b72"/><circle cx="${GAMES_PLAYERS[1]}" cy="63.5" r="2" fill="#ef8b72"/></g>
       <path d="M44 106V92Q44 86 50 86H170Q176 86 176 92V106Z" fill="#e98f74" ${EDGE}/>
       <path d="M110 88V106" stroke="#cf735c" stroke-width="1.4"/>
       <path d="M40 106V96Q40 92 44 92H50V106ZM180 106V96Q180 92 176 92H170V106Z" fill="#d97a60"/>`,
      `<rect x="72" y="108" width="76" height="4" rx="1.5" fill="#7a6bb3" ${EDGE}/>
       <path d="M78 112V122M142 112V122" stroke="#5a4d8c" stroke-width="3" stroke-linecap="round"/>
       <path d="M84 108L82 96H96L94 108Z" fill="#f4efe6"/>
       <path d="M85.5 108L84.2 96H87L88 108ZM90.5 108V96H93.4L92.2 108Z" fill="#ef8b72"/>
       <circle cx="85" cy="95" r="2.6" fill="#fbf3dc"/><circle cx="89.5" cy="93.6" r="2.8" fill="#fbf3dc"/><circle cx="94" cy="95" r="2.5" fill="#fbf3dc"/>
       <path d="M114 102H134Q140 102 140 107Q140 110 137 109L133 106H115L111 109Q108 110 108 107Q108 102 114 102Z" fill="#2b2645"/>
       <circle cx="132" cy="104.5" r="1.2" fill="#ef8b72"/><circle cx="135" cy="104" r="1.2" fill="#f2c66d"/>
       <path d="M116 104.5h4M118 102.5v4" stroke="#75a4a2" stroke-width="1.1"/>
       ${GAMES_COINS.map(([cx, cy]) => `<g data-m="coin"><circle cx="${cx}" cy="${cy}" r="4" fill="#f2c66d"/><circle cx="${cx}" cy="${cy}" r="2.4" fill="none" stroke="#d9a441" stroke-width="1"/></g>`).join('')}`,
    ],
  };
};

const EQ_COLORS = ['#8fe0d2', '#8fe0d2', '#a8dcc4', '#c5d6a8', '#e4cf8c', '#f5c879', '#f5b073', '#f39a70', '#ef8a6c', '#ec7c69'];
ART.music = function (u) {
  return {
    backdrop: `<defs><linearGradient id="${u}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#11262f"/><stop offset="1" stop-color="#2d5360"/></linearGradient><radialGradient id="${u}-glow"><stop offset="0" stop-color="#5fa3a8" stop-opacity="0.5"/><stop offset="1" stop-color="#5fa3a8" stop-opacity="0"/></radialGradient><linearGradient id="${u}-cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c9" stop-opacity="0.55"/><stop offset="1" stop-color="#fff3c9" stop-opacity="0"/></linearGradient>
      ${['#ff8f76', '#f5d36b', '#8fe0d2', '#c9a0ff'].map((c, i) => `<linearGradient id="${u}-laser${i}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${c}" stop-opacity="0.95"/><stop offset="0.7" stop-color="${c}" stop-opacity="0.4"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>`).join('')}
      <clipPath id="${u}-ball"><circle r="12"/></clipPath></defs>
      <rect width="640" height="244" fill="url(#${u}-sky)"/>
      <ellipse cx="320" cy="128" rx="200" ry="110" fill="url(#${u}-glow)"/>
      ${MUSIC_BOKEH.map(([x, y, r, c]) => `<circle data-m="bokeh" cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="0.18"/>`).join('')}
      <path data-m="cone" d="M196 0H222L292 150H232Z" fill="url(#${u}-cone)" opacity="0"/>
      <path data-m="cone" d="M418 0H444L408 150H348Z" fill="url(#${u}-cone)" opacity="0"/>
      <ellipse data-m="ring" cx="320" cy="120" rx="100" ry="34" fill="none" stroke="#9fd8d0" stroke-width="1.4" opacity="0"/>
      <ellipse data-m="ring" cx="320" cy="120" rx="100" ry="34" fill="none" stroke="#9fd8d0" stroke-width="1.4" opacity="0"/>
      <g transform="translate(${LASER_ORIGIN[0]} ${LASER_ORIGIN[1]})">${MUSIC_LASERS.map(([, , c]) => `<path data-m="laser" d="M0 -0.9L1 -3L1 3L0 0.9Z" fill="url(#${u}-laser${c})" opacity="0"/>`).join('')}</g>
      <path d="M208 0V22" stroke="#9fb7b6" stroke-width="1"/>
      <g transform="translate(208 34)"><circle r="12" fill="#86a9a8"/>
        <g clip-path="url(#${u}-ball)"><g data-m="facets">${Array.from({ length: 10 }, (_, k) => `<rect x="${(k - 5) * 5 - 1.3}" y="-12" width="2.6" height="24" fill="#d6e8e6" opacity="0.7"/>`).join('')}</g>
          <path d="M-12 -8H12M-12 -4H12M-12 0H12M-12 4H12M-12 8H12" stroke="#5f8786" stroke-width="0.6"/></g>
        <circle r="12" fill="none" stroke="#d6e8e6" stroke-opacity="0.6" stroke-width="0.8"/>
        ${[[-19, -9, 3.4], [18, 5, 2.8], [-13, 17, 2.4]].map(([x, y, r]) => `<path data-m="glint" d="${sparkle(x, y, r)}" fill="#fff8de" opacity="0"/>`).join('')}
      </g>`,
    surface: `<path d="M30 100Q110 92 190 100M22 112Q110 104 198 112M32 124Q110 118 188 124" fill="none" stroke="#2a4b55" stroke-width="1" opacity="0.6"/>
      <ellipse data-m="pool" cx="78" cy="116" rx="26" ry="8" fill="#f6dc96" opacity="0.14"/>
      <ellipse data-m="pool" cx="146" cy="104" rx="24" ry="7" fill="#9fd8d0" opacity="0.14"/>
      <path d="M58 128C78 120 100 132 124 122C140 116 152 126 172 120" fill="none" stroke="#1c3138" stroke-width="1.6" stroke-linecap="round"/>`,
    layers: [
      `${MUSIC_SPEAKERS.map(x => `<rect x="${x}" y="22" width="36" height="70" rx="3" fill="#1f333a" stroke="#fffaf0" stroke-opacity="0.3" stroke-width="1"/><circle cx="${x + 18}" cy="34" r="3.2" fill="#3c5862"/>`).join('')}
       ${MUSIC_WOOFERS.map(([cx, cy, r]) => `<g data-m="woofer"><circle cx="${cx}" cy="${cy}" r="${r}" fill="#33505a"/><circle cx="${cx}" cy="${cy}" r="${r * 0.6}" fill="#26404a"/><circle cx="${cx}" cy="${cy}" r="${r * 0.24}" fill="#d38462"/></g>`).join('')}
       <rect x="74" y="36" width="72" height="48" rx="4" fill="#e3a868" ${EDGE}/>
       <rect x="80" y="41" width="60" height="19" rx="2" fill="#f7ecd9"/>
       <path d="M84 47H118M84 52.5H110" stroke="#d38462" stroke-width="1.4" stroke-linecap="round"/>
       <text x="129" y="56" text-anchor="middle" font-family="Fraunces, serif" font-weight="700" font-size="13" fill="#2f4c55">B</text>
       <rect x="90" y="62" width="40" height="15" rx="7.5" fill="#28404a"/>
       <path d="M101 69.5H119" stroke="#5b3b2c" stroke-width="3"/>
       ${MUSIC_REELS.map(([cx, cy]) => `<g data-m="reel"><circle cx="${cx}" cy="${cy}" r="5.4" fill="#f7ecd9"/><path d="M${cx} ${cy - 4.5}V${cy + 4.5}M${cx - 3.9} ${cy + 2.25}L${cx + 3.9} ${cy - 2.25}M${cx - 3.9} ${cy - 2.25}L${cx + 3.9} ${cy + 2.25}" stroke="#28404a" stroke-width="1.3"/><circle r="1.6" cx="${cx}" cy="${cy}" fill="#28404a"/></g>`).join('')}
       <path d="M86 84L90 79H130L134 84Z" fill="#c98b52"/>
       <circle cx="78" cy="40" r="1.2" fill="#a8743f"/><circle cx="142" cy="40" r="1.2" fill="#a8743f"/><circle cx="78" cy="80" r="1.2" fill="#a8743f"/><circle cx="142" cy="80" r="1.2" fill="#a8743f"/>
       ${MUSIC_NOTES.map(([x, y]) => `<g transform="translate(${x} ${y})"><g data-m="note" opacity="0"><path d="M0 0V-9L6 -11V-2" fill="none" stroke="#e9e1cf" stroke-width="1.4" stroke-linejoin="round"/><ellipse cx="-1.8" cy="0.2" rx="2.4" ry="1.8" fill="#e9e1cf"/><ellipse cx="4.2" cy="-1.8" rx="2.4" ry="1.8" fill="#e9e1cf"/></g></g>`).join('')}`,
      `<g data-m="dj"><path d="M96 84Q96 70 110 70Q124 70 124 84Z" fill="#20343b"/><circle cx="110" cy="61" r="7.6" fill="#1a2b31"/><path d="M102.6 60A7.6 7.6 0 0 1 117.4 60" fill="none" stroke="#d38462" stroke-width="2"/><rect x="100.4" y="58.5" width="3.6" height="6.5" rx="1.6" fill="#d38462"/><rect x="116" y="58.5" width="3.6" height="6.5" rx="1.6" fill="#d38462"/></g>
       <g data-m="arm"><path d="M121 73L131 58L133 50" fill="none" stroke="#20343b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="133.4" cy="48.4" r="2.6" fill="#1a2b31"/></g>
       ${MUSIC_TURNTABLES.map(cx => `<ellipse cx="${cx}" cy="74" rx="17" ry="4.6" fill="#16262b"/><ellipse cx="${cx}" cy="73.4" rx="14" ry="3.6" fill="#22363d"/><ellipse cx="${cx}" cy="73.4" rx="4" ry="1.1" fill="#d38462"/><g transform="translate(${cx} 73.4)"><circle data-m="spot" r="1.2" fill="#e9e1cf"/></g>`).join('')}
       <path d="M44 78H176V106H44Z" fill="#1d3036" stroke="#fffaf0" stroke-opacity="0.3" stroke-width="1" stroke-linejoin="round"/>
       <rect x="42" y="75" width="136" height="4" rx="1.5" fill="#d38462"/>
       ${MUSIC_EQ.map((h, i) => `<rect data-m="eq" x="${56 + i * 11}" y="${101 - h}" width="6.5" height="${h}" rx="1" fill="${EQ_COLORS[i]}"/>`).join('')}`,
      `<path d="M46 122L50 113L54 122M50 113V80" fill="none" stroke="#c9d6d4" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
       <path d="M50 84L62 77" stroke="#c9d6d4" stroke-width="1.6" stroke-linecap="round"/>
       <path d="M61.2 77.6L68.6 73.4" stroke="#2a3f46" stroke-width="4.4" stroke-linecap="round"/>
       <path d="M94 122L98 110H122L126 122Z" fill="#1f333a" stroke="#fffaf0" stroke-opacity="0.3" stroke-width="1" stroke-linejoin="round"/>
       <path d="M100 113H120M99 116.5H121M98 120H122" stroke="#3c5862" stroke-width="1"/>
       <path d="M158 100L163 66" stroke="#7a5236" stroke-width="3.4" stroke-linecap="round"/>
       <path d="M161.4 66.5L162.8 57.5L167.2 58.2L165.8 67.2Z" fill="#5b3b2c"/>
       <circle cx="156" cy="110" r="10.5" fill="#d38462"/><circle cx="157.4" cy="99" r="7.6" fill="#d38462"/><circle cx="156.6" cy="104" r="2.8" fill="#2a3f46"/>
       <rect x="151.5" y="112" width="9" height="2.2" rx="1" fill="#5b3b2c"/>
       <path d="M155.4 112L161.8 66M157.6 112L164 66" stroke="#f3e6d2" stroke-width="0.45"/>`,
    ],
  };
};
