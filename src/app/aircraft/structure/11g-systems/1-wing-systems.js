      (function systems() {
        const C = SX.COL, { add, mix } = SX, { yOf, LEx, TEx, hT, PT, U_FS, U_RS } = WS, m = S747, K = SX.Kit();
        const v = (z, y, l) => P3(z, y, l), T = (P, r, col, o) => K.tube(P, Array.isArray(r) ? r.map(k => k * m) : r * m, col, o), R = (a, b, r, col, o) => K.rod(a, b, r * m, col, o), B = (z, y, l, w, h, d, col, o) => K.box(v(z, y, l), [w * m, h * m, d * m], col, o);
        const rng = (a, b, d) => { const P = [], n = Math.max(1, Math.round(Math.abs(b - a) / d)); for (let i = 0; i <= n; i++) P.push(a + (b - a) * i / n); return P; };

        const tank = (z, y, l, L, r, col) => { const q = [-0.5, -0.47, -0.4, 0.4, 0.47, 0.5]; T(q.map(t => v(z + t * L, y, l)), [0.35, 0.72, 1, 1, 0.72, 0.35].map(k => k * r), col, { seg: 12, ink: 's' }); for (const t of [-0.3, 0.3]) K.loop(v(z + t * L, y, l), [0, r * 1.03 * m, 0], [0, 0, r * 1.03 * m], 's', 14); };

        const FP = [], flow = (sys, P, r, d = 1) => { FP.push({ sys, P, r, d }); return P; };

        for (const sg of [1, -1]) {
          const w = (s, u, h) => { const y = yOf(s); return PT(sg, y, u, h * hT(y, u)); };
          T(flow(sg > 0 ? 'wR' : 'wL', [...rng(21.3, 3.6, 0.9).map(s => w(s, 0.088, 0.05)), v(10.9, -0.75, sg * 2.0), v(10.75, -1.25, sg * 1.35), v(9.7, -1.72, sg * 1.1)], 0.075 * m), 0.075, C.hot, { seg: 8, clamp: 0.36 });
          T(flow('ice', rng(12.6, 30.4, 0.9).map(s => w(s, 0.04, 0.1)), 0.035 * m), 0.035, C.hot, { seg: 6 });
          for (const Y of PYLS) if (Y.sg === sg) {
            const S = Y.S, P = S.filter((_, i) => i % 2 === 0 && i < S.length * 0.62).map(([x, a, b]) => [x, a + (b - a) * 0.36, Y.ez - 0.03 * sg]); const e = w(Y.s / m, 0.088, 0.05); K.tube(flow('b' + PYLS.indexOf(Y), [add(P[0], [0.02, -0.12, 0]), ...P.filter(p => p[0] > e[0] + 0.08), e], 0.034), 0.034, C.hot, { seg: 8, clamp: 0.14 });
            { const [x, a, b] = S[3]; K.box([x - 0.03, a + (b - a) * 0.36, Y.ez], [0.2, 0.1, 0.15], C.mech, { ink: 's' }); }
            { const i = Math.floor(S.length * 0.56), [x, a, b] = S[i], y = a + (b - a) * 0.3; K.tube([-0.17, -0.15, -0.1, 0.1, 0.15, 0.17].map(t => [x + t, y, Y.ez + 0.02]), [0.02, 0.043, 0.055, 0.055, 0.043, 0.02], C.hyd, { seg: 12, ink: 's' }); }
            for (const k of [0, 1]) { const [x, a, b] = S[Math.floor(S.length * 0.3) + k * 2]; K.tube([-0.05, -0.035, 0, 0.035, 0.05].map(t => [x + t, a + (b - a) * 0.68, Y.ez + 0.04]), [0.012, 0.038, 0.05, 0.038, 0.012], C.org, { seg: 10 }); }
            const wire = S.filter((_, i) => i % 2 === 0).map(([x, a, b]) => [x, b - 0.045, Y.ez + 0.06 * sg]); K.tube(wire, 0.01, C.elec, { seg: 5, clamp: 0.12 });

            const fs = w(Y.s / m, 0.2, -0.3), fe = 'f' + PYLS.indexOf(Y), es = Y.s / m; for (const s of es < 16 ? [5.0, 9.6] : [14.4, 19.2]) { flow(fe, rng(s, es, 0.95).map(q => w(q, 0.3, -0.55)), 0.042 * m); flow(fe, [w(s, 0.55, -0.6), w(s, 0.42, -0.62), w(s, 0.3, -0.55)], 0.026 * m); }
            K.tube(flow(fe, [w(es, 0.33, -0.55), fs, ...S.filter((q, i) => q[0] > fs[0] + 0.1 && i % 2 === 0).reverse().map(([x, a, b]) => [x, a + (b - a) * 0.55, Y.ez + 0.05 * sg])], 0.017), 0.017, C.fuel, { seg: 6, clamp: 0.16 }); K.box(w(Y.s / m, 0.165, -0.3), [0.07, 0.07, 0.07], C.lru, { ink: 's' });
          }

          T(rng(0.2, 30.6, 0.95).map(s => w(Math.max(1.11, s), 0.3, -0.55)), 0.042, C.fuel, { seg: 7, clamp: 0.6 });
          T([w(30.6, 0.3, -0.55), w(30.75, 0.5, -0.4), w(30.8, 0.75, -0.2), w(30.8, 1.0, 0), add(w(30.8, 1.0, 0), [-0.12, -0.01, 0])], 0.045, C.fuel, { seg: 7, ink: 's' });
          T(rng(4.2, 32.2, 0.95).map(s => w(s, 0.46, 0.82)), 0.026, C.comp, { seg: 6 });
          for (const s of [5.0, 9.6, 14.4, 19.2]) { for (const o of [0, 0.5]) { const a = w(s + o, 0.565, -0.62), b = w(s + o, 0.605, -0.62); K.rod(a, b, 0.06 * m, C.lru, { seg: 9, ink: 's' }); R(a, w(s + o, 0.52, -0.8), 0.025, C.fuel, { seg: 6 }); } T([w(s, 0.55, -0.6), w(s, 0.42, -0.62), w(s, 0.3, -0.55)], 0.026, C.fuel, { seg: 6 }); }

          { const M = (a, b) => flow('rf', rng(a, b, 0.95).map(s => w(Math.max(1.11, s), 0.3, -0.55)), 0.042 * m); if (sg > 0) M(0.2, 30); else { M(16.4, 0.2); M(16.4, 30); } }
          plane.userData.refuelAt = w(16.375, 0.13, -0.75);
          for (const s of [16.2, 16.55]) { const a = w(s, 0.13, -0.75); K.rod(a, add(a, [0, -0.045, 0]), 0.04, C.steel, { seg: 12, ink: 'h' }); if (sg < 0) flow('rf', [a, w(s, 0.2, -0.6), w(s, 0.3, -0.55)], 0.035 * m); T([a, w(s, 0.2, -0.6), w(s, 0.3, -0.55)], 0.035, C.fuel, { seg: 6 }); }
          for (let s = 4.6; s < 32; s += 1.9) { const a = w(s, 0.34, -0.85), b = w(s, 0.34, 0.8); K.rod(a, b, 0.018 * m, C.steel, { seg: 5 }); K.loop(b, [0.04 * m, 0, 0], [0, 0, 0.04 * m], 'f', 8); }

          for (const [u, h, c, r, d] of [[0.614, 0.25, C.hyd, 0.014, 1], [0.614, 0.05, C.hyd, 0.014, -1], [0.622, -0.6, C.hyd, 0.012, 1], [0.128, 0.45, C.elec, 0.022, -1], [0.632, 0.35, C.elec, 0.014, 1]]) T(flow(c === C.hyd ? 'hyd' : 'el', rng(3.4, 29.4, 0.95).map(s => w(s, u, h)), r * m, d), r, c, { seg: 5, clamp: 0.62 });
          for (const [a, b] of WS.SPOIL) for (const h of [0.05, 0.25]) K.line(w((a + b) / 2, 0.614, h), w((a + b) / 2 + 0.08, 0.64, 0.25), 's');
        }

        for (const l of [-1.2, 1.2]) { R(v(zRS + 0.35, -1.1, l), v(zRS + 0.02, -1.1, l), 0.09, C.lru, { seg: 10, ink: 's' }); T(flow('ctr', [v(zRS + 0.35, -1.1, l), v(zRS + 1.6, -1.15, l), v(zFS - 1.2, -0.95, l * 1.5), v(zFS - 1.9, -0.9, l * 2.2)], 0.04 * m), 0.04, C.fuel, { seg: 7, clamp: 0.5 }); }
