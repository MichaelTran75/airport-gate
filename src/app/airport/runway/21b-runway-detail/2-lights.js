      const elev = (x, z, y, c, h = 0.3) => {
        k0.tube([[x, y, z], [x, y + h * 0.42, z], [x, y + h * 0.46, z], [x, y + h * 0.66, z]], [0.045, 0.045, 0.1, 0.13], C.dark, { seg: 7, cap: false }); k0.tube([[x, y + h * 0.66, z], [x, y + h * 0.9, z], [x, y + h, z]], [0.115, 0.1, 0.05], c, { seg: 7 });
        k1.rod([x, y, z], [x, y + 0.02, z], 0.16, C.steel, { seg: 10, ink: 'f' }); k1.rod([x, y + h * 0.18, z], [x, y + h * 0.26, z], 0.062, C.orange, { seg: 7, ink: 'r' });
        slab(g1, x - 0.26, x + 0.26, z - 0.26, z + 0.26, y + 0.008, C.conc, 'f'); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.78; k2.rod([x + 0.125 * Math.cos(a), y + 0.02, z + 0.125 * Math.sin(a)], [x + 0.125 * Math.cos(a), y + 0.034, z + 0.125 * Math.sin(a)], 0.014, C.dsteel, { seg: 5 }); }
      };
      const inset = (K, x, z, y, c, r = 0.16) => { const n = 9, a = [], b = []; for (let i = 0; i < n; i++) { const t = -i / n * 2 * Math.PI, u = Math.cos(t), v = Math.sin(t); a.push([x + r * u, y + 0.004, z + r * v]); b.push([x + r * 0.76 * u, y + 0.016, z + r * 0.76 * v]); } for (let i = 0; i < n; i++) K.quad(a[i], a[(i + 1) % n], b[(i + 1) % n], b[i], C.dsteel); K.fan(b, c); K.poly(a, 'f', true); };
      for (let x = th; x <= x1 - 5; x += 30) for (const s of [-1, 1]) { const z = s * (hw + 0.6); if (s > 0 && paved(x, z, 0.3)) inset(g0, x, z, YT, LIGHT); else elev(x, z, YH, LIGHT); }
      for (let z = -hw + 1; z <= hw - 1; z += 2.2) { inset(g0, th - 1.2, z, YR, GREEN); inset(g0, x1 - 2, z, YR, RED); }
      for (let x = -280; x <= SX1 - 6; x += 30) for (const s of [-1, 1]) if (s > 0 || !(paved(x, twz - tww / 2 - 0.6, 0.2) && dist(ret, x, twz - tww / 2 - 0.6) < 12) && !(x > cx - 24 && x < cx + 8.5)) elev(x, twz + s * (tww / 2 + 0.6), 0, BLUE, 0.26);
      for (let z = 21; z < 76; z += 15) for (const s of [-1, 1]) elev(cx + s * 8.85, z, 0, BLUE, 0.26);
      { const o = {}, sA = sNear(taxi, cx - 18, twz), sB = sNear(taxi, cx, twz - 18); for (let s = sA; s <= sB + 0.1; s += (sB - sA) / 3) { fSample(taxi, s, o); if (s > sA + 1) elev(o.x + o.tz * 8.85, o.z - o.tx * 8.85, 0, BLUE, 0.26); }
        for (let s = 0; s < ret.len; s += 15) { fSample(ret, s, o); for (const d of [-1, 1]) { const x = o.x - o.tz * d * (tww / 2 + 0.6), z = o.z + o.tx * d * (tww / 2 + 0.6); if (z > hw + SHW + 0.6 && z < twz - tww / 2 - 0.9 && !paved(x, z, 0.2)) elev(x, z, 0, BLUE, 0.26); } } }

      { const o = {}; for (const [P, a, b] of [[taxi, 4, sNear(taxi, cx + 5, 6)], [ret, 200, ret.len]]) for (let s = a; s < b; s += 7.5) { fSample(P, s, o); inset(g1, o.x - o.tz * 0.42, o.z + o.tx * 0.42, Math.abs(o.z) < hw ? YR + 0.006 : YT, GREEN, 0.08); }
        for (let x = cx + 12; x < SX1 - 4; x += 15) inset(g1, x, twz + 0.42, YT, GREEN, 0.08); }
      for (let x = th + 15, i = 0; x < x1 - 4; x += 15, i++) inset(g1, x, -0.42, YR, x > x1 - 149 ? RED : x > x1 - 448 && i % 2 ? RED : LIGHT, 0.09);
      for (let x = th + 30; x <= th + 450; x += 30) for (const s of [-1, 1]) for (let k = 0; k < 3; k++) inset(g1, x + 13.2, s * (9.4 + k * 0.75), YR, LIGHT, 0.09);
      for (let i = -4; i < 4; i++) inset(g0, cx + (i + 0.5) * 1.5, hold + 2.15, YT, RED, 0.1);

      for (const s of [-1, 1]) { const x = cx + s * 9.0, z = hold + 1.9; slab(g1, x - 0.36, x + 0.36, z - 0.24, z + 0.24, 0.008, C.conc, 'f'); for (const e of [-1, 1]) { k1.rod([x + e * 0.11, 0, z], [x + e * 0.11, 0.09, z], 0.02, C.dsteel, { seg: 6 }); k0.rod([x + e * 0.095, 0.19, z + 0.075], [x + e * 0.095, 0.19, z + 0.1], 0.062, C.orange, { seg: 10, ink: 'f' }); } k0.box([x, 0.19, z], [0.4, 0.2, 0.15], C.dark, { ink: 's' }); k1.box([x, 0.302, z + 0.06], [0.42, 0.012, 0.18], C.dark, { ink: 'f' }); }

      const YA = 0.94, can = (x, z, y) => { const d = [Math.cos(0.1), -Math.sin(0.1), 0], P = (t) => [x - d[0] * t, y - d[1] * t, z]; k0.tube([P(-0.12), P(-0.06), P(0.1)], [0.05, 0.12, 0.14], C.dark, { seg: 8, ink: 'f' }); k0.tube([P(0.1), P(0.115)], 0.125, LIGHT, { seg: 8, ink: null }); k1.box([x, y - 0.13, z], [0.05, 0.12, 0.05], C.dsteel, { ink: 'r' }); };
      for (let i = 1; i <= 11; i++) {
        const x = th - 15 * i; if (x > x0) { for (let k = -2; k <= 2; k++) inset(g0, x, k * 1.05, YR, LIGHT); continue; }
        const W = i === 5 ? 10 : 2, L = []; for (let k = -W; k <= W; k++) can(x, k * 1.05, YA + 0.17);
        k0.rod([x, YA, -W * 1.05 - 0.2], [x, YA, W * 1.05 + 0.2], 0.045, C.steel, { seg: 6, ink: 's' });
        if (i === 5) for (let k = -9; k <= 9; k += 3) L.push(k * 1.05); else L.push(-1.05, 1.05);
        for (const z of L) { k0.rod([x, 0.05, z], [x, YA, z], 0.05, C.dark, { seg: 7 }); k0.box([x, 0.03, z], [0.5, 0.06, 0.5], C.conc, { ink: 's' }); k1.rod([x, 0.13, z], [x, 0.2, z], 0.068, C.orange, { seg: 7, ink: 'f' }); k1.rod([x, 0.06, z], [x, 0.085, z], 0.13, C.steel, { seg: 10, ink: 'f' }); k1.rod([x + 0.42, 0.06, z], [x, 0.6, z], 0.018, C.dsteel, { seg: 5 }); k1.box([x + 0.42, 0.03, z], [0.18, 0.06, 0.18], C.conc, { ink: 'f' }); }
        for (let j = 0; j < L.length - 1; j++) if (L[j + 1] - L[j] < 4) { k1.rod([x, 0.28, L[j]], [x, 0.88, L[j + 1]], 0.015, C.dsteel, { seg: 5 }); k1.rod([x, 0.88, L[j]], [x, 0.28, L[j + 1]], 0.015, C.dsteel, { seg: 5 }); }
        k1.box([x + 0.1, 0.55, L[0]], [0.12, 0.2, 0.18], C.panel, { ink: 'f' }); k1.rod([x + 0.1, 0.06, L[0]], [x + 0.1, 0.45, L[0]], 0.014, C.dsteel, { seg: 5 });
        k0.box([x + 0.02, YA + 0.17, 0.525], [0.18, 0.15, 0.24], C.white, { ink: 'f' }); k1.rod([x, YA, 0.525], [x, YA + 0.1, 0.525], 0.03, C.dsteel, { seg: 5 });
      }
