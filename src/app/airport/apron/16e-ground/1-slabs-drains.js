    (function ground() {
      const { T2 } = APX, H = 0.1305, YL = 0.1355, YP = 0.138;
      const MATF = new THREE.MeshLambertMaterial({ vertexColors: true });
      const quadAt = (x, z, w, d, ry) => { const c = Math.cos(ry), s = Math.sin(ry); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [x + a * w / 2 * c + b * d / 2 * s, z - a * w / 2 * s + b * d / 2 * c]); };
      const ngon = (x, z, r, n) => Array.from({ length: n }, (_, i) => [x + r * Math.cos(i / n * T2), z + r * Math.sin(i / n * T2)]);

      const Flat = () => {
        const P = [], N = [], V = [], _c = new THREE.Color();
        const F = {
          poly(Q, y, col) { if (Q.every(p => inDepotYard(p[0], p[1]))) return; _c.set(col); let a2 = 0; Q.forEach((a, i) => { const b = Q[(i + 1) % Q.length]; a2 += a[1] * b[0] - a[0] * b[1]; }); const R = a2 > 0 ? Q : [...Q].reverse(); for (let i = 1; i < R.length - 1; i++) for (const p of [R[0], R[i], R[i + 1]]) { P.push(p[0], y, p[1]); N.push(0, 1, 0); V.push(_c.r, _c.g, _c.b); } },
          rect(x, z, w, d, ry, y, col) { F.poly(quadAt(x, z, w, d, ry), y, col); },
          seg(a, b, w, y, col) { const dx = b[0] - a[0], dz = b[1] - a[1]; F.rect((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.hypot(dx, dz), w, Math.atan2(-dz, dx), y, col); },

          path(Q, w, y, col, closed) { const n = Q.length, d = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; }, M = Q.map((q, i) => { const a = closed || i ? d(Q[(i + n - 1) % n], q) : null, b = closed || i < n - 1 ? d(q, Q[(i + 1) % n]) : null, u = a || b, v = b || a, m = [-(u[1] + v[1]), u[0] + v[0]], l = Math.hypot(...m), k = w / 2 / Math.max(0.3, (-u[1] * m[0] + u[0] * m[1]) / l); return [[q[0] + m[0] / l * k, q[1] + m[1] / l * k], [q[0] - m[0] / l * k, q[1] - m[1] / l * k]]; }); for (let i = 0; i < n - (closed ? 0 : 1); i++) { const j = (i + 1) % n; F.poly([M[i][0], M[j][0], M[j][1], M[i][1]], y, col); } },
          disc(x, z, r, y, col, n = 20) { F.poly(ngon(x, z, r, n), y, col); },
          ring(x, z, r0, r1, y, col, n = 28) { const a = ngon(x, z, r0, n), b = ngon(x, z, r1, n); for (let i = 0; i < n; i++) { const j = (i + 1) % n; F.poly([a[i], b[i], b[j], a[j]], y, col); } },
          build(min, name) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(V, 3)); const m = new THREE.Mesh(g, MATF), w = new THREE.Group(); m.receiveShadow = true; w.name = name; w.add(m); scene.add(w); if (min) AP.tiers.push([m, min]); }
        }; return F;
      };
      const A = Flat(), B = Flat(), K = AP.Kit(), R = AP.Kit(), rnd = ((s) => () => (s = (s * 16807) % 2147483647) / 2147483647)(4177);
      const xz = (a, b) => [PPOS.x + PDIR.x * a + PPERP.x * b, PPOS.z + PDIR.z * a + PPERP.z * b], LP = (Q, y, k, c) => Q.every(p => inDepotYard(p[0], p[1])) ? 0 : (k === 'r' ? R : K).poly(Q.map(p => [p[0], y, p[1]]), k, c), seg = (a, b, y, k) => LP([a, b], y, k), circ = (x, z, r, y, k, n = 20) => LP(ngon(x, z, r, n), y, k, true);

      const X0 = -60, X1 = 36, Z0 = -42, Z1 = 42, GX = [], GZ = []; for (let x = -58.75; x < X1; x += 2.75) GX.push(x); for (let z = -39; z < Z1; z += 3) GZ.push(z);
      const EX = [X0, ...GX, X1], EZ = [Z0, ...GZ, Z1], TONE = [0xf0ecdd, 0xeeeadb, 0xece8d9];
      for (let i = 0; i < EX.length - 1; i++) for (let j = 0; j < EZ.length - 1; j++) if (rnd() < 0.36) A.poly([[EX[i], EZ[j]], [EX[i + 1], EZ[j]], [EX[i + 1], EZ[j + 1]], [EX[i], EZ[j + 1]]], 0.1232, TONE[Math.floor(rnd() * 3)]);
      const onGrid = (v, o, p) => Math.abs(((v - o) % p + p) % p) < 0.01;
      const TRZ = [41.18, 41.62], TRX = [34.68, 35.12];
      const YD = DP.YARD, cutX = (x, y, k) => { seg([x, x > YD[0] + 0.1 ? YD[3] : Z0], [x, TRZ[0]], y, k); seg([x, TRZ[1]], [x, Z1], y, k); }, cutZ = (z, y, k) => { if (z < YD[3] - 0.1) return seg([X0, z], [YD[0], z], y, k); seg([X0, z], [TRX[0], z], y, k); seg([TRX[1], z], [X1, z], y, k); };
      for (const x of GX) if (!onGrid(x, -56, 11) && (x < TRX[0] || x > TRX[1])) cutX(x, YL, 'f'); for (const z of GZ) if (!onGrid(z, -42, 12)) cutZ(z, YL, 'f');

      for (const s of [-0.012, 0.012]) { for (let x = -56; x <= 32; x += 11) cutX(x + s, 0.1395, 'r'); for (let z = -30; z < Z1; z += 12) cutZ(z + s, 0.1395, 'r'); }

      for (let i = 0; i < 26; i++) { let x = GX[Math.floor(rnd() * GX.length)] + 0.3 + rnd() * 2, z = GZ[Math.floor(rnd() * GZ.length)]; const Q = [[x, z]], d = rnd() < 0.5 ? 1 : -1; for (let k = 0; k < 6; k++) { x += (rnd() - 0.4) * 0.3; z += d * (0.12 + rnd() * 0.2); Q.push([x, z]); } LP(Q, YL, 'r'); }
      for (let i = 0; i < 12; i++) { const x = GX[Math.floor(rnd() * GX.length)], z = GZ[Math.floor(rnd() * GZ.length)], w = 0.3 + rnd() * 0.5, d = 0.3 + rnd() * 0.4, q = quadAt(x + w / 2, z + d / 2, w, d, 0); B.poly(q, H, 0xe9e4d4); LP(q, YL, 'r', true); }

      const trench = (a, b) => {
        const l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], P = (t, o) => [a[0] + u[0] * t - u[1] * o, a[1] + u[1] * t + u[0] * o], ry = Math.atan2(-u[1], u[0]), m = P(l / 2, 0);
        A.rect(...m, l, 0.44, ry, H - 0.0035, 0xeae5d6); A.rect(...m, l, 0.24, ry, H, 0xdad5c7);
        for (const o of [-0.22, 0.22]) seg(P(0, o), P(l, o), YL, 'f'); for (const o of [-0.12, 0.12]) seg(P(0, o), P(l, o), YL, 'f');
        for (let t = 0.028; t < l; t += 0.056) B.rect(...P(t, 0), 0.026, 0.17, ry, H + 0.0035, 0x988e7c);
        for (const t of [0, l]) seg(P(t, -0.22), P(t, 0.22), YL, 'f');
        for (let t = 0; t < l - 0.08; t += 0.5) { seg(P(t, -0.12), P(t, 0.12), YL, 'r'); for (const o of [-0.104, 0.104]) B.disc(...P(t + 0.05, o), 0.009, H + 0.0035, 0x7d7a70, 6); }
      };
      trench([34.9, YD[3] + 0.1], [34.9, 41.62]); trench([-59.9, 41.4], [34.68, 41.4]);

      const manhole = (x, z, y, r = 0.17) => {
        const h = y + 0.0105, l = h + 0.0055, q = quadAt(x, z, r * 3.2, r * 3.2, 0); B.poly(q, h - 0.0035, 0xe6e1d2); LP(q, l, 'f', true); B.disc(x, z, r * 1.22, h, 0xbdb7a8, 28); B.disc(x, z, r, h + 0.0035, 0xcbc5b6, 28);
        circ(x, z, r * 1.22, l, 'f', 28); circ(x, z, r, l, 'f', 28); circ(x, z, r * 0.62, l, 'r'); for (let i = 0; i < 12; i++) { const c = Math.cos(i / 12 * T2) * r, s = Math.sin(i / 12 * T2) * r; seg([x + 0.62 * c, z + 0.62 * s], [x + 0.92 * c, z + 0.92 * s], l, 'r'); } for (const s of [-1, 1]) B.rect(x + s * r * 0.8, z, 0.03, 0.014, 0, h + 0.007, 0x5b4a36);
      };
      for (const z of [46, 58, 68, -44.4]) manhole(34.9, z, 0);
      for (const z of [48, 62, -44.4]) manhole(-9, z, 0, 0.2); for (const z of [-30, -6, 30]) manhole(40.5, z, 0.13);

      for (const x of [-33.4, 12.6]) { const z = -43.4, q = quadAt(x, z, 0.72, 0.46, 0), q1 = quadAt(x, z, 0.6, 0.34, 0); B.poly(q, 0.007, 0xe6e1d2); B.poly(q1, 0.0105, 0xcbc5b6); LP(q, 0.016, 'f', true); LP(q1, 0.016, 'f', true); seg([x, z - 0.17], [x, z + 0.17], 0.016, 'f'); }
