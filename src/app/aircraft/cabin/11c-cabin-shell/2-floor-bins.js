        const blocks = [];
        const floorAO = (deck) => cv(2048, 256, (g, w, h) => {
          g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); const X = (x) => (x + 27) / 60 * w, Z = (z) => (z + 3.4) / 6.8 * h, y0 = deck ? UD : MD;
          const blob = (x, z, dx, dz, a, bl) => { g.save(); g.shadowColor = 'rgba(0,0,0,' + a + ')'; g.shadowBlur = bl; g.shadowOffsetX = 5000; g.fillStyle = '#000'; g.fillRect(X(x - dx / 2) - 5000, Z(z - dz / 2), dx / 60 * w, dz / 6.8 * h); g.restore(); };
          for (const q of CAB.seats) if (Math.abs(q.y - y0) < 0.5) { const big = q.k === 'f' || q.k === 'j'; blob(q.z - 0.03, q.l, big ? 0.95 : 0.55, big ? 0.62 : 0.44, 0.75, 9); blob(q.z - 0.05, q.l, big ? 1.25 : 0.8, big ? 0.7 : 0.46, 0.35, 22); }
          for (const [x, z, dx, dz, d] of blocks) if (!!d === !!deck) { blob(x, z, dx + 0.1, dz + 0.06, 0.6, 14); }
          for (const s of [-1, 1]) blob(3, s * 3.35, 60, 0.35, 0.6, 20);
        });
        const floorG = (x0, x1, y, hole) => { const G = [], U = [], Q = [], st = 0.25; let k = 0; for (let x = x0; x < x1 - 1e-6; x += st) { const xb = Math.min(x1, x + st), n = 8, ha = hw(x, y + 0.02) - 0.03, hb = hw(xb, y + 0.02) - 0.03; for (let j = 0; j < n; j++) { const za = -ha + 2 * ha * j / n, zb = -ha + 2 * ha * (j + 1) / n, zc = -hb + 2 * hb * j / n, zd = -hb + 2 * hb * (j + 1) / n; if (hole && inStair((x + xb) / 2, (za + zb) / 2)) continue; for (const [a, b] of [[x, za], [xb, zc], [xb, zd], [x, zb]]) { G.push(a, y, b); U.push(a * 2.2, b * 2.2); } Q.push(k, k + 2, k + 1, k, k + 3, k + 2); k += 4; } } return bg(G, null, U, Q); };

        const loft = (key, prof, x0, x1, n = 1) => {
          const G = [], U = [], Q = []; let L = 0; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, p = prof(x); L = p.length; let d = 0; p.forEach(([y, z], j) => { if (j) d += Math.hypot(y - p[j - 1][0], z - p[j - 1][1]); G.push(x, y, z); U.push(x * 2, d * 2); }); }
          for (let i = 0; i < n; i++) for (let j = 0; j < L - 1; j++) { const a = i * L + j; Q.push(a, a + L, a + L + 1, a, a + L + 1, a + 1); }
          K.add(key, bg(G, null, U, Q));
          for (const x of [x0, x1]) { const p = prof(x), H = [], q = [], c = p.reduce((a, v) => [a[0] + v[0] / L, a[1] + v[1] / L], [0, 0]); H.push(x, c[0], c[1]); p.forEach(v => H.push(x, v[0], v[1])); for (let j = 1; j < L; j++) q.push(0, j, j + 1); K.add(key, bg(H, null, H.filter((_, i) => i % 3 < 2), q)); }
        };
        const curve = (pts, n = 26) => { const c = new THREE.CatmullRomCurve3(pts.map(([a, b]) => new THREE.Vector3(a, b, 0)), false, 'centripetal'); return c.getPoints(n).map(v => [v.x, v.y]); };
        const binSide = curve([[0, 0.0], [0.26, -0.045], [0.46, -0.03], [0.575, 0.05], [0.6, 0.17], [0.55, 0.34], [0.43, 0.48], [0.26, 0.56], [0, 0.58]]);
        const rowsX = (deck) => CAB.rows.filter(r => Math.abs(r.y - deck) < 0.5);
        const sideBins = (x0, x1, yb, sc, deck) => {
          const n = Math.max(1, Math.round((x1 - x0) / 1.02)), L = (x1 - x0) / n;
          for (const s of [-1, 1]) for (let k = 0; k < n; k++) {
            const a = x0 + k * L + 0.004, b = a + L - 0.008; if (deck === UD && s < 0 && b < STAIR[1] - 0.2 && false) continue;
            loft('wall', (x) => binSide.map(([d, u]) => [yb + u * sc, s * (hw(x, yb + 0.25) - 0.075 - d * sc)]), a, b);
            const z = s * (hw((a + b) / 2, yb + 0.25) - 0.075 - 0.592 * sc); K.add('plaG', rb(0.16, 0.035, 0.012, 0.005, [1, 1, 1], null, 2), (a + b) / 2, yb + 0.1 * sc, z); K.add('seam', rb(L - 0.02, 0.004, 0.01, 0.0015, [1, 1, 1], null, 1), (a + b) / 2, yb + 0.055 * sc, s * (hw((a + b) / 2, yb + 0.25) - 0.075 - 0.578 * sc));
          }
          for (const r of rowsX(deck)) if (r.z > x0 && r.z < x1 + 0.4) for (const s of [-1, 1]) { const z = (d) => s * (hw(r.z, yb + 0.25) - 0.075 - d * sc), x = r.z + 0.1; K.add('plaL', rb(0.24, 0.02, 0.24 * sc, 0.008, [1, 1, 1], null, 2), x, yb - 0.045, z(0.24)); for (let q = -1; q < 2; q++) { K.add('lampW', cyl(0.012, 0.012, 0.004, 12), x - 0.06, yb - 0.057, z(0.24 + q * 0.07)); K.add('black', new THREE.TorusGeometry(0.014, 0.005, 6, 12), x + 0.05, yb - 0.057, z(0.24 + q * 0.07), Math.PI / 2); } }
        };
        const midBins = (x0, x1) => {
          const n = Math.max(1, Math.round((x1 - x0) / 1.02)), L = (x1 - x0) / n, W = 0.74;
          const half = curve([[0.0, 2.36], [0.42, 2.35], [0.62, 2.37], [0.725, 2.45], [0.74, 2.56], [0.69, 2.72], [0.57, 2.85], [0.42, 2.93], [0.36, 3.14]], 22);
          for (let k = 0; k < n; k++) { const a = x0 + k * L + 0.004, b = a + L - 0.008; for (const s of [-1, 1]) { loft('wall', () => half.map(([d, y]) => [y, s * d]), a, b); K.add('plaG', rb(0.16, 0.035, 0.012, 0.005, [1, 1, 1], null, 2), (a + b) / 2, 2.49, s * 0.738); K.add('seam', rb(L - 0.02, 0.004, 0.01, 0.0015, [1, 1, 1], null, 1), (a + b) / 2, 2.44, s * 0.716); } }
          for (const r of rowsX(MD)) if (r.z > x0 && r.z < x1 + 0.4) { const x = r.z + 0.1; K.add('plaL', rb(0.24, 0.02, 0.5, 0.008, [1, 1, 1], null, 2), x, 2.345, 0); for (const q of [-0.18, -0.06, 0.06, 0.18]) { K.add('lampW', cyl(0.012, 0.012, 0.004, 12), x - 0.06, 2.333, q); K.add('black', new THREE.TorusGeometry(0.014, 0.005, 6, 12), x + 0.05, 2.333, q, Math.PI / 2); } }
        };
        const ZONES = [[16.15, 25.45], [7.95, 12.0], [2.2, 6.95], [-8.75, 0.95], [-16.9, -11.25]];
        for (const [a, b] of ZONES) { sideBins(a, b, 2.24, 1, MD); midBins(a, b); }
        sideBins(27.2, 30.2, 2.24, 0.8, MD); sideBins(14.6, 20.1, 4.88, 0.62, UD); sideBins(21.6, 26.5, 4.88, 0.62, UD);

        for (const s of [-1, 1]) for (const [y, x0, x1] of [[2.88, -25.5, 32], [5.06, 13.1, 27.2]]) { const G = [], U = [], Q = []; let i = 0; for (let x = x0; x <= x1; x += 0.5, i++) { const z = hw(x, y) - 0.12; G.push(x, y, s * z, x, y + 0.012, s * (z - 0.05)); U.push(x, 0, x, 1); if (i) { const a = 2 * i - 2; Q.push(a, a + 2, a + 3, a, a + 3, a + 1); } } K.add('cove', bg(G, null, U, Q)); }

        for (const [a, b] of [[14.0, 20.1], [21.6, 26.5]]) for (let x = a; x < b - 0.4; x += 0.72) for (const s of [-1, 1]) { const w = hw(x + 0.36, 3.6) - 0.09 - 1.68; if (w < 0.12) continue; const zc = s * (1.68 + w / 2); K.add('plaL', rb(0.7, 0.5, w, 0.03, [1, 2, 2], null, 2), x + 0.36, UD + 0.26, zc); K.add('wood', rb(0.71, 0.018, w * 0.96, 0.007, [1, 1, 1], null, 1), x + 0.36, UD + 0.52, zc); K.add('plaG', rb(0.1, 0.02, 0.01, 0.004, [1, 1, 1], null, 1), x + 0.36, UD + 0.44, s * 1.675); }
