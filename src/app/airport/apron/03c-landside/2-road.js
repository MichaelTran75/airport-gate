    (function landsideRoad() {
      const C = AP.COL, { oq, slab, disc, plate } = LSK, { k0, k1, k2, g0, g1 } = LS;
      const Z0 = -47, Z1 = 70, YW = 0.14, KX = 89, MX0 = 94.72, MX1 = 94.98, CROSS = [-24, 6], CW = 1, RAMP = 0.6;
      const TAC = 0xdcc79a, KERB = 0xdad3c2, nearX = (z, m = CW + RAMP) => CROSS.some(c => Math.abs(z - c) < m);
      const runs = (g) => { const R = []; let a = Z0; for (const c of CROSS) { R.push([a, c - g]); a = c + g; } R.push([a, Z1]); return R; };

      for (const [a, b] of runs(CW)) {
        slab(g0, KX - 0.15, KX + 0.006, a, b, YW + 0.005, KERB); oq(g0, [[KX + 0.006, 0, a], [KX + 0.006, 0, b], [KX + 0.006, YW + 0.005, b], [KX + 0.006, YW + 0.005, a]], KERB, [KX - 1, 0, a]);
        g0.line([KX - 0.15, YW + 0.016, a], [KX - 0.15, YW + 0.016, b], 's'); g0.line([KX + 0.012, YW + 0.012, a], [KX + 0.012, YW + 0.012, b], 's');
        for (let z = Math.ceil(a * 2) / 2; z < b; z += 0.5) g0.poly([[KX - 0.15, YW + 0.016, z], [KX + 0.014, YW + 0.016, z], [KX + 0.014, 0.01, z]], 'f');
      }
      for (const [a, b] of runs(CW + RAMP)) slab(g0, KX + 0.012, KX + 0.2, a, b, 0.0045, C.conc, 'f');
      for (let z = -42; z < 68; z += 8) {
        if (nearX(z)) continue; slab(g1, KX + 0.03, KX + 0.19, z - 0.14, z + 0.14, 0.009, C.dsteel, 'f'); for (let i = -3; i <= 3; i++) slab(g1, KX + 0.045, KX + 0.175, z + i * 0.036 - 0.009, z + i * 0.036 + 0.009, 0.013, C.dark);
      }
      for (const [x, z] of [[92.6, -34], [90.9, -4], [92.6, 17], [90.9, 41], [92.6, 60]]) { disc(g1, x, 0.008, z, 0.16, C.conc, 'f', 20); disc(g1, x, 0.012, z, 0.13, C.steel, 'f', 20); for (const r of [0.05, 0.09]) g1.loop([x, 0.024, z], [r, 0, 0], [0, 0, r], 'r', 14); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI; g1.line([x + 0.13 * Math.cos(a), 0.024, z + 0.13 * Math.sin(a)], [x - 0.13 * Math.cos(a), 0.024, z - 0.13 * Math.sin(a)], 'r'); } }

      for (let x = 86.3; x < KX - 0.16; x += 0.3) g1.line([x, YW + 0.012, Z0], [x, YW + 0.012, Z1], 'f');
      g1.line([86.0, YW + 0.012, Z0], [86.0, YW + 0.012, Z1], 'f'); for (let z = Z0 + 0.3; z < Z1; z += 0.3) g1.line([86.0, YW + 0.012, z], [KX - 0.16, YW + 0.012, z], 'f');
      const guide = (x0, x1, z0, z1, alongX) => { slab(g1, x0, x1, z0, z1, YW + 0.006, TAC, 'f'); for (let i = 1; i <= 4; i++) { const t = i / 5; if (alongX) g1.line([x0, YW + 0.022, z0 + (z1 - z0) * t], [x1, YW + 0.022, z0 + (z1 - z0) * t], 'f'); else g1.line([x0 + (x1 - x0) * t, YW + 0.022, z0], [x0 + (x1 - x0) * t, YW + 0.022, z1], 'f'); } };
      const dots = (x0, x1, z0, z1) => { slab(g1, x0, x1, z0, z1, YW + 0.006, TAC, 'f'); for (let x = x0 + 0.03; x < x1; x += 0.06) for (let z = z0 + 0.03; z < z1; z += 0.06) disc(g1, x, YW + 0.012, z, 0.013, C.steel, null, 5); };
      dots(88.42, 88.84, 6 - CW, 6 + CW); guide(86.95, 88.42, 5.85, 6.15, true);
      dots(88.42, 88.84, -24 - CW, -24 + CW); dots(87.25, 87.55, -26.15, -25.85); guide(86.95, 87.25, -26.15, -25.85, true); guide(87.25, 87.55, -25.85, -24.15, false); dots(87.25, 87.55, -24.15, -23.85); guide(87.55, 88.42, -24.15, -23.85, true);

      for (const c of CROSS) {
        const y = YW + 0.003, a = c - CW, b = c + CW, x0 = KX - 0.15, x1 = MX0;
        slab(g0, x0, x1, a, b, y, C.conc);
        for (const [z, e] of [[a, a - RAMP], [b, b + RAMP]]) {
          oq(g0, [[KX, y, z], [x1, y, z], [x1, 0.006, e], [KX, 0.006, e]], KERB, [91, -9, z]); g0.line([KX, y + 0.012, z], [x1, y + 0.012, z], 's'); g0.line([KX, 0.018, e], [x1, 0.018, e], 's');
          for (const x of [90.3, 91.95, 93.4]) { const s = Math.sign(e - z), Y = (t) => y + (0.006 - y) * t + 0.004; oq(g0, [[x - 0.3, Y(0.92), z + s * RAMP * 0.92], [x + 0.3, Y(0.92), z + s * RAMP * 0.92], [x, Y(0.15), z + s * RAMP * 0.15]], C.white, [x, -9, z]); }
        }
        for (let x = 89.55; x < x1 - 0.2; x += 0.5) slab(g0, x, x + 0.25, a + 0.08, b - 0.08, y + 0.004, C.white);
        dots(MX0 + 0.02, MX1, a, b);
      }

      { const R = runs(CW); for (const [a, b] of R) { g0.box([(MX0 + MX1) / 2, YW / 2, (a + b) / 2], [MX1 - MX0, YW, b - a], KERB, { ink: null }); g0.line([MX0 - 0.008, YW + 0.01, a], [MX0 - 0.008, YW + 0.01, b], 's'); for (let z = Math.ceil(a * 2) / 2; z < b; z += 0.5) g0.poly([[MX0 - 0.008, 0.012, z], [MX0 - 0.008, YW + 0.012, z], [MX1, YW + 0.012, z]], 'f'); }
        for (const c of CROSS) slab(g0, MX0, MX1, c - CW, c + CW, YW + 0.003, C.conc); }

      const P = C.paint, yp = 0.0085, BX = 90.72;
      for (let z = -38; z < 30; z += 1) if (!nearX(z + 0.25)) slab(g0, BX - 0.03, BX + 0.03, z, z + 0.5, yp, P);
      for (let z = -38; z <= 30.1; z += 3.4) if (!nearX(z) && !(z > 21.8 && z < 27)) slab(g0, 89.46, BX - 0.03, z - 0.03, z + 0.03, yp, P);
      const arrow = (x, z) => { slab(g0, x - 0.045, x + 0.045, z - 1, z + 0.25, yp, P); g0.tri([x - 0.2, yp, z + 0.25], [x, yp, z + 1], [x + 0.2, yp, z + 0.25], P); };
      for (const z of [-42, -12.5, 25, 53]) arrow(93.3, z); for (const z of [-42, 36, 53]) arrow(91.3, z);

      const bol = (z) => { const x = 88.55; k0.rod([x, YW, z], [x, YW + 0.45, z], 0.034, C.steel, { seg: 8 }); k1.rod([x, YW, z], [x, YW + 0.02, z], 0.07, C.dsteel, { seg: 10, ink: 'f' }); k1.rod([x, YW + 0.33, z], [x, YW + 0.38, z], 0.0365, C.white, { seg: 8, ink: 'f' }); k1.rod([x, YW + 0.45, z], [x, YW + 0.462, z], 0.026, C.dsteel, { seg: 8, ink: 'r' }); };
      const BZ = []; for (const d of [-26, -10, 6, 22]) for (let i = -2; i <= 2; i++) BZ.push(d + i * 0.75); for (const c of CROSS) for (const s of [-1, 1]) BZ.push(c + s * (CW + 0.12));
      for (const z of BZ.filter((z, i) => !CROSS.some(c => Math.abs(z - c) < CW + 0.05) && BZ.findIndex(q => Math.abs(q - z) < 0.3) === i)) bol(z);
