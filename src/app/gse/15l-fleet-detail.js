    function tugDetail(o, no) {
      const { C, V } = GD, Q = GD.kits(), [K, M, F] = Q;
      for (const s of [-1, 1]) {
        GD.tape(F, -0.62, 0.42, 0.53, s * 0.786, 0.05, 8); GD.lamp(M, F, V(-0.1, 0.66, s * 0.785), 0.09, 0.04, C.orange, s, 'z');
        for (let i = 0; i < 9; i++) F.rod(V(-1.62 + i * 0.12, 0.83, s * 0.786), V(-1.62 + i * 0.12, 0.83, s * 0.8), 0.011, C.steel, { seg: 6 });
        GD.rev(M, 'x', V(0.42, 0.44, s * 0.62), [[-0.3, 0.1], [-0.28, 0.13], [0.28, 0.13], [0.3, 0.1]], C.dsteel, 14, 'f'); for (const x of [0.25, 0.6]) GD.rev(F, 'x', V(x, 0.44, s * 0.62), [[-0.012, 0.137], [0.012, 0.137]], C.steel, 14);
        M.rod(V(0.72, 0.4, s * 0.55), V(0.86, 0.78, s * 0.6), 0.028, C.dark, { seg: 8, ink: 'f' }); M.tube([V(0.9, 0.42, s * 0.3), V(0.78, 0.55, s * 0.32), V(0.5, 0.6, s * 0.3)], 0.012, C.black, { seg: 6 });
        for (const x of [0.9, -1.0]) { const P = GD.arc(x, 0.42, 0.55, 0.14, Math.PI - 0.14, 12, s * 1.076); for (let i = 1; i < 12; i += 2) F.rod(P[i], V(P[i][0], P[i][1], P[i][2] + s * 0.012), 0.012, C.steel, { seg: 6 }); }
        M.box(V(1.71, 0.52, s * 0.62), [0.05, 0.09, 0.14], C.black, { ink: 'f' }); F.box(V(1.74, 0.52, s * 0.62), [0.012, 0.06, 0.11], C.lamp, { ink: '' });
      }
      for (let i = 0; i < 6; i++) F.box(V(-1.8, 1.056, -0.55 + i * 0.22), [0.24, 0.008, 0.1], C.dsteel, { ink: '' }); M.box(V(-1.8, 1.09, -0.38), [0.2, 0.07, 0.3], C.orange, { ink: 'f' }); GD.latch(F, -1.8, 1.09, -0.22, 1);
      GD.rev(M, 'y', V(0.62, 1.25, 0.3), [[0, 0.05], [0.03, 0.05], [0.031, 0.065], [0.055, 0.065]], C.black, 12, 'f'); F.line(V(1.25, 1.13, -0.7), V(1.25, 1.13, 0.7), 'f');
      const w = new THREE.Group(); o.add(w); GD.put(w, Q, 'tug-detail'); for (const s of [-1, 1]) { const m = GD.sign(w, no, 0.52, 0.15, 0.44, 0.69, s * 0.79, s > 0 ? 0 : Math.PI, { bg: AP.BE, fg: '#4a3728' }); } GD.sign(w, no, 0.4, 0.13, -1.997, 0.7, 0, -Math.PI / 2, { bg: '#4a3728', px: 128 });
      return o;
    }
    GD.arc = (x, y, R, a0, a1, n, z) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [x + R * Math.cos(a), y + R * Math.sin(a), z]; });
    (function fleetDetail() {
      const { C, V } = GD, PI = Math.PI;
      tugDetail(gpTug, 'KÉO 07');
      {
        const o = new THREE.Group(); pushTug.add(o); const Q = GD.kits(), [K, M, F] = Q;
        K.box(V(1.08, 0.72, 0.0), [0.14, 0.22, 0.44], C.dsteel, { ink: 's' }); for (let i = 0; i < 5; i++) { GD.rev(M, 'x', V(1.0, 0.79 - (i % 2) * 0.13, -0.17 + i * 0.085), [[0, 0.03], [-0.05, 0.03], [-0.051, 0.018], [-0.09, 0.018]], C.steel, 8); }
        for (const s of [-1, 1]) { for (const d of [0, 0.07]) M.tube(GD.smooth([V(0.98, 0.78 - d, s * (0.1 + d)), V(0.8, 0.86 - d, s * 0.3), V(0.78, 0.7 - d, s * 0.62), V(0.6, 0.72 - d, s * 0.86), V(0.2, 0.62 - d, s * 0.95)], 5), 0.02, C.black, { seg: 6 });
          GD.tape(F, 1.5, 4.5, 0.32, s * 1.806, 0.055, 18); for (let i = 0; i < 16; i++) F.rod(V(1.5 + i * 0.32, 1.323, s * 1.66), V(1.5 + i * 0.32, 1.337, s * 1.66), 0.016, C.steel, { seg: 6 });
          for (const x of [0.2, 5.4]) { const P = GD.arc(x, 0.55, 0.665, 0.16, PI - 0.16, 14, s * 2.164); for (let i = 1; i < 14; i += 2) F.rod(P[i], V(P[i][0], P[i][1], P[i][2] + s * 0.014), 0.014, C.steel, { seg: 6 }); K.box(V(x - (x < 1 ? 0.66 : 0.68), 0.36, s * 1.96), [0.025, 0.36, 0.3], C.black, { ink: 'f' }); }
          GD.lamp(M, F, V(-1.51, 0.66, s * 1.42), 0.18, 0.07, C.lamp, -1); M.box(V(-1.0, 1.035, s * 1.42), [0.7, 0.014, 0.6], C.dsteel, { ink: 'f' }); for (let i = 0; i < 9; i++) F.box(V(-1.3 + i * 0.075, 1.046, s * 1.42), [0.018, 0.01, 0.54], C.steel, { ink: '' });
          for (const y of [0.32, 0.58]) GD.bolts(F, 'y', V(-1.25, y + 0.015, s * 0.86), 0.06, 6, 0.009, 0.01, C.steel); K.rod(V(-0.35, 0.45, s * 0.99), V(-1.2, 0.45, s * 0.9), 0.05, C.dsteel, { seg: 10, ink: 'f' }); }
        for (let i = 0; i < 20; i++) for (let j = 0; j < 5; j++) F.box(V(3.95 + i * 0.12, 1.326, 0.42 + j * 0.24), [(i + j) % 2 ? 0.05 : 0.012, 0.008, (i + j) % 2 ? 0.012 : 0.05], C.dsteel, { ink: '' });
        GD.rev(M, 'y', V(1.75, 1.32, 1.35), [[0, 0.08], [0.03, 0.08], [0.031, 0.1], [0.07, 0.1]], C.black, 14, 'f'); GD.rev(M, 'y', V(3.9, 1.32, 0.15), [[0, 0.06], [0.05, 0.06], [0.051, 0.075], [0.08, 0.075]], C.blue, 12, 'f'); K.box(V(3.62, 1.44, -0.35), [0.3, 0.22, 0.5], C.panel, { ink: 's' }); GD.latch(F, 3.62, 1.5, -0.094, 1);
        M.rod(V(4.02, 2.53, -0.9), V(3.8, 2.62, -0.9), 0.018, C.black); M.box(V(3.76, 2.62, -0.9), [0.12, 0.08, 0.09], C.black, { ink: 'f' }); GD.rev(F, 'x', V(3.7, 2.62, -0.9), [[0, 0.03], [-0.012, 0.03]], C.glass, 10); for (const z of [-1.25, -0.55]) GD.rev(M, 'y', V(5.62, 2.52, z), [[0, 0.03], [0.05, 0.05], [0.06, 0.05]], C.alu, 10);
        GD.put(o, Q, 'push-detail'); for (const s of [-1, 1]) GD.sign(o, 'ĐẨY LÙI 01', 1.0, 0.2, 5.4 - 2.45, 1.09, s * 1.808, s > 0 ? 0 : PI, { bg: AP.BE, fg: '#4a3728' }); GD.sign(o, 'MAX 450 T', 0.8, 0.16, 6.512, 1.09, 0, PI / 2, { bg: AP.BE, fg: '#4a3728' });
      }
      {
        const o = new THREE.Group(); belt.add(o); const Q = GD.kits(), [K, M, F] = Q;
        K.box(V(-0.55, 0.42, 0), [0.4, 0.2, 0.7], C.dsteel, { ink: 's' }); for (let i = 0; i < 6; i++) { GD.rev(M, 'y', V(-0.55, 0.52, -0.27 + i * 0.108), [[0, 0.035], [0.07, 0.035], [0.071, 0.02], [0.12, 0.02]], i % 2 ? C.black : C.steel, 8); M.tube(GD.smooth([V(-0.36, 0.44, -0.27 + i * 0.108), V(-0.1, 0.52, -0.3 + i * 0.12), V(0.2, 0.42, -0.34 + i * 0.13), V(0.6, 0.4, -0.36 + i * 0.14)], 5), 0.02, C.black, { seg: 6 }); }
        for (const s of [-1, 1]) { GD.tape(F, -4.4, 1.5, 0.215, s * 1.168, 0.05, 30); for (let i = 0; i < 4; i++) GD.lamp(M, F, V(-3.9 + i * 1.5, 0.3, s * 1.166), 0.1, 0.04, C.orange, s, 'z'); for (let i = 0; i < 12; i++) F.rod(V(1.05 + i * 0.37, 0.93, s * 0.925), V(1.05 + i * 0.37, 0.93, s * 0.94), 0.014, C.steel, { seg: 6 });
          for (const x of [-0.9, 0.62]) { for (const e of [-1, 1]) K.quad(V(x + e * 0.02, 0.3, s * 0.82), V(x + e * 0.14, 0.3, s * 0.82), V(x + e * 0.02, 0.42, s * 0.82), V(x + e * 0.02, 0.42, s * 0.82), C.orange); } }
        GD.gauge(M, F, 'z', V(0.45, 0.6, 1.08), 0.06); F.box(V(0.7, 0.55, 1.076), [0.03, 0.24, 0.012], C.glass, { ink: 'f' }); GD.ext(K, M, F, 4.95, 0.95, 0.72, 0.42, 0.075); K.rod(V(4.9, 0.94, 0.35), V(4.9, 1.75, 0.35), 0.02, C.dsteel); GD.lamp(M, F, V(4.86, 1.78, 0.35), 0.26, 0.13, C.lamp, -1);
        GD.put(o, Q, 'loader-detail'); for (const s of [-1, 1]) { GD.sign(o, 'XE NÂNG 05', 0.78, 0.17, 3.05, 0.76, s * 0.922, s > 0 ? 0 : PI, { bg: AP.BE, fg: '#4a3728' }); GD.sign(o, '⚠ KẸP TAY', 0.5, 0.13, 4.7, 0.76, s * 0.922, s > 0 ? 0 : PI, { bg: '#df9e51', fg: '#2e2b26', min: 2 }); }

        const deck = (par, x0, x1, nm) => { const q = GD.kits(), [k, m, f] = q; for (const s of [-1, 1]) { const n = Math.round((x1 - x0) / 0.62); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; GD.rev(m, 'y', V(x, 0.12, s * 1.318), [[0, 0.03], [0.09, 0.03], [0.091, 0.018], [0.11, 0.018]], C.steel, 10); f.box(V(x, 0.11, s * 1.345), [0.08, 0.02, 0.07], C.dsteel, { ink: '' }); } } for (const x of [x0 + 0.3, x1 - 0.3]) m.box(V(x, 0.05, 0.2), [0.1, 0.03, 0.08], C.orange, { ink: 'f' }); const g = new THREE.Group(); par.add(g); GD.put(g, q, nm); };
        deck(belt.userData.lift.deckM, LD_G.x0 + 0.35, LD_G.x1 - 0.2, 'loader-deck'); deck(belt.userData.lift.deckF, LD_G.f0 + 1.0, LD_G.f1 - 0.35, 'loader-deck');
      }
    })();
