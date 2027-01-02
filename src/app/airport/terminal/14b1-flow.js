      INT.flow = (() => {
        const I = INT, DS = 0.1, V = 0.15, runs = [], sets = []; let U = 40, sd = 11; const rnd = (a, b) => { sd = (sd * 48271) % 2147483647; return a + sd / 2147483647 * (b - a); };
        const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), size = (P) => { let l = 0; for (let i = 1; i < P.length; i++) l += dist(P[i - 1], P[i]); return l; };

        const path = (legs, o = {}) => {
          if (typeof legs[0][0] === 'number') legs = [[legs, 0]]; const K = []; let l = 0;
          for (const [P, want] of legs) { const own = size(P), k = want ? want / own : 1; P.forEach((p, i) => { if (i) l += dist(P[i - 1], p) * k; else if (K.length) return; K.push([l, p[0], p[1], p[2]]); }); }
          if (o.closed) { const a = K[0], b = K[K.length - 1]; l += dist([a[1], a[2], a[3]], [b[1], b[2], b[3]]); K.push([l, a[1], a[2], a[3]]); }
          const n = Math.max(2, Math.round(l / DS)), ds = l / n; let A = new Float32Array((n + 1) * 3); for (let i = 0, j = 0; i <= n; i++) { const s = i * ds; while (j < K.length - 2 && K[j + 1][0] < s) j++; const a = K[j], b = K[j + 1], t = Math.min(1, (s - a[0]) / (b[0] - a[0] || 1)); for (let c = 0; c < 3; c++) A[i * 3 + c] = a[c + 1] + (b[c + 1] - a[c + 1]) * t; }
          const w = (i) => o.closed ? (i + n) % n : Math.max(0, Math.min(n, i)); for (let r = Math.round((o.soft || 0) / ds); r > 0; r--) { const B = A.slice(); for (let i = o.closed ? 0 : 1; i < n; i++) for (let c = 0; c < 3; c++) B[i * 3 + c] = (A[w(i - 1) * 3 + c] + 2 * A[i * 3 + c] + A[w(i + 1) * 3 + c]) / 4; if (o.closed) B.copyWithin(n * 3, 0, 3); A = B; }
          const T = new Float32Array(A.length); for (let i = 0; i <= n; i++) { const a = w(i - 1) * 3, b = w(i + 1) * 3, x = A[b] - A[a], y = A[b + 1] - A[a + 1], z = A[b + 2] - A[a + 2], q = Math.hypot(x, y, z) || 1; T[i * 3] = x / q; T[i * 3 + 1] = y / q; T[i * 3 + 2] = z / q; }
          return { L: l, ds, n, A, T };
        };

        const seg = (P) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); return g; };
        const SHAPE = {
          box: () => { const g = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0); return [g, fastEdges(g)]; },
          band: () => [new THREE.CylinderGeometry(1, 1, 1, 6, 1, true).rotateZ(Math.PI / 2), null],
          slat: () => { const P = [], E = [], n = 4, q = (i, e) => { const z = i / n - 0.5; return [e * 0.5 + 0.2 * (0.25 - z * z) * 4 - 0.1, e < 0 ? 1 : 0, z]; }; for (let i = 0; i < n; i++) { const a = q(i, -1), b = q(i + 1, -1), c = q(i + 1, 1), d = q(i, 1); P.push(...a, ...b, ...c, ...a, ...c, ...d); E.push(...a, ...b); } const g = seg(P); g.computeVertexNormals(); return [g, seg(E)]; },
          tray: () => { const b = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z), g = mergeGeometries([b(0.62, 0.02, 0.42, 0, 0.01, 0), b(0.62, 0.1, 0.015, 0, 0.05, 0.21), b(0.62, 0.1, 0.015, 0, 0.05, -0.21), b(0.015, 0.1, 0.42, 0.31, 0.05, 0), b(0.015, 0.1, 0.42, -0.31, 0.05, 0)]), x = 0.31, y = 0.1, z = 0.21; return [g, seg([-x, y, -z, x, y, -z, x, y, -z, x, y, z, x, y, z, -x, y, z, -x, y, z, -x, y, -z])]; }
        };
        const BC = [I.C.fabric, I.C.paint, I.C.dsteel, I.C.blue, I.C.wood, I.C.conc, I.C.green, I.C.copper];
        const bag = (across) => { const w = rnd(0.38, 0.5), h = rnd(0.55, 0.75), d = rnd(0.24, 0.32); return [{ k: 'box', s: [h * WM, d * WM, w * WM], at: [0, 0.004, 0], ry: rnd(-0.3, 0.3) + (across && rnd(0, 1) > 0.5 ? Math.PI / 2 : 0), c: BC[Math.floor(rnd(0, BC.length))], ink: 1 }]; };
        const run = (r) => { r.lay = r.lay || 's0'; r.at = r.path ? null : r.at; r.items = Array.from({ length: r.n }, (_, k) => r.parts(k)); runs.push(r); return r; };
        const belt = (F, a, b, w) => { const p = path([F.p(...a), F.p(...b)]), n = Math.max(1, Math.round(p.L / 0.5)), P = [{ k: 'box', s: [0.02, 0.006, w * F.S], at: [0, -0.001, 0], c: 0x81796b }]; run({ path: p, n, gap: p.L / n, lay: F.K === I.g1 || F.K === I.s1 ? 's1' : 's0', parts: () => P }); };

        const stad = (hl, r) => { const L = 4 * hl + 2 * Math.PI * r; return { L, p: (l) => { l = ((l % L) + L) % L; if (l < 2 * hl) return [-hl + l, -r]; l -= 2 * hl; const h = Math.PI * r; if (l < h) return [hl + r * Math.sin(l / r), -r * Math.cos(l / r)]; l -= h; if (l < 2 * hl) return [hl - l, r]; l -= 2 * hl; return [-hl - r * Math.sin(l / r), r * Math.cos(l / r)]; } }; };
        const arc = (f, a, b, map) => { const n = Math.max(1, Math.ceil(Math.abs(b - a) / 0.1)); return Array.from({ length: n + 1 }, (_, i) => map(f(a + (b - a) * i / n))); };
        const slats = (loop, map, w, step) => { const p = path(arc(loop.p, 0, loop.L - 0.05, map), { closed: true }), n = Math.round(p.L / step), gap = p.L / n, c0 = new THREE.Color(I.C.belt); run({ path: p, n, gap, parts: () => [{ k: 'slat', s: [gap * 1.12, 0.012, w], at: [0, 0, 0], c: c0.clone().multiplyScalar(rnd(0.86, 1.16)), ink: 1 }] }); return p; };

        const build = () => {
          const C0 = new THREE.Color(), SH = {}, LAY = { s0: ['flowS0', 3.16, 1.6, [1.2, 2.6, 0.75]], s1: ['flowS1', 3.66, 1.6, [1.2, 2.6, 0.95]], g0: ['flowG0', 3.12, 0, [-6, 2.5, 0.4]], g1: ['flowG1', 3.61, 0, [-4, 2, 0.92]] }, by = {};
          for (const r of runs) for (const it of r.items) for (const q of it) for (const l of r.lay === 'g' ? ['g0', 'g1'] : [r.lay]) { const id = l + '/' + q.k, B = by[id] || (by[id] = { l, k: q.k, a: [], b: [] }); (q.ink ? B.a : B.b).push([q, l]); }
          for (const id in by) {
            const B = by[id], [name, go, min, lod] = LAY[B.l], [g, e] = SH[B.k] || (SH[B.k] = SHAPE[B.k]()), all = [...B.a, ...B.b], w = new THREE.Group(), G = new THREE.Group(); g.userData.keep = true; if (e) e.userData.keep = true;
            const m = new THREE.InstancedMesh(g, new THREE.MeshLambertMaterial({ side: THREE.DoubleSide, transparent: true, opacity: lod[2], polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2, forceSinglePass: true }), all.length); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.instanceMatrix.array.fill(0);
            all.forEach(([q, l], i) => { (q.to || (q.to = {}))[l] = [m.instanceMatrix.array, i * 16]; m.setColorAt(i, C0.set(q.c)); }); m.userData.lod = lod; const L = [m];
            if (B.a.length) { const n = new THREE.LineSegments(e, new THREE.LineBasicMaterial({ color: B.k === 'slat' ? 0xa79d8c : 0x4a3728, transparent: true, depthWrite: false })); n.isInstancedMesh = true; n.instanceMatrix = m.instanceMatrix; n.instanceColor = null; n.count = B.a.length; n.renderOrder = 2; n.userData.lod = AP.LOD.f; L.push(n); }
            for (const o of L) { o.frustumCulled = false; o.castShadow = o.receiveShadow = false; o.userData.noFade = true; AP.lods.push(o); G.add(o); } G.renderOrder = go; G.userData.noFade = w.userData.noFade = true; w.name = G.name = name + '-' + B.k; w.add(G); if (min) AP.tiers.push([G, min]); I.G.add(w); sets.push({ m, G, l: B.l });
          }
        };
        const hide = (q) => { for (const l in q.to) { const [M, i] = q.to[l]; M[i] = M[i + 1] = M[i + 2] = M[i + 4] = M[i + 5] = M[i + 6] = M[i + 8] = M[i + 9] = M[i + 10] = 0; } };
        const step = (dt) => {
          if (FLT.set !== 'gate' || !I.G.visible) return; U += Math.min(dt, 0.1) * V; const near = camera.zoom >= 1.6;
          for (const r of runs) {
            if (r.lay !== 'g' && !near) continue; const span = r.n * r.gap; if (r.pre) r.pre(U);
            for (let k = 0; k < r.n; k++) {
              const it = r.items[k], p = r.pathOf ? r.pathOf[k % r.pathOf.length] : r.path, s = ((U + k * r.gap) % span) - (p.off || 0); if (s < 0 || s > p.L) { if (it.on !== 0) { it.on = 0; for (const q of it) hide(q); } continue; } it.on = 1;
              const f = Math.min(p.n - 1e-4, s / p.ds), i = Math.floor(f), t = f - i, A = p.A, T = p.T, a = i * 3, x = A[a] + (A[a + 3] - A[a]) * t, y = A[a + 1] + (A[a + 4] - A[a + 1]) * t, z = A[a + 2] + (A[a + 5] - A[a + 2]) * t;
              let tx = T[a] + (T[a + 3] - T[a]) * t, ty = r.flat ? 0 : T[a + 1] + (T[a + 4] - T[a + 1]) * t, tz = T[a + 2] + (T[a + 5] - T[a + 2]) * t; const tl = 1 / (Math.hypot(tx, ty, tz) || 1); tx *= tl; ty *= tl; tz *= tl;
              let zx, zz, yx, yy, yz; if (r.side) { zx = r.side; zz = 0; yx = 0; yy = -zx * tz; yz = zx * ty; } else { const h = Math.hypot(tx, tz) || 1e-6; zx = -tz / h; zz = tx / h; yx = -tx * ty / h; yy = h; yz = -tz * ty / h; }
              let zy = 0; const e = r.roll ? r.roll(k, U) : 0; if (e) { const c = Math.cos(e), q = Math.sin(e), ax = yx, ay = yy, az = yz; yx = ax * c + zx * q; yy = ay * c; yz = az * c + zz * q; zx = zx * c - ax * q; zy = -ay * q; zz = zz * c - az * q; }
              if (r.seen) r.seen(k, s, U); let g = 1; if (r.fade) { g = Math.max(0, Math.min(1, s / r.fade, (p.L - s) / r.fade)); g = g * g * (3 - 2 * g); }
              for (const q of it) {
                const [sx, sy, sz] = q.s, [ox, oy, oz] = q.at, c = q.ry ? Math.cos(q.ry) : 1, w = q.ry ? Math.sin(q.ry) : 0; let to = q.to[r.lay]; if (!to) { const up = y > FB + 0.02; to = q.to[up ? 'g1' : 'g0']; if (q.up !== up) { hide(q); q.up = up; } }
                const M = to[0], j = to[1], X = sx * g, Y = sy * g, Z = sz * g; M[j] = (tx * c - zx * w) * X; M[j + 1] = (ty * c - zy * w) * X; M[j + 2] = (tz * c - zz * w) * X; M[j + 4] = yx * Y; M[j + 5] = yy * Y; M[j + 6] = yz * Y; M[j + 8] = (tx * w + zx * c) * Z; M[j + 9] = (ty * w + zy * c) * Z; M[j + 10] = (tz * w + zz * c) * Z;
                M[j + 12] = x + tx * ox + yx * oy + zx * oz; M[j + 13] = y + ty * ox + yy * oy + zy * oz; M[j + 14] = z + tz * ox + yz * oy + zz * oz; M[j + 15] = 1;
              }
            }
          }
          for (const s of sets) if (s.l[0] === 'g' || near) s.m.instanceMatrix.needsUpdate = true;
        };
        AP.flow = step; return { V, path, size, run, belt, bag, stad, arc, slats, build, runs, rnd };
      })();
