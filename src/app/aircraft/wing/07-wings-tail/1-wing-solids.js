      const WING_MOV = []; window.__wingMov = WING_MOV;
      const WS = { mov: [], canoe: [], tails: [] }, TAILS = [];
      const wb = Bag(), SPAR = 0xc4cad1;

      const movM = (m, v) => { const H = m.Hw || m.H, D = (m.tab ? m.tab(v) : m.ang ? m.ang * v : v) * Math.PI / 180, M4 = new THREE.Matrix4().makeRotationAxis(m.axis, D), k = m.ang ? v : 0, p = H.clone().applyMatrix4(M4).negate().add(H); M4.setPosition(p.x + (m.dx || 0) * k, p.y + (m.dy || 0) * k, p.z); return m.par ? M4.premultiply(movM(m.par, v)) : M4; };
      const wingStruct = (() => {
        const yOf = (s) => S747 * s - WROOT;
        const LEx = (y) => wingAt(WING_LE, y), TEx = (y) => wingAt(WING_TE, y);
        const hT = (y, u) => 0.5 * wingTc(y) * (LEx(y) - TEx(y)) * tChord(Math.min(1, Math.max(0, u)));
        const BRK = [...new Set([...WING_LE, ...WING_TE].map(p => p[1]))];
        const stations = (yA, yB, n) => {
          const a = []; for (let i = 0; i <= n; i++) a.push(yA + (yB - yA) * i / n);
          for (const b of BRK) if (b > yA + 1e-3 && b < yB - 1e-3) a.push(b);
          a.sort((p, q) => p - q); return a.filter((v, i) => !i || v - a[i - 1] > 1e-4);
        };
        const PT = (sg, y, u, h) => [LEx(y) + (TEx(y) - LEx(y)) * u, wingMidY(y + WROOT) + h, sg * (WROOT + y)];
        const V3 = (a) => new THREE.Vector3(a[0], a[1], a[2]);
        const at1 = (q, y) => typeof q === 'function' ? q(y) : q;

        function solid(sg, sA, sB, uA, uB, [hi, lo], nc = 8, perM = 0.8) {
          const ys = stations(yOf(sA), yOf(sB), Math.max(1, Math.ceil((sB - sA) * perM))), NY = ys.length, W = nc + 1, V = [], I = [];
          const grid = (fn) => { const b = V.length / 3; for (const y of ys) for (let j = 0; j <= nc; j++) { const a = at1(uA, y), u = a + (at1(uB, y) - a) * j / nc; V.push(...PT(sg, y, u, fn(y, u))); } return b; };
          const t0 = grid(hi), b0 = grid(lo);
          for (let i = 0; i < NY - 1; i++) for (let j = 0; j < nc; j++) {
            const a = i * W + j, b = a + 1, c = a + W + 1, d = a + W;
            I.push(t0 + a, t0 + d, t0 + b, t0 + b, t0 + d, t0 + c, b0 + a, b0 + b, b0 + d, b0 + b, b0 + c, b0 + d);
          }
          const cap = (idx) => {
            const b = V.length / 3;
            for (const k of idx) for (const o of [t0, b0]) V.push(V[(o + k) * 3], V[(o + k) * 3 + 1], V[(o + k) * 3 + 2]);
            for (let k = 0; k < idx.length - 1; k++) { const q = b + 2 * k; I.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); }
          };
          cap([...Array(W).keys()]); cap([...Array(W).keys()].map(j => (NY - 1) * W + j));
          cap([...Array(NY).keys()].map(i => i * W)); cap([...Array(NY).keys()].map(i => i * W + nc));
          if (sg > 0) for (let k = 0; k < I.length; k += 3) { const q = I[k]; I[k] = I[k + 1]; I[k + 1] = q; }
          const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
        }

        const SKIN = [(y, u) => hT(y, u), (y, u) => -hT(y, u)];
        const INNER = (d) => [(y, u) => Math.max(0.004, hT(y, u) - d), (y, u) => -Math.max(0.004, hT(y, u) - d)];
        const NOSED = (uA, nl, k = 0.93) => { const f = (y, u) => { const t = Math.min(1, Math.max(0, (u - at1(uA, y)) / nl)); return k * (0.3 + 0.7 * Math.sqrt(1 - (1 - t) * (1 - t))); }; return [(y, u) => hT(y, u) * f(y, u), (y, u) => -hT(y, u) * f(y, u)]; };
        const PLATE_UP = (off, t) => [(y, u) => hT(y, u) + off, (y, u) => hT(y, u) + off - t];
        const PLATE_LO = (off, t) => [(y, u) => -hT(y, u) - off + t, (y, u) => -hT(y, u) - off];

        function hinged(geo, A, B) {
          const H = V3(A).add(V3(B)).multiplyScalar(0.5), axis = V3(B).sub(V3(A)).normalize(); if (axis.z < 0) axis.negate();
          geo.translate(-H.x, -H.y, -H.z);
          const m = edged(geo, WHITE, { mat: PW_MAT, thresh: 14 });
          const g = new THREE.Group(); g.position.copy(H); g.add(m); g.userData.isWing = true;
          return { g, H, axis };
        }
