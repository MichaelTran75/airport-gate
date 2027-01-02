    const GD = (() => {
      const { C } = APX, PI = Math.PI, V = (x, y, z) => [x, y, z], ax = { x: (c, h) => V(c[0] + h, c[1], c[2]), y: (c, h) => V(c[0], c[1] + h, c[2]), z: (c, h) => V(c[0], c[1], c[2] + h) };
      const uv = { x: [[0, 1, 0], [0, 0, 1]], y: [[1, 0, 0], [0, 0, 1]], z: [[1, 0, 0], [0, 1, 0]] };
      const G = {

        smooth(P, n = 5) { const O = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const t = k / n; O.push([0, 1, 2].map(j => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t))); } } O.push(P[P.length - 1]); return O; },
        C, V, kits: () => [AP.Kit(), AP.Kit(), AP.Kit()],
        put(o, [K, M, F], nm, cast = true) { const g = new THREE.Group(); g.name = nm; o.add(g); APX.put(K, g, { name: nm, cast }); APX.put(M, g, { name: nm + '-m', min: 1.4 }); APX.put(F, g, { name: nm + '-f', min: 3 }); return g; },

        rev(K, a, c, prof, col, n = 16, ink) { K.tube(prof.map(([h]) => ax[a](c, h)), prof.map(([, r]) => r), col, { seg: n, ink }); },
        ring(K, a, c, R, r, col, n = 16, seg = 6) { const [u, v] = uv[a], P = []; for (let i = 0; i <= n; i++) { const t = i / n * 2 * PI; P.push(AP.add(AP.add(c, u, R * Math.cos(t)), v, R * Math.sin(t))); } K.tube(P, r, col, { seg, cap: false }); },
        bolts(K, a, c, R, n, r, h, col, a0 = 0) { const [u, v] = uv[a]; for (let i = 0; i < n; i++) { const t = a0 + i / n * 2 * PI, p = AP.add(AP.add(c, u, R * Math.cos(t)), v, R * Math.sin(t)); K.tube([p, ax[a](p, h)], r, col, { seg: 6 }); } },
        wheelV(M, F, a, c, R, col = C.red) { G.ring(M, a, c, R, R * 0.11, col, 14, 5); const [u, v] = uv[a]; for (let i = 0; i < 4; i++) { const t = i * PI / 4; M.rod(AP.add(AP.add(c, u, R * Math.cos(t)), v, R * Math.sin(t)), AP.add(AP.add(c, u, -R * Math.cos(t)), v, -R * Math.sin(t)), R * 0.07, col, { seg: 5 }); } },
        gauge(M, F, a, c, R, s = 1) { G.rev(M, a, c, [[-0.03 * s, R], [0.012 * s, R], [0.013 * s, R * 1.12], [0.022 * s, R * 1.12]], C.dsteel, 14, 'f'); G.rev(M, a, ax[a](c, 0.0225 * s), [[0, R * 0.92], [0.002 * s, R * 0.92]], C.white, 14); const [u, v] = uv[a], q = ax[a](c, 0.026 * s); for (let i = 0; i < 9; i++) { const t = -0.75 + i * 0.58; F.line(AP.add(AP.add(q, u, R * 0.72 * Math.cos(t)), v, R * 0.72 * Math.sin(t)), AP.add(AP.add(q, u, R * 0.86 * Math.cos(t)), v, R * 0.86 * Math.sin(t)), 'f'); } M.line(q, AP.add(AP.add(q, u, R * 0.6), v, R * 0.35), 'f'); },

        frame([K, M, F], x0, x1, y0, y1, zr, xs, col = C.dark) {
          for (const s of [-1, 1]) { const z = s * zr; K.box(V((x0 + x1) / 2, (y0 + y1) / 2, z), [x1 - x0, y1 - y0, 0.022], col, { ink: 's' }); for (const y of [y0 + 0.011, y1 - 0.011]) K.box(V((x0 + x1) / 2, y, z - s * 0.045), [x1 - x0, 0.022, 0.09], col, { ink: 'f' });
            for (const x of xs) for (const dx of [-0.05, 0.05]) for (const y of [y0 + 0.06, y1 - 0.06]) F.rod(V(x + dx, y, z + s * 0.01), V(x + dx, y, z + s * 0.026), 0.014, C.steel, { seg: 6 }); }
          for (const x of xs) { K.box(V(x, (y0 + y1) / 2, 0), [0.1, y1 - y0 - 0.06, zr * 2 - 0.04], col, { ink: 's' }); for (const z of [-0.2, 0, 0.2]) F.loop(V(x + 0.052, (y0 + y1) / 2, z), [0, 0.05, 0], [0, 0, 0.05], 'f', 12); }
        },

        axle([K, M, F], x, R, zs, yF, o = {}) {
          const w = o.w || 0.78; if (o.steer) { K.box(V(x, R - 0.03, 0), [0.1, 0.1, w * 2 - 0.1], C.dsteel, { ink: 's' }); M.rod(V(x - 0.16, R - 0.02, -w + 0.1), V(x - 0.16, R - 0.02, w - 0.1), 0.02, C.steel); for (const s of [-1, 1]) M.box(V(x - 0.08, R - 0.02, s * (w - 0.1)), [0.18, 0.04, 0.05], C.steel, { ink: 'f' }); }
          else { G.rev(K, 'z', V(x, R, 0), [[-w, 0.06], [-0.25, 0.07], [-0.18, 0.15], [0.18, 0.15], [0.25, 0.07], [w, 0.06]], C.dsteel, 12, 's'); if (o.diff !== false) { G.rev(K, 'x', V(x, R, 0), [[-0.2, 0.09], [-0.12, 0.17], [0.1, 0.17], [0.24, 0.07]], C.dsteel, 14); G.bolts(F, 'x', V(x - 0.13, R, 0), 0.15, 10, 0.012, -0.02, C.steel); } }
          for (const s of [-1, 1]) { const z = s * zs; for (let i = 0; i < 5; i++) { const L = 0.52 - i * 0.09, y = R + 0.085 + (4 - i) * 0.018, P = []; for (let k = 0; k <= 6; k++) { const u = k / 6 * 2 - 1; P.push(V(x + u * L, y + u * u * 0.11 * (L / 0.52), z)); } for (let k = 0; k < 6; k++) { const a = P[k], b = P[k + 1], q = (p, h, d) => V(p[0], p[1] + h, p[2] + d); M.quad(q(a, 0.008, -0.04), q(b, 0.008, -0.04), q(b, 0.008, 0.04), q(a, 0.008, 0.04), C.dsteel); M.quad(q(a, -0.008, s * 0.04), q(b, -0.008, s * 0.04), q(b, 0.008, s * 0.04), q(a, 0.008, s * 0.04), C.dsteel); M.line(q(a, -0.008, s * 0.041), q(b, -0.008, s * 0.041), 'f'); } }
            for (const d of [-0.52, 0.52]) M.box(V(x + d, (R + 0.2 + yF) / 2, z), [0.07, yF - R - 0.1, 0.06], C.dark, { ink: 'f' }); for (const d of [-0.07, 0.07]) for (const e of [-0.045, 0.045]) F.rod(V(x + d, R - 0.09, z + e), V(x + d, R + 0.19, z + e), 0.01, C.steel, { seg: 6 });
            M.rod(V(x + 0.18, R + 0.02, z - s * 0.12), V(x + 0.3, yF, z - s * 0.12), 0.032, C.dark, { seg: 10, ink: 'f' }); if (!o.steer) G.rev(M, 'x', V(x - 0.2, R + 0.1, s * (zs + 0.13)), [[-0.12, 0.05], [-0.08, 0.075], [0, 0.075], [0.03, 0.05]], C.dark, 12, 'f'); }
        },

        ext(K, M, F, x, y, z, h = 0.5, r = 0.075) { G.rev(K, 'y', V(x, y, z), [[0, r * 0.9], [0.02, r], [h * 0.8, r], [h * 0.93, r * 0.45], [h, r * 0.35]], C.red, 14, 'f'); M.box(V(x, y + h + 0.03, z), [0.09, 0.04, 0.03], C.black, { ink: 'f' }); M.tube([V(x + 0.03, y + h + 0.02, z), V(x + r + 0.03, y + h - 0.04, z), V(x + r + 0.035, y + h * 0.35, z)], 0.01, C.black, { seg: 6 }); M.box(V(x, y + h * 0.45, z), [r * 2 + 0.012, 0.03, r * 2 + 0.012], C.dsteel, { ink: 'f' }); F.box(V(x, y + h * 0.65, z), [0.05, 0.12, r * 2 + 0.008], C.white, { ink: '' }); },
        airTank(K, M, c, L, r, a = 'x') { G.rev(K, a, c, [[-L / 2, r * 0.45], [-L / 2 + 0.03, r * 0.85], [-L / 2 + 0.07, r], [L / 2 - 0.07, r], [L / 2 - 0.03, r * 0.85], [L / 2, r * 0.45]], C.dsteel, 14); for (const d of [-0.3, 0.3]) G.rev(M, a, ax[a](c, d * L), [[-0.015, r + 0.006], [0.015, r + 0.006]], C.steel, 14, 'f'); },
        louver(M, F, c, w, h, n, s, a = 'z') { const d = (u, y, o) => (a === 'z' ? V(c[0] + u, c[1] + y, c[2] + s * o) : V(c[0] + s * o, c[1] + y, c[2] + u)), p = h / n; M.quad(d(-w / 2, -h / 2, 0.002), d(w / 2, -h / 2, 0.002), d(w / 2, h / 2, 0.002), d(-w / 2, h / 2, 0.002), C.black); for (let i = 0; i < n; i++) { const y = -h / 2 + i * p; M.quad(d(-w / 2, y, 0.03), d(w / 2, y, 0.03), d(w / 2, y + p * 0.78, 0.006), d(-w / 2, y + p * 0.78, 0.006), C.panel); F.line(d(-w / 2, y, 0.031), d(w / 2, y, 0.031), 'f'); } M.poly([d(-w / 2, -h / 2, 0.012), d(w / 2, -h / 2, 0.012), d(w / 2, h / 2, 0.012), d(-w / 2, h / 2, 0.012)], 's', true); },
        lamp(M, F, c, w, h, col, s, a = 'x') { const e = a === 'x' ? [0.03, h, w] : [w, h, 0.03], q = a === 'x' ? V(c[0] + s * 0.014, c[1], c[2]) : V(c[0], c[1], c[2] + s * 0.014); M.box(c, e.map((v, i) => v + ((a === 'x' ? i === 0 : i === 2) ? 0 : 0.025)), C.black, { ink: 'f' }); M.box(q, e, col, { ink: '' }); },
        tape(F, x0, x1, y, z, h = 0.05, n = 8) { const d = (x1 - x0) / n; for (let i = 0; i < n; i++) F.quad(V(x0 + i * d, y, z), V(x0 + (i + 1) * d, y, z), V(x0 + (i + 1) * d, y + h, z), V(x0 + i * d, y + h, z), i % 2 ? C.white : C.red); },
        hinge(F, x, y, z, a = 'y') { F.rod(ax[a](V(x, y, z), -0.045), ax[a](V(x, y, z), 0.045), 0.013, C.dsteel, { seg: 6 }); },
        latch(F, x, y, z, s) { F.box(V(x, y, z), [0.09, 0.05, 0.012], C.dsteel, { ink: 'f' }); F.box(V(x + 0.01, y, z + s * 0.012), [0.05, 0.018, 0.014], C.black, { ink: '' }); },

        sign(o, txt, w, h, x, y, z, ry, op = {}) { const m = AP.sign(txt, w, h, Object.assign({ px: 192 }, op)); m.material.polygonOffset = true; m.material.polygonOffsetFactor = -2; m.material.polygonOffsetUnits = -4; m.position.set(x, y, z); m.rotation.y = ry; if (op.rz) m.rotation.z = op.rz; const g = new THREE.Group(); g.userData.noFade = true; m.userData.noFade = true; g.add(m); const wr = new THREE.Group(); wr.add(g); o.add(wr); AP.tiers.push([g, op.min || 1.2]); return m; },

        cab([K, M, F], dx = 0, dy = 0) {
          const P = (x, y, z) => V(x + dx, y + dy, z), wp = (u, z, o = 0.045) => P(7.36 - 0.31 * u + o * 0.93, 1.95 + 0.77 * u + o * 0.37, z);
          for (const s of [-1, 1]) {
            M.tube([wp(-0.02, s * 0.18), wp(0.05, s * 0.2, 0.07), wp(0.62, s * 0.62, 0.05)], 0.011, C.black, { seg: 5 }); M.tube([wp(0.2, s * 0.26, 0.035), wp(0.82, s * 0.72, 0.035)], 0.014, C.black, { seg: 5 }); G.rev(F, 'x', wp(-0.02, s * 0.18, 0), [[-0.02, 0.03], [0.05, 0.022]], C.black, 8);
            K.box(P(7.103, 2.11, s * 1.42), [0.012, 0.46, 0.14], C.alu, { ink: 'f' }); M.box(P(7.133, 1.72, s * 1.4), [0.012, 0.12, 0.11], C.alu, { ink: 'f' });
            G.lamp(M, F, P(7.44, 0.73, s * 0.8), 0.3, 0.12, C.lamp, 1); for (const z of [0.73, 0.87]) G.rev(F, 'x', P(7.455, 0.73, s * z), [[0, 0.045], [0.01, 0.045]], C.alu, 12, 'f'); G.lamp(M, F, P(7.44, 0.53, s * 0.8), 0.13, 0.05, C.lamp, 1);
            for (const y of [1.2, 2.05]) G.hinge(F, 7.2 + dx, y + dy, s * 1.145); G.lamp(M, F, P(7.2, 1.42, s * 1.135), 0.1, 0.05, C.orange, s, 'z');
            for (const y of [0.55, 0.78]) { for (let i = 0; i < 5; i++) F.box(P(6.96 + i * 0.04, y + 0.02, s * 1.12), [0.012, 0.012, 0.13], C.dsteel, { ink: '' }); }
            M.tube([P(6.93, 1.12, s * 1.13), P(6.93, 1.15, s * 1.18), P(6.93, 1.62, s * 1.18), P(6.93, 1.65, s * 1.13)], 0.014, C.black, { seg: 6 });
            M.rod(P(6.62, 2.86, s * 0.42), P(6.98, 2.86, s * 0.42), 0.035, C.alu, { seg: 10 }); G.rev(M, 'x', P(7.0, 2.86, s * 0.42), [[-0.04, 0.035], [0.05, 0.065], [0.06, 0.06]], C.alu, 12, 'f');
            for (const z of [0.2, 0.62]) M.box(P(7.06, 2.77, s * z), [0.05, 0.04, 0.12], C.orange, { ink: 'f' });
          }
          K.quad(P(7.06, 2.74, -1.03), P(7.06, 2.74, 1.03), P(7.3, 2.6, 0.99), P(7.3, 2.6, -0.99), C.dark); K.poly([P(7.06, 2.74, -1.03), P(7.06, 2.74, 1.03), P(7.3, 2.6, 0.99), P(7.3, 2.6, -0.99)], 's', true);
          K.box(P(6.32, 2.87, 0), [0.5, 0.1, 0.55], C.white, { ink: 's' }); G.louver(M, F, P(6.57, 2.87, 0), 0.46, 0.08, 4, 1, 'x'); for (let i = 0; i < 6; i++) F.box(P(6.14 + i * 0.07, 2.923, 0), [0.03, 0.006, 0.44], C.dsteel, { ink: '' });
          for (let i = 0; i < 6; i++) M.box(P(7.405, 0.95 + i * 0.052, 0), [0.025, 0.018, 1.34], C.steel, { ink: '' }); for (const z of [-0.45, 0.45]) F.box(P(7.41, 1.08, z), [0.03, 0.28, 0.02], C.steel, { ink: '' }); G.ring(M, 'x', P(7.425, 1.08, 0), 0.09, 0.012, C.alu, 18, 6);
          M.box(P(7.43, 0.6, 0), [0.012, 0.11, 0.46], C.white, { ink: 'f' }); for (const z of [-0.45, 0.45]) { G.ring(M, 'x', P(7.45, 0.52, z), 0.04, 0.012, C.dsteel, 10, 5); }
          F.line(P(7.375, 1.32, -1.05), P(7.375, 1.32, 1.05), 'f'); F.line(P(7.372, 1.86, -1.05), P(7.372, 1.86, 1.05), 'f');
          for (const z of [-0.6, 0, 0.6]) { M.box(P(5.852, 1.75, z), [0.014, 1.3, 0.05], C.panel, { ink: 'f' }); } for (const s of [-1, 1]) M.rod(P(5.75, 1.05, s * 0.55), P(5.83, 1.45, s * 0.55), 0.03, C.dsteel, { seg: 8 });
        }
      };
      return G;
    })();
