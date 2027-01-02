      {
        const I = INT, C = I.C, Y = FL, M = (K, x, z, a = 0) => I.at(K, x, Y, z, a);

        const bench = (x, z0, z1, a = 0, col = C.seat) => {
          const zc = (z0 + z1) / 2, L = (z1 - z0) / WM, n = Math.floor(L / 0.58), p = L / n, q = M(I.g1, x, zc, a), t = q.on(I.s1), f = q.on(I.f1);
          q.b(0.02, 0.29, 0, 0.09, 0.07, L - 0.1, C.dsteel);
          for (let i = 0; i < n; i++) { const z = -L / 2 + (i + 0.5) * p; if (i % 7 === 3) { q.b(-0.02, 0.4, z, 0.44, 0.03, p - 0.06, C.wood); continue; }
            q.b(-0.02, 0.38, z, 0.46, 0.06, p - 0.05, col, { rz: -0.07 }); q.b(0.27, 0.42, z, 0.05, 0.44, p - 0.05, col, { rz: -0.2 }); }
          for (let i = 0; i <= n; i++) { const z = -L / 2 + i * p; f.b(0.0, 0.6, z, 0.4, 0.025, 0.045, C.dsteel); f.b(0.17, 0.36, z, 0.03, 0.24, 0.03, C.dsteel, { ink: null }); }
          const nl = Math.max(2, Math.round(L / 2.3)); for (let i = 0; i < nl; i++) { const z = -L / 2 + 0.5 + i * (L - 1) / (nl - 1); t.b(0.02, 0, z, 0.07, 0.3, 0.07, C.dsteel); t.b(0.02, 0, z, 0.56, 0.03, 0.08, C.dsteel); }
        }; INT.bench = bench;
        for (const x of [58.7, 60.1, 61.5]) for (const [z0, z1] of [[-24, -16.5], [-9.0, -3.0]]) bench(x, z0, z1);
        for (const x of [58.7, 60.1, 61.5]) bench(x, -34.4, -27.0, 0, C.fabric);

        const plant = (x, y, z, h, n = 9) => { const F = I.at(I.s1, x, y, z, 0); for (let i = 0; i < n; i++) { const a = i * 2.4, e = 0.35 + 0.5 * (i % 3) / 2, r = h * 0.5 * (1.15 - e), c = Math.cos(a), s = Math.sin(a), w = 0.05 + h * 0.055, y1 = h * (0.45 + 0.4 * e), y2 = h * (0.55 + 0.5 * e);
          const m = [c * r * 0.55, y1, s * r * 0.55], t = [c * r, y2 - 0.12 * h, s * r], l = [m[0] - s * w, y1, m[2] + c * w], g = [m[0] + s * w, y1, m[2] - c * w]; F.f([[0, 0, 0], l, t, g], C.green, 'f'); } };
        const planter = (x, z, L, a = 0) => { const q = M(I.g1, x, z, a); q.b(0, 0, 0, L, 0.5, 0.5, C.white); q.b(0, 0.5, 0, L - 0.08, 0.015, 0.42, C.wood, { ink: null }); q.on(I.s1).b(0, 0.04, 0, L + 0.012, 0.05, 0.512, C.steel, { ink: null }); for (let u = -L / 2 + 0.3; u <= L / 2 - 0.25; u += 0.52) { const p = q.p(u, 0.5, 0); plant(p[0], p[1], p[2], I.rnd(0.55, 0.8), 7); } };
        const tub = (x, z) => { const q = M(I.g1, x, z); q.K.tube([q.p(0, 0, 0), q.p(0, 0.55, 0)], [0.26 * WM, 0.34 * WM], C.white, { seg: 12, ink: 's' }); plant(x, Y + 0.54 * WM, z, 1.7, 12); };

        const bins = (x, z, a = 0) => { const q = M(I.g1, x, z, a), t = q.on(I.s1); q.b(0, 0.05, 0, 1.25, 1.0, 0.45, C.panel); for (let k = 0; k < 3; k++) { t.b(-0.41 + k * 0.41, 0.82, 0.226, 0.26, 0.14, 0.012, C.black); t.b(-0.41 + k * 0.41, 1.05, 0, 0.39, 0.03, 0.45, [C.green, C.blue, C.dsteel][k]); } };
        const fids = (x, z, a = 0) => { const q = M(I.g1, x, z, a), t = q.on(I.s1); q.b(0, 0, 0, 1.3, 2.55, 0.32, C.panel); q.b(0, 0, 0, 1.4, 0.08, 0.42, C.dsteel); for (const s of [1, -1]) { t.b(0, 1.02, s * 0.17, 1.12, 1.36, 0.02, C.black); const v = q.at(0, 1.05, s * 0.187, s > 0 ? 0 : Math.PI); INT.signs.push(['fids', v, 0, 0, 0, 1.04, 1.3]); } };
        const charger = (x, z) => { const q = M(I.g1, x, z), t = q.on(I.s1); q.b(0, 0, 0, 0.3, 1.25, 0.3, C.white); q.b(0, 1.0, 0, 0.75, 0.04, 0.75, C.wood); for (const s of [-1, 1]) t.b(s * 0.155, 0.62, 0, 0.01, 0.16, 0.2, C.dsteel); };
        INT.signs = []; Object.assign(INT, { planter, tub, bins, fids, charger, plant });
        fids(62.9, -17.4, Math.PI / 2); fids(62.9, -8.3, Math.PI / 2); fids(62.9, -26.2, Math.PI / 2); bins(62.7, -24.9, Math.PI / 2); bins(62.7, -2.4, Math.PI / 2); charger(59.4, -25.4); charger(60.8, -25.4); charger(59.4, -2.3); charger(60.8, -2.3);
        for (const z of [-22, -19]) tub(62.55, z); tub(62.55, -5.6); for (const z of [-36.2, -25.5]) planter(57.75, z, 1.5, Math.PI / 2);

        { const q = M(I.g1, 58.0, -10.4), t = q.on(I.s1), f = q.on(I.f1); q.b(-0.62, 0, 0, 0.12, 2.12, 4.4, C.white); q.b(0.45, 0, 0, 0.42, 0.95, 3.6, C.white); q.b(0.6, 1.02, 0, 0.32, 0.05, 3.8, C.wood); t.b(0.3, 0.72, 0, 0.7, 0.04, 3.5, C.wood); for (const e of [-1.7, 0, 1.7]) t.b(0.62, 0.95, e, 0.05, 0.07, 0.05, C.dsteel);
          t.b(0.668, 0.12, 0, 0.012, 0.75, 3.4, C.panel); INT.signs.push(['A1', q.at(-0.55, 1.45, -1.55, Math.PI / 2), 0, 0, 0, 0.95, 0.55]); t.b(-0.545, 1.22, 0.45, 0.03, 0.75, 2.2, C.black); INT.signs.push(['board', q.at(-0.527, 1.25, 0.45, Math.PI / 2), 0, 0, 0, 2.1, 0.69]);
          for (const e of [-0.95, 0.95]) { t.b(0.32, 0.86, e, 0.04, 0.32, 0.5, C.black); t.c(0.32, 0.76, e, 0.03, 0.12, C.dsteel, { seg: 5, ink: null }); f.b(0.08, 0.765, e, 0.16, 0.02, 0.42, C.dsteel); t.c(-0.12, 0, e, 0.2, 0.03, C.dsteel, { seg: 8 }); t.c(-0.12, 0.03, e, 0.03, 0.55, C.dsteel, { seg: 5, ink: null }); t.b(-0.12, 0.58, e, 0.38, 0.06, 0.4, C.fabric); t.b(-0.3, 0.66, e, 0.05, 0.36, 0.38, C.fabric); f.b(0.55, 1.07, e + 0.45, 0.1, 0.12, 0.16, C.dsteel); } }
        { const q = M(I.g1, 58.7, -11.95), t = q.on(I.s1); q.b(0, 0, 0, 0.6, 0.12, 0.6, C.dsteel); for (const [x, z] of [[-0.27, 0.27], [0.27, 0.27], [0.27, -0.27], [-0.27, -0.27]]) t.b(x, 0.12, z, 0.035, 0.75, 0.035, C.steel); t.b(-0.27, 0.87, 0, 0.05, 0.35, 0.6, C.orange); }

        { const q = M(I.g1, 57.45, -14, Math.PI / 2), t = q.on(I.s1); for (const e of [-1, 1]) { q.b(e * 1.62, 0, 0, 0.2, 2.7, 0.3, C.steel); q.b(e * 1.16, 0.02, 0.06, 0.72, 2.45, 0.05, C.alu); t.b(e * 0.86, 0.95, 0.1, 0.04, 0.3, 0.05, C.dsteel); } q.b(0, 2.5, 0, 3.04, 0.2, 0.3, C.steel); q.b(0, 2.7, 0, 3.44, 0.55, 0.34, C.panel); INT.signs.push(['A1', q.at(0, 2.74, 0.18, 0), 0, 0, 0, 1.0, 0.47]); t.b(0, 0, 0.12, 1.8, 0.012, 0.8, C.dsteel); }
        { const zs = [-15.42, -14.83, -14.24, -13.37]; zs.forEach((z, k) => { const q = M(I.g1, 59.1, z), t = q.on(I.s1); q.b(0, 0, 0, 1.7, 0.98, 0.2, C.white); t.b(0, 0.98, 0, 1.74, 0.04, 0.22, C.dsteel); t.b(0.72, 1.02, 0, 0.18, 0.1, 0.16, C.black); if (k < 3) { const w = (zs[k + 1] - z) / WM; for (const [e, s] of [[0.1, 1], [w - 0.1, -1]]) I.at(I.gl1, 59.1, Y, z).b(-0.2, 0.25, e + s * (w / 2 - 0.13) / 2, 0.03, 0.75, (w - 0.24) / 2, C.glass); t.b(0.3, 0.06, w / 2, 0.9, 0.008, w - 0.3, k === 2 ? C.blue : C.steel, { ink: null }); } });
          I.wall(I.gl1, 59.1, -16.2, 59.1, -15.5, Y, 0.55, 0.03, C.glass); I.wall(I.gl1, 59.1, -13.3, 59.1, -12.5, Y, 0.55, 0.03, C.glass); }

        const queue = (P) => { for (let i = 0; i < P.length - 1; i++) { const [a, b] = [P[i], P[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / (1.8 * WM))); for (let k = i ? 1 : 0; k <= n; k++) { const q = M(I.s1, a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n); q.K.tube([q.p(0, 0, 0), q.p(0, 0.03, 0)], 0.17 * WM, C.dsteel, { seg: 8, ink: 'f' }); q.r([0, 0.03, 0], [0, 0.98, 0], 0.028, C.dsteel, { cap: true }); }
            const d = Math.atan2(-(b[1] - a[1]), b[0] - a[0]); M(I.s1, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, d).b(0, 0.88, 0, L / WM, 0.055, 0.012, C.paint, { ink: null }); } }; INT.queue = queue;
        queue([[60.2, -15.42], [64.6, -15.42]]); queue([[60.2, -14.24], [63.7, -14.24]]); queue([[60.2, -13.37], [64.6, -13.37]]);
      }
