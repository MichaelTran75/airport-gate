        const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _n = new THREE.Vector3();

        let LO = false; const gs = (q) => Math.exp(-q * q);
        function rb(w, h, d, r, n = [4, 4, 4], f = null, k = 3) {
          if (LO) { const q = [w, h, d].sort((a, b) => b - a); if (q[1] < 0.09 || q[0] < 0.2) return null; k = 1; n = n.map(v => v > 5 ? 2 : 1); }
          const H = [w / 2, h / 2, d / 2]; r = Math.min(r, H[0], H[1], H[2]) * 0.999;
          const ax = H.map((q, i) => { const o = []; for (let j = 0; j <= k; j++) o.push(-q + r * (1 - Math.cos(j / k * Math.PI / 2)) * 0 + r * j / k); for (let j = 1; j < n[i]; j++) o.push(-q + r + (2 * q - 2 * r) * j / n[i]); for (let j = 0; j <= k; j++) o.push(q - r + r * j / k); return o; });
          const P = new Nums(1024), N = new Nums(1024), U = [], I = [], p = [0, 0, 0], q = [0, 0, 0], m = [0, 0, 0];
          const F = (v) => { const c0 = Math.max(-H[0] + r, Math.min(H[0] - r, v[0])), c1 = Math.max(-H[1] + r, Math.min(H[1] - r, v[1])), c2 = Math.max(-H[2] + r, Math.min(H[2] - r, v[2])), l = Math.hypot(v[0] - c0, v[1] - c1, v[2] - c2) || 1; m[0] = (v[0] - c0) / l; m[1] = (v[1] - c1) / l; m[2] = (v[2] - c2) / l; q[0] = c0 + m[0] * r; q[1] = c1 + m[1] * r; q[2] = c2 + m[2] * r; };
          for (let a = 0; a < 3; a++) for (const s of [-1, 1]) {
            const u = (a + 1) % 3, v = (a + 2) % 3, A = ax[u], B = ax[v], b0 = P.length / 3;
            for (const bv of B) for (const au of A) {
              p[a] = s * H[a]; p[u] = au; p[v] = bv; F(p); let X = q, M = m;
              U.push(a === 0 ? X[2] * SP : X[0] * SP, a === 1 ? X[2] * SP : X[1] * SP);
              if (f) { _n.set(...M); _a.set(Math.abs(M[1]) > 0.8 ? 1 : 0, Math.abs(M[1]) > 0.8 ? 0 : 1, 0).cross(_n).normalize(); _b.copy(_n).cross(_a); const e = 1e-3, Y = f(X), Y1 = f([X[0] + _a.x * e, X[1] + _a.y * e, X[2] + _a.z * e]), Y2 = f([X[0] + _b.x * e, X[1] + _b.y * e, X[2] + _b.z * e]); _a.set(Y1[0] - Y[0], Y1[1] - Y[1], Y1[2] - Y[2]); _b.set(Y2[0] - Y[0], Y2[1] - Y[1], Y2[2] - Y[2]); _a.cross(_b).normalize(); X = Y; M = [_a.x, _a.y, _a.z]; }
              P.put(X); N.put(M);
            }
            const W = A.length; for (let j = 0; j < B.length - 1; j++) for (let i = 0; i < W - 1; i++) { const q = b0 + j * W + i; s > 0 ? I.push(q, q + 1, q + W + 1, q, q + W + 1, q + W) : I.push(q, q + W + 1, q + 1, q, q + W, q + W + 1); }
          }
          return bg(P.take(), N.take(), U, I);
        }
        const bg = (P, N, U, I) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); if (N) g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); if (!N) g.computeVertexNormals(); return g; };
        const tube = (pts, r, seg = 24, rs = 8) => LO ? null : new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), false, 'centripetal'), seg, r, rs, false);
        const cyl = (r0, r1, h, n = 16) => LO && h < 0.5 ? null : new THREE.CylinderGeometry(r1, r0, h, n, 1);

        const Kit = () => {
          const by = new Map(), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
          const kit = {
            add(key, g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { if (!g) return kit; if (!g.index) { const n = g.attributes.position.count; g.setIndex([...Array(n).keys()]); } for (const a of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(a)) g.deleteAttribute(a); m4.compose(new THREE.Vector3(x, y, z), q.setFromEuler(e.set(rx, ry, rz)), new THREE.Vector3(1, 1, 1)); g.applyMatrix4(m4); if (!by.has(key)) by.set(key, []); by.get(key).push(g); return kit; },
            build() { const o = new THREE.Group(); for (const [k, l] of by) { const m = new THREE.Mesh(mergeGeometries(l), mat(k)); m.name = k; o.add(m); l.forEach(g => g.dispose()); } o.traverse(n => { n.userData.noFade = n.userData.noFlex = true; }); return o; },

            inst(M, cap) { const o = new THREE.Group(); o.userData.tris = 0; for (const [k, l] of by) { const g = mergeGeometries(l), m = new THREE.InstancedMesh(g, mat(k, true), cap); m.instanceMatrix = M; m.frustumCulled = false; m.name = k; o.userData.tris += g.index.count / 3; o.add(m); l.forEach(q => q.dispose()); } o.traverse(n => { n.userData.noFade = n.userData.noFlex = true; }); return o; }
          };
          return kit;
        };
        Object.assign(CAB, { rb, bg, tube, cyl, Kit, rnd });
