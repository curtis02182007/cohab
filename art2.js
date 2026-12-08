// Studio After Dark and Kitchen Table artwork, ported from IslandArt.tsx.
ART.art = function (u) {
  return {
    roots: true,
    backdrop: `<defs><linearGradient id="${u}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d3460"/><stop offset="0.62" stop-color="#7d5f88"/><stop offset="1" stop-color="#c494ac"/></linearGradient><radialGradient id="${u}-moon"><stop offset="0" stop-color="#fff3d1" stop-opacity="0.55"/><stop offset="1" stop-color="#fff3d1" stop-opacity="0"/></radialGradient></defs>
      <rect width="640" height="244" fill="url(#${u}-sky)"/>
      <circle data-m="moonglow" cx="440" cy="56" r="40" fill="url(#${u}-moon)" opacity="0.85"/>
      <circle cx="440" cy="56" r="17" fill="#fbefd0"/><circle cx="435" cy="51" r="3" fill="#efdcb3"/><circle cx="446" cy="61" r="2" fill="#efdcb3"/>
      ${ART_STARS.map(([x, y, r]) => `<path data-m="star" d="${sparkle(x, y, r * 1.6)}" fill="#fff4d6" opacity="0.8"/>`).join('')}
      <path data-m="swash" d="M120 196C190 178 260 204 330 190" fill="none" stroke="#f0a381" stroke-width="9" stroke-linecap="round" opacity="0.35"/>
      <path data-m="swash" d="M330 214C400 198 470 220 540 204" fill="none" stroke="#7fa6b6" stroke-width="11" stroke-linecap="round" opacity="0.35"/>
      <path data-m="swash" d="M170 228C230 216 290 234 350 224" fill="none" stroke="#ecc766" stroke-width="7" stroke-linecap="round" opacity="0.3"/>
      <path d="M140 -2Q230 56 320 -2" fill="none" stroke="#eadbe6" stroke-opacity="0.7" stroke-width="1"/>
      ${ART_FRAMES.map(([x, y, w, h, paper, accent]) => `<g transform="translate(${x} ${y})"><g data-m="frame"><rect x="${-w / 2}" y="2" width="${w}" height="${h}" rx="1.5" fill="#fbf3e6"/><rect x="${-w / 2 + 3}" y="5" width="${w - 6}" height="${h - 6}" fill="${paper}"/><circle cx="${w / 6}" cy="${2 + h / 2}" r="${Math.min(w, h) / 5}" fill="${accent}"/><circle r="1.7" fill="#e9b26a"/></g></g>`).join('')}`,
    surface: `<path d="M30 100Q110 92 190 100M22 112Q110 104 198 112M32 124Q110 118 188 124" fill="none" stroke="#86607a" stroke-width="1" opacity="0.45"/>
      <circle cx="52" cy="118" r="3" fill="#e9965f"/><circle cx="58" cy="121.5" r="1.4" fill="#e9965f"/><circle cx="164" cy="114" r="3.2" fill="#7fb0b4"/><circle cx="170.5" cy="118" r="1.5" fill="#7fb0b4"/><circle cx="98" cy="128" r="2.6" fill="#ecc766"/><circle cx="136" cy="98" r="2" fill="#f2f0e8"/><circle cx="76" cy="100" r="1.8" fill="#d77a8f"/>`,
    layers: [
      `<path d="M48 92V40Q48 24 64 24H156Q172 24 172 40V92Z" fill="#6c5068" ${EDGE}/>
       <path d="M56 50h10M150 46h12M58 80h12M152 76h10M54 64h8M158 60h8" stroke="#5c4258" stroke-width="2" stroke-linecap="round"/>
       <path d="M80 86V52A30 24 0 0 1 140 52V86Z" fill="#f6d58c"/>
       <path data-m="winglow" d="M80 86V52A30 24 0 0 1 140 52V86Z" fill="#fff4cf" opacity="0.35"/>
       <path d="M110 28V86M80 62H140M80 74H140" stroke="#6c5068" stroke-width="3"/>
       <path d="M80 86V52A30 24 0 0 1 140 52V86Z" fill="none" stroke="#53394f" stroke-width="3"/>
       <rect x="74" y="86" width="72" height="5" rx="1.5" fill="#d39a72"/>
       <path d="M88 86h12l-2 -9h-8z" fill="#c9785c"/>
       <path d="M94 77C90 70 86 68 82 69C86 71 90 74 93 78ZM94 77C96 69 100 66 105 66C101 69 98 73 95 78Z" fill="#5f8f6b"/>`,
      `<defs><clipPath id="${u}-canvas"><rect x="67.2" y="47.2" width="41.6" height="31.6"/></clipPath></defs>
       <path d="M34 106h14l-2 -12h-10z" fill="#c07a58"/>
       <g data-m="monstera"><path d="M41 94C34 86 26 84 22 76C30 76 38 82 41 92Z" fill="#4f7d5e"/><path d="M41 94C40 82 44 72 52 66C52 76 46 86 42 94Z" fill="#5f8f6b"/><path d="M41 94C46 86 54 84 60 86C54 90 48 92 42 95Z" fill="#4f7d5e"/></g>
       <path d="M72 106L88 40M104 106L88 40M88 106V50" stroke="#6b4a38" stroke-width="3" stroke-linecap="round"/>
       <rect x="66" y="46" width="44" height="34" fill="#fff7e6" stroke="#6b4a38" stroke-width="2.4"/>
       <g clip-path="url(#${u}-canvas)"><rect x="67.2" y="47.2" width="41.6" height="31.6" fill="#f8ead3"/>
        <path d="M66 80Q78 64 90 70T112 66V82H66Z" fill="#6f93a2"/>
        <path d="M70 75Q84 62 100 74" fill="none" stroke="#d77a8f" stroke-width="2" stroke-linecap="round"/>
        ${ART_PAINT.map(([cx, cy, r, color]) => `<circle data-m="paint" cx="${cx}" cy="${cy}" r="${r}" fill="${color}"/>`).join('')}</g>
       <rect x="62" y="80" width="52" height="3.5" rx="1" fill="#6b4a38"/>
       <g data-m="brush"><path d="M100 66L114 52" stroke="#3f2f2a" stroke-width="2.2" stroke-linecap="round"/><path d="M98.4 67.6L101.4 64.6" stroke="#d77a8f" stroke-width="3.2" stroke-linecap="round"/></g>
       <rect x="140" y="84" width="26" height="22" fill="#eadfce"/><rect x="138" y="82" width="30" height="4" rx="1" fill="#f6eee2"/>
       <ellipse cx="153" cy="77" rx="11" ry="5" fill="#c98f6b"/><ellipse cx="153" cy="69.5" rx="8" ry="4" fill="#8fb0a8"/>
       <g data-m="topstone"><ellipse cx="153" cy="62.5" rx="5.5" ry="3.4" fill="#e9c46a"/></g>`,
      `<path d="M38 118C32 106 40 96 54 96C68 96 80 102 80 110C80 116 74 117 70 114C66 111 61 113 62 118C63 121 60 123 56 122L42 122C40 121 39 120 38 118Z" fill="#e2c08f" ${EDGE}/>
       <circle cx="50" cy="104" r="3" fill="#e86f5b"/><circle cx="60" cy="101" r="3" fill="#f2c45a"/><circle cx="70" cy="104.5" r="3" fill="#6aa0b0"/><circle cx="46" cy="113" r="3" fill="#8bbd7c"/>
       ${ART_SPARKS.map(([x, y, color]) => `<circle data-m="spark" cx="${x}" cy="${y}" r="1.8" fill="${color}" opacity="0"/>`).join('')}
       <g data-m="brushes"><path d="M124 110L118 86M128 110L129 82M132 110L139 87" stroke="#6b4a38" stroke-width="1.8" stroke-linecap="round"/><path d="M118 86L117 82" stroke="#e86f5b" stroke-width="2.6" stroke-linecap="round"/><path d="M129 82V78" stroke="#f2c45a" stroke-width="2.6" stroke-linecap="round"/><path d="M139 87L140.2 83" stroke="#6aa0b0" stroke-width="2.6" stroke-linecap="round"/></g>
       <path d="M121 108h14v12a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2z" fill="#cfe3e0"/>
       <path d="M121 113h14v7a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2z" fill="#9cc7c4"/>
       <path d="M140 111h12v9a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2z" fill="#f1d0b8"/>
       <rect x="158" y="116" width="28" height="6" rx="1" fill="#d77a8f"/><rect x="160" y="111" width="24" height="5" rx="1" fill="#7fa6b6"/><rect x="157" y="106.5" width="27" height="4.5" rx="1" fill="#ecc766"/>`,
    ],
  };
};

