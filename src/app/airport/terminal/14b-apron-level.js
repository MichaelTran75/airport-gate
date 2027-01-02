      const wy = (H0 + FB) / 2, wh = FB - H0;
      tb.P(0.3, wh, 17.4 - Z0, XW, wy, (Z0 + 17.4) / 2, CREAM, {});
      tb.P(0.3, wh, Z1 - 25.8, XW, wy, (25.8 + Z1) / 2, CREAM, {});
      { const D = [-26, -10, 6, 22], g = 1.42, top = H0 + 1.5, x = X1 - 0.15; let a = Z0;
        for (const d of [...D, null]) { const b = d === null ? Z1 : d - g; tb.P(0.3, wh, b - a, x, wy, (a + b) / 2, CREAM, { noEdge: true }); if (d !== null) { tb.P(0.3, FB - top, g * 2, x, (top + FB) / 2, d, CREAM, { noEdge: true }); a = d + g; } } }
      for (const z of [Z0 + 0.15, Z1 - 0.15]) tb.P(X1 - XW, wh, 0.3, (XW + X1) / 2, wy, z, CREAM, {});
      for (const zc of [17.4, 25.8]) tb.P(0.5, wh, 0.36, XW, wy, zc, WHITE, {});
      for (const zc of [-36, -27, -5, 4, 31]) {
        tb.P(0.05, 1.3, 2.6, XW - 0.17, H0 + 0.65, zc, WHITE, { soft: true });
        for (let i = 1; i < 6; i++) tb.P(0.03, 0.02, 2.5, XW - 0.2, H0 + i * 0.22, zc, DARK, { noEdge: true });
      }
      for (const zc of [-31.5, -22, 9, 13]) tb.P(0.05, 1.45, 0.9, XW - 0.17, H0 + 0.73, zc, DARK, { soft: true });

      const opening = (z) => (z > 17.2 && z < 26.0) || [-36, -27, -5, 4, 31].some(c => Math.abs(z - c) < 1.4) || [-31.5, -22, 9, 13].some(c => Math.abs(z - c) < 0.5);
      for (let z = Z0 + 1.52; z < Z1 - 0.5; z += 1.52) if (!opening(z)) tb.P(0.03, wh - 0.1, 0.025, XW - 0.16, wy, z, DARK, { noEdge: true });
      tb.P(0.36, 0.1, LZ, XW, FB - 0.05, ZM, WHITE, { soft: true });

      for (const zc of [Z0 + 0.5 * LZ / 9, Z0 + 3.5 * LZ / 9]) {
        tb.P(0.06, 1.15, 2.4, XW - 0.17, H0 + 0.95, zc, WHITE, { soft: true });
        for (let k = 0; k < 8; k++) tb.P(0.03, 0.04, 2.3, XW - 0.21, H0 + 0.5 + k * 0.13, zc, DARK, { noEdge: true, rz: 0.5 });
      }

      const CKZ = [8.5, 17, 25.5], CKX = 76.05, XB0 = 64;
      const OPEN = [[80.2, 83.25, -5.6, -2.86], [83.6, 84.8, -5.1, -3.8], ...CKZ.map(z => [CKX - 0.52, CKX + 0.52, z - 0.52, z + 0.52])];
      const INT = (() => {
        const mk = (ink) => Object.assign(AP.Kit(), { ink }), G = new THREE.Object3D(),
              C = Object.assign({}, AP.COL, { wood: 0xcbb393, seat: 0xb7a488, belt: 0x5d5850, fabric: 0xa3aeb0, copper: 0xc08e68, green: 0x8da380, black: 0x3d3830 }); G.name = 'terminalInterior';

        const at = (K, X, Y, Z, A = 0, S = WM) => {
          const c = Math.cos(A), s = Math.sin(A), p = (x, y, z) => [X + (x * c + z * s) * S, Y + y * S, Z + (z * c - x * s) * S], v = (a) => p(a[0], a[1], a[2]);
          const F = { K, p, A, S,
            b(x, y, z, w, h, d, col, o = {}) { K.box(p(x, y + h / 2, z), [w * S, h * S, d * S], col, { ry: A + (o.ry || 0), rz: o.rz || 0, ink: o.ink === undefined ? K.ink : o.ink }); return F; },
            c(x, y, z, r, h, col, o = {}) { K.tube([p(x, y, z), p(x, y + h, z)], r * S, col, { seg: o.seg || 8, cap: o.cap, ink: o.ink === undefined ? K.ink : o.ink }); return F; },
            r(a, b, r, col, o = {}) { K.tube([v(a), v(b)], r * S, col, { seg: o.seg || 5, cap: o.cap !== undefined ? o.cap : false, ink: o.ink }); return F; },
            t(P, r, col, o = {}) { K.tube(P.map(v), r * S, col, { seg: o.seg || 6, cap: o.cap !== undefined ? o.cap : true, ink: o.ink, clamp: o.clamp }); return F; },
            q(a, b, c, d, col, ink) { K.quad(v(a), v(b), v(c), v(d), col); if (ink) K.poly([v(a), v(b), v(c), v(d)], ink, true); return F; },
            f(P, col, ink) { K.fan(P.map(v), col); if (ink) K.poly(P.map(v), ink, true); return F; },
            l(P, k, closed) { K.poly(P.map(v), k || K.ink || 'f', closed); return F; },
            at: (x, y, z, a = 0) => { const q = p(x, y, z); return at(K, q[0], q[1], q[2], A + a, S); }, on: (K2) => at(K2, X, Y, Z, A, S) };
          return F;
        };

        const I = { G, at, C, W: (K) => at(K, 0, 0, 0, 0, 1), g0: mk('s'), s0: mk('f'), f0: mk('r'), gl0: mk('s'), g1: mk('s'), s1: mk('f'), f1: mk('r'), gl1: mk('s') };
        let sd = 7; I.rnd = (a = 1, b) => { sd = (sd * 16807) % 2147483647; const u = sd / 2147483647; return b === undefined ? u * a : a + u * (b - a); };
        I.pick = (A) => A[Math.floor(I.rnd(A.length))];

        I.stad = (hl, r, n = 12) => { const P = []; for (const s of [1, -1]) for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + Math.PI * i / n; P.push([s * (hl + r * Math.cos(a)), s * r * Math.sin(a)]); } return P; };
        I.ring = (F, hl, ri, ro, y0, y1, col, ink, n) => {
          const A = I.stad(hl, ro, n), B = I.stad(hl, ri, n), Y = (P, y) => [...P, P[0]].map(q => F.p(q[0], y, q[1])), a1 = Y(A, y1), b1 = Y(B, y1), a0 = Y(A, y0), b0 = Y(B, y0);
          F.K.strip(b1, a1, col); F.K.strip(a1, a0, col); F.K.strip(b0, b1, col); if (ink) { F.K.poly(a1, ink); F.K.poly(b1, ink); F.K.poly(a0, ink); }
        };

        const BC = [C.fabric, C.paint, C.dsteel, C.blue, C.wood, C.conc, C.green, C.copper];
        I.bag = (F, x, y, z, a = 0, flat) => { const w = I.rnd(0.38, 0.5), h = I.rnd(0.55, 0.75), d = I.rnd(0.24, 0.32), c = I.pick(BC), q = F.at(x, y, z, a); if (flat) q.b(0, 0, 0, h, d, w, c); else { q.b(0, 0.03, 0, w, h, d, c); q.on(I[F.K === I.s1 || F.K === I.f1 ? 'f1' : 'f0']).b(0, h + 0.03, 0, 0.18, 0.05, 0.03, C.black, { ink: null }); } };

        I.wall = (K, x0, z0, x1, z1, y0, h, t, col, gaps = [], ink) => {
          const F = at(K, 0, 0, 0, 0, 1), alongX = Math.abs(x1 - x0) > Math.abs(z1 - z0), a0 = alongX ? x0 : z0, a1 = alongX ? x1 : z1, put = (a, b, y, hh) => { if (b - a > 1e-3 && hh > 1e-3) F.b(alongX ? (a + b) / 2 : x0, y, alongX ? z0 : (a + b) / 2, alongX ? b - a : t, hh, alongX ? t : b - a, col, { ink }); };
          let a = a0; for (const [c, w, gh] of [...gaps].sort((p, q) => p[0] - q[0])) { put(a, c - w / 2, y0, h); if (gh < h) put(c - w / 2, c + w / 2, y0 + gh, h - gh); a = c + w / 2; } put(a, a1, y0, h);
        };

        I.belt = (F, a, b, w, o = {}) => {
          const dx = b[0] - a[0], dz = b[2] - a[2], L = Math.hypot(dx, dz), A = Math.atan2(-dz, dx), sl = Math.atan2(b[1] - a[1], L), q = F.at(a[0], a[1], a[2], A), k = 1 / F.S * WM, SL = L / Math.cos(sl), my = (b[1] - a[1]) / 2, m = (h) => h * k;
          q.b(L / 2, my - m(0.2), 0, SL, m(0.17), w, C.panel, { rz: sl }); q.b(L / 2, my - m(0.03), 0, SL, m(0.03), w - m(0.12), C.belt, { rz: sl, ink: null });
          I.flow.belt(F, a, b, w - m(0.12)); if (o.side !== 0) for (const s of [-1, 1]) q.b(L / 2, my - m(0.03), s * (w / 2 - m(0.03)), SL, m(0.16), m(0.05), C.alu, { rz: sl });
          if (o.y0 !== undefined) { const n = Math.max(1, Math.round(L / m(2.4))), sk = F.on(o.legs || I.s0).at(a[0], 0, a[2], A); for (let i = 0; i <= n; i++) { const t = (i + 0.12) / (n + 0.24), yt = a[1] + (b[1] - a[1]) * t - m(0.2); if (yt - o.y0 < m(0.12)) continue; for (const s of [-1, 1]) sk.b(L * t, o.y0, s * (w / 2 - m(0.06)), m(0.07), yt - o.y0, m(0.07), C.dsteel); sk.b(L * t, o.y0 + (yt - o.y0) * 0.45, 0, m(0.05), m(0.05), w - m(0.12), C.dsteel, { ink: null }); } }
          if (o.top !== undefined) { const n = Math.max(1, Math.round(L / m(3))), sk = F.on(o.legs || I.s0).at(a[0], 0, a[2], A); for (let i = 0; i <= n; i++) { const t = (i + 0.12) / (n + 0.24), yt = a[1] + (b[1] - a[1]) * t - m(0.25); sk.b(L * t, yt, 0, m(0.06), m(0.06), w + m(0.2), C.dsteel, { ink: null }); for (const s of [-1, 1]) sk.r([L * t, yt, s * (w / 2 + m(0.07))], [L * t, o.top, s * (w / 2 + m(0.07))], m(0.015), C.dsteel); } }
        };

        I.build = (K, o) => {
          const low = o.to && [], cut = (A, n, size, fn) => { for (let i = 0; i < n; i += size) { let y = 0; for (let j = 0; j < size; j++) y += A[(i + j) * 3 + 1]; fn(i, y / size < FB + 0.02); } };
          for (const [P, c, k] of o.from || []) { if (k) K.lines(P, k); else K.tris(P, c); }
          const w = K.build(G, { name: o.name, min: o.min, ro: 2 }), g = o.min ? w.children[0] : w, all = [...g.children], P = new Nums(4096), N = new Nums(4096), Q = []; g.renderOrder = o.go;
          for (const m of all) { const q = m.geometry.attributes, A = q.position.array, n = q.position.count;
            if (m.isLineSegments) { if (!low) continue; const up = [], dn = [], k = Object.keys(AP.LOD).find(k => AP.LOD[k] === m.userData.lod); cut(A, n, 2, (i, b) => { for (let j = i * 3; j < i * 3 + 6; j++) (b ? dn : up).push(A[j]); }); if (dn.length) { low.push([dn, null, k]); if (up.length) m.geometry.setAttribute('position', new THREE.Float32BufferAttribute(up, 3)); else g.remove(m); } continue; }
            const c = m.material.color.clone().multiplyScalar(255), dn = []; cut(A, n, 3, (i, b) => { for (let j = i; j < i + 3; j++) { const v = j * 3; if (low && b) dn.push(A[v], A[v + 1], A[v + 2]); else { P.put3(A[v], A[v + 1], A[v + 2]); N.put3(q.normal.array[v], q.normal.array[v + 1], q.normal.array[v + 2]); Q.push(c.r, c.g, c.b, 255); } } });
            if (dn.length) low.push([dn, m.material.color.getHex(), null]); g.remove(m); m.geometry.dispose(); }
          const e = new THREE.BufferGeometry(); e.setAttribute('position', new THREE.BufferAttribute(P.take(), 3)); e.setAttribute('normal', new THREE.BufferAttribute(N.take(), 3)); e.setAttribute('color', new THREE.BufferAttribute(new Uint8Array(Q), 4, true));
          const m = new THREE.Mesh(e, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, transparent: true, opacity: o.lod[2], depthWrite: !o.ghost, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2, forceSinglePass: true }));
          m.castShadow = m.receiveShadow = false; m.userData.noFade = true; m.userData.lod = o.lod; AP.lods.push(m); g.add(m); return low;
        };
        return I;
      })();
