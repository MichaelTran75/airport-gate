      {
        const I = INT, C = I.C, m = WM, G = I.W(I.g0), S = I.W(I.s0), FN = I.W(I.f0), Y = H0;

        const carousel = (cx, cz, L, Wd, A = 0) => {
          const at = (K) => I.at(K, cx, 0, cz, A, 1), g = at(I.g0), s = at(I.s0), hw = Wd / 2, hl = L / 2 - hw;
          I.ring(g, hl, hw - 0.9, hw, Y, Y + 0.5, C.white, 's', 12);
          I.ring(g, hl, hw - 0.75, hw - 0.15, Y + 0.5, Y + 0.54, C.belt, null, 12);
          I.ring(s, hl, hw, hw + 0.025, Y + 0.36, Y + 0.44, C.rubber, null, 12); I.ring(s, hl, hw, hw + 0.012, Y, Y + 0.07, C.dsteel, null, 12);
          I.ring(s, hl, hw - 0.17, hw - 0.13, Y + 0.54, Y + 0.57, C.alu, 'f', 12); I.ring(s, hl, hw - 0.77, hw - 0.73, Y + 0.54, Y + 0.57, C.alu, 'f', 12);
          for (const x of [-hl * 0.8, 0, hl * 0.8]) for (const e of [-1, 1]) {
            s.b(x, Y, e * (hw - 0.98), 0.09, 0.56, 0.05, C.panel); s.b(x, Y + 0.42, e * (hw - 0.95), 0.05, 0.05, 0.02, C.red, { ink: null }); }
          const Q = I.flow.stad(hl, hw - 0.45), map = (p) => at(I.g0).p(p[0], Y + 0.541, p[1]); I.flow.slats(Q, map, 0.56, 0.22); return { L: Q.L, hl, r: hw - 0.45, at: (l) => map(Q.p(l)) };
        };
        const CA = [carousel(64.5, 14.6, 11, 4.2), carousel(65.0, 31.5, 11, 4.2)];

        { const x0 = 57.5, x1 = 62.05, z0 = 16.95, z1 = 18.68, xc = (x0 + x1) / 2, zc = (z0 + z1) / 2;
          G.b(xc, 0.3, zc, x1 - x0, 0.08, z1 - z0, C.panel); for (let x = x0 + 0.1; x < x1; x += 0.92) for (const z of [z0 + 0.08, zc, z1 - 0.08]) S.b(x, Y, z, 0.05, 0.16, 0.05, C.dsteel);
          for (let x = x0 + 0.06; x < x1 - 0.02; x += 0.075) FN.l([[x, 0.382, z0 + 0.05], [x, 0.382, z1 - 0.05]], 'r'); for (const x of [58.8, 60.1]) S.b(x, 0.375, zc, 0.03, 0.012, z1 - z0 - 0.1, C.alu, { ink: null }); }

        const SX0 = 65.8, SZ0 = 5.9, HL = 3.5, SR = 3, SY = 1.2, sg = I.at(I.g0, SX0, 0, SZ0, 0, 1), ss = sg.on(I.s0);
        I.ring(sg, HL, SR - 0.24, SR + 0.24, SY - 0.16, SY - 0.02, C.steel, 's', 12);
        I.ring(ss, HL, SR - 0.3, SR - 0.27, SY - 0.1, SY + 0.12, C.panel, 'f', 12);
        const per = 4 * HL + 2 * Math.PI * SR, nT = 81, pitch = per / nT, pos = (u) => { let d = u * per; if (d < 2 * HL) return [-HL + d, SR, 0]; d -= 2 * HL; const h = Math.PI * SR; if (d < h) { const a = Math.PI / 2 - d / SR; return [HL + SR * Math.cos(a), SR * Math.sin(a), Math.PI / 2 - a]; } d -= h; if (d < 2 * HL) return [HL - d, -SR, Math.PI]; d -= 2 * HL; const a = -Math.PI / 2 - d / SR; return [-HL + SR * Math.cos(a), SR * Math.sin(a), Math.PI / 2 - a]; };

        { const gap = [...[62.9, 65.25, 67.0, 68.8].map(x => [x - SX0 + HL, 0.27]), [2 * HL + SR * 0.88, 0.32], ...[69.56, 67.86].map(x => [3 * HL + Math.PI * SR - (x - SX0), 0.46])].sort((a, b) => a[0] - b[0]);
          const side = (l, r, y) => { const [x, z] = pos((l % per) / per), c = Math.max(-HL, Math.min(HL, x)), k = r / SR; return [SX0 + c + (x - c) * k, y, SZ0 + z * k]; };
          gap.forEach(([l, w], i) => { const a = l + w, q = gap[(i + 1) % gap.length], b = q[0] - q[1] + (i === gap.length - 1 ? per : 0), n = Math.max(1, Math.ceil((b - a) / 0.4)), L = (r, y) => Array.from({ length: n + 1 }, (_, k) => side(a + (b - a) * k / n, r, y)), o1 = L(SR + 0.3, SY + 0.12), i1 = L(SR + 0.27, SY + 0.12), o0 = L(SR + 0.3, SY - 0.1), i0 = L(SR + 0.27, SY - 0.1), K = I.g0;
            K.strip(i1, o1, C.panel); K.strip(o1, o0, C.panel); K.strip(i0, i1, C.panel); for (const k of [0, n]) K.quad(i1[k], o1[k], o0[k], i0[k], C.panel); for (const P of [o1, i1, o0]) K.poly(P, 's'); }); }
          for (let i = 0; i < 20; i++) { const [x, z, a] = pos((i + 0.5) / 20), q = I.at(I.s0, SX0 + x, 0, SZ0 + z, a, 1); for (const e of [-1, 1]) q.b(0, Y, e * 0.2, 0.05, SY - 0.16 - Y, 0.05, C.dsteel); q.b(0, 0.62, 0, 0.035, 0.035, 0.36, C.dsteel, { ink: null }); for (const e of [-1, 1]) q.on(I.f0).b(0, Y, e * 0.2, 0.1, 0.012, 0.1, C.dsteel); }

        G.b(SX0, Y, SZ0, 3.2, 0.12, 1.7, C.panel); for (const z of [-0.85, 0.85]) S.l([[SX0 - 1.6, 0.8, SZ0 + z], [SX0 + 1.6, 0.8, SZ0 + z]], 's');
        for (let k = 0; k <= 4; k++) for (const z of [-0.83, 0.83]) S.b(SX0 - 1.58 + k * 0.79, Y + 0.12, SZ0 + z, 0.03, 0.54, 0.03, C.dsteel, { ink: null });
        for (const z of [-0.83, 0.83]) S.b(SX0, 0.78, SZ0 + z, 3.2, 0.03, 0.03, C.dsteel, { ink: null });
        for (const x of [-0.7, 0.4]) { S.b(SX0 + x, Y + 0.12, SZ0, 0.8, 0.42, 0.34, C.white); S.b(SX0 + x, 0.68, SZ0 - 0.05, 0.3, 0.18, 0.03, C.black); S.b(SX0 + x, Y + 0.12, SZ0 + 0.42, 0.22, 0.22, 0.22, C.fabric); }

        for (const x of [62.9, 65.25, 67.0, 68.8]) {
          const q = I.at(I.g0, x, 0, 0, 0, 1), z0 = 9.24, z1 = 10.25, y0 = SY - 0.04, y1 = 0.78;
          q.q([-0.24, y0, z0], [0.24, y0, z0], [0.24, y1, z1], [-0.24, y1, z1], C.alu, 's'); q.q([-0.24, y0 - 0.05, z0], [0.24, y0 - 0.05, z0], [0.24, y1 - 0.05, z1], [-0.24, y1 - 0.05, z1], C.steel);
          for (const e of [-0.24, 0.24]) q.q([e, y0 + 0.14, z0], [e, y0 - 0.05, z0], [e, y1 - 0.05, z1], [e, y1 + 0.14, z1], C.panel, 's');
          for (const e of [-0.2, 0.2]) S.b(x + e, Y, z1 - 0.12, 0.05, 0.62, 0.05, C.dsteel);
          I.belt(G, [x, y1, z1 + 0.01], [x, 0.72, 12.62], 0.44, { y0: Y });
          S.b(x + 0.3, 0.98, z1 + 0.25, 0.05, 0.3, 0.2, C.dsteel); S.b(x + 0.3, Y, z1 + 0.25, 0.04, 0.84, 0.04, C.dsteel);
        }

        for (const zc of CKZ) {
          const n = 30, y0 = 2.32, y1 = 0.8, turns = 1.25, P = (r, y, k) => { const a = Math.PI / 2 - (1 - k / n) * turns * 2 * Math.PI; return [CKX + r * Math.cos(a) * -1, y, zc - r * Math.sin(a)]; }, yk = (k) => y0 + (y1 - y0) * k / n, L = (r, dy) => Array.from({ length: n + 1 }, (_, k) => P(r, yk(k) + dy, k));
          const a = L(0.1, 0.02), b = L(0.44, 0), c = L(0.46, 0.17), d = L(0.44, -0.05); I.g0.strip(a, b, C.alu); I.g0.strip(b, c, C.panel); I.g0.strip(b, d, C.steel); I.g0.poly(c, 's'); I.g0.poly(b, 's');
          G.c(CKX, Y, zc, 0.07, 2.28 - Y, C.dsteel, { seg: 8 }); G.b(CKX, Y, zc, 0.3, 0.02, 0.3, C.dsteel);
          G.q([CKX, 0.8, zc - 0.44], [CKX, 0.8, zc - 0.1], [77.0, 0.56, zc - 0.1], [77.0, 0.56, zc - 0.44], C.alu, 's'); for (const e of [-0.44, -0.1]) G.q([CKX, 0.94, zc + e], [CKX, 0.77, zc + e], [77.0, 0.53, zc + e], [77.0, 0.7, zc + e], C.panel, 's');
          for (const e of [-0.4, -0.14]) S.b(76.72, Y, zc + e, 0.05, 0.48, 0.05, C.dsteel);
        }

        const BY = 0.52; I.belt(G, [77.2, BY, 26.3], [77.2, BY, 6.4], 0.46, { y0: Y });
        I.belt(G, [76.95, BY, 7.0], [75.55, BY, 7.0], 0.44, { y0: Y }); I.belt(G, [75.35, BY, 7.2], [75.35, BY, 6.4], 0.44, { y0: Y });
        for (const x of [77.2, 75.35]) {
          const q = I.at(I.g0, x, 0, 4.75, Math.PI / 2, 1), t = q.on(I.s0);
          q.b(0, Y, 0, 1.5, 0.95, 0.98, C.white); for (const e of [-1, 1]) { q.b(e * 1.05, 0.36, 0, 0.62, 0.52, 0.66, C.panel); t.b(e * 1.05, Y, 0, 0.4, 0.22, 0.4, C.dsteel); t.b(e * 1.365, 0.5, 0, 0.012, 0.3, 0.48, C.rubber); }
          t.b(0, 1.09, 0, 0.5, 0.05, 0.8, C.steel); t.b(0.3, 0.45, 0.497, 0.5, 0.4, 0.014, C.panel); t.b(-0.42, 0.75, 0.497, 0.18, 0.12, 0.014, C.dsteel); t.b(-0.42, 0.95, 0.497, 0.06, 0.03, 0.014, C.orange, { ink: null }); for (let k = 0; k < 6; k++) q.on(I.f0).l([[0.1, 0.5 + k * 0.05, 0.506], [0.5, 0.5 + k * 0.05, 0.506]], 'r');
          I.belt(G, [x, BY, 3.12], [x, BY, 2.4], 0.44, { y0: Y });
        }
        I.belt(G, [77.45, 0.54, 2.16], [75.0, 0.6, 2.16], 0.42, { y0: Y }); I.belt(G, [74.98, 0.6, 2.16], [70.2, SY + 0.03, 2.16], 0.42, { y0: Y });
        I.belt(G, [70.6, SY + 0.03, 2.14], [69.2, SY + 0.02, 2.78], 0.36, { side: 0 });
        I.belt(G, [70.2, SY + 0.03, 2.16], [68.6, SY + 0.03, 2.16], 0.42, { y0: Y }); I.belt(G, [68.9, SY + 0.03, 2.14], [67.5, SY + 0.02, 2.78], 0.36, { side: 0 });

        I.belt(G, [71.9, SY + 0.02, 8.05], [72.62, 1.26, 8.75], 0.38, { side: 0 }); I.belt(G, [72.62, 1.24, 8.6], [72.62, 1.46, 10.6], 0.42, { top: FB }); I.belt(G, [72.62, 1.46, 10.6], [72.62, 1.46, 27.95], 0.42, { top: FB });
        I.belt(G, [72.83, 1.44, 28.12], [68.9, 1.44, 28.12], 0.42, { top: FB }); I.belt(G, [68.68, 1.42, 27.95], [68.68, 0.74, 29.62], 0.42, {});
        I.line = { CA, SX0, SZ0, HL, SR, SY, BY, per, pitch, nT, pos };

        G.b(XB0, FB - 0.34, 20.0, 0.4, 0.335, 3.9, C.wall); for (const z of [18.3, 21.6]) { G.b(XB0, Y, z, 0.36, FB - 0.34 - Y, 0.36, C.wall); for (const e of [-1, 1]) S.b(XB0 + e * 0.19, Y, z, 0.02, 0.5, 0.38, C.orange, { ink: null }); }

        const cart = (x, z, a, n) => { const q = I.at(I.g0, x, Y, z, a), t = q.on(I.s0); q.b(0, 0.42, 0, 2.3, 0.1, 1.3, C.steel); q.b(0, 1.95, 0, 2.3, 0.05, 1.35, C.panel); for (const e of [-1, 1]) { for (const f of [-1, 1]) { t.b(e * 1.1, 0.52, f * 0.62, 0.06, 1.43, 0.06, C.dsteel); t.r([e * 0.75, 0.2, f * 0.62], [e * 0.75, 0.2, f * 0.48], 0.2, C.rubber, { seg: 10, cap: true, ink: 'f' }); } t.b(e * 1.12, 0.52, 0, 0.03, 0.9, 1.2, C.panel); } t.r([1.15, 0.42, 0], [2.0, 0.3, 0], 0.03, C.dsteel);
          for (let k = 0; k < n; k++) I.bag(t, -0.8 + (k % 4) * 0.52, 0.52 + (k > 3 ? 0.34 : 0), I.rnd(-0.12, 0.12), Math.PI / 2, true); };
        cart(59.6, 35.6, 0.04, 6); cart(62.7, 35.6, -0.02, 4); cart(66.2, 35.55, 0, 7); cart(60.2, 27.3, 0.02, 3); cart(63.2, 27.2, 0, 5);
        for (const [x0, x1, z] of [[62.2, 67.0, 17.55], [62.2, 67.0, 25.6]]) { S.b((x0 + x1) / 2, 0.36, z, x1 - x0, 0.1, 0.05, C.orange); for (let x = x0; x <= x1 + 0.01; x += (x1 - x0) / 4) S.b(x, Y, z, 0.07, 0.36, 0.07, C.dsteel); }

        const hang = (x, z, y) => { for (const e of [-0.2, 0.2]) S.r([x + e, y, z], [x + e, FB, z], 0.007, C.dsteel); };
        G.b(59.6, 1.6, -3, 0.62, 0.26, 78, C.panel); for (let z = -41; z < 36; z += 3.03) { S.b(59.6, 1.585, z, 0.68, 0.29, 0.04, C.steel, { ink: null }); hang(59.6, z + 1.2, 1.86); FN.b(59.95, 1.66, z + 1.5, 0.1, 0.1, 0.3, C.dsteel); }
        G.b(73.35, 1.72, -3, 0.3, 0.05, 78, C.steel); S.b(73.35, 1.77, -3, 0.2, 0.03, 78, C.dsteel, { ink: null }); for (const e of [-1, 1]) S.b(73.35 + e * 0.15, 1.72, -3, 0.015, 0.1, 78, C.steel); for (let z = -41; z < 36; z += 2.2) { hang(73.35, z, 1.72); for (const e of [0]) FN.b(73.35, 1.712, z, 0.46, 0.012, 0.03, C.dsteel, { ink: null }); }
        for (const [x, r, c] of [[62.3, 0.035, C.red], [62.5, 0.05, C.green], [62.68, 0.05, C.blue], [71.6, 0.03, C.steel]]) { S.r([x, 1.9, -42], [x, 1.9, 36], r, c, { seg: 6 }); }
        for (let z = -40.5; z < 36; z += 3.03) { if (Math.abs(z - 20) < 1) continue; S.b(62.5, 1.835, z, 0.6, 0.02, 0.04, C.dsteel, { ink: null }); for (const e of [-0.25, 0.27]) FN.r([62.5 + e, 1.84, z], [62.5 + e, FB, z], 0.006, C.dsteel);
          FN.r([57.6, 1.93, z + 1], [73, 1.93, z + 1], 0.014, C.steel, { seg: 4 }); for (let x = 58.6; x < 73; x += 1.8) FN.r([x, 1.93, z + 1], [x, 1.85, z + 1], 0.012, C.alu, { seg: 4 }); }
        for (let z = -40; z < 36; z += 4.55) for (const x of [66.2, 69.6]) { S.b(x, 1.8, z, 0.1, 0.05, 1.2, C.lamp); for (const e of [-0.5, 0.5]) FN.r([x, 1.85, z + e], [x, FB, z + e], 0.005, C.dsteel, { seg: 3 }); }

        for (const z of [18.72, 24.62]) FN.b(65.2, Y, z, 10.6, 0.004, 0.06, C.orange, { ink: null });
      }
