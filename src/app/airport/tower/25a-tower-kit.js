    const TWR = { X: 19, Z: 57, G: 0.12, ROT: -0.367, S: 5.5, SI: 5.1, ST: 3.75, EQ: 48.75, RD: 52.5, ME: 56.25, FS: 59.7, FL: 60, SILL: 60.7, GT: 63.1, CL: 63.0, RF: 65.7, DR: 67.6, SMR: 70, A0: 5.2, A1: 5.9, N: 16,
      LIFT: [-2.85, -0.6, -2.55, -0.25], STAIR: [0.35, 2.85, -2.5, 2.5], UP: [-2.6, 0.65, 2.7, 3.6], BLD: [-23, -8.5, -6.5, 7.5], BH: 4.2, YARD: [-24, 22, -18, 20], ROAD: 16.9 };

    TWR.HI = { a: 0, fl: 54.5, g: 3, P: [[48.8, -0.6, 2.0], [53.2, 1.6, 3.9], [53.3, 2.2, 4.7], [55.3, 2.2, 4.75], [57.8, 2.3, 5.2], [57.86, 2.3, 5.3], [58.8, 2.3, 5.5], [59.9, 2.3, 5.25]] };
    TWR.LO = { a: Math.PI / 2, fl: 50, g: 1, P: [[48.8, 1.7, 4.0], [50.8, 2.1, 4.65], [53.4, 2.2, 5.1], [53.46, 2.3, 5.2], [54.3, 2.3, 5.46], [55.4, 2.3, 5.2]] };
    TWR.BAY = [[54, -3.3, 4.3], [58.8, -4.3, 6.1], [60, -4.3, 6.0]];
    const TWK = (() => {
      const PI = Math.PI, TN = Math.tan(PI / TWR.N), QN = 1 / Math.cos(PI / TWR.N), V = (x, y, z) => [x, y, z], { oq } = LSK;
      const X = {
        V, TN, A: (k) => k * 2 * PI / TWR.N, oc: (ap) => ap * QN, org: [0, 0],
        kits: () => [AP.Kit(), AP.Kit(), AP.Kit()],
        put(o, [K, M, F], nm, m1 = 1.4, m2 = 3) { const g = new THREE.Group(); g.name = nm; o.add(g); APX.put(K, g, { name: nm + '-k', cast: true, receive: true }); APX.put(M, g, { name: nm + '-m', min: m1, cast: true, receive: true }); APX.put(F, g, { name: nm + '-f', min: m2 }); return g; },

        at: (a, ap, u, y) => V(Math.cos(a) * ap - Math.sin(a) * u + X.org[0], y, Math.sin(a) * ap + Math.cos(a) * u + X.org[1]),
        box(K, a, ap, u, y, d, col, o = {}) { K.box(X.at(a, ap, u, y), d, col, Object.assign({ ry: Math.atan2(-Math.cos(a), -Math.sin(a)) }, o)); },
        oct: (ap, y) => Array.from({ length: TWR.N }, (_, k) => { const t = (k + 0.5) * 2 * PI / TWR.N; return V(ap * QN * Math.cos(t), y, ap * QN * Math.sin(t)); }),

        ring: (a, [y, d, r], n = 10) => { const F = Math.acos(Math.max(-1, Math.min(1, -d / r))); return Array.from({ length: n + 1 }, (_, i) => { const f = (i / n * 2 - 1) * F; return X.at(a, TWR.S + d + r * Math.cos(f), r * Math.sin(f), y); }); },
        loft(K, a, p, q, col, n = 10, M = null) { const A = X.ring(a, p, n), B = X.ring(a, q, n), o = X.at(a, TWR.S + Math.min(p[1], q[1]), 0, (p[0] + q[0]) / 2); for (let i = 0; i < n; i++) { LSK.oq(K, [A[i], A[i + 1], B[i + 1], B[i]], col, o); if (M) { M.line(A[i], B[i], 's'); M.line(AP.mix(A[i], A[i + 1], 0.5), AP.mix(B[i], B[i + 1], 0.5), 'f'); } } if (M) M.line(A[n], B[n], 's'); },
        circ: (r, y, n = 40) => Array.from({ length: n }, (_, k) => { const t = (k + 0.5) / n * 2 * PI; return V(r * Math.cos(t), y, r * Math.sin(t)); }),
        rect: (x0, x1, z0, z1, y) => [V(x0, y, z0), V(x1, y, z0), V(x1, y, z1), V(x0, y, z1)],
        clip(P, i, lim, s) { const R = []; for (let k = 0; k < P.length; k++) { const a = P[k], b = P[(k + 1) % P.length], da = s * (a[i] - lim), db = s * (b[i] - lim); if (da >= 0) R.push(a); if ((da > 0 && db < 0) || (da < 0 && db > 0)) { const t = da / (da - db); R.push([0, 1, 2].map(j => a[j] + (b[j] - a[j]) * t)); } } return R; },

        plate(K, P, t, col, holes = [], ink = 's') {
          const y = P[0][1], dn = (p) => V(p[0], y - t, p[2]), xs = [...new Set([-99, 99, ...holes.flatMap(h => [h[0], h[1]])])].sort((a, b) => a - b);
          for (let i = 0; i < xs.length - 1; i++) { const S = X.clip(X.clip(P, 0, xs[i], 1), 0, xs[i + 1], -1), xm = (xs[i] + xs[i + 1]) / 2; let z = -99;
            for (const h of [...holes.filter(h => xm > h[0] && xm < h[1]).sort((a, b) => a[2] - b[2]), [0, 0, 99, 99]]) { const c = X.clip(X.clip(S, 2, z, 1), 2, h[2], -1); z = h[3]; if (c.length < 3) continue; oq(K, c, col, V(0, y - 9, 0)); oq(K, c.map(dn), col, V(0, y + 9, 0)); } }
          const o = P.reduce((s, p) => [s[0] + p[0] / P.length, 0, s[2] + p[2] / P.length], [0, 0, 0]);
          P.forEach((p, i) => { const q = P[(i + 1) % P.length]; oq(K, [p, q, dn(q), dn(p)], col, V(o[0], y - t / 2, o[2])); }); if (ink) { K.poly(P, ink, true); K.poly(P.map(dn), ink, true); }
          for (const h of holes) { const R = X.rect(...h, y), cx = (h[0] + h[1]) / 2, cz = (h[2] + h[3]) / 2; R.forEach((p, i) => { const q = R[(i + 1) % 4], mx = (p[0] + q[0]) / 2, mz = (p[2] + q[2]) / 2; oq(K, [p, q, dn(q), dn(p)], col, V(mx * 2 - cx, y - t / 2, mz * 2 - cz)); }); if (ink) K.poly(R, ink, true); }
        },

        rail(K, M, P, h = 1.07, col = APX.C.white, closed = false, toe = true) {
          const L = closed ? [...P, P[0]] : P, up = (p, d) => V(p[0], p[1] + d, p[2]); for (const [q, r] of [[1, 0.025], [0.66, 0.014], [0.36, 0.014]]) (q === 1 ? K : M).tube(L.map(p => up(p, h * q)), r, col, { seg: 6 }); K.poly(L.map(p => up(p, h + 0.026)), 's');
          for (let i = 0; i < L.length - 1; i++) { const a = L[i], b = L[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.max(1, Math.ceil(l / 1.2)); for (let k = 0; k < n + (i === L.length - 2 && !closed ? 1 : 0); k++) { const p = AP.mix(a, b, k / n); K.rod(p, up(p, h), 0.02, col, { seg: 6, cap: false }); } if (toe) { M.strip([a, b], [up(a, 0.1), up(b, 0.1)], col); M.line(up(a, 0.1), up(b, 0.1), 'f'); } }
        },

        rack([K, M, F], x, y, z, a, s = 0) {
          const C = APX.C, c = Math.cos(a), n = Math.sin(a), q = (d, u, h) => V(x + c * d - n * u, y + h, z + n * d + c * u), ry = Math.atan2(-c, -n), B = (k, d, u, h, D, col, ink) => k.box(q(d, u, h), D, col, { ry, ink });
          B(K, 0, 0, 1.05, [0.6, 2.1, 0.9], C.black, 's'); for (let i = 0; i < 11; i++) { const h = 0.2 + i * 0.168, t = (i * 7 + s * 5) % 4; B(M, 0.452, 0, h, [0.5, 0.14, 0.012], t ? C.dsteel : C.steel, 'f'); if (t !== 3) for (let j = 0; j < 4 + t * 2; j++) B(F, 0.461, -0.2 + j * 0.045, h + 0.03, [0.018, 0.012, 0.006], (i + j + s) % 5 ? C.green : C.orange, ''); else for (let j = 0; j < 6; j++) B(F, 0.461, -0.2 + j * 0.08, h, [0.012, 0.1, 0.006], C.black, ''); }
          B(M, 0, 0, 2.12, [0.4, 0.04, 0.4], C.dsteel, 'f');
        },

        chair([K, M], x, y, z, a, col = APX.C.fabric) {
          const C = APX.C, c = Math.cos(a), n = Math.sin(a), q = (d, u, h) => V(x + c * d - n * u, y + h, z + n * d + c * u), ry = Math.atan2(-c, -n); K.box(q(0, 0, 0.47), [0.5, 0.09, 0.48], col, { ry, ink: 's' }); K.box(q(-0.25, 0, 0.82), [0.46, 0.58, 0.07], col, { ry, ink: 's' }); M.box(q(-0.26, 0, 1.2), [0.26, 0.13, 0.06], col, { ry, ink: 'f' });
          K.rod(q(0, 0, 0.1), q(0, 0, 0.43), 0.03, C.dsteel, { seg: 8 }); for (let i = 0; i < 5; i++) { const t = i * 2 * PI / 5, e = q(0.29 * Math.cos(t), 0.29 * Math.sin(t), 0.06); M.rod(q(0, 0, 0.12), e, 0.018, C.black, { seg: 5 }); M.rod(V(e[0], y, e[2]), V(e[0], y + 0.05, e[2]), 0.026, C.black, { seg: 6 }); }
          for (const s of [-1, 1]) { M.box(q(0.02, s * 0.28, 0.68), [0.05, 0.03, 0.28], C.black, { ry, ink: 'f' }); M.rod(q(0, s * 0.28, 0.46), q(0, s * 0.28, 0.67), 0.014, C.dsteel, { seg: 5 }); }
        }
      };
      return X;
    })();
    const TOWER = { g: new THREE.Group(), s: new THREE.Group(), keep: ['tower-roof', 'tower-cab', 'tower-cabglass', 'tower-yard'], core: null, t: 0 };
    TOWER.g.name = 'tower'; TOWER.g.position.set(TWR.X, TWR.G, TWR.Z); TOWER.g.scale.setScalar(WM); TOWER.s.name = 'tower-shaft'; TOWER.s.rotation.y = TWR.ROT; TOWER.g.add(TOWER.s); scene.add(TOWER.g);
