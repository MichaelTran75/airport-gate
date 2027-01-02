      {
        const k = duo(), { M, S } = k, mx = [], y0 = FLR - 0.13, COLX = [28, 36, 43.6];
        for (let x = fx0 + 0.3; x <= fx1 - 0.3 + 1e-6; x += 1.1) mx.push(x);
        for (const s of [-1, 1]) {
          const z = (d) => FZ + s * d;
          skin(k, { x0: fx0 + 0.3, x1: fx1 - 0.3, zc: FZ, zw: 0.78, s, yb: FLR + 0.05, ys: FLR + 0.79, yh: FLR + 1.39, yt: FLR + 1.64, mx, mw: 0.025, zg: 0.81, wave: 1.1 / 15 });
          for (const y of [FLR + 0.03, y0 + 0.012]) M.box([fcx, y, z(0.83)], [fL, 0.024, 0.055], AC.white, { ink: 's' });
          mx.forEach((x, i) => { if (i % 2) return; M.box([x, FLR + 0.4, z(0.802)], [0.07, 0.72, 0.045], AC.white, { ink: 's' }); M.box([x, FLR - 0.05, z(0.815)], [0.016, 0.13, 0.03], AC.white, { ink: 'f' });
            for (const [dx, dy] of [[-0.02, 0.1], [0.02, 0.1], [-0.02, 0.7], [0.02, 0.7]]) bolt(S, [x + dx, FLR + dy, z(0.8245)], [0, 0, s], 0.008, 0.008); });

          const gx0 = fx0 + 0.35, gx1 = fx1 - 0.1, gy0 = FLR + 1.6, gz = 0.9;
          M.box([(gx0 + gx1) / 2, gy0, z(gz - 0.045)], [gx1 - gx0, 0.09, 0.008], AC.panel, { ink: 'f' }); M.box([(gx0 + gx1) / 2, gy0, z(gz + 0.03)], [gx1 - gx0, 0.08, 0.008], AC.panel, { ink: 's' }); M.box([(gx0 + gx1) / 2, gy0 - 0.042, z(gz - 0.007)], [gx1 - gx0, 0.008, 0.082], AC.panel, { ink: null });
          for (const x of [gx0, gx1]) M.box([x, gy0, z(gz - 0.007)], [0.008, 0.09, 0.082], AC.panel, { ink: 'f' });
          for (let x = gx0 + 0.45; x < gx1; x += 1.1) S.box([x, gy0 + 0.035, z(gz - 0.007)], [0.012, 0.008, 0.075], AC.steel, { ink: 'r' });
          for (const cx of COLX) {
            const x = cx + 0.3, W = [[x, gy0 - 0.04, z(0.893)], [x, gy0 - 0.12, z(0.88)], [x, FLR + 0.05, z(0.88)], [x, FLR - 0.12, z(0.86)], [x, FLR - 0.22, z(0.8)], [cx + 0.21, FLR - 0.6, z(0.12)], [cx + 0.205, FLR - 0.72, z(0.06)], [cx + 0.205, 0.36, z(0.06)], [cx + 0.29, 0.23, z(0.06)]];
            M.tube(W, 0.021, AC.white, { seg: 7, ink: 'f' }); for (const y of [FLR + 1.3, FLR + 0.7, FLR + 0.2]) S.box([x, y, z(0.85)], [0.065, 0.014, 0.08], AC.steel, { ink: 'r' }); for (const y of [0.6, 1.2]) S.box([cx + 0.19, y, z(0.06)], [0.05, 0.014, 0.06], AC.steel, { ink: 'r' });
          }

          for (let x = fx0 + 2.5; x < fx1 - 1; x += 5.5) { S.box([x, FLR + 0.68, z(0.815)], [0.13, 0.05, 0.05], AC.panel, { ink: 'f' }); S.box([x, FLR + 0.65, z(0.822)], [0.11, 0.014, 0.05], AC.lamp, { ink: 'r' }); }

          for (let x = 44.7, i = 0; x < 55.3; x += 0.3, i++) M.box([x + 0.15, y0 + 0.065, z(0.822)], [0.3, 0.05, 0.03], i % 2 ? AC.orange : AC.white, { ink: null });
          { const t = AP.sign('4,0 m', 0.46, 0.2, { bg: AP.BE, fg: '#4a3728' }), h = new THREE.Group(); t.position.set(50, FLR + 0.18, z(0.868)); if (s < 0) t.rotation.y = Math.PI; h.add(t); const w = new THREE.Group(); w.add(h); g.add(w); AP.tiers.push([h, 2]); M.box([50, FLR + 0.18, z(0.845)], [0.5, 0.24, 0.036], AC.orange, { ink: 's' }); }
        }

        const yR = FLR + 1.78; let j = 0;
        for (let x = fx0 + 0.55; x < fx1 - 0.2; x += 0.55, j++) { M.box([x, yR + 0.006, FZ], [0.014, 0.013, 1.67], AC.white, { ink: null }); M.line([x, yR + 0.016, FZ - 0.84], [x, yR + 0.016, FZ + 0.84], j % 2 ? 's' : 'f'); }
        const wx0 = fx0 + 0.5, wx1 = fx1 - 5.6, WK = FZ - 0.42;
        M.box([(wx0 + wx1) / 2, yR + 0.045, WK], [wx1 - wx0, 0.014, 0.3], AC.panel, { ink: 's' });
        for (let x = wx0 + 0.1; x < wx1; x += 1.1) for (const d of [-0.12, 0.12]) M.box([x, yR + 0.024, WK + d], [0.05, 0.03, 0.03], AC.steel, { ink: null });
        for (let x = wx0 + 0.05; x < wx1; x += 0.05) S.line([x, yR + 0.0535, WK - 0.145], [x, yR + 0.0535, WK + 0.145], 'r');
        for (let x = wx0 + 0.3; x < wx1; x += 2.2) { M.rod([x, yR, FZ - 0.08], [x, yR + 0.3, FZ - 0.08], 0.009, AC.steel, { seg: 6 }); S.box([x, yR + 0.012, FZ - 0.08], [0.07, 0.016, 0.07], AC.dsteel, { ink: 'r' }); }
        { const n = Math.floor((wx1 - wx0 - 0.3) / 2.2); M.rod([wx0 + 0.3, yR + 0.29, FZ - 0.08], [wx0 + 0.3 + n * 2.2, yR + 0.29, FZ - 0.08], 0.004, AC.dsteel, { seg: 4 }); }
        for (const x of [26.3, 34.6, 42.8]) { M.box([x, yR + 0.05, FZ + 0.42], [0.34, 0.09, 0.34], AC.white); M.rod([x, yR + 0.09, FZ + 0.42], [x, yR + 0.18, FZ + 0.42], 0.11, AC.panel, { seg: 14, ink: 's' }); M.tube([[x, yR + 0.2, FZ + 0.42], [x, yR + 0.225, FZ + 0.42], [x, yR + 0.25, FZ + 0.42]], [0.165, 0.155, 0.05], AC.white, { seg: 14, ink: 'f' }); for (let i = 0; i < 6; i++) { const a = i / 6 * 2 * Math.PI; S.rod([x + 0.1 * Math.cos(a), yR + 0.18, FZ + 0.42 + 0.1 * Math.sin(a)], [x + 0.12 * Math.cos(a), yR + 0.205, FZ + 0.42 + 0.12 * Math.sin(a)], 0.006, AC.dsteel, { seg: 4 }); } }

        for (const cx of COLX) {
          const c = [cx, 0, FZ], yb = 0.22, yc = FLR - 0.31;
          M.box([cx, yb + 0.012, FZ], [0.46, 0.024, 0.46], AC.steel);
          for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2, u = [Math.cos(a), 0, Math.sin(a)], v = [-Math.sin(a) * 0.018, 0, Math.cos(a) * 0.018], q = (r, y) => [cx + u[0] * r - v[0] / 2, y, FZ + u[2] * r - v[2] / 2]; prism(M, [q(0.165, yb + 0.024), q(0.225, yb + 0.024), q(0.225, yb + 0.05), q(0.165, yb + 0.2)], v, AC.panel, 'f');
            const e = a + Math.PI / 4, p = [cx + 0.27 * Math.cos(e), yb + 0.024, FZ + 0.27 * Math.sin(e)]; bolt(S, p, [0, 1, 0], 0.019, 0.016); S.rod(p, AP.add(p, [0, 0.036, 0]), 0.008, AC.dsteel, { seg: 6 }); }
          for (const s of [-1, 1]) { prism(M, [[cx - 0.02, yc, FZ + s * 0.16], [cx - 0.02, yc, FZ + s * 0.6], [cx - 0.02, yc - 0.03, FZ + s * 0.6], [cx - 0.02, yc - 0.34, FZ + s * 0.16]], [0.04, 0, 0], AC.white);
            M.box([cx, FLR - 0.158, FZ + s * 0.55], [0.26, 0.022, 0.16], AC.black, { ink: 'f' }); M.box([cx, FLR - 0.139, FZ + s * 0.55], [0.3, 0.016, 0.19], AC.steel, { ink: 'f' });
            for (const d of [-0.19, 0.19]) { bolt(S, [cx + d, FLR - 0.17, FZ + s * 0.55], [0, 1, 0], 0.014, 0.02); M.box([cx + d, FLR - 0.24, FZ + s * 0.55], [0.018, 0.13, 0.2], AC.white, { ink: 'f' }); }
            M.box([cx - 0.29, FLR - 0.23, FZ + s * 0.42], [0.09, 0.06, 0.1], AC.panel, { ink: 'f' }); S.box([cx - 0.3, FLR - 0.265, FZ + s * 0.42], [0.07, 0.012, 0.08], AC.lamp, { ink: 'r' }); }
          annulus(S, c, 0.165, 0.176, 1.1, 1.11, AC.panel, { ink: 'r', n: 12 });
          if (cx > 40) for (let i = 0; i < 6; i++) annulus(M, c, 0.165, 0.182, 0.46 + i * 0.09, 0.55 + i * 0.09, i % 2 ? AC.white : AC.orange, { ink: i ? null : 'f', n: 12 });
        }

        {
          const y = FLR + 0.14, z = (d) => FZ - d, a = fx0 + 0.45, b = fx1 - 0.15, m = (a + b) / 2, L = b - a;
          for (const d of [0.87, 0.99]) M.box([m, y, z(d)], [L, 0.045, 0.008], AC.steel, { ink: 'f' }); M.box([m, y - 0.018, z(0.93)], [L, 0.006, 0.12], AC.steel, { ink: null });
          for (const [d, r, c] of [[0.89, 0.011, AC.black], [0.915, 0.009, AC.dsteel], [0.938, 0.011, AC.black], [0.965, 0.013, AC.dsteel]]) M.rod([a, y - 0.015 + r, z(d)], [b, y - 0.015 + r, z(d)], r, c, { seg: 5 });
          for (let x = a + 0.3; x < b; x += 1.1) { prism(S, [[x - 0.01, y - 0.021, z(0.8)], [x - 0.01, y - 0.021, z(0.995)], [x - 0.01, y - 0.035, z(0.995)], [x - 0.01, y - 0.09, z(0.8)]], [0.02, 0, 0], AC.steel, 'f'); }
          for (let x = a + 0.1; x < b; x += 0.18) S.line([x, y - 0.014, z(0.873)], [x, y - 0.014, z(0.987)], 'r');
        }

        for (const [x, w] of [[fx0 + 0.27, 0.1], [fx1 - 0.42, 0.16]]) { for (const s of [-1, 1]) M.box([x, FLR + 0.86, FZ + s * 0.812], [w, 1.58, 0.07], AC.panel); M.box([x, yR + 0.008, FZ], [w, 0.03, 1.72], AC.panel); }

        {
          const x = 25.2, y = yR + 0.42, t = AP.sign('A1', 0.86, 0.5, { bg: '#4a3728' }), h = new THREE.Group(); t.position.set(x, y, FZ + 0.692); h.add(t); const w = new THREE.Group(); w.add(h); g.add(w); AP.tiers.push([h, 1.2]);
          M.box([x, y, FZ + 0.65], [0.94, 0.58, 0.075], AC.white); for (const d of [-0.33, 0.33]) { M.rod([x + d, yR, FZ + 0.65], [x + d, y - 0.28, FZ + 0.65], 0.016, AC.steel, { seg: 6 }); M.rod([x + d, yR, FZ + 0.32], [x + d, y + 0.1, FZ + 0.61], 0.011, AC.steel, { seg: 5 }); }
          M.box([x, y + 0.33, FZ + 0.76], [0.8, 0.03, 0.06], AC.panel, { ink: 'f' }); S.box([x, y + 0.312, FZ + 0.76], [0.74, 0.008, 0.045], AC.lamp, { ink: 'r' }); for (const d of [-0.3, 0.3]) S.box([x + d, y + 0.33, FZ + 0.7], [0.02, 0.02, 0.1], AC.steel, { ink: 'r' });
        }
        settle(k, g, 'corridor');
      }
