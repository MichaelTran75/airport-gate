      const AC = AP.COL, MOV = [];
      const VCK = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2 });
      function bake(K, par, o) { const t = new THREE.Group(), w = K.build(t, o); fuse(o.min ? w.children[0] : w, VCK); par.add(w); return w; }
      const duo = () => ({ M: AP.Kit(), S: AP.Kit() });
      const settle = (k, par, name) => { bake(k.M, par, { name, min: 2 }); bake(k.S, par, { name: name + 'S', min: 5.5 }); };

      function prism(K, P, v, col, ink = 's') {
        const Q = P.map(p => AP.add(p, v)); K.fan(P, col); K.fan(Q, col);
        for (let i = 0; i < P.length; i++) { const j = (i + 1) % P.length; K.quad(P[i], P[j], Q[j], Q[i], col); if (ink) { K.line(P[i], P[j], ink); K.line(Q[i], Q[j], ink); K.line(P[i], Q[i], ink); } }
      }

      function annulus(K, c, r0, r1, y0, y1, col, o = {}) {
        const n = o.n || 24, a0 = o.a0 ?? 0, a1 = o.a1 ?? 2 * Math.PI, R = (r, y) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [c[0] + r * Math.cos(a), y, c[2] + r * Math.sin(a)]; });
        const A = R(r1, y1), B = R(r1, y0), C = R(r0, y1), E = R(r0, y0); K.strip(A, B, col); K.strip(C, A, col); K.strip(E, B, col); K.strip(C, E, col);
        const k = o.ink === undefined ? 's' : o.ink; if (k) { K.poly(A, k); K.poly(B, k); K.poly(C, k); }
        if (o.a0 !== undefined) for (const i of [0, n]) { K.quad(A[i], B[i], E[i], C[i], col); if (k) K.poly([A[i], B[i], E[i], C[i]], k, true); }
      }

      const bolt = (K, c, u, r = 0.012, h = 0.012, col = AC.dsteel) => K.rod(c, AP.add(c, u, h), r, col, { seg: 6, ink: 'r' });

      const rectX = (K, x0, x1, y0, y1, z, k = 'r') => K.poly([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], k, true);

      function skin({ M, S }, o) {
        const { x0, x1, xw = o.x1, zc = 0, zw, s, yb, ys, yh, yt, mx, mw, zg, wave, gap } = o, Z = (d) => zc + s * d, zl = Z(zw + 0.004), out = (x) => !gap || x < gap[0] || x > gap[1];
        const runs = gap ? [[x0, gap[0]], [gap[1], x1]] : [[x0, x1]];
        for (const [a, b] of runs) for (const [y, d] of [[ys - 0.013, 0.034], [yh + 0.013, 0.03]]) M.box([(a + b) / 2, y, Z(zw + d / 2)], [b - a, 0.022, d], AC.white, { ink: 'f' });
        for (const x of mx) if (out(x)) { M.line([x, yb, zl], [x, ys - 0.03, zl], 's'); M.line([x, yh + 0.03, zl], [x, yt, zl], 's'); }
        for (let x = mx[0] - Math.floor((mx[0] - x0) / wave) * wave; x < xw; x += wave) if (out(x)) { S.line([x, yb + 0.02, zl], [x, ys - 0.03, zl], 'f'); }
        for (let x = mx[0]; x < xw; x += wave * 2) if (out(x)) { S.line([x, yh + 0.03, zl], [x, yt - 0.01, zl], 'r'); }
        const e = [x0 - mw, ...mx, x1 + mw];
        for (let i = 0; i < e.length - 1; i++) {
          const a = e[i] + mw + 0.012, b = e[i + 1] - mw - 0.012; if (b - a < 0.05 || !out(a) || !out(b)) continue;
          rectX(S, a, b, ys + 0.012, yh - 0.012, Z(zg + 0.004)); rectX(S, a + 0.016, b - 0.016, ys + 0.028, yh - 0.028, Z(zg + 0.004));
        }
        for (const x of mx) if (out(x)) for (const y of [yb + 0.05, ys - 0.06]) S.box([x + 0.02, y, Z(zw + 0.004)], [0.01, 0.01, 0.012], AC.steel, { ink: null });
      }

      function flock(K, n, par, o) {
        const w = bake(K, par, o), parts = [];
        (o.min ? w.children[0] : w).children.forEach((m) => {
          const b = m.geometry, q = new THREE.BufferGeometry(), c = b.attributes.position.count;
          for (const k of ['position', 'normal', 'color']) if (b.attributes[k]) { const A = new Float32Array(c * 3 * n); for (let i = 0; i < n; i++) A.set(b.attributes[k].array, i * c * 3); q.setAttribute(k, new THREE.BufferAttribute(A, 3)); }
          m.geometry = q; q.userData.keep = true; m.frustumCulled = false; parts.push({ q, c, p: b.attributes.position.array, nr: b.attributes.normal && b.attributes.normal.array });
        });
        const O = new THREE.Matrix4().makeScale(0, 0, 0);
        return (mats) => { for (const { q, c, p, nr } of parts) {
          const P = q.attributes.position.array, N = nr && q.attributes.normal.array;
          for (let i = 0, j = 0; i < n; i++) { const e = (mats[i] || O).elements; for (let k = 0; k < c * 3; k += 3, j += 3) {
            for (let a = 0; a < 3; a++) P[j + a] = e[a] * p[k] + e[4 + a] * p[k + 1] + e[8 + a] * p[k + 2] + e[12 + a];
            if (N) { let l = 0; for (let a = 0; a < 3; a++) { N[j + a] = e[a] * nr[k] + e[4 + a] * nr[k + 1] + e[8 + a] * nr[k + 2]; l += N[j + a] ** 2; } l = Math.sqrt(l) || 1; for (let a = 0; a < 3; a++) N[j + a] /= l; }
          } }
          q.attributes.position.needsUpdate = true; if (N) q.attributes.normal.needsUpdate = true;
        } };
      }

      const segMat = (p, q, over = 0) => { const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1e-6, c = dx / l, s = dy / l, L = l + over; return new THREE.Matrix4().set(c * L, -s, 0, p[0] - c * over / 2, s * L, c, 0, p[1] - s * over / 2, 0, 0, 1, p[2], 0, 0, 0, 1); };
