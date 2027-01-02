    function runwayDetail(G, E) {
      const { x0, x1, th, hw, twz, tww, cx, hold, taxi, ret, SX0, SX1, LIGHT, GREEN, RED, BLUE } = E;
      const C = AP.COL, { bar, oq, slab, disc, plate, flat } = LSK, R = LSK.set(), { k0, k1, k2, g0, g1, signs } = R, rub = AP.Kit();
      const YR = 0.12, YT = 0.118, YH = 0.107, SHW = 3.73, SH_C = 0xd3cbbb, YEL = '#dcb550';
      const dist = (P, x, z) => { let b = 1e9; for (let i = 0; i < P.pts.length; i += 2) { const p = P.pts[i], d = Math.hypot(p[0] - x, p[1] - z); if (d < b) b = d; } return b; };
      const paved = (x, z, m = 0) => dist(taxi, x, z) < tww / 2 + 2 + m || dist(ret, x, z) < tww / 2 + m;

      for (const s of [-1, 1]) {
        slab(g0, x0, x1, Math.min(s * hw, s * (hw + SHW)), Math.max(s * hw, s * (hw + SHW)), YH, SH_C); oq(g0, [[x0, 0, s * (hw + SHW)], [x1, 0, s * (hw + SHW)], [x1, YH, s * (hw + SHW)], [x0, YH, s * (hw + SHW)]], SH_C, [0, 0, 0]);
        for (const x of [x0, x1]) oq(g0, [[x, 0, s * hw], [x, YH, s * hw], [x, YH, s * (hw + SHW)], [x, 0, s * (hw + SHW)]], SH_C, [500, 0, 0]);
        g0.line([x0, YH + 0.012, s * (hw + SHW)], [x1, YH + 0.012, s * (hw + SHW)], 's');
        for (let x = x0 + 3.75; x < x1; x += 7.5) if (!paved(x, s * (hw + 2))) g0.line([x, YH + 0.012, s * hw], [x, YH + 0.012, s * (hw + SHW)], 'f');
      }
      for (let x = x0 + 7.5; x < x1; x += 7.5) g0.line([x, YR + 0.014, -hw], [x, YR + 0.014, hw], 'f'); for (const z of [-11.25, -7.5, -3.75, 0.24, 3.75, 7.5, 11.25]) g0.line([x0, YR + 0.014, z], [x1, YR + 0.014, z], 'f');
      for (let x = th + 0.5; x < x1; x += 0.5) if (Math.abs(x / 7.5 - Math.round(x / 7.5)) > 0.02) g0.line([x, YR + 0.014, -hw + 1.2], [x, YR + 0.014, hw - 1.2], 'r');
      for (let x = SX0 + 3; x < SX1 - 1; x += 3.75) g0.line([x, YT + 0.014, twz - tww / 2], [x, YT + 0.014, twz + tww / 2], 'f'); for (const d of [-3.4, 3.4]) g0.line([SX0 + 1, YT + 0.014, twz + d], [SX1 - 1, YT + 0.014, twz + d], 'f');
      for (let z = hw + 3; z < twz - tww / 2; z += 3.75) g0.line([cx - 8.2, YT + 0.014, z], [cx + 8.2, YT + 0.014, z], 'f');

      { const o = tww / 2 - 0.25, step = 2; for (const s of [-1, 1]) for (let x = SX0 + 1; x < SX1 - 1; x += step) { if (s < 0 && (paved(x, twz - o - 1.2) || paved(x + step, twz - o - 1.2) || (x > cx - 26 && x < cx + 8.3))) continue; for (const d of [0, 0.17]) slab(g0, x, x + step, twz + s * (o - d) - 0.045, twz + s * (o - d) + 0.045, YT + 0.006, PAINT); } }

      for (const s of [-1, 1]) for (const [z, w] of [[1.75, 1.0], [2.9, 0.8], [2.3, 2.8]]) for (const [a, b] of [[70, 330], [105, 265], [130, 215]]) {
        const e = 0.18 * (b - a), P = [[th + a, 0.06], [th + a + e, w / 2], [th + b - e, w / 2], [th + b, 0.06]]; for (let i = 0; i < 3; i++) rub.quad([P[i][0], YR + 0.0105, s * z - P[i][1]], [P[i][0], YR + 0.0105, s * z + P[i][1]], [P[i + 1][0], YR + 0.0105, s * z + P[i + 1][1]], [P[i + 1][0], YR + 0.0105, s * z - P[i + 1][1]], C.black); }
      for (let i = 0; i < 46; i++) { const h = (n) => { const v = Math.sin(i * 127.1 + n * 311.7) * 43758.5453; return v - Math.floor(v); }, x = th + 90 + h(1) * 190, s = h(2) < 0.5 ? -1 : 1, z = s * (1.5 + h(3) * 2.3), L = 6 + h(4) * 14; for (const d of [-0.16, 0.16]) rub.quad([x, YR + 0.0125, z + d - 0.05], [x, YR + 0.0125, z + d + 0.05], [x + L, YR + 0.0125, z + d + 0.05], [x + L, YR + 0.0125, z + d - 0.05], C.black); }
