    (function section() {
      const { C, T2 } = APX, P = [], N = [], V = [], _c = new THREE.Color(), K = AP.Kit(), F = AP.Kit(), R = AP.Kit(), rnd = ((s) => () => (s = (s * 16807) % 2147483647) / 2147483647)(9091);

      const FACES = [
        { ax: 'z', s: 1, e: 70, u0: -60, u1: 95 }, { ax: 'z', s: -1, e: -47, u0: -60, u1: 95 },
        { ax: 'x', s: 1, e: 95, u0: -47, u1: 70 }, { ax: 'x', s: -1, e: -60, u0: -47, u1: 70 }];
      const UT = {
        0: [[34.9, -2.1, 'rc', 0.3], [-9, -1.55, 'st', 0.2], [40.5, -1.25, 'duct', 4], [-30, -1.35, 'st', 0.13], [66, -3.0, 'rc', 0.22], [76, -2.5, 'gal', 0.6], [91.5, -1.45, 'st', 0.12]],
        1: [[34.9, -1.9, 'rc', 0.3], [-9, -1.55, 'st', 0.2], [40.5, -1.25, 'duct', 4], [-30, -1.35, 'st', 0.13], [76, -2.5, 'gal', 0.6]],
        2: [[-38, -1.45, 'st', 0.15], [-10, -1.2, 'st', 0.09], [25, -2.3, 'rc', 0.3], [50, -1.25, 'duct', 3]],
        3: [[41.4, -1.15, 'rc', 0.24], [-43.4, -1.2, 'duct', 3], [8, -1.2, 'duct', 2]] };
      const W = (f, u, y, o) => f.ax === 'z' ? [u, y, f.e + f.s * o] : [f.e + f.s * o, y, u];
      const poly = (f, Q, o, col) => { _c.set(col); const n = f.ax === 'z' ? [0, 0, f.s] : [f.s, 0, 0], a = Q.map(([u, y]) => W(f, u, y, o)), cr = AP.crs(AP.sub(a[1], a[0]), AP.sub(a[2], a[0])), T = cr[0] * n[0] + cr[2] * n[2] > 0 ? a : [...a].reverse(); for (let i = 1; i < T.length - 1; i++) for (const p of [T[0], T[i], T[i + 1]]) { P.push(...p); N.push(...n); V.push(_c.r, _c.g, _c.b); } };
      const ink = (k, f, Q, o, c, close) => k.poly(Q.map(([u, y]) => W(f, u, y, o)), c, close), ngon = (u, y, r, n, a = 0) => Array.from({ length: n }, (_, i) => [u + r * Math.cos(a + i / n * T2), y + r * Math.sin(a + i / n * T2)]);
      const D = 0.1;
      FACES.forEach((f, fi) => {
        const { u0, u1 } = f, a = u0 + D, b = u1 - D, B = (y0, y1, o, col, ua = u0, ub = u1) => poly(f, [[ua, y0], [ub, y0], [ub, y1], [ua, y1]], o, col);
        B(-0.31, -0.21, 0.006, 0xe9e0ca); B(-0.498, -0.31, 0.006, 0xd3c6a9); B(-1.05, -0.5, 0.006 - D, 0x958060, a, b);

        const wave = (y, A, ph) => (u) => y + A * (Math.sin(u * 0.055 + ph) + 0.45 * Math.sin(u * 0.13 + ph * 2.3) + 0.2 * Math.sin(u * 0.37 + ph)), w1 = wave(-3.5, 0.07, fi * 1.7), w2 = wave(-3.95, 0.1, 2 + fi * 1.1), n = 64, U = Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);
        for (let i = 0; i < n; i++) { const p = U[i], q = U[i + 1]; poly(f, [[p, w2(p)], [q, w2(q)], [q, w1(q)], [p, w1(p)]], 0.006 - D, 0x836d4e); poly(f, [[p, -4.356], [q, -4.356], [q, w2(q)], [p, w2(p)]], 0.006 - D, 0x8f7a5c); }
        for (const w of [w1, w2]) ink(K, f, U.map(u => [u, w(u)]), 0.014 - D, 's');
        for (const y of [-0.21, -0.31]) ink(K, f, [[u0, y], [u1, y]], 0.014, 's'); ink(K, f, [[a, -1.05], [b, -1.05]], 0.014 - D, 's'); for (const y of [-0.68, -0.86]) ink(F, f, [[a, y], [b, y]], 0.014 - D, 'f');

        const s0 = f.ax === 'z' ? -60 : -47, s1 = f.ax === 'z' ? 36 : 70, on = f.ax === 'z' || f.s < 0;
        if (on) { for (let u = f.ax === 'z' ? -58.75 : -45; u < s1; u += f.ax === 'z' ? 2.75 : 3) { ink(F, f, [[u, 0], [u, -0.07]], 0.01, 'f'); ink(R, f, [[u, -0.07], [u + 0.008, -0.11], [u - 0.006, -0.16], [u, -0.21]], 0.01, 'r'); } for (let u = s0 + 0.1; u < s1; u += 0.15) { const c = W(f, u, -0.105, 0), e = W(f, u, -0.105, 0.03); R.rod(c, e, 0.0085, C.dsteel, { seg: 5 }); } }

        for (let u = u0 + 0.05; u < u1; u += 0.17 + rnd() * 0.08) { const y = -0.335 - rnd() * 0.13; ink(R, f, ngon(u, y, 0.012 + rnd() * 0.017, 4, rnd() * 3), 0.012, 'r', true); if (rnd() < 0.3) ink(R, f, ngon(u + 0.08, -0.03 - rnd() * 0.15, 0.01, 3, rnd() * 3), 0.012, 'r', true); }
        const ut = UT[fi] || [], near = (u, y) => ut.some(q => Math.abs(q[0] - u) < 1.1 && y > q[1] - 1.1);
        for (let i = 0, m = (b - a) * 0.82; i < m; i++) { const u = a + 0.3 + rnd() * (b - a - 0.6), y = -1.2 - rnd() * 2.95, r = 0.03 + rnd() * rnd() * 0.16; if (near(u, y)) continue; const g = ngon(u, y, r, 5 + Math.floor(rnd() * 3), rnd() * 3).map(([p, q]) => [p + (rnd() - 0.5) * r * 0.5, y + (q - y) * 0.65]); if (r > 0.09) poly(f, g, 0.01 - D, 0xa08b6b); ink(F, f, g, 0.016 - D, 'f', true); }

        for (const [u, y, kind, r] of ut) {
          const o = 0.012 - D, w = kind === 'duct' ? r * 0.075 + 0.1 : kind === 'gal' ? r + 0.12 : r + 0.06, h = kind === 'duct' ? 0.24 : kind === 'gal' ? r + 0.12 : r + 0.06, tr = [[u - w - 0.14, y - h - 0.1], [u + w + 0.14, y - h - 0.1], [u + w + 0.36, -0.5], [u - w - 0.36, -0.5]]; poly(f, tr, o, 0xab9674); ink(K, f, tr, o + 0.008, 's', true);
          const box = (Q, d, col) => { const A = Q.map(([p, q]) => W(f, p, q, o)), E = Q.map(([p, q]) => W(f, p, q, o + d)); K.strip([...A, A[0]], [...E, E[0]], col); K.fan(E, col); K.poly(E, 's', true); return E; }, rect = (cu, cy, a2, b2) => [[cu - a2, cy - b2], [cu + a2, cy - b2], [cu + a2, cy + b2], [cu - a2, cy + b2]];
          if (kind === 'duct') {
            box(rect(u, y, w, h), 0.05, C.conc); for (let i = 0; i < r; i++) for (const s of [-1, 1]) { const cu = u + (i - (r - 1) / 2) * 0.15, cy = y + s * 0.09, q = ngon(cu, cy, 0.045, 14); K.fan(q.map(([p, v]) => W(f, p, v, o + 0.056)), C.black); ink(F, f, ngon(cu, cy, 0.054, 14), o + 0.058, 'f', true); }
          } else if (kind === 'gal') {
            box(rect(u, y, w, h), 0.05, C.conc); K.fan(rect(u, y, r - 0.02, r - 0.02).map(([p, v]) => W(f, p, v, o + 0.056)), C.dsteel); ink(K, f, rect(u, y, r - 0.02, r - 0.02), o + 0.062, 's', true);
            for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const cy = y + 0.3 - i * 0.2; K.fan(rect(u + s * (r - 0.18), cy, 0.13, 0.014).map(([p, v]) => W(f, p, v, o + 0.066)), C.steel); for (let k = 0; k < 4; k++) F.fan(ngon(u + s * (r - 0.27 + k * 0.06), cy + 0.036, 0.022, 8).map(([p, v]) => W(f, p, v, o + 0.07)), i ? C.dark : C.copper); }
            K.fan(rect(u, y - r + 0.07, r - 0.02, 0.05).map(([p, v]) => W(f, p, v, o + 0.066)), C.conc);
          } else {
            const wl = kind === 'rc' ? 0.18 : 0.09, col = kind === 'rc' ? C.conc : C.steel, ring = (q, d) => ngon(u, y, q, 22).map(([p, v]) => W(f, p, v, o + d)), A = ring(r, 0), E = ring(r, 0.09), I = ring(r * (1 - wl), 0.09), J = ring(r * (1 - wl), 0.012), cl = (Q) => [...Q, Q[0]];
            K.strip(cl(A), cl(E), col); K.strip(cl(E), cl(I), col); K.strip(cl(I), cl(J), C.dsteel); K.fan(J, C.black); K.poly(E, 's', true); K.poly(I, 's', true);
            if (kind === 'rc') { const g = ngon(u, y - r * 0.1, r * (1 - wl) * 0.995, 24).filter(([, v]) => v <= y - r * 0.38); F.fan(g.map(([p, v]) => W(f, p, v, o + 0.02)), C.fabric); ink(F, f, ngon(u, y, r * 0.91, 22), o + 0.098, 'r', true); }
            else { ink(F, f, ngon(u, y, r * 1.12, 22), o + 0.02, 'f', true); ink(F, f, [[u - r - 0.18, y + r + 0.22], [u + r + 0.18, y + r + 0.22]], o + 0.02, 'f'); }
          }
        }
      });
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(V, 3));
      const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true })), w = new THREE.Group(); m.receiveShadow = true; w.name = 'section'; w.add(m); scene.add(w);
      APX.put(K, scene, { name: 'section-util' }); APX.put(F, scene, { name: 'section2', min: 2.5 }); APX.put(R, scene, { name: 'section3', min: 6 });
    })();
