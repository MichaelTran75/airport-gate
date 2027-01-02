    (function farEdge() {
      const { C, T2 } = APX;
      const prism = (K, Q, xa, xb, col, ink) => { const a = Q.map(([y, z]) => [xa, y, z]), b = Q.map(([y, z]) => [xb, y, z]); K.fan(a, col); K.fan(b, col); K.strip([...a, a[0]], [...b, b[0]], col); if (ink) { K.poly(a, ink, true); K.poly(b, ink, true); a.forEach((p, i) => K.line(p, b[i], ink)); } };
      const E = AP.Kit(), F = AP.Kit(), G = AP.Kit();

      const XA = -30, XB = 4, cv = (t) => [0.12 + 1.6 * (1 - Math.cos(t * Math.PI / 2)), -45.1 - 0.85 * Math.sin(t * Math.PI / 2)], TT = Array.from({ length: 11 }, (_, i) => i / 10);
      prism(E, [[0, -44.95], [0.08, -44.95], [0.08, -46.15], [0, -46.15]], XA - 0.25, XB + 0.25, C.conc, 's');
      for (let i = 0; i < 7; i++) { const a = cv(0.02 + i * 0.14), b = cv(0.02 + i * 0.14 + 0.14), l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [-(b[1] - a[1]) / l * 0.022, (b[0] - a[0]) / l * 0.022]; prism(E, [a, b, [b[0] + n[0], b[1] + n[1]], [a[0] + n[0], a[1] + n[1]]], XA, XB, C.white, i === 6 ? 'h' : 's'); }
      for (let x = XA + 0.5; x <= XB; x += 1.5) {
        const A = TT.map(t => cv(t)), off = A.map(([y, z]) => [y - 0.02, z - 0.02]), s = (Q, d) => Q.map(([y, z]) => [x + d, y, z]);
        for (const d of [-0.02, 0.02]) { E.strip(s(off, d), s(off.map(([y, z], i) => [Math.max(0.08, y - 0.1 * (1 - i / 10)), z - 0.09 * i / 10]), d), C.steel); }
        E.box([x, 0.87, -46.03], [0.07, 1.58, 0.06], C.steel, { ink: 's' });
        for (const t of [0.35, 0.62]) { const p = cv(t); F.rod([x, p[0] - 0.06, p[1] - 0.06], [x, t > 0.5 ? 0.95 : 0.16, -46.0], 0.02, C.steel, { seg: 5, cap: false }); }
        F.box([x, 0.087, -46.03], [0.2, 0.014, 0.18], C.dsteel, { ink: 'f' }); F.box([x, 0.087, -45.2], [0.2, 0.014, 0.16], C.dsteel, { ink: 'f' });
        for (const [dx, z] of [[-0.075, -46.08], [0.075, -46.08], [-0.075, -45.98], [0.075, -45.98], [-0.075, -45.16], [0.075, -45.16]]) APX.nut(G, x + dx, 0.094, z, 0.013, 0.016, C.steel);
        for (let i = 0; i < 7; i++) { const p = cv(0.079 + i * 0.14); for (const d of [-0.012, 0.012]) G.box([x + d * 3, p[0] + 0.004, p[1] + 0.01], [0.018, 0.018, 0.018], C.dsteel, { ink: false }); }
        if (Math.round((x - XA) / 1.5) % 2) for (let i = 0; i < 7; i++) { const a = cv(0.02 + i * 0.14), b = cv(0.16 + i * 0.14); F.line([x, a[0] + 0.012, a[1] + 0.014], [x, b[0] + 0.012, b[1] + 0.014], 'f'); }
      }
      E.box([XA - 0.03, 0.9, -46.0], [0.05, 1.6, 0.05], C.orange, { ink: false }); E.box([XB + 0.03, 0.9, -46.0], [0.05, 1.6, 0.05], C.orange, { ink: false });

      const ZF = -46.62, FX0 = -43, FX1 = 43.8, HF = 1.2, yb = (x) => x > 36 ? 0.13 : 0;
      for (const [a, b] of [[FX0, 36], [36, FX1]]) { const y = yb(b); prism(E, [[y, ZF + 0.06], [y + 0.05, ZF + 0.06], [y + 0.05, ZF - 0.06], [y, ZF - 0.06]], a, b, C.conc, 's'); }
      const n = Math.round((FX1 - FX0) / 1.55), px = Array.from({ length: n + 1 }, (_, i) => FX0 + (FX1 - FX0) * i / n), P = (x, h, z = ZF) => [x, yb(x) + h, z];
      px.forEach((x, i) => {
        E.rod(P(x, 0.04), P(x, HF + 0.02), i % 8 ? 0.02 : 0.028, C.steel, { seg: 5 }); E.rod(P(x, HF), P(x, HF + 0.17, ZF - 0.15), 0.013, C.steel, { seg: 4 });
        if (i % 8 === 0) for (const s of [-1, 1]) if (px[i + s] !== undefined) F.rod(P(x, HF * 0.8), P(x + s * 0.75, 0.06), 0.015, C.steel, { seg: 5 });
        if (!i) return; const w = px[i - 1], y0 = yb((w + x) / 2), Y = (h) => y0 + h;
        E.line([w, Y(HF), ZF], [x, Y(HF), ZF], 'h'); for (const h of [0.08, 0.62]) F.line([w, Y(h), ZF], [x, Y(h), ZF], 's'); for (const k of [0.3, 0.63, 0.97]) F.line([w, Y(HF + 0.17 * k), ZF - 0.15 * k], [x, Y(HF + 0.17 * k), ZF - 0.15 * k], 's');
        const W = x - w, h0 = 0.07, h1 = HF - 0.01, hh = h1 - h0, p = 0.13; for (let u = -hh; u < W; u += p) for (const m of [0, 1]) { const a = Math.max(0, u), b = Math.min(W, u + hh); if (b - a < 0.02) continue; const X = (q) => m ? x - q : w + q; G.line([X(a), Y(h0 + a - u), ZF], [X(b), Y(h0 + b - u), ZF], 'r'); }
        if (i % 14 === 7) { F.box([(w + x) / 2, Y(0.78), ZF + 0.012], [0.36, 0.24, 0.01], C.wall, { ink: 'f' }); F.box([(w + x) / 2, Y(0.86), ZF + 0.019], [0.3, 0.05, 0.004], C.red, { ink: false }); for (let k = 0; k < 2; k++) F.line([(w + x) / 2 - 0.13, Y(0.76 - k * 0.04), ZF + 0.02], [(w + x) / 2 + 0.13, Y(0.76 - k * 0.04), ZF + 0.02], 'r'); }
      });
      APX.put(E, scene, { name: 'edge', cast: true }); APX.put(F, scene, { name: 'edge2', min: 2 }); APX.put(G, scene, { name: 'edge3', min: 6 });
    })();

    (function safetyIsland() {
      const { C, T2 } = APX, Y = 0.12, K = AP.Kit(), F = AP.Kit();
      const wheel = (x, y, z, r, w) => { K.rod([x, y, z - w / 2], [x, y, z + w / 2], r, C.rubber, { seg: 14, ink: 'f' }); K.rod([x, y, z - w / 2 - 0.004], [x, y, z + w / 2 + 0.004], r * 0.5, C.steel, { seg: 10 }); };

      for (const x of [19.35, 20.35]) {
        const z = 9, p = (h, d = 0) => [x, Y + 0.09 + h, z - h * 0.12 + d];
        K.tube([p(0), p(0.03), p(0.44), p(0.51), p(0.53)], [0.05, 0.085, 0.085, 0.045, 0.03], C.red, { seg: 14, ink: false }); K.loop(p(0.03), [0.086, 0, 0], [0, 0, 0.086], 'f', 14); K.loop(p(0.44), [0.086, 0, 0], [0, 0, 0.086], 'f', 14); K.tube([p(0.53), p(0.58)], 0.025, C.steel, { seg: 8 });
        K.rod([x - 0.14, Y + 0.11, z - 0.11], [x + 0.14, Y + 0.11, z - 0.11], 0.012, C.dsteel, { seg: 6 }); for (const s of [-1, 1]) { K.rod([x + s * 0.155, Y + 0.11, z - 0.11], [x + s * 0.115, Y + 0.11, z - 0.11], 0.11, C.rubber, { seg: 14, ink: 'f' }); K.rod([x + s * 0.158, Y + 0.11, z - 0.11], [x + s * 0.11, Y + 0.11, z - 0.11], 0.05, C.steel, { seg: 10 }); K.tube([[x + s * 0.09, Y + 0.02, z + 0.07], [x + s * 0.09, Y + 0.11, z - 0.09], [x + s * 0.09, Y + 0.66, z - 0.19], [x + s * 0.09, Y + 0.7, z - 0.25]], 0.011, C.dsteel, { seg: 6 }); }
        K.rod([x - 0.09, Y + 0.7, z - 0.25], [x + 0.09, Y + 0.7, z - 0.25], 0.012, C.dsteel, { seg: 6 }); K.box([x, Y + 0.02, z + 0.02], [0.2, 0.02, 0.14], C.dsteel, { ink: 'f' });
        F.box(p(0.28, 0.084), [0.09, 0.12, 0.006], C.white, { ink: 'r' }); for (let i = 0; i < 3; i++) F.loop(p(0.3 + i * 0.024, -0.02), [0.1, 0, 0], [0, 0, 0.1], 'r', 16); F.tube([p(0.55), [x + 0.06, Y + 0.7, z - 0.05], [x + 0.1, Y + 0.55, z - 0.02], [x + 0.1, Y + 0.3, z]], 0.01, C.black, { seg: 5 }); F.tube([[x + 0.1, Y + 0.3, z], [x + 0.1, Y + 0.2, z + 0.01]], [0.012, 0.032], C.black, { seg: 8 });
      }
      {
        const x = 21.55, z = 9; K.box([x, Y + 0.27, z], [0.6, 0.4, 0.4], C.wall, { ink: 's' });
        const q = [[Y + 0.47, z + 0.215], [Y + 0.5, z + 0.215], [Y + 0.6, z - 0.215], [Y + 0.47, z - 0.215]], a = q.map(([y, c]) => [x - 0.315, y, c]), b = q.map(([y, c]) => [x + 0.315, y, c]); K.fan(a, C.orange); K.fan(b, C.orange); K.strip([...a, a[0]], [...b, b[0]], C.orange); K.poly(a, 's', true); K.poly(b, 's', true); a.forEach((p, i) => K.line(p, b[i], 's'));
        for (const s of [-1, 1]) { wheel(x + s * 0.22, Y + 0.05, z - 0.15, 0.05, 0.04); K.rod([x + s * 0.22, Y, z + 0.15], [x + s * 0.22, Y + 0.08, z + 0.15], 0.018, C.dsteel, { seg: 6 }); K.rod([x + s * 0.27, Y + 0.42, z - 0.2], [x + s * 0.27, Y + 0.46, z - 0.3], 0.01, C.dsteel, { seg: 5 }); }
        K.rod([x - 0.27, Y + 0.46, z - 0.3], [x + 0.27, Y + 0.46, z - 0.3], 0.012, C.dsteel, { seg: 6 }); F.box([x, Y + 0.3, z + 0.202], [0.28, 0.16, 0.004], C.white, { ink: 'r' }); F.box([x, Y + 0.34, z + 0.205], [0.24, 0.03, 0.004], C.orange, { ink: false }); for (const s of [-1, 1]) F.box([x + s * 0.2, Y + 0.45, z + 0.21], [0.05, 0.07, 0.02], C.dsteel, { ink: 'r' });
      }
      {
        const x = 22.55, z = 9; APX.lathe(K, [[Y, 0.145], [Y + 0.15, 0.145], [Y + 0.155, 0.152], [Y + 0.165, 0.152], [Y + 0.17, 0.145], [Y + 0.3, 0.145], [Y + 0.305, 0.152], [Y + 0.315, 0.152], [Y + 0.32, 0.145], [Y + 0.45, 0.145], [Y + 0.45, 0.156], [Y + 0.47, 0.156], [Y + 0.53, 0.08]], 18, C.blue, { x, z, ink: { 0: 'f', 3: 'f', 7: 'f', 11: 's' } });
        F.box([x, Y + 0.24, z + 0.148], [0.14, 0.09, 0.006], C.white, { ink: 'r' }); K.rod([x, Y, z - 0.18], [x, Y + 0.6, z - 0.18], 0.016, C.steel, { seg: 6 }); F.box([x, Y + 0.38, z - 0.16], [0.06, 0.03, 0.05], C.dsteel, { ink: 'r' });
      }
      {
        const x = 23.5, z = 9; K.box([x, Y + 0.012, z], [0.24, 0.024, 0.24], C.steel, { ink: 'f' }); K.box([x, Y + 0.63, z], [0.07, 1.22, 0.07], C.white, { ink: 's' }); K.box([x, Y + 0.62, z + 0.06], [0.18, 0.24, 0.05], C.orange, { ink: 's' }); K.box([x, Y + 0.755, z + 0.08], [0.22, 0.02, 0.12], C.white, { ink: 'f' }); K.rod([x, Y + 0.62, z + 0.08], [x, Y + 0.62, z + 0.115], 0.042, C.red, { seg: 14, ink: 'f' });
        for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) APX.nut(F, x + dx * 0.09, Y + 0.024, z + dz * 0.09, 0.013, 0.016, C.dsteel); K.box([x, Y + 1.12, z + 0.045], [0.44, 0.26, 0.018], C.white, { ink: 'f' });
        const w = new THREE.Group(), s = AP.sign(['EMERGENCY', 'FUEL STOP'], 0.42, 0.24, { bg: '#8a4436', fg: '#f3efe0', px: 192 }), g = new THREE.Group(); s.position.set(x, Y + 1.12, z + 0.0575); w.add(s); g.add(w); scene.add(g); AP.tiers.push([w, 2]);
      }
      {
        const x = 24.35, z = 9; for (const s of [-1, 1]) K.tube([[x - 0.3, Y, z + s * 0.14], [x - 0.3, Y + 0.42, z + s * 0.14], [x + 0.12, Y + 0.42, z + s * 0.14], [x + 0.12, Y, z + s * 0.14]], 0.011, C.steel, { seg: 5 });
        for (const h of [0.14, 0.32]) { K.box([x - 0.09, Y + h, z], [0.42, 0.014, 0.28], C.steel, { ink: 'f' }); for (const s of [-1, 1]) { const o = x - 0.09 + s * 0.1, y = Y + h + 0.007, q = [[-0.07, 0], [0.07, 0], [0.03, 0.08], [-0.03, 0.08]], a = q.map(([d, e]) => [o + d, y + e, z - 0.12]), b = q.map(([d, e]) => [o + d, y + e, z + 0.12]); K.fan(a, C.dark); K.fan(b, C.dark); K.strip([...a, a[0]], [...b, b[0]], C.dark); F.poly(b, 'f', true); a.forEach((p, i) => F.line(p, b[i], 'f')); } }
        for (let i = 0; i < 3; i++) { const y = Y + i * 0.05; K.box([x + 0.32, y + 0.01, z], [0.2, 0.02, 0.2], C.dark, { ink: false }); APX.lathe(K, [[y + 0.02, 0.075], [y + 0.36, 0.017]], 12, C.orange, { x: x + 0.32, z }); } APX.lathe(K, [[Y + 0.27, 0.0545], [Y + 0.34, 0.0405]], 12, C.white, { x: x + 0.32, z, cap: false });
      }

      for (const x of [18.65, 24.55]) for (const z of [7.95, 10.05]) { APX.lathe(K, [[Y, 0.055], [Y + 0.5, 0.055], [Y + 0.53, 0.042], [Y + 0.545, 0.012]], 10, C.white, { x, z }); APX.lathe(K, [[Y + 0.34, 0.057], [Y + 0.43, 0.057]], 10, C.orange, { x, z, cap: false }); K.poly(APX.arc(0.056, 0, T2, 10, Y + 0.5, x, z), 'f'); }
      APX.put(K, scene, { name: 'safety', min: 1, cast: true }); APX.put(F, scene, { name: 'safety2', min: 5 });
    })();