const AWNING = (() => {
  let d = 'M34 40V22Q34 18 38 18H182Q186 18 186 22V40';
  for (let k = 1; k <= 8; k++) d += `A9.5 6 0 0 1 ${186 - k * 19} 40`;
  return `${d}Z`;
})();
const ROOFS = (() => {
  const peaks = [190, 184, 192, 186, 194, 182, 190, 188];
  let d = 'M-10 244V204';
  for (let x = -10, i = 0; x < 650; x += 40, i++) d += `L${x + 20} ${peaks[i % peaks.length]}L${x + 40} 204`;
  return `${d}V244Z`;
})();
const PANTRY_JARS = [
  [58, 53, 11, 13, '#efe1c0', '#c9785c'], [76, 49, 10, 17, '#86a97f', '#6e4c39'], [93, 55, 13, 11, '#e8a65e', '#6e4c39'],
  [118, 51, 10, 15, '#c9d8d2', '#c9785c'], [136, 54, 12, 12, '#e07a5f', '#6e4c39'], [154, 50, 9, 16, '#efe1c0', '#86a97f'],
];
const SPRIG = '<path d="M0 0C-2 -18 2 -32 -4 -48" fill="none" stroke="#7a9a5f" stroke-width="1.6" stroke-linecap="round"/><path d="M-1 -14C-9 -16 -13 -22 -14 -27C-7 -25 -3 -20 -1 -14Z" fill="#86a56a"/><path d="M0 -24C8 -27 12 -33 12 -39C6 -36 2 -31 0 -24Z" fill="#7e9c62"/><path d="M-2 -36C-9 -39 -12 -45 -12 -50C-6 -48 -3 -43 -2 -36Z" fill="#94b178"/><path d="M-4 -48C-1 -54 4 -56 8 -56C5 -52 1 -49 -4 -48Z" fill="#86a56a"/><path d="M6 0C8 -12 12 -20 18 -26" fill="none" stroke="#7a9a5f" stroke-width="1.3" stroke-linecap="round"/><path d="M12 -16C18 -16 22 -20 24 -24C18 -24 14 -21 12 -16Z" fill="#7e9c62"/>';
function chair(x) {
  return `<path d="M${x} 122V86Q${x} 82 ${x + 4} 82H${x + 24}Q${x + 28} 82 ${x + 28} 86V122" fill="none" stroke="#6b4a38" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x + 8} 84.5V103M${x + 14} 84.5V103M${x + 20} 84.5V103" stroke="#6b4a38" stroke-width="2"/><rect x="${x - 3}" y="102" width="34" height="5" rx="2" fill="#e3b873"/>`;
}

