      function tailPiece(le, te, D, y0, y1, u0, u1, flip, nose) {
        const at = (P, y) => { for (let i = 0; i < P.length - 1; i++) if (y <= P[i + 1][1]) return P[i][0] + (P[i + 1][0] - P[i][0]) * Math.max(0, (y - P[i][1]) / (P[i + 1][1] - P[i][1])); return P[P.length - 1][0]; };
        const NS = Math.max(2, Math.round((y1 - y0) * 8)), NC = nose ? 6 : 9, V = [], I = [], W = NC + 1;
        for (let i = 0; i <= NS; i++) { const y = y0 + (y1 - y0) * i / NS, l = at(le, y), t = at(te, y), th = D(y, l - t) / 2; for (let j = 0; j <= NC; j++) { const v = j / NC, u = u0 + (u1 - u0) * v, n = nose ? 0.93 * (0.35 + 0.65 * Math.sqrt(1 - (1 - Math.min(1, v * 3)) ** 2)) : 1, z = th * tChord(u) * n; V.push(l + (t - l) * u, y, z, l + (t - l) * u, y, -z); } }
        const k = (i, j) => (i * W + j) * 2;
        for (let i = 0; i < NS; i++) { for (let j = 0; j < NC; j++) { const a = k(i, j), b = k(i, j + 1), c = k(i + 1, j), d = k(i + 1, j + 1); I.push(a, c, b, b, c, d, a + 1, b + 1, c + 1, b + 1, d + 1, c + 1); } for (const [j, s] of [[0, 1], [NC, -1]]) { const a = k(i, j), c = k(i + 1, j); s > 0 ? I.push(a, a + 1, c, c, a + 1, c + 1) : I.push(a, c, a + 1, c, c + 1, a + 1); } }
        for (const [i, s] of [[0, 1], [NS, -1]]) for (let j = 0; j < NC; j++) { const a = k(i, j), b = k(i, j + 1); s > 0 ? I.push(a, b, a + 1, b, b + 1, a + 1) : I.push(a, a + 1, b, b, a + 1, b + 1); }
        let g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); g.setIndex(I); if (flip !== null) g.rotateX(flip ? -Math.PI / 2 : Math.PI / 2); g = g.toNonIndexed(); return toCreasedNormals(g, 0.6);
      }

      function tailSurf(le, te, D, yMax, cuts, uH, flip, kind) {
        const F0 = [tailPiece(le, te, D, 0, yMax, 0, uH - 0.006, flip)]; let y = 0; for (const [a, b] of cuts) { if (a - y > 0.02) F0.push(tailPiece(le, te, D, y, a - 0.012, uH - 0.006, 1, flip)); y = b + 0.012; } F0.push(tailPiece(le, te, D, y, yMax, uH - 0.006, 1, flip));
        const mat = kind === 'el' ? { mat: PW_MAT, thresh: 24 } : { thresh: 24 }, root = edged(mergeGeometries(F0), WHITE, mat), sF = surfFn(le, te, D), T = { root, le, te, D, yMax, cuts, uH, flip, kind, mov: [] }; TAILS.push(T);
        for (const [a, b] of cuts) {
          const P = [a, b].map(q => { const h = sF(q, uH + 0.02, 1), l = sF(q, uH + 0.02, -1); const v = new THREE.Vector3((h.x + l.x) / 2, q, 0); return flip === null ? v : new THREE.Vector3(v.x, 0, flip ? -q : q); });
          const H = P[0].clone().add(P[1]).multiplyScalar(0.5), axis = P[1].clone().sub(P[0]).normalize(); if (axis.z + axis.y < 0) axis.negate();
          const g = tailPiece(le, te, D, a, b, uH, 1, flip, true); g.translate(-H.x, -H.y, -H.z); const G = new THREE.Group(); G.position.copy(H); G.add(edged(g, WHITE, mat)); G.userData.isWing = true; root.add(G); const mv = { kind, g: G, H, axis }; T.mov.push({ g: G, H, a, b, mv }); WING_MOV.push(mv);
        }
        return root;
      }
