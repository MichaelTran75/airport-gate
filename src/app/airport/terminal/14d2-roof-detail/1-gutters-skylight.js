      {
        const R0K = tKit(), R1 = tKit(), R2 = tKit(), SM = tKit(), C = AP.COL, UZ = [0, 0, 1], UY = [0, 1, 0], UX = [1, 0, 0], face = (P, c = C.white, h = UY) => faceQ(R1.quad, P, c, h);
        const DX = (RX1 - RX0) / NRF, xf = (i) => RX0 + DX * i, fi = (x) => Math.min(NRF - 1, Math.max(0, Math.floor((x - RX0) / DX + 1e-6)));
        const yF = (x) => { const i = fi(x), t = (x - xf(i)) / DX; return yR(xf(i)) * (1 - t) + yR(xf(i + 1)) * t; }, an = (x) => { const i = fi(x); return Math.atan2(yR(xf(i + 1)) - yR(xf(i)), DX); };
        const on = (x, z) => { const a = an(x), c = Math.cos(a), s = Math.sin(a), y = yF(x); return (u, v, w = 0) => [x + u * c - v * s, y + u * s + v * c, z + w]; };
        const xsIn = (a, b) => { const X = [a]; for (let i = 0; i <= NRF; i++) if (xf(i) > a + 1e-4 && xf(i) < b - 1e-4) X.push(xf(i)); X.push(b); return X; };
        const zA = Z0 - ROV, zB = Z1 + ROV, ZR = (j) => zA + 0.6 + j * (LZ + 2 * ROV - 1.2) / 20;

        for (const [x, s] of [[RX0, 1], [RX1, -1]]) {
          const at = (p, w) => [x + s * p[0], p[1], w], y1 = yR(RX0 + 0.375);
          prism(R0K, [[0, 7.7], [0.375, 7.7], [0.375, y1 + 0.02], [0.35, y1 + 0.02], [0.35, 7.74], [0.03, 7.74], [0.03, y1 + 0.02], [0, y1 + 0.02]], at, zA + 0.1, zB - 0.1, C.white, 's', false);
          for (const z of [zA + 0.1, zB - 0.1]) prism(R0K, [[0, 7.7], [0.375, 7.7], [0.375, y1 + 0.02], [0, y1 + 0.02]], at, z - 0.012, z + 0.012, C.white, 's');
          for (let z = zA + 0.6; z < zB - 0.3; z += 1.05) R1.box([x + s * 0.19, y1 + 0.012, z], [0.36, 0.012, 0.035], C.steel, { ink: 'f' });
          for (let j = 1; j < 14; j++) { const z = zA + 0.1 + j * (LZ + 2 * ROV - 0.2) / 14; R2.poly([[x - s * 0.003, 7.7, z], [x - s * 0.003, y1 + 0.022, z], [x + s * 0.03, y1 + 0.022, z]], 'r'); }
          for (let k = 1; k <= 8; k++) { const z = ZG[k] + (s > 0 ? 0.17 : 0.24); if (s > 0 && (k === 3 || k === 7) || s < 0 && k > 7) continue; R2.tube([[x + s * 0.2, 7.742, z], [x + s * 0.2, 7.8, z], [x + s * 0.2, 7.85, z]], [0.075, 0.07, 0.02], C.dsteel, { seg: 8, ink: 'r' }); }

          for (const y of [yU(RX0) + 0.03, 7.68]) R1.box([x - s * 0.012, y, ZM], [0.024, 0.05, zB - zA], C.wall, { ink: 'f' });
          for (let j = 0; j < 41; j++) R1.line([x - s * 0.004, yU(RX0) + 0.055, ZR(j / 2)], [x - s * 0.004, 7.655, ZR(j / 2)], 'f');
        }

        for (const [z, e] of [[zA, -1], [zB, 1]]) for (let i = 0; i < NRF; i++) {
          const a = xf(i), b = xf(i + 1), ya = yR(a) + 0.012, yb = yR(b) + 0.012, zo = z + e * 0.018, zi = z - e * 0.13;
          face([[a, ya, zi], [b, yb, zi], [b, yb, zo], [a, ya, zo]]); face([[a, ya, zo], [b, yb, zo], [b, yb - 0.1, zo], [a, ya - 0.1, zo]], C.wall, [0, 0, e]); face([[a, yU(a) + 0.05, zo], [b, yU(b) + 0.05, zo], [b, yU(b), zo], [a, yU(a), zo]], C.wall, [0, 0, e]);
          for (const [d, q] of [[0, zi], [0, zo], [-0.1, zo]]) R1.line([a, ya + d, q], [b, yb + d, q], 'f'); R1.line([a, yU(a) + 0.05, zo], [b, yU(b) + 0.05, zo], 'f');
          if (i % 2 === 0) { R1.line([a, ya - 0.1, zo], [a, yU(a) + 0.05, zo], 'f'); R2.poly([[a, ya + 0.001, zi], [a, ya + 0.001, zo], [a, ya - 0.1, zo]], 'r'); }
        }

        const yk = KY + 0.27, hw = (KX1 - KX0) / 2;
        for (const s of [-1, 1]) {
          const x = KXC + s * (hw + 0.055), yb = yF(KXC + s * (hw + 0.4)) + 0.012;
          R0K.box([x, (yF(x) - 0.03 + yk) / 2, (KZ0 + KZ1) / 2], [0.05, yk - yF(x) + 0.03, KL + 0.16], C.white, { ink: 's' });
          face([[x + s * 0.026, yb + 0.09, KZ0 - 0.1], [x + s * 0.026, yb + 0.09, KZ1 + 0.1], [KXC + s * (hw + 0.34), yb + 0.012, KZ1 + 0.1], [KXC + s * (hw + 0.34), yb + 0.012, KZ0 - 0.1]]);
          R1.line([x + s * 0.027, yb + 0.092, KZ0 - 0.1], [x + s * 0.027, yb + 0.092, KZ1 + 0.1], 'f'); R1.line([KXC + s * (hw + 0.34), yb + 0.014, KZ0 - 0.1], [KXC + s * (hw + 0.34), yb + 0.014, KZ1 + 0.1], 'f');
          for (let i = 0; i <= 36; i++) {
            const z = KZ0 + i * KL / 36, p = KXC + s * (hw + 0.15);
            prism(R0K, [[0, KR], [0, KR + 0.03], [s * (hw + 0.15), KE + 0.11], [s * (hw + 0.15), KE + 0.08]], (q, w) => [KXC + q[0], q[1], z + w], -0.022, 0.022, C.white, 's', false);
            R1.box([KXC + s * (hw + 0.045), (yk + KE) / 2, z], [0.03, KE - yk, 0.06], C.white, { ink: 'f' });
            if (i < 36 && i % 4 === 1) {
              const z1 = z + KL / 72, L = KL / 36 - 0.1; for (let j = 0; j < 4; j++) R1.box([KXC + s * (hw + 0.05), yk + 0.055 + j * 0.078, z1], [0.07, 0.01, L], C.wall, { rz: -s * 0.7, ink: 'f' });
              R2.box([KXC + s * (hw + 0.09), yk - 0.04, z1], [0.05, 0.05, 0.22], C.dsteel, { ink: 'r' }); R2.rod([KXC + s * (hw + 0.095), yk - 0.04, z1], [KXC + s * (hw + 0.075), yk + 0.2, z1], 0.009, C.steel, { seg: 5, cap: false });
            }
          }
          for (const y of [KE + 0.04]) R1.box([KXC + s * (hw + 0.162), y, (KZ0 + KZ1) / 2], [0.02, 0.07, KL + 0.34], C.white, { ink: 'f' });
          for (const t of [0.36, 0.7]) { const x1 = KXC + s * (hw + 0.15) * t, y = KR + (KE + 0.08 - KR) * t + 0.012; R1.box([x1, y, (KZ0 + KZ1) / 2], [0.03, 0.02, KL + 0.3], C.white, { ink: 'f' }); }
        }
        prism(R0K, [[-0.09, KR + 0.012], [0, KR + 0.05], [0.09, KR + 0.012], [0, KR + 0.02]], (q, w) => [KXC + q[0], q[1], w], KZ0 - 0.18, KZ1 + 0.18, C.white, 's');
        for (const [z, e] of [[KZ0, -1], [KZ1, 1]]) { R1.box([KXC, yk + 0.02, z + e * 0.07], [2 * hw + 0.18, 0.03, 0.05], C.wall, { ink: 'f' }); for (const x of [-0.75, 0, 0.75]) R2.line([KXC + x, KY + 0.3, z + e * 0.053], [KXC + x, KE, z + e * 0.053], 'r'); }
