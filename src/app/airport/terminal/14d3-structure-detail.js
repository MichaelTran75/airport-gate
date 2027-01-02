      {
        const S1 = tKit(), P1 = tKit(), M1 = tKit(), C = Object.assign({}, AP.COL, { steel: 0xafb4b8 }), UX = [1, 0, 0], UY = [0, 1, 0], BAY = LZ / 9;
        const up = (i) => [xT(i), yU(xT(i)) - 0.08], lo = (i) => { const x = (xT(i) + xT(i + 1)) / 2; return [x, yBC(x)]; };
        const dir = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; }, P2 = (a, d, t, v = 0) => [a[0] + d[0] * t - d[1] * v, a[1] + d[1] * t + d[0] * v];
        const at0 = (p, w) => [p[0], p[1], w], bolts = (K, a, d, T, V, z, r) => { for (const e of [-1, 1]) for (const t of T) for (const v of V) { const p = P2(a, d, t, v); bolt(K, [p[0], p[1], e * z], UX, UY, [0, 0, e], r); } };

        const node = (n, sg, c0, c1, L, R, hc) => {
          const t = dir(c0, c1), G = 0.34, eL = L && P2(n, dir(n, L), G), eR = R && P2(n, dir(n, R), G), a = P2(n, t, -0.17, -sg * hc), b = P2(n, t, 0.17, -sg * hc);
          const P = [a]; if (eL) P.push(P2(eL, t, -0.045)); if (eR) P.push(P2(eR, t, 0.045)); P.push(b);
          prism(S1, P, at0, -0.012, 0.012, C.steel, 'f');
          for (const q of [L, R]) if (q) bolts(S1, n, dir(n, q), [0.19, 0.265], [0], 0.041, 0.0125);
        };
        for (let i = 1; i < NPAN; i++) if (tD(xT(i)) > 0.6) node(up(i), 1, up(i - 1), up(i + 1), lo(i - 1), lo(i), 0.07);
        for (let i = 1; i < NPAN - 1; i++) { const n = lo(i); if (tD(n[0]) > 0.6) node(n, -1, lo(i - 1), lo(i + 1), up(i), up(i + 1), 0.055); }
        for (const i of [0, NPAN]) { const n = up(i), d = i ? 1 : -1; S1.box([n[0] + d * 0.055, n[1] - 0.05, 0], [0.02, 0.3, 0.24], C.steel, { ink: 'f' }); }

        for (const i of [5, 11, 17]) for (const [a, b, hz, h, L] of [[up(i), up(i + 1), 0.08, 0.13, 0.2], [lo(i), lo(i + 1), 0.065, 0.1, 0.17]]) {
          const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d = dir(a, b);
          for (const e of [-1, 1]) { prism(S1, [P2(m, d, -L, -h / 2), P2(m, d, L, -h / 2), P2(m, d, L, h / 2), P2(m, d, -L, h / 2)], at0, e * hz, e * (hz + 0.015), C.steel, 'f'); const p = P2(m, d, 0, -h / 2), q = P2(m, d, 0, h / 2); S1.line([p[0], p[1], e * (hz + 0.016)], [q[0], q[1], e * (hz + 0.016)], 'r'); }
          bolts(S1, m, d, [-0.75 * L, -0.42 * L, -0.12 * L, 0.12 * L, 0.42 * L, 0.75 * L], [-h * 0.27, h * 0.27], hz + 0.015, 0.012);
        }

        for (const x of [XB, XC]) {
          const yb = yBC(x) - 2.2, n = [x, yb];
          S1.tube([[x, yb - 0.46, 0], [x, yb - 0.42, 0], [x, yb - 0.16, 0], [x, yb + 0.03, 0], [x, yb + 0.12, 0]], [0.172, 0.18, 0.205, 0.17, 0.05], C.steel, { seg: 12, ink: 'f' });
          S1.tube([[x, yb - 0.5, 0], [x, yb - 0.46, 0]], 0.195, C.steel, { seg: 12, ink: 'f' });
          for (const s of [-1, 1]) {
            const h = [x + s * 1.6, yBC(x + s * 1.6)], d = dir(n, h), L = Math.hypot(h[0] - n[0], h[1] - n[1]), c = P2(n, d, 0.3), rz = Math.atan2(d[1], d[0]);
            S1.box([c[0], c[1], 0], [0.34, 0.165, 0.165], C.steel, { rz, ink: 'f' }); { const e = P2(n, d, 0.485); S1.box([e[0], e[1], 0], [0.03, 0.2, 0.2], C.steel, { rz, ink: 'f' }); }
            bolts(S1, n, d, [0.24, 0.32, 0.4], [-0.04, 0.04], 0.083, 0.012);
            const k = dir([h[0] - 0.1, yBC(h[0] - 0.1)], [h[0] + 0.1, yBC(h[0] + 0.1)]), foot = P2(n, d, L - 0.42);
            for (const e of [-1, 1]) prism(S1, [P2(h, k, -0.26, 0.06), P2(h, k, 0.26, 0.06), P2(h, k, 0.26, -0.07), P2(foot, d, 0, s * -0.07), P2(foot, d, 0, s * 0.07), P2(h, k, -0.26, -0.07)], at0, e * 0.068, e * 0.09, C.steel, 'f');
            const p = P2(n, d, L - 0.2); S1.rod([p[0], p[1], -0.125], [p[0], p[1], 0.125], 0.036, C.dsteel, { seg: 8, ink: 'f' }); for (const t of [-0.2, 0.2]) bolts(S1, h, k, [t], [0], 0.09, 0.013);
          }
          S1.box([x, FL + 0.018, 0], [0.7, 0.036, 0.7], C.steel, { ink: 'f' });
          for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2, cx = Math.cos(a), cz = Math.sin(a), q = (r, y, w) => [x + cx * r - cz * w, FL + y, cz * r + cx * w]; prism(S1, [[0.19, 0.3], [0.19, 0.036], [0.33, 0.036], [0.33, 0.08]], (p, w) => q(p[0], p[1], w), -0.012, 0.012, C.steel, 'f'); }
          for (const [a, b] of [[1, 0.8], [1, -0.8], [-1, 0.8], [-1, -0.8], [0.45, 1], [-0.45, 1], [0.45, -1], [-0.45, -1]]) { const c = [x + a * 0.29, FL + 0.036, b * 0.29]; S1.rod(c, [c[0], c[1] + 0.028, c[2]], 0.021, C.dsteel, { seg: 6, ink: 'r' }); S1.rod([c[0], c[1] + 0.028, c[2]], [c[0], c[1] + 0.055, c[2]], 0.011, C.steel, { seg: 4 }); }

          for (const e of [-1, 1]) for (const w of [0.13, 0.155]) S1.box([x, yBC(x), e * w], [0.24, 0.24, 0.018], C.steel, { ink: 'f' });
          for (const e of [-1, 1]) for (const a of [-0.095, 0.095]) for (const b of [-0.095, 0.095]) bolt(S1, [x + a, yBC(x) + b, e * 0.164], UX, UY, [0, 0, e], 0.012);
        }
        kitAdd(S1, 5, { name: 'truss-detail', min: 2.6, xr: true, mats: ZG.map(z => new THREE.Matrix4().makeTranslation(0, 0, z)) });

        const PN = [1, 2, 5, 7, 9, 11, 13, 15, 17, 19, 21, 22], a0 = 0.082, a1 = BAY - 0.082, hp = EB;
        PN.forEach((i, j) => {
          const x = xT(i), y = yU(x), h = Math.min(hp, tD(x) - 0.06), L = a1 - a0, zc = (a0 + a1) / 2;
          for (const yf of [y - 0.008, y - h + 0.008]) P1.box([x, yf, zc], [0.12, 0.016, L], C.steel, { ink: 'f' }); P1.box([x, y - h / 2, zc], [0.012, h - 0.032, L], C.steel, { ink: 0 });
          for (const z of [a0, a1]) { const e = z < 1 ? 1 : -1; P1.box([x, y - h / 2, z + e * 0.008], [0.15, h - 0.03, 0.016], C.steel, { ink: 'f' }); for (const s of [-1, 1]) for (const v of [0.3, 0.7]) bolt(P1, [x + s * 0.05, y - h * v, z + e * 0.016], UX, UY, [0, 0, e], 0.012); }
          for (const t of [1 / 3, 2 / 3]) for (const s of [-1, 1]) P1.box([x + s * 0.031, y - h / 2, a0 + L * t], [0.05, h - 0.034, 0.01], C.steel, { ink: 'r' });
          if (j && xT(PN[j - 1]) > 0) { const w = xT(PN[j - 1]); if (w < X0 && x > X0) return; for (const t of [1 / 3, 2 / 3]) P1.rod([w + 0.01, yU(w) - 0.2, a0 + L * t + 0.03], [x - 0.01, y - 0.1, a0 + L * t + 0.03], 0.009, C.dsteel, { seg: 4, cap: false }); }
        });
        kitAdd(P1, 0, { name: 'purlins', min: 2.6, op: 0.6, mats: ZG.slice(0, 9).map(z => new THREE.Matrix4().makeTranslation(0, 0, z)) });

        const N = [1, 5, 9, 11, 15, 19, 22];
        for (const k of [0, 4, 8]) for (let j = 0; j < N.length - 1; j++) {
          const p = (i, z) => [xT(i), yU(xT(i)) - Math.min(EB, tD(xT(i)) - 0.06) - 0.05, z], zA = ZG[k] + 0.13, zB = ZG[k + 1] - 0.13;
          [[p(N[j], zA), p(N[j + 1], zB)], [p(N[j], zB), p(N[j + 1], zA)]].forEach(([a, b], q) => {
            const dy = q ? 0.022 : -0.022; a = [a[0], a[1] + dy, a[2]]; b = [b[0], b[1] + dy, b[2]];
            M1.rod(a, b, 0.018, C.steel, { seg: 6, cap: false }); const t0 = AP.mix(a, b, 0.14), t1 = AP.mix(a, b, 0.14 + 0.3 / AP.len(AP.sub(b, a))); M1.rod(t0, t1, 0.034, C.dsteel, { seg: 8, ink: 'f' });
            for (const [e, z] of [[a, a[2] < (zA + zB) / 2 ? -1 : 1], [b, b[2] < (zA + zB) / 2 ? -1 : 1]]) M1.box([e[0], e[1] + 0.08, e[2] + z * 0.02], [0.2, 0.24, 0.018], C.steel, { ink: 'f' });
          });
          const a = p(N[j], zA), b = p(N[j + 1], zB), m = AP.mix(a, b, 0.5); M1.rod([m[0], m[1] - 0.012, m[2]], [m[0], m[1] + 0.012, m[2]], 0.12, C.steel, { seg: 12, ink: 'f' });
        }

        for (const x of [XB, XC]) for (let k = 0; k < 9; k++) { const y = yBC(x), z = ZG[k] + BAY / 2; for (const e of [-1, 1]) { M1.box([x + e * 0.082, y, z], [0.014, 0.11, 0.5], C.steel, { ink: 'f' }); for (const w of [-0.19, -0.11, 0.11, 0.19]) for (const v of [-0.03, 0.03]) bolt(M1, [x + e * 0.089, y + v, z + w], [0, 0, 1], UY, [e, 0, 0], 0.012); } M1.poly([[x - 0.09, y - 0.055, z], [x - 0.09, y + 0.055, z]], 'r'); }
        kitAdd(M1, 0, { name: 'roof-bracing', min: 2.6, op: 0.7 });
      }
