    const WHK = (() => {
      const T = THREE.TSL, TAU = Math.PI * 2;

      const MT = { paint: [0xb3b6b2, 0.56, 0, 0.7], paintW: [0xd6d4cb, 0.54, 0, 0.45], alu: [0xb9bcbe, 0.34, 1, 0.5], steel: [0x8f9396, 0.3, 1, 0.35], bolt: [0xb3a67f, 0.36, 1, 0.45], shield: [0xa9a295, 0.26, 1, 0.8],
        carbon: [0x2c2d2f, 0.7, 0, 0.3], rotor: [0x3a3b3d, 0.5, 0, 0.2], cast: [0x8e908b, 0.55, 0.3, 0.9], black: [0x161616, 0.6, 0, 0.3], rubber: [0x1f1e1d, 0.8, 0, 0.4], braid: [0x85878a, 0.42, 1, 0.6], brass: [0xb48a42, 0.3, 1, 0.3],
        red: [0xa3261d, 0.5, 0, 0.2], yellow: [0xd3a528, 0.5, 0, 0.3], blue: [0x32597e, 0.45, 0, 0.2], plate: [0xc9ccce, 0.38, 1, 0.1], hole: [0x0c0c0c, 0.95, 0, 0] };
      function Solid() {
        const P = [], N = [], C = [], Q = [], UV = [], I = []; let M = null, NM = null; const v = new THREE.Vector3(), n = new THREE.Vector3(), c = new THREE.Color();
        let mt = null; const use = (m) => { const a = MT[m]; c.setHex(a[0]); mt = [Math.sqrt(c.r), Math.sqrt(c.g), Math.sqrt(c.b), a[1], a[2], a[3]]; };
        const vert = (x, y, z, a, b, d, s = 0, t = 0, ao = 1) => { v.set(x, y, z); n.set(a, b, d); if (M) { v.applyMatrix4(M); n.applyMatrix3(NM).normalize(); } P.push(v.x, v.y, v.z); N.push(n.x, n.y, n.z); C.push(mt[0] * 255, mt[1] * 255, mt[2] * 255, mt[3] * 255); Q.push(mt[4] * 255, mt[5] * 255, ao * 255, 0); UV.push(s, t); return P.length / 3 - 1; };
        const tri = (a, b, d) => { a *= 3; b *= 3; d *= 3; const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], wx = P[d] - P[a], wy = P[d + 1] - P[a + 1], wz = P[d + 2] - P[a + 2], x = uy * wz - uz * wy, y = uz * wx - ux * wz, z = ux * wy - uy * wx; if (x * x + y * y + z * z < 1e-18) return;
          const k = x * (N[a] + N[b] + N[d]) + y * (N[a + 1] + N[b + 1] + N[d + 1]) + z * (N[a + 2] + N[b + 2] + N[d + 2]); a /= 3; b /= 3; d /= 3; if (k < 0) I.push(a, d, b); else I.push(a, b, d); };
        const S = {

          at(p, d, fn, rz = 0) { const M0 = M, N0 = NM, q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(...d).normalize()).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), rz)); const L = new THREE.Matrix4().compose(new THREE.Vector3(...p), q, new THREE.Vector3(1, 1, 1)); M = M0 ? M0.clone().multiply(L) : L; NM = new THREE.Matrix3().setFromMatrix4(M); fn(S); M = M0; NM = N0; return S; },

          lathe(pts, seg, m, o = {}) {
            use(m); const D = []; for (let i = 0; i < pts.length - 1; i++) { const dr = pts[i + 1][0] - pts[i][0], da = pts[i + 1][1] - pts[i][1], l = Math.hypot(dr, da) || 1; D.push([da / l, -dr / l]); }
            const t0 = o.t0 || 0, t1 = o.t1 ?? TAU, ring = (p, nn, off) => { const R = []; for (let j = 0; j <= seg; j++) { const t = t0 + (t1 - t0) * j / seg, tn = off === undefined ? t : t0 + (t1 - t0) * (j + off) / seg, cs = Math.cos(t), sn = Math.sin(t); R.push(vert(p[0] * cs, p[0] * sn, p[1], nn[0] * Math.cos(tn), nn[0] * Math.sin(tn), nn[1], j / seg, p[2] || 0, p[3] ?? 1)); } return R; };
            const join = (A, B, step) => { for (let j = 0; j < seg; j++) { tri(A[j], A[j + 1], B[j]); tri(A[j + 1], B[j + 1], B[j]); } };
            if (o.flat) { for (let i = 0; i < D.length; i++) { const A = ring(pts[i], D[i], 0.5), B = ring(pts[i + 1], D[i], 0.5), A1 = ring(pts[i], D[i], -0.5), B1 = ring(pts[i + 1], D[i], -0.5); for (let j = 0; j < seg; j++) { tri(A[j], A1[j + 1], B[j]); tri(A1[j + 1], B1[j + 1], B[j]); } } return S; }
            let A = null; for (let i = 0; i < D.length; i++) {
              const k = (a, b) => { const x = a[0] + b[0], y = a[1] + b[1], l = Math.hypot(x, y) || 1; return [x / l, y / l]; }, soft = (a, b) => a && b && a[0] * b[0] + a[1] * b[1] > 0.88;
              if (!A) A = ring(pts[i], soft(D[i - 1], D[i]) ? k(D[i - 1], D[i]) : D[i]); const s = soft(D[i], D[i + 1]), B = ring(pts[i + 1], s ? k(D[i], D[i + 1]) : D[i]); join(A, B); A = s ? B : null; }
            return S;
          },
          rod(a, b, r, m, seg = 16, bev = 0.12) { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d), r1 = Array.isArray(r) ? r[1] : r, r0 = Array.isArray(r) ? r[0] : r, e = Math.min(r0, r1) * bev; return S.at(a, d, () => S.lathe([[0, 0], [r0 - e, 0], [r0, e], [r1, L - e], [r1 - e, L], [0, L]], seg, m)); },

          bolt(p, d, r, m = 'bolt', o = {}) { return S.at(p, d, () => { if (o.lod < 2) return S.lathe([[r * 1.15, 0], [r * 1.05, r * 0.9], [0, r]], 6, m); S.lathe([[r * 1.45, 0], [r * 1.45, r * 0.22], [0, r * 0.22]], 16, 'steel'); S.lathe([[r * 1.12, r * 0.22], [r * 1.12, r * 0.95], [r * 0.95, r * 1.12], [0, r * 1.12]], 6, m, { flat: true }); if (o.stud !== false) S.lathe([[r * 0.56, r * 1.1], [r * 0.56, r * 1.65], [r * 0.45, r * 1.78], [0, r * 1.78]], 10, 'steel'); }, o.rz || p[0] * 37 + p[1] * 53); },
          ring(n, r, a, fn, t0 = 0) { for (let i = 0; i < n; i++) { const t = t0 + i / n * TAU; fn(r * Math.cos(t), r * Math.sin(t), a, t, i); } return S; },

          hose(pts, r, m = 'rubber', seg = 10, step = 6) {
            use(m); const cv = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), false, 'centripetal'), n0 = (pts.length - 1) * step, F = cv.computeFrenetFrames(n0, false); let A = null;
            for (let i = 0; i <= n0; i++) { const q = cv.getPoint(i / n0), B = []; for (let j = 0; j <= seg; j++) { const t = j / seg * TAU, cs = Math.cos(t), sn = Math.sin(t), a = F.normals[i], b = F.binormals[i], x = a.x * cs + b.x * sn, y = a.y * cs + b.y * sn, z = a.z * cs + b.z * sn; B.push(vert(q.x + x * r, q.y + y * r, q.z + z * r, x, y, z, j / seg, i / n0)); } if (A) for (let j = 0; j < seg; j++) { tri(A[j], A[j + 1], B[j]); tri(A[j + 1], B[j + 1], B[j]); } A = B; } return S;
          },
          geo(g, m, ao = 1) { use(m); const p = g.attributes.position, q = g.attributes.normal, u = p.count, b = []; for (let i = 0; i < u; i++) b.push(vert(p.getX(i), p.getY(i), p.getZ(i), q.getX(i), q.getY(i), q.getZ(i), 0, 0, ao)); if (g.index) for (let i = 0; i < g.index.count; i += 3) tri(b[g.index.getX(i)], b[g.index.getX(i + 1)], b[g.index.getX(i + 2)]); else for (let i = 0; i < u; i += 3) tri(b[i], b[i + 1], b[i + 2]); g.dispose(); return S; },

          plate(poly, d, m, o = {}) { const sh = new THREE.Shape(poly.map(p => new THREE.Vector2(p[0], p[1]))), e = o.bev ?? 0.004; for (const [x, y, r] of o.holes || []) { const h = new THREE.Path(); h.absarc(x, y, r, 0, TAU, true); sh.holes.push(h); } const g = new THREE.ExtrudeGeometry(sh, { depth: d - 2 * e, bevelEnabled: true, bevelThickness: e, bevelSize: e, bevelOffset: -e, bevelSegments: 1, curveSegments: 8 }); g.translate(0, 0, -d / 2 + e); return S.geo(g, m); },
          box(p, [w, h, d], m, bev = 0.004) { const M4 = new THREE.Matrix4(); return S.at(p, [0, 0, 1], () => S.plate([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], d, m, { bev: Math.min(bev, w / 4, h / 4, d / 4) })); },

          web({ n, r0, r1, rc, ht, hr, f, th, m, k = 5, q = 32, bev = 0.004 }) {
            use(m); const sp = (x) => Math.sign(x) * Math.abs(x) ** 0.72, df = (r) => (f(r + 1e-4) - f(r - 1e-4)) / 2e-4;
            for (let s = 0; s < n; s++) { const t0 = (s + 0.5) / n * TAU, H = [], B = []; for (let i = 0; i <= q; i++) { const t = i / q * TAU, cs = Math.cos(t), sn = Math.sin(t), mx = Math.max(Math.abs(cs), Math.abs(sn)); H.push([rc + hr * sp(sn), ht / rc * sp(cs), cs, sn]); B.push([sn > 0 ? rc + (r1 - rc) * sn / mx : rc + (rc - r0) * sn / mx, Math.PI / n * cs / mx]); }
              const at = (r, th0, a, nr, nt, na, ao) => { const t = t0 + th0, cs = Math.cos(t), sn = Math.sin(t); return vert(r * cs, r * sn, a, nr * cs - nt * sn, nr * sn + nt * cs, na, 0, 0, ao); };
              const lnk = (X, Y) => { for (let i = 0; i < q; i++) { tri(X[i], X[i + 1], Y[i]); tri(X[i + 1], Y[i + 1], Y[i]); } }, grow = (h, e) => [h[0] + h[3] * e, h[1] + h[2] * e / rc];
              const row = (F) => { const R = []; for (let i = 0; i <= q; i++) R.push(F(i)); return R; }, face = (r) => { const d = df(r), l = Math.hypot(d, 1); return [-d / l, 1 / l]; };
              lnk(row(i => { const h = grow(H[i], 0); return at(h[0], h[1], f(h[0]) - th, -H[i][3], -H[i][2], 0, 0.45); }), row(i => { const h = grow(H[i], 0); return at(h[0], h[1], f(h[0]) - bev, -H[i][3], -H[i][2], 0, 0.9); }));
              lnk(row(i => { const h = grow(H[i], 0); return at(h[0], h[1], f(h[0]) - bev, -H[i][3] * 0.7, -H[i][2] * 0.7, 0.7, 1); }), row(i => { const h = grow(H[i], bev); return at(h[0], h[1], f(h[0]), -H[i][3] * 0.7, -H[i][2] * 0.7, 0.7, 1); }));
              let A = null; for (let j = 0; j <= k; j++) { const e = j / k, R = row(i => { const h = grow(H[i], bev), r = h[0] + (B[i][0] - h[0]) * e, [a, b] = face(r); return at(r, h[1] + (B[i][1] - h[1]) * e, f(r), a, 0, b, 1); }); if (A) lnk(A, R); A = R; }
              const b0 = row(i => { const h = grow(H[i], 0); return at(h[0], h[1], f(h[0]) - th, 0, 0, -1, 0.5); }), b1 = row(i => at(B[i][0], B[i][1], f(B[i][0]) - th, 0, 0, -1, 0.5)); lnk(b0, b1); } return S; },
          tris: () => I.length / 3,
          build() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); g.setAttribute('wc', new THREE.BufferAttribute(new Uint8Array(C), 4, true)); g.setAttribute('wm', new THREE.BufferAttribute(new Uint8Array(Q), 4, true)); g.setIndex(P.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(I, 1) : new THREE.Uint16BufferAttribute(I, 1)); g.computeBoundingSphere(); return g; }
        };
        return S;
      }
