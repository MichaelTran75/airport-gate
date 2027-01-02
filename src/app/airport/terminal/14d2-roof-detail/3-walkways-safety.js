        const XW0 = 69.36, XW1 = 69.78, plank = (x0, x1, z0, z1, along) => {
          const y = (x) => yF(x) + 0.05, c = [[x0, y(x0), z0], [x1, y(x1), z0], [x1, y(x1), z1], [x0, y(x0), z1]], d = c.map(p => [p[0], p[1] - 0.025, p[2]]);
          faceF(R1.fan, c, C.wall, UY); for (let i = 0; i < 4; i++) R1.quad(d[i], d[(i + 1) % 4], c[(i + 1) % 4], c[i], C.wall); R1.poly(c, 'f', true); R1.poly(d, 'f', true);
          const n = 9; for (let i = 1; i < n; i++) { const t = i / n; if (along) R2.line([x0, y(x0) + 0.002, z0 + (z1 - z0) * t], [x1, y(x1) + 0.002, z0 + (z1 - z0) * t], 'r'); else { const x = x0 + (x1 - x0) * t; R2.line([x, y(x0) + (y(x1) - y(x0)) * t + 0.002, z0], [x, y(x0) + (y(x1) - y(x0)) * t + 0.002, z1], 'r'); } }
          for (const p of [0.15, 0.85]) for (const q of [0.12, 0.88]) { const x = x0 + (x1 - x0) * p, z = z0 + (z1 - z0) * q; R2.box([x, yF(x) + 0.013, z], [0.05, 0.026, 0.05], C.dsteel, { ink: 'r' }); }
        };
        for (let z = KZ0 - 1.4; z < KZ1 + 0.4; z += 1.05) plank(XW0, XW1, z, z + 1.02, true);
        for (const k of [2, 6]) { const zw = ZG[k] - 0.98, x9 = xa - 0.44; for (let i = 0; i < 2; i++) plank(XW1 + 0.03 + i * (x9 - XW1 - 0.03) / 2, XW1 + (i + 1) * (x9 - XW1 - 0.03) / 2, zw - 0.21, zw + 0.21, false); }
        { const q = on(69.57, KZ0 - 1.85), at = (p, w) => q(p[0], p[1], w); prism(R1, [[-0.3, -0.02], [-0.3, 0.16], [0.3, 0.16], [0.3, -0.02]], at, -0.38, 0.38, C.wall, 'f'); prism(R1, [[-0.33, 0.165], [-0.33, 0.2], [0.33, 0.2], [0.33, 0.165]], at, -0.41, 0.41, C.white, 'f'); R2.box(q(0.2, 0.215, 0), [0.03, 0.03, 0.16], C.dsteel, { ink: 'r' }); }

        for (const x of [65.55, 70.15]) { const y = yF(x), N = 20; let last = null; for (let j = 0; j <= N; j++) { const z = zA + 0.86 + j * (LZ + 2 * ROV - 1.72) / N; R1.box([x, y + 0.02, z], [0.16, 0.02, 0.16], C.steel, { ink: 'f' }); R1.rod([x, y + 0.02, z], [x, y + 0.24, z], 0.016, C.steel, { seg: 6 }); R2.rod([x, y + 0.225, z - 0.04], [x, y + 0.225, z + 0.04], 0.022, C.dsteel, { seg: 6, ink: 'r' }); if (last !== null) { const m = [x, y + 0.205, (last + z) / 2]; R1.tube([[x, y + 0.225, last], m, [x, y + 0.225, z]], 0.006, C.dsteel, { seg: 3, cap: false }); R1.poly([[x, y + 0.232, last], [m[0], m[1] + 0.007, m[2]], [x, y + 0.232, z]], 'f'); } last = z; } }

        for (const x of [RX0 + 1.45, RX1 - 1.45]) { const q = (v, w) => on(x, 0)(0, v, w), n = 40; for (const v of [0.07, 0.14]) R1.rod(q(v, zA + 0.35), q(v, zB - 0.35), 0.013, C.steel, { seg: 6 }); for (const v of [0.083, 0.153]) R1.line(q(v, zA + 0.35), q(v, zB - 0.35), 'f'); for (let j = 0; j <= n; j++) { const z = zA + 0.6 + j * (LZ + 2 * ROV - 1.2) / n; prism(R2, [[-0.07, 0.0], [0.05, 0.0], [0.02, 0.17], [-0.02, 0.17]], (p, w) => on(x, z)(p[0], p[1], w), -0.01, 0.01, C.dsteel, 'r'); } }

        for (const [x, z, r, h] of [[63.1, -31.2, 0.13, 0.42], [63.1, -30.6, 0.13, 0.42], [79.7, -20.2, 0.1, 0.36], [79.7, -11.3, 0.16, 0.46], [79.7, -3, 0.1, 0.36], [63.1, 5.2, 0.16, 0.46], [79.7, 15.6, 0.13, 0.42], [79.7, 16.2, 0.13, 0.42], [63.1, 24.8, 0.1, 0.36], [63.1, 34.2, 0.13, 0.42]]) {
          const y = yF(x); R1.tube([[x, y - 0.02, z], [x, y + 0.1, z]], [r * 1.9, r * 1.05], C.steel, { seg: 12, ink: 'f' }); R1.tube([[x, y + 0.06, z], [x, y + h, z]], r, C.steel, { seg: 12, ink: 'f' }); R1.tube([[x, y + h + 0.06, z], [x, y + h + 0.075, z], [x, y + h + 0.16, z]], [r * 1.6, r * 1.6, r * 0.2], C.steel, { seg: 12, ink: 'f' });
          for (let i = 0; i < 3; i++) { const t = i * 2.094, c = Math.cos(t) * r, s = Math.sin(t) * r; R2.rod([x + c, y + h - 0.05, z + s], [x + c, y + h + 0.07, z + s], 0.008, C.dsteel, { seg: 4 }); }
        }

        for (let i = 0; i <= 36; i += 4) { const z = KZ0 + i * KL / 36; R1.tube([[KXC, KR + 0.03, z], [KXC, KR + 0.1, z], [KXC, KR + 0.75, z]], [0.02, 0.011, 0.003], C.dsteel, { seg: 5 }); R1.line([KXC, KR + 0.1, z + 0.006], [KXC, KR + 0.75, z], 'f'); R2.box([KXC, KR + 0.052, z], [0.07, 0.02, 0.07], C.paint, { ink: 'r' }); }
        const tape = (A) => { for (let i = 0; i < A.length - 1; i++) { const [a, b] = [A[i], A[i + 1]]; face([[a[0], a[1], a[2] - 0.013], [b[0], b[1], b[2] - 0.013], [b[0], b[1], b[2] + 0.013], [a[0], a[1], a[2] + 0.013]], C.paint); } };
        for (const z1 of ZG) for (const s of [-1, 1]) { const z = z1 + 0.33, A = (s < 0 ? xsIn(RX0 + 0.4, KX0 - 0.42).reverse() : xsIn(KX1 + 0.42, RX1 - 0.4)).map(x => [x, yF(x) + 0.012, z]); tape(A); if (z > KZ0 && z < KZ1) { const X = (u) => KXC + s * (hw + u); R1.tube([[X(0.17), KE + 0.115, z], [X(0.17), KE - 0.01, z], [X(0.1), KE - 0.05, z], [X(0.1), yk - 0.1, z], [X(0.36), yF(X(0.36)) + 0.03, z], [X(0.44), yF(X(0.44)) + 0.014, z]], 0.009, C.paint, { seg: 4, cap: false }); } else tape(xsIn(Math.min(KXC, KXC + s * (hw + 0.42)), Math.max(KXC, KXC + s * (hw + 0.42))).map(x => [x, yF(x) + 0.012, z])); }
        for (const s of [-1, 1]) R1.box([KXC + s * (hw + 0.12), KE + 0.116, (KZ0 + KZ1) / 2], [0.026, 0.008, KL + 0.2], C.paint, { ink: 0 });

        const holes = [[KX0 - 0.12, KX1 + 0.12, KZ0 - 0.1, KZ1 + 0.1]];
        for (let k = 0; k < 9; k++) for (const x of [(xT(5) + xT(7)) / 2, (xT(15) + xT(17)) / 2]) { const z = (ZG[k] + ZG[k + 1]) / 2; holes.push([x - 0.58, x + 0.58, z - 0.84, z + 0.84]); }
        for (const k of [2, 6]) for (const w of [-0.27, 0.27]) { const x = xa + 1.73; holes.push([x - 0.22, x + 0.22, ZG[k] + w - 0.22, ZG[k] + w + 0.22]); }
        for (let n = -2; n <= 322; n++) {
          const z = ZR(n / 16); if (n >= 0 && n <= 320 && n % 16 === 0 || z < zA + 0.2 || z > zB - 0.2) continue;
          let S = [[RX0 + 0.4, RX1 - 0.4]]; for (const [a, b, c, d] of holes) if (z > c && z < d) S = S.flatMap(([p, q]) => b <= p || a >= q ? [[p, q]] : [[p, a], [b, q]]);
          for (const [p, q] of S) { const X = xsIn(p, q); for (let i = 0; i < X.length - 1; i++) { const a = X[i], b = X[i + 1], ya = yF(a), yb = yF(b - 1e-6); SM.quad([a, ya, z], [b, yb, z], [b, yb + 0.034, z], [a, ya + 0.034, z], C.white); SM.line([a, ya + 0.035, z], [b, yb + 0.035, z], 'f'); } }
        }
        { const g = kitAdd(SM, 3, { name: 'roof-seams', min: 4.2, op: 0.45, sro: 1 }).children[0]; for (const m of g.children) if (m.isLineSegments) { m.material = m.material.clone(); m.userData.lod = [4.2, 9, 0.3]; } }
        kitAdd(R0K, 4, { name: 'roof-0', cast: true }); kitAdd(R1, 4, { name: 'roof-1', min: 2.6 }); kitAdd(R2, 4, { name: 'roof-2', min: 4.2 });
      }
