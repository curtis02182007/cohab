// Motion model and island mounting, ported from motion.ts and useIslandMotion.ts.
const LAYERS = [
  { hinge: 92, fold: 76, from: 0, to: 0.62 },
  { hinge: 106, fold: 72, from: 0.17, to: 0.8 },
  { hinge: 122, fold: 66, from: 0.34, to: 0.97 },
];
const OPEN_STIFFNESS = 7.5, ENERGY_STIFFNESS = 4.2;
const TAU = Math.PI * 2;
const { sin, cos } = Math;
const clamp01 = x => (x < 0 ? 0 : x > 1 ? 1 : x);
const smoothstep = x => { const c = clamp01(x); return c * c * (3 - 2 * c); };
const frac = x => x - Math.floor(x);
const bump = p => sin(Math.PI * p) ** 2;
const pulse = (x, k) => Math.max(0, sin(x)) ** k;

function springStep(x, v, target, omega, dt) {
  const offset = x - target, b = v + omega * offset, decay = Math.exp(-omega * dt);
  return [target + (offset + b * dt) * decay, (v - omega * b * dt) * decay];
}
function layerProgress(open, i) { const l = LAYERS[i]; return smoothstep((open - l.from) / (l.to - l.from)); }
function layerAngle(open, i) { return LAYERS[i].fold * (1 - layerProgress(open, i)); }
function bodyLift(f) { return -5 * f.open - 2 * f.e * sin(1.4 * f.t); }
const num = x => (Math.abs(x) < 1e-4 ? '0' : x.toFixed(3));

function svgTransform(p) {
  const local = p.r !== undefined || p.kx !== undefined || p.sx !== undefined || p.sy !== undefined;
  if (!local && p.tx === undefined && p.ty === undefined) return null;
  let out = `translate(${num(p.tx ?? 0)} ${num(p.ty ?? 0)})`;
  if (local) {
    const ox = p.ox ?? 0, oy = p.oy ?? 0;
    out += ` translate(${num(ox)} ${num(oy)}) rotate(${num(p.r ?? 0)}) skewX(${num(p.kx ?? 0)}) scale(${num(p.sx ?? 1)} ${num(p.sy ?? 1)}) translate(${num(-ox)} ${num(-oy)})`;
  }
  return out;
}

const TRAIL_PINES = [[32, 40, '#46624c'], [48, 56, '#3d5944'], [64, 38, '#4f6d53'], [152, 44, '#4f6d53'], [170, 58, '#3d5944'], [187, 40, '#46624c']];
const TRAIL_BIRDS = [[252, 30, 1], [270, 21, 0.8], [414, 24, 0.9]];
const TRAIL_MIST = [0.7, 0.6];
const SURF_SEA = [[166, 2.2, 36, 0.55], [184, 2.6, 44, 0.5], [204, 3, 52, 0.45], [226, 3.2, 60, 0.4]];
const SURF_SHIMMER = [[158, 40], [166, 30], [175, 22], [186, 14], [198, 8]];
const SURF_GULLS = [[238, 66, 1], [262, 56, 0.8]];
const ART_STARS = [[196, 70, 2], [214, 108, 1.4], [262, 12, 1.6], [300, 22, 2.2], [352, 12, 1.5], [398, 28, 1.8], [454, 100, 1.6], [452, 18, 1.3], [186, 142, 1.4], [458, 150, 1.5]];
const ART_FRAMES = [[196, 22.9, 18, 22, '#e9965f', '#6f93a2'], [236, 26.9, 22, 16, '#6f93a2', '#ecc766']];
const ART_PAINT = [[80, 58, 7, '#e9965f'], [99, 57, 4.5, '#ecc766']];
const ART_SPARKS = [[50, 100, '#e86f5b'], [60, 97, '#f2c45a'], [70, 100, '#6aa0b0']];
const quad = (a, b, c, t) => (1 - t) * (1 - t) * a + 2 * t * (1 - t) * b + t * t * c;
const FOOD_SWAGS = [[[-10, 2], [150, 40], [310, 4]], [[310, 4], [470, 40], [650, 2]]];
const FOOD_BULB_STOPS = [[0.15, 0.3, 0.45, 0.6, 0.75], [0.3, 0.45, 0.6, 0.75, 0.9]];
const BULB_COLORS = ['#fff1b1', '#f39a73', '#fbd36b'];
const FOOD_BULBS = FOOD_SWAGS.flatMap(([a, b, c], swag) => FOOD_BULB_STOPS[swag].map((t, i) => ({
  x: quad(a[0], b[0], c[0], t), y: quad(a[1], b[1], c[1], t), color: BULB_COLORS[(swag * 5 + i) % BULB_COLORS.length],
})));
const FOOD_SPRIGS = [[196, 244], [446, 244]];
const GAMES_STARS = [[190, 30, 1.4], [226, 70, 1], [262, 18, 1.6], [300, 8, 1.1], [350, 14, 1.4], [384, 36, 1], [452, 100, 1.3], [446, 150, 1], [196, 128, 1.2], [214, 212, 1.4], [420, 206, 1.1], [296, 234, 1], [362, 228, 1.3], [184, 176, 1]];
const GAMES_ORBITS = [{ cx: 320, cy: 132, rx: 118, ry: 30, a0: 0.9, w: 0.5 }, { cx: 320, cy: 108, rx: 108, ry: 56, a0: 3.6, w: -0.38 }];
const GAMES_TILES = [0.75, 0.8, 0.7];
const GAMES_ARCADES = [56, 118];
const GAMES_PLAYERS = [84, 138];
const GAMES_COINS = [[100, 86], [114, 78], [128, 88]];
const MUSIC_LASERS = [[-168, 200, 0], [-142, 220, 1], [-116, 190, 2], [-64, 190, 3], [-38, 220, 0], [-12, 200, 1]];
const LASER_ORIGIN = [320, 96];
const MUSIC_BOKEH = [[200, 200, 9, '#f5d36b'], [236, 226, 6, '#8fe0d2'], [404, 214, 8, '#ff8f76'], [446, 188, 5, '#c9a0ff'], [278, 236, 5, '#f5d36b'], [372, 236, 7, '#8fe0d2'], [190, 150, 4, '#ff8f76'], [452, 132, 4, '#f5d36b']];
const MUSIC_SPEAKERS = [30, 154];
const MUSIC_WOOFERS = [[48, 52, 10], [48, 76, 12], [172, 52, 10], [172, 76, 12]];
const MUSIC_REELS = [[101, 69.5], [119, 69.5]];
const MUSIC_NOTES = [[48, 24], [172, 26], [110, 32]];
const MUSIC_EQ = [7, 10, 6, 11, 8, 12, 7, 10, 8, 9];
const EQ_SPEED = [5.1, 6.3, 4.7, 7.2, 5.6, 6.8, 4.9, 6.1, 5.3, 7];
const MUSIC_TURNTABLES = [70, 150];
const CAST_WIDTH = [74, 86, 66];
