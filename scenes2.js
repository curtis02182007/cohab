// Motion scenes for the games and music cohorts, ported from SCENES in motion.ts.
Object.assign(SCENES, {
  games(f, emit) {
    const { t, e } = f;
    islandBase(f, emit);
    GAMES_STARS.forEach((_, i) => emit('star', { o: 0.85 - e * 0.5 * (0.5 + 0.5 * sin(2.1 * t + i * 2.3)) }, i));
    GAMES_ORBITS.forEach((orbit, i) => {
      const a = orbit.a0 + f.spin * orbit.w, depth = sin(a), scale = 0.9 + 0.12 * depth;
      const pose = { tx: orbit.cx + orbit.rx * cos(a), ty: orbit.cy + orbit.ry * depth, r: -12 + 9 * depth, sx: scale, sy: scale };
      emit('satB', { ...pose, o: depth > 0 ? 0 : 1 }, i);
      emit('satF', { ...pose, o: depth > 0 ? 1 : 0 }, i);
      const blink = 1 - e * 0.7 * (0.5 + 0.5 * sin(4 * t + i * 2));
      emit('satlight', { o: blink }, i);
      emit('satlight', { o: blink }, i + GAMES_ORBITS.length);
    });
    const m = frac(0.16 * t), q = m / 0.28;
    emit('meteor', m < 0.28 ? { tx: 190 + 72 * q, ty: 20 + 26 * q, o: e * bump(q) } : { tx: 262, ty: 46, o: 0 });
    GAMES_TILES.forEach((base, i) => emit('tile', { o: base * (1 - e * 0.55 * (0.5 + 0.5 * sin(3 * t + i * 2.1))) }, i));
    for (let i = 0; i < 2; i++) emit('marquee', { o: e * 0.32 * (0.5 + 0.5 * sin(3 * t + i * Math.PI)) }, i);
    emit('sprite', { tx: e * 7 * sin(1.3 * t), ty: -e * 4 * pulse(4 * t, 2) }, 0);
    emit('sprite', { tx: e * 8 * sin(2.1 * t), ty: e * 3 * sin(3.3 * t) }, 1);
    emit('paddle', { ty: e * 3 * sin(3.3 * t + 0.35) }, 0);
    emit('paddle', { ty: e * 3 * sin(3.3 * t - 0.35) }, 1);
    GAMES_ARCADES.forEach((x, i) => emit('stick', { r: e * 14 * sin(2.4 * t + i * 1.3), ox: x + 14, oy: 52 }, i));
    GAMES_PLAYERS.forEach((x, i) => emit('player', { r: e * 5 * sin(2.6 * t + i * 1.7), ox: x, oy: 88 }, i));
    GAMES_COINS.forEach(([x, y], i) => {
      const turn = 1 - e * (1 - cos(2.4 * t + i * 1.2));
      emit('coin', { sx: (turn < 0 ? -1 : 1) * Math.max(Math.abs(turn), 0.03), ty: -e * 3 * sin(1.8 * t + i), ox: x, oy: y }, i);
    });
  },

  music(f, emit) {
    const { t, e } = f;
    islandBase(f, emit);
    const stage = e * layerProgress(f.open, 0);
    MUSIC_BOKEH.forEach((_, i) => emit('bokeh', { o: 0.18 + e * 0.12 * sin(1.5 * t + i * 1.3) }, i));
    for (let i = 0; i < 2; i++) emit('cone', { o: e * (0.35 + 0.15 * sin(1.7 * t + i * 2)) }, i);
    for (let i = 0; i < 2; i++) { const p = frac(0.5 * t + i * 0.5), s = 0.75 + 0.85 * p; emit('ring', { sx: s, sy: s, ox: 320, oy: 120, o: e * 0.5 * bump(p) }, i); }
    MUSIC_LASERS.forEach(([angle, length], i) => {
      emit('laser', { r: angle + e * 9 * sin(0.9 * t + i * 1.1), sx: Math.max(0.001, length * e), o: stage * (0.62 + 0.25 * sin(2.3 * t + i * 1.7)) }, i);
    });
    emit('facets', { tx: (f.spin * 14) % 5 });
    for (let i = 0; i < 3; i++) emit('glint', { o: e * (0.5 + 0.5 * sin(3 * t + i * 2.1)) }, i);
    for (let i = 0; i < 2; i++) emit('pool', { o: 0.14 + e * 0.12 * (0.5 + 0.5 * sin(2 * t + i * 2.5)) }, i);
    const beat = pulse(TAU * 1.9 * t, 4);
    MUSIC_WOOFERS.forEach(([x, y], i) => { const s = 1 + e * 0.1 * beat; emit('woofer', { sx: s, sy: s, ox: x, oy: y }, i); });
    MUSIC_REELS.forEach(([x, y], i) => emit('reel', { r: (f.spin * 240) % 360, ox: x, oy: y }, i));
    MUSIC_NOTES.forEach((_, i) => {
      const p = frac(0.33 * t + i / 3);
      emit('note', { tx: 4 * sin(TAU * p + i), ty: -22 * p, r: 10 * sin(TAU * p + i), o: stage * 0.9 * bump(p) }, i);
    });
    emit('dj', { r: e * 4 * sin(TAU * 0.95 * t), ox: 110, oy: 76 });
    emit('arm', { r: e * 12 * sin(TAU * 0.95 * t + 0.5), ox: 121, oy: 73 });
    MUSIC_EQ.forEach((_, i) => {
      const w = EQ_SPEED[i];
      emit('eq', { sy: 1 + e * (0.42 * sin(w * t + i) + 0.16 * sin(2.7 * w * t + i)), ox: 56 + i * 11 + 3.25, oy: 101 }, i);
    });
    MUSIC_TURNTABLES.forEach((_, i) => { const a = f.spin * 4 + i * Math.PI; emit('spot', { tx: 11 * cos(a), ty: 3 * sin(a) }, i); });
  },
});
