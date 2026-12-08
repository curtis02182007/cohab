// Per-cohort animation scenes, ported from SCENES in motion.ts.
function glide(f, phase, drift) {
  return { tx: f.e * drift * sin(0.6 * f.t + phase), ty: f.e * 4 * sin(1.1 * f.t + phase), sy: 1 - f.e * 0.7 * (0.5 + 0.5 * sin(9 * f.t + phase)) };
}
function islandBase(f, emit) {
  emit('pebble', { ty: -3 * f.e * sin(1.6 * f.t) }, 0);
  emit('pebble', { ty: -3 * f.e * sin(1.6 * f.t + 2.4) }, 1);
  for (let i = 0; i < LAYERS.length; i++) emit('cast', { o: layerProgress(f.open, i) }, i);
}

const SCENES = {
  trail(f, emit) {
    const { t, e } = f;
    islandBase(f, emit);
    for (let i = 0; i < 2; i++) emit('cloud', { tx: e * 10 * sin(0.22 * t + i * 1.7) }, i);
    TRAIL_MIST.forEach((base, i) => emit('mist', { tx: e * 18 * sin(0.28 * t + i * 2), o: base + e * 0.12 * sin(0.5 * t + i) }, i));
    TRAIL_BIRDS.forEach((_, i) => emit('bird', glide(f, i * 1.9, 14), i));
    emit('flag', { r: e * 7 * sin(5 * t), sx: 1 - e * 0.12 * (0.5 + 0.5 * sin(5 * t + 0.8)), ox: 70.8, oy: 17.5 });
    TRAIL_PINES.forEach(([x], i) => emit('pine', { kx: e * 2 * sin(1.2 * t + i * 0.9), ox: x, oy: 106 }, i));
    emit('glow', { o: e * (0.28 + 0.08 * sin(7 * t)) });
    emit('flame', { sx: 1 + e * 0.06 * sin(11 * t), sy: 1 + e * (0.1 * sin(8.3 * t) + 0.05 * sin(13.7 * t)), r: e * 3 * sin(6.1 * t), ox: 124, oy: 119 });
    for (let i = 0; i < 2; i++) {
      const p = frac(0.45 * t + i * 0.5), s = 1 + 0.9 * p;
      emit('smoke', { tx: 4 * sin(TAU * p + i), ty: -22 * p, sx: s, sy: s, ox: 124, oy: 94, o: e * 0.55 * bump(p) }, i);
    }
  },

  surf(f, emit) {
    const { t, e } = f;
    islandBase(f, emit);
    emit('rays', { r: (f.spin * 6) % 360 });
    SURF_SEA.forEach((_, i) => emit('sea', { tx: e * (6 + 2 * i) * sin(0.7 * t + i * 1.3) }, i));
    SURF_SHIMMER.forEach((_, i) => emit('shimmer', { o: 0.6 - e * 0.35 * (0.5 + 0.5 * sin(3 * t + i * 1.1)) }, i));
    SURF_GULLS.forEach((_, i) => emit('bird', glide(f, i * 2.3, 12), i));
    for (let i = 0; i < 2; i++) emit('cloud', { tx: e * 9 * sin(0.2 * t + i * 2.2) }, i);
    emit('swell', { kx: e * 3 * sin(0.9 * t), ox: 110, oy: 92 });
    emit('curl', { r: e * 4 * sin(1.2 * t), ox: 112, oy: 38 });
    emit('swell2', { kx: -e * 3 * sin(0.9 * t + 1), ox: 101, oy: 92 });
    emit('plume', { sy: 1 + e * 0.1 * sin(2.6 * t), ox: 107.5, oy: 106 });
    emit('rider', { tx: e * 5 * sin(1.3 * t), ty: -e * 2.5 * sin(2.6 * t), r: e * 4 * sin(1.3 * t + 0.6), ox: 108, oy: 86 });
    emit('fronds', { r: e * 5 * sin(1.1 * t), ox: 166, oy: 48 });
  },

  art(f, emit) {
    const { t, e } = f;
    islandBase(f, emit);
    ART_STARS.forEach((_, i) => emit('star', { o: 0.8 - e * 0.45 * (0.5 + 0.5 * sin(2.4 * t + i * 1.9)) }, i));
    emit('moonglow', { o: 0.85 + e * 0.15 * sin(1.4 * t) });
    for (let i = 0; i < 3; i++) emit('swash', { tx: e * 10 * sin(0.35 * t + i * 2) }, i);
    ART_FRAMES.forEach((_, i) => emit('frame', { r: e * 5 * sin(1.1 * t + i * 1.4) }, i));
    emit('winglow', { o: 0.35 + e * (0.2 + 0.12 * sin(2.2 * t)) });
    emit('monstera', { r: e * 3 * sin(1.2 * t), ox: 41, oy: 94 });
    ART_PAINT.forEach(([x, y], i) => { const s = 1 + e * 0.12 * sin(2 * t + i * 1.6); emit('paint', { sx: s, sy: s, ox: x, oy: y }, i); });
    emit('brush', { tx: e * 6 * sin(1.7 * t), ty: e * 4 * sin(3.4 * t) });
    emit('topstone', { r: e * 6 * sin(1.6 * t), ox: 153, oy: 66 });
    ART_SPARKS.forEach((_, i) => { const p = frac(0.4 * t + i / 3); emit('spark', { tx: 3 * sin(TAU * p + i), ty: -24 * p, o: e * bump(p) }, i); });
    emit('brushes', { r: e * 3 * sin(1.4 * t), ox: 128, oy: 110 });
  },

  food(f, emit) {
    const { t, e } = f;
    islandBase(f, emit);
    FOOD_BULBS.forEach((_, i) => emit('halo', { o: 0.5 + e * 0.35 * sin(2.2 * t + i * 0.9) }, i));
    FOOD_SPRIGS.forEach(([x, y], i) => emit('sprig', { r: e * 4 * sin(1.1 * t + i * 1.5), ox: x, oy: y }, i));
    const lift = pulse(2.3 * t, 3);
    emit('lid', { ty: -2.4 * e * lift, r: e * 4 * lift * sin(10 * t), ox: 110, oy: 54 });
    for (let i = 0; i < 3; i++) { const p = frac(0.42 * t + i / 3); emit('steam', { tx: 2 * sin(TAU * p + i), ty: -10 * p, o: e * 0.85 * bump(p) }, i); }
    emit('flower', { r: e * 6 * sin(1.3 * t), ox: 170, oy: 62 });
    emit('herbs', { r: e * 4 * sin(1.5 * t + 0.4), ox: 110, oy: 46 });
  },
};
