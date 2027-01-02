      {
        const k = duo(), { M, S } = k, c = [R0.x, 0, R0.z], P = (a, r, y) => [R0.x + r * Math.cos(a), y, R0.z + r * Math.sin(a)], U = (a) => [Math.cos(a), 0, Math.sin(a)], TA = -hd;
        const dA = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));

        const rib = (a, Q, t, col, ink) => { const n = [-Math.sin(a) * t, 0, Math.cos(a) * t]; prism(M, Q.map(([r, y]) => AP.add(P(a, r, y), n, -0.5)), n, col, ink); };
        annulus(M, c, 0.37, 0.545, 0.2, 0.226, AC.steel);
        for (let i = 0; i < 12; i++) { const a = (i + 0.5) / 12 * 2 * Math.PI, p = P(a, 0.485, 0.226); S.rod(p, [p[0], 0.262, p[2]], 0.009, AC.dsteel, { seg: 6, ink: null }); bolt(S, p, [0, 1, 0], 0.02, 0.017); }
        for (let i = 0; i < 12; i++) rib(i / 12 * 2 * Math.PI, [[0.375, 0.226], [0.52, 0.226], [0.52, 0.25], [0.375, 0.42]], 0.02, AC.panel, 'f');
        for (const y of [0.95, 1.6]) annulus(S, c, 0.37, 0.387, y, y + 0.012, AC.panel, { ink: 'f' });

        for (let i = 0; i < 10; i++) rib((i + 0.5) / 10 * 2 * Math.PI, [[0.375, 2.115], [0.98, 2.115], [0.98, 2.05], [0.375, 1.7]], 0.036, AC.white, 's');
        annulus(M, c, 0.3, 0.98, 2.1, 2.128, AC.white);
        annulus(M, c, 0.86, 1.1, 2.128, 2.15, AC.steel, { n: 32 }); annulus(M, c, 0.86, 1.13, 2.155, 2.181, AC.dsteel, { n: 32 });
        for (let i = 0; i < 32; i++) { const p = P((i + 0.5) / 32 * 2 * Math.PI, 1.04, 2.128); bolt(S, p, [0, -1, 0], 0.012, 0.012); }
        for (let i = 0; i < 48; i++) { const a = i / 48 * 2 * Math.PI; S.line(P(a, 1.314, 2.186), P(a, 1.314, 2.314), 'r'); }

        for (let i = 0; i < 16; i++) {
          const a = (i + 0.5) / 16 * 2 * Math.PI; if (dA(a, TA) < CUR[1] + 0.05 || dA(a, 0) < 0.72) continue;
          for (const [y0, y1] of [[2.33, 3.09], [3.66, 4.08]]) { M.line(P(a, 1.256, y0), P(a, 1.256, y1), 's'); for (let y = y0 + 0.06; y < y1; y += 0.16) for (const d of [-0.014, 0.014]) S.box(P(a + d, 1.253, y), [0.012, 0.009, 0.009], AC.steel, { ink: null, ry: -a }); }
        }
        for (const s of [-1, 1]) {
          const lo = s > 0 ? [0.69, TA - CUR[1] - 0.03] : [TA + CUR[1] + 0.03, 2 * Math.PI - 0.69]; for (const y of [3.095, 3.64]) annulus(M, c, 1.24, 1.284, y, y + 0.02, AC.white, { a0: lo[0], a1: lo[1], n: s > 0 ? 6 : 18, ink: 'f' });

          const a0 = TA + (s > 0 ? CUR[0] : -CUR[1]), a1 = a0 + CUR[1] - CUR[0];
          for (let a = a0 + 0.045; a < a1 - 0.03; a += 0.0345) M.line(P(a, 1.309, FLR + 0.12), P(a, 1.309, FLR + 1.7), 'f');
          for (const y of [FLR + 0.09, FLR + 1.7]) annulus(M, c, 1.285, 1.325, y, y + 0.03, AC.white, { a0, a1, n: 8, ink: 'f' });
          for (const y of [FLR + 0.6, FLR + 1.2]) annulus(S, c, 1.302, 1.314, y, y + 0.02, AC.panel, { a0: a0 + 0.03, a1: a1 - 0.03, n: 8, ink: 'r' });
        }

        annulus(M, c, 1.372, 1.4, 4.08, 4.115, AC.panel, { n: 24 });
        for (let i = 0; i < 24; i++) { const a = i / 24 * 2 * Math.PI; M.box(P(a, 1.025, 4.2555), [0.67, 0.013, 0.014], AC.white, { ry: -a, ink: 'f' }); }
        annulus(M, c, 0.67, 0.735, 4.25, 4.275, AC.panel, { n: 16, ink: 'f' }); annulus(M, c, 0.655, 0.695, 4.405, 4.437, AC.panel, { n: 16, ink: 'f' });
        M.box(P(2.2, 0.38, 4.447), [0.26, 0.035, 0.26], AC.panel, { ry: -2.2 }); S.rod(P(2.05, 0.38, 4.475), P(2.35, 0.38, 4.475), 0.008, AC.dsteel, { seg: 5, ink: null });
        M.rod(P(5.2, 0.5, 4.43), P(5.2, 0.5, 5.0), [0.008, 0.004], AC.dsteel, { seg: 5 }); S.box(P(5.2, 0.5, 4.44), [0.06, 0.02, 0.06], AC.steel);
        for (let i = 0; i < 4; i++) { const a = i / 4 * 2 * Math.PI + 0.4, r = 0.095; S.tube([P(a, r, 4.43), P(a, r, 4.57), P(a, 0.01, 4.6)], 0.005, AC.dsteel, { seg: 4 }); } annulus(S, c, 0.09, 0.1, 4.5, 4.507, AC.dsteel, { n: 12, ink: null });
        for (const a of [0.8, 2.0, 3.9, 5.5]) { const p = P(a, 1.2, 4.27); S.tube([AP.add(p, [-0.03, -0.01, 0]), AP.add(p, [-0.03, 0.05, 0]), AP.add(p, [0.03, 0.05, 0]), AP.add(p, [0.03, -0.01, 0])], 0.007, AC.steel, { seg: 5 }); }

        {
          const a = 1.16, r = 1.475, t = (d) => [-Math.sin(a) * d, 0, Math.cos(a) * d], Q = (d, rr, y) => AP.add(P(a, rr, y), t(d)), y0 = 0.32, yt = 4.62;
          for (const s of [-1, 1]) { M.tube([Q(s * 0.1, r, y0), Q(s * 0.1, r, yt), Q(s * 0.1, 1.3, yt), Q(s * 0.1, 1.24, 4.26)], 0.011, AC.steel, { seg: 6, ink: 's' }); for (const y of [2.25, 3.2, 4.12]) S.rod(Q(s * 0.1, r, y), Q(s * 0.1, y === 2.25 ? 1.3 : y > 4 ? 1.37 : 1.25, y), 0.009, AC.steel, { seg: 5, ink: null }); }
          for (let y = y0 + 0.07; y < yt - 0.1; y += 0.14) M.rod(Q(-0.1, r, y), Q(0.1, r, y), 0.007, AC.steel, { seg: 5, cap: false });
          for (const s of [-1, 1]) M.rod(Q(s * 0.1, r, 1.15), Q(s * 0.05, 0.38, 1.5), 0.01, AC.steel, { seg: 5 });
          const hoop = (y) => Array.from({ length: 9 }, (_, i) => { const b = -Math.PI / 2 + Math.PI * i / 8; return Q(0.17 * Math.sin(b) * (i === 0 || i === 8 ? 0.62 : 1), r + 0.02 + 0.3 * Math.cos(b), y); });
          const HY = []; for (let y = 1.35; y <= yt + 0.01; y += 0.4) HY.push(y);
          for (const y of HY) { const H = hoop(y); M.tube(H, 0.007, AC.steel, { seg: 4 }); }
          for (const i of [1, 3, 4, 5, 7]) M.tube([hoop(HY[0])[i], hoop(HY[HY.length - 1])[i]], 0.006, AC.steel, { seg: 4 });
          S.box(Q(0, r + 0.02, 0.75), [0.015, 0.7, 0.24], AC.panel, { ry: -a }); S.box(Q(0.09, r + 0.035, 0.75), [0.02, 0.04, 0.03], AC.dsteel, { ry: -a });
        }

        {
          const a = 0.93, W = [P(a, 1.39, 4.06), P(a, 1.335, 3.96), P(a, 1.335, 2.4), P(a, 1.36, 2.3), P(a, 1.36, 2.08), P(a, 1.2, 1.96), P(a, 0.56, 1.62), P(a, 0.44, 1.5), P(a, 0.44, 0.44), P(a, 0.57, 0.27)];
          M.tube(W, 0.026, AC.white, { seg: 8, ink: 'f' }); M.box(P(a, 1.4, 4.09), [0.09, 0.07, 0.1], AC.panel, { ry: -a, ink: 'f' });
          for (const y of [3.8, 3.2, 2.6]) S.box(P(a, 1.3, y), [0.09, 0.016, 0.075], AC.steel, { ry: -a, ink: 'r' }); for (const y of [1.35, 0.95, 0.55]) S.box(P(a, 0.415, y), [0.09, 0.016, 0.075], AC.steel, { ry: -a, ink: 'r' });
        }

        {
          const a = 1.95, t = [-Math.sin(a), 0, Math.cos(a)], Q = (d, r, y) => AP.add(P(a, r, y), t, d);
          M.box(Q(0, 0.43, 0.86), [0.1, 0.34, 0.2], AC.wall, { ry: -a }); S.box(Q(0.05, 0.488, 0.92), [0.018, 0.05, 0.04], AC.dsteel, { ry: -a }); S.box(Q(-0.05, 0.487, 0.96), [0.012, 0.02, 0.02], AC.orange, { ry: -a, ink: 'r' });
          for (let i = -1; i <= 1; i++) {
            M.tube([Q(i * 0.05, 0.415, 0.23), Q(i * 0.05, 0.415, 0.69)], 0.012, AC.steel, { seg: 6 });
            const e = AP.add(P(TA, 0.62, 2.01), [-Math.sin(TA), 0, Math.cos(TA)], i * 0.05), f = AP.add(P(TA, 1.3, 2.06), [-Math.sin(TA), 0, Math.cos(TA)], i * 0.05);
            M.tube([Q(i * 0.05, 0.415, 1.03), Q(i * 0.05, 0.415, 1.9), Q(i * 0.05, 0.47, 1.98), e, f], 0.012, AC.steel, { seg: 6 });
          }
          for (const y of [0.4, 1.25, 1.6]) S.box(Q(0, 0.4, y), [0.06, 0.018, 0.16], AC.dsteel, { ry: -a, ink: 'r' });
        }
        for (const a of [0.75, 1.72, 4.0, 5.3]) { M.box(P(a, 1.24, 2.13), [0.11, 0.05, 0.09], AC.panel, { ry: -a, ink: 'f' }); S.box(P(a, 1.25, 2.1), [0.08, 0.012, 0.065], AC.lamp, { ry: -a, ink: 'r' }); }
        { const p = P(1.4, 1.33, 2.2); S.rod(P(1.4, 1.3, 2.25), p, 0.012, AC.steel, { seg: 6 }); S.tube([p, AP.add(p, [0, -0.03, 0]), AP.add(p, [0, -0.055, 0])], [0.03, 0.03, 0.012], AC.black, { seg: 10 }); }
        settle(k, g, 'rotunda');
      }
