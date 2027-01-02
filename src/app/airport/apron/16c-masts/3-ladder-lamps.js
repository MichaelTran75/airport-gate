      {
        const K = M2, Q = M4, xl = (y) => -(RS(y) + 0.115), LW = 0.1, y0 = 0.55, y1 = PL + 0.55;
        const at = (y, dx, z) => [xl(y) + dx, y, z];
        for (const s of [-1, 1]) { K.tube([at(y0, 0, s * LW), at(y1, 0, s * LW)], 0.013, C.white, { seg: 5 }); K.line(at(y0, -0.013, s * LW), at(y1, -0.013, s * LW), 's'); }
        for (let y = y0 + 0.08; y < y1 - 0.02; y += 0.15) K.rod(at(y, 0, -LW), at(y, 0, LW), 0.008, C.steel, { seg: 4, cap: false });
        for (let y = y0 + 0.25; y < PL - 0.1; y += 0.95) for (const s of [-1, 1]) K.rod(at(y, 0, s * LW), [-RS(y) * 0.93, y, s * 0.07], 0.011, C.white, { seg: 4, cap: false });
        for (const s of [-1, 1]) K.rod([xl(y0) - 0.01, 0.4, s * LW], at(y0, 0, s * LW), 0.013, C.white, { seg: 5 });

        Q.rod(at(y0 + 0.1, 0.02, 0), at(y1, 0.02, 0), 0.007, C.steel, { seg: 4 }); Q.box(at(2.1, -0.005, 0), [0.03, 0.07, 0.03], C.orange, { ink: 'r' });

        const CR = 0.185, cg = (y, a) => at(y, -0.06 - CR * Math.cos(a) * 0.95, CR * Math.sin(a) * 0.95);
        for (const [a, b] of [[1.75, REST[0] - 0.06], [REST[0] + 0.62, REST[1] - 0.06], [REST[1] + 0.62, PL - 0.1]]) {
          const n = Math.round((b - a) / 0.45);
          for (let i = 0; i <= n; i++) { const y = a + (b - a) * i / n, P = [at(y, 0, -LW)]; for (let k = -4; k <= 4; k++) P.push(cg(y, k / 4 * 1.95)); P.push(at(y, 0, LW)); K.strip(P.map(p => [p[0], y - 0.013, p[2]]), P.map(p => [p[0], y + 0.013, p[2]]), C.white); K.poly(P, 's'); }
          for (const k of [-1.55, -0.78, 0, 0.78, 1.55]) { const p = cg(a, k), q = cg(b, k); K.strip([[p[0], a, p[2] - 0.01], [q[0], b, q[2] - 0.01]], [[p[0], a, p[2] + 0.01], [q[0], b, q[2] + 0.01]], C.white); K.line(p, q, 'f'); }
        }

        const deck = (y, r1, half, np) => {
          const rin = RS(y) - 0.005, a0 = half ? PI / 2 : 0, a1 = half ? PI * 1.5 : T2, n = half ? 14 : 24, rr = r1 - 0.015, P = (r, a, yy) => [r * Math.cos(a), yy, r * Math.sin(a)];
          if (half) { APX.ringPlate(K, y, 0.03, rin, 0.6, a0, PI * 5 / 6, 6, C.white, 's'); APX.ringPlate(K, y, 0.03, rin, 0.6, PI * 7 / 6, a1, 6, C.white, 's'); APX.ringPlate(K, y, 0.03, 0.6, r1, a0, a1, n, C.white, 's'); }
          const toe = APX.arc(r1, a0, a1, n, y), toe1 = toe.map(p => [p[0], y + 0.075, p[2]]); K.strip(toe, toe1, C.white); K.poly(toe1, 's');
          for (const [h, k] of [[0.55, 's'], [0.3, 'f']]) { K.tube(APX.arc(rr, a0, a1, n, y + h), 0.012, C.white, { seg: 5, cap: half }); K.poly(APX.arc(rr, a0, a1, n, y + h + 0.012), k); if (half) for (const a of [a0, a1]) K.rod(P(rr, a, y + h), P(rin, a, y + h), 0.01, C.white, { seg: 5, cap: false }); }
          for (let i = 0; i < np + (half ? 1 : 0); i++) { const a = a0 + (a1 - a0) * i / np; K.rod(P(rr, a, y - 0.02), P(rr, a, y + 0.55), 0.011, C.white, { seg: 5, cap: false }); }
          const nb = half ? 4 : 8, yb = y - 0.4; for (let i = 0; i < nb; i++) { const a = a0 + (a1 - a0) * (i + 0.5) / nb, ri = RS(yb) * 0.97, ro = r1 - 0.04; K.quad(P(ri, a, yb), P(ri, a, y - 0.035), P(ro, a, y - 0.035), P(ro, a, y - 0.075), C.white); K.line(P(ri, a, yb), P(ro, a, y - 0.075), 'f'); }
          for (let r = rin + 0.05; r < r1 - 0.02; r += 0.045) { const A = APX.arc(r, a0, a1, 36, y + 0.004); for (let i = 0; i < 36; i++) if (r > 0.6 || !inHole(a0 + (a1 - a0) * (i + 0.5) / 36)) Q.line(A[i], A[i + 1], 'r'); }
          for (let i = 0; i < 72; i++) { const a = a0 + (a1 - a0) * i / 72; Q.line(P(inHole(a) ? 0.6 : rin, a, y + 0.004), P(r1, a, y + 0.004), 'r'); }
        };
        for (const y of REST) deck(y, 0.72, true, 6);
        deck(PL, 0.75, false, 12);
      }

      {
        const LM = []; for (const M of MATS) for (const y of ROWS) for (const z of LZ) LM.push(M.clone().multiply(new THREE.Matrix4().makeTranslation(0.62, y, z)));
        const ct = Math.cos(TILT), st = Math.sin(TILT), tp = (x, y, z) => [x * ct - y * st, x * st + y * ct, z];
        const B = (K, c, d, col, ink) => K.box(tp(...c), d, col, { rz: TILT, ink: ink || false });
        const K = AP.Kit(); B(K, [0.045, 0, 0], [0.25, 0.46, 0.62], C.wall, 'h'); B(K, [0.176, 0, 0], [0.014, 0.38, 0.54], C.glass, 's'); APX.put(K, scene, { mats: LM, name: 'flood', cast: true });
        const Q = AP.Kit();
        for (let i = 0; i < 12; i++) B(Q, [-0.125, 0, -0.275 + i * 0.05], [0.09, 0.4, 0.01], C.panel, 'r');
        for (const s of [-1, 1]) { B(Q, [0.185, s * 0.21, 0], [0.03, 0.04, 0.62], C.white, 'f'); B(Q, [0.185, 0, s * 0.29], [0.03, 0.38, 0.04], C.white, 'f'); }
        for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) { const y = -0.142 + i * 0.095, z = -0.215 + j * 0.086, h = 0.03; Q.quad(tp(0.186, y - h, z - h), tp(0.186, y - h, z + h), tp(0.186, y + h, z + h), tp(0.186, y + h, z - h), C.lamp); }
        B(Q, [0.24, 0.232, 0], [0.14, 0.012, 0.63], C.white, 'f'); for (const s of [-1, 1]) { Q.tri(tp(0.17, 0.226, s * 0.312), tp(0.31, 0.226, s * 0.312), tp(0.17, 0.02, s * 0.312), C.white); Q.line(tp(0.31, 0.226, s * 0.312), tp(0.17, 0.02, s * 0.312), 'f'); }

        Q.box([-0.355, 0, 0], [0.03, 0.09, 0.7], C.steel, { ink: 'f' });
        for (const s of [-1, 1]) { Q.box([-0.155, 0, s * 0.342], [0.4, 0.07, 0.016], C.steel, { ink: 'f' }); Q.rod([0, 0, s * 0.31], [0, 0, s * 0.375], 0.024, C.dsteel, { seg: 6 }); Q.loop([0, 0, s * 0.352], [0.05, 0, 0], [0, 0.05, 0], 'r', 14); Q.rod([-0.34, 0, s * 0.2], [-0.318, 0, s * 0.2], 0.016, C.dsteel, { seg: 6 }); }

        B(Q, [-0.115, -0.12, 0.14], [0.11, 0.1, 0.16], C.wall, 'r'); { const a = tp(-0.17, -0.13, 0.14); Q.tube([a, [a[0] - 0.03, a[1] - 0.1, 0.15], [-0.35, -0.24, 0.2], [-0.42, -0.14, 0.24], [-0.42, -0.05, 0.25]], 0.009, C.black, { seg: 5 }); }
        APX.put(Q, scene, { mats: LM, name: 'flood2', min: 3 });
      }