ART.food = function (u) {
  return {
    roots: true,
    backdrop: `<defs><linearGradient id="${u}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7deb2"/><stop offset="1" stop-color="#eab887"/></linearGradient><radialGradient id="${u}-bulb"><stop offset="0" stop-color="#fff2b3" stop-opacity="0.95"/><stop offset="1" stop-color="#fff2b3" stop-opacity="0"/></radialGradient></defs>
      <rect width="640" height="244" fill="url(#${u}-sky)"/>
      <path d="${ROOFS}" fill="#e2ad7f" opacity="0.75"/>
      ${FOOD_SPRIGS.map(([x, y], i) => `<g data-m="sprig"><g transform="translate(${x} ${y}) scale(${i ? -1 : 1} 1)">${SPRIG}</g></g>`).join('')}
      ${FOOD_SWAGS.map(([a, c, b]) => `<path d="M${a[0]} ${a[1]}Q${c[0]} ${c[1]} ${b[0]} ${b[1]}" fill="none" stroke="#6b4f3c" stroke-opacity="0.55" stroke-width="1.2"/>`).join('')}
      ${FOOD_BULBS.map(b => `<g transform="translate(${b.x.toFixed(1)} ${b.y.toFixed(1)})"><circle data-m="halo" cy="5" r="11" fill="url(#${u}-bulb)" opacity="0.5"/><path d="M0 0V2.5" stroke="#6b4f3c" stroke-width="1.2"/><ellipse cy="5.5" rx="2.8" ry="3.6" fill="${b.color}"/></g>`).join('')}`,
    surface: `<g clip-path="url(#${u}-top)" fill="none" stroke="#a7774f" stroke-width="1" opacity="0.5"><path d="M0 92H220M0 102H220M0 114H220M0 128H220"/><path d="M26 78L-4 138M54 78L34 138M82 78L72 138M110 78V138M138 78L148 138M166 78L186 138M194 78L224 138"/></g>
      <ellipse cx="110" cy="113" rx="62" ry="15" fill="#d6795d" opacity="0.5"/>
      <ellipse cx="110" cy="113" rx="55" ry="11.5" fill="none" stroke="#f3dcc0" stroke-width="1" stroke-dasharray="3 3" opacity="0.7"/>`,
    layers: [
      `<defs><clipPath id="${u}-awning"><path d="${AWNING}"/></clipPath></defs>
       <rect x="40" y="38" width="4.5" height="54" fill="#6e4c39"/><rect x="175.5" y="38" width="4.5" height="54" fill="#6e4c39"/>
       <rect x="48" y="76" width="124" height="16" rx="1.5" fill="#8a5f43" ${EDGE}/><rect x="48" y="76" width="124" height="3" fill="#a4734f"/>
       <path d="M60 84h20M96 84h28M140 84h20" stroke="#6e4c39" stroke-width="1.2" stroke-linecap="round" opacity="0.7"/>
       <rect x="50" y="66" width="120" height="4" rx="1" fill="#7a5640"/>
       ${PANTRY_JARS.map(([x, y, w, h, jar, lid]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${jar}"/><rect x="${x - 1}" y="${y - 2}" width="${w + 2}" height="3" rx="1" fill="${lid}"/>`).join('')}
       <g data-m="herbs"><path d="M110 46V51" stroke="#6e4c39" stroke-width="1"/><path d="M110 51C106 55 105 60 108 65C109 60 110 56 110 51C110 56 111 60 112 65C115 60 114 55 110 51Z" fill="#7e9c62"/></g>
       <g clip-path="url(#${u}-awning)"><rect x="34" y="18" width="152" height="30" fill="#fbecd2"/>${Array.from({ length: 8 }, (_, k) => `<rect x="${34 + k * 19}" y="18" width="9.5" height="30" fill="#e07a5f"/>`).join('')}</g>
       <path d="${AWNING}" fill="none" stroke="#c45f45" stroke-width="1"/>`,
      `<rect x="52" y="94" width="5" height="12" fill="#6e4c39"/><rect x="163" y="94" width="5" height="12" fill="#6e4c39"/>
       <path d="M40 76H180V92Q171.25 97 162.5 92Q153.75 97 145 92Q136.25 97 127.5 92Q118.75 97 110 92Q101.25 97 92.5 92Q83.75 97 75 92Q66.25 97 57.5 92Q48.75 97 40 92Z" fill="#f8efe0" ${EDGE}/>
       <path d="M40 87H180" stroke="#e07a5f" stroke-width="2.4"/>
       <rect x="38" y="73.5" width="144" height="3.5" rx="1.5" fill="#efe2cc"/>
       <path d="M56 74C56 64 82 64 82 74Z" fill="#d79b5a"/><path d="M63 68.5l3 4M69 67l3 4.5M75 68l3 4" stroke="#b5773c" stroke-width="1.2" stroke-linecap="round"/>
       <path d="M93 60h-4v4h4M127 60h4v4h-4" fill="none" stroke="#3e574c" stroke-width="2"/>
       <path d="M95 56H125V67C125 72 120 74 110 74C100 74 95 72 95 67Z" fill="#52705f"/>
       <rect x="93" y="54" width="34" height="3" rx="1.5" fill="#3e574c"/>
       <g data-m="lid"><ellipse cx="110" cy="53" rx="15" ry="3" fill="#455f55"/><rect x="107" y="48" width="6" height="3.4" rx="1.5" fill="#2f453e"/></g>
       ${[104, 110, 116].map(x => `<path data-m="steam" d="M${x} 46c-2.5 -3 2.5 -5 0 -8c-2.5 -3 2.5 -5 0 -8" fill="none" stroke="#fffaf0" stroke-width="2.2" stroke-linecap="round" opacity="0"/>`).join('')}
       <circle cx="140" cy="66" r="4.6" fill="#e3684c"/><circle cx="148" cy="64" r="4.8" fill="#f0b64a"/><circle cx="154" cy="67" r="4.2" fill="#8fb35a"/>
       <path d="M132 67H160C159 73 153 75 146 75C139 75 133 73 132 67Z" fill="#6f9c8a"/>
       <g data-m="flower"><path d="M170 62C170 54 171 48 172 42" fill="none" stroke="#6f8f55" stroke-width="1.4"/><path d="M171 52c3 -2 6 -1 7 1c-3 1 -5 1 -7 -1z" fill="#7e9c62"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="${(172 + 3.6 * Math.cos((a * Math.PI) / 180)).toFixed(2)}" cy="${(40 + 3.6 * Math.sin((a * Math.PI) / 180)).toFixed(2)}" r="2.5" fill="#fbeee0"/>`).join('')}<circle cx="172" cy="40" r="2.2" fill="#e9a23b"/></g>
       <path d="M166 74C164 70 165 64 168 62H172C175 64 176 70 174 74Z" fill="#d6795d"/>`,
      `${chair(48)}${chair(144)}
       <path d="M100 110L104 92L108 110Z" fill="#e9874a"/>
       <path d="M104 92l-3 -6M104 92v-7M104 92l3 -6" stroke="#6f9c5a" stroke-width="1.6" stroke-linecap="round"/>
       <circle cx="114" cy="106" r="5.5" fill="#6f9c5a"/><circle cx="119.5" cy="104" r="4.5" fill="#86b06a"/><circle cx="109" cy="108.5" r="4" fill="#e3684c"/>
       <rect x="94" y="108" width="32" height="14" rx="1.5" fill="#b98250" ${EDGE}/>
       <path d="M94 113H126M94 118H126" stroke="#9a6a3f" stroke-width="1.2"/>`,
    ],
  };
};
