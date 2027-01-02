    const APX = (() => {
      const C = AP.COL, T2 = Math.PI * 2;
      const X = {

        lathe(K, prof, n, col, o = {}) {
          const x = o.x || 0, z = o.z || 0, R = prof.map(([y, r]) => Array.from({ length: n }, (_, k) => { const a = (k + 0.5) / n * T2; return [x + r * Math.cos(a), y, z + r * Math.sin(a)]; }));
          for (let i = 0; i < R.length - 1; i++) for (let k = 0; k < n; k++) { const q = (k + 1) % n; K.quad(R[i][k], R[i][q], R[i + 1][q], R[i + 1][k], col); }
          if (o.cap !== false) K.fan(R[R.length - 1], col); for (const i in o.ink || {}) K.poly(R[i], o.ink[i], true); return R;
        },
        nut(K, x, y, z, r, h, col, n = 6) { X.lathe(K, [[y, r], [y + h, r]], n, col, { x, z }); },
        arc(r, a0, a1, n, y, x = 0, z = 0) { return Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [x + r * Math.cos(a), y, z + r * Math.sin(a)]; }); },

        ringPlate(K, y, t, r0, r1, a0, a1, n, col, ink) {
          const A = X.arc(r0, a0, a1, n, y), B = X.arc(r1, a0, a1, n, y), dn = (P) => P.map(p => [p[0], p[1] - t, p[2]]), A1 = dn(A), B1 = dn(B);
          K.strip(A, B, col); K.strip(A1, B1, col); K.strip(A, A1, col); K.strip(B, B1, col);
          for (const e of [0, n]) K.quad(A[e], B[e], B1[e], A1[e], col);
          if (ink) { K.poly(B, ink); K.poly(B1, ink); K.poly(A, ink); if (a1 - a0 < T2 - 0.01) for (const e of [0, n]) K.line(A[e], B[e], ink); }
        },

        gusset(K, a, y, r0, r1, h, t, col, ink) {
          const c = Math.cos(a), s = Math.sin(a), p = (r, yy, o) => [r * c - o * s, yy, r * s + o * c], F = [], G = [];
          for (const [r, yy] of [[r0, y], [r1, y], [r1, y + h * 0.22], [r0 + (r1 - r0) * 0.12, y + h], [r0, y + h]]) { F.push(p(r, yy, t / 2)); G.push(p(r, yy, -t / 2)); }
          K.fan(F, col); K.fan(G, col); K.strip(F, G, col); if (ink) { K.poly(F, ink, true); K.poly(G, ink, true); }
        },

        put(K, par, o) {
          const w = K.build(par, o), g = o.min ? w.children[0] : w, ms = g.children.filter(m => m.isMesh); if (!ms.length) return w;
          const q = mergeGeometries(ms.map(m => { const c = m.material.color, a = new Float32Array(m.geometry.attributes.position.count * 3); for (let i = 0; i < a.length; i += 3) { a[i] = c.r; a[i + 1] = c.g; a[i + 2] = c.b; } return m.geometry.setAttribute('color', new THREE.BufferAttribute(a, 3)); }));
          const m = o.mats ? new THREE.InstancedMesh(q, X.MV, o.mats.length) : new THREE.Mesh(q, X.MV); if (o.mats) { o.mats.forEach((M, i) => m.setMatrixAt(i, M)); m.computeBoundingSphere(); }
          m.castShadow = !!o.cast; m.receiveShadow = !!o.receive; m.userData.noFade = true; for (const s of ms) { g.remove(s); s.geometry.dispose(); if (s.dispose) s.dispose(); } g.add(m); return w;
        },
        MV: new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2 }),
        mat: (x, y, z, ry) => new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z),
        C, T2
      };
      return X;
    })();
