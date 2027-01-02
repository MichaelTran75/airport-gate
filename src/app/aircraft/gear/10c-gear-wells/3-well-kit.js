      const WELL_C = { roof: 0x6f604b, wall: 0x9a8a70, rib: 0xcbbfa6, rim: 0xe9e2d0 };
      const oneMesh = (g) => {
        const A = g.children.filter(o => o.isMesh), c = new THREE.Color(), G = mergeGeometries(A.map(o => { const n = o.geometry.attributes.position.count, C = new Float32Array(n * 3); c.copy(o.material.color); for (let i = 0; i < n; i++) c.toArray(C, i * 3); return o.geometry.setAttribute('color', new THREE.BufferAttribute(C, 3)); }));
        const m = new THREE.Mesh(G, WELL_M); m.receiveShadow = A[0].receiveShadow; for (const o of A) { g.remove(o); o.geometry.dispose(); } g.add(m); return g;
      }, WELL_M = new THREE.MeshLambertMaterial({ vertexColors: true });
      function buildWells() {
        for (const R of plane.userData.gear) for (const d of R.g.doors) { d.leaf = []; d.ink = []; d.g.traverse(o => { if (o.isMesh || o.material === LINE_SOFT) d.leaf.push(o); else if (o.isLineSegments) d.ink.push(o); }); }
        const K = S747, V = (z, y, l) => new THREE.Vector3(gx(z), gy(y), l * K), mk = (name, re, fn) => { const b = Bag(); fn(b); const g = oneMesh(b.build({ cast: false, receive: true })); g.name = 'gearWell'; g.traverse(o => { o.userData.noFade = true; }); g.visible = false; plane.add(g); plane.userData.wells.groups.push({ g, re }); return g; };

        const sheet = (b, A, B, c, col, o) => { const T = []; for (let i = 0; i < A.length - 1; i++) T.push(A[i], B[i], B[i + 1], A[i], B[i + 1], A[i + 1]); const n = new THREE.Vector3(), m = new THREE.Vector3(); let s = 0; for (let i = 0; i < T.length; i += 3) { n.crossVectors(T[i + 1].clone().sub(T[i]), m.copy(T[i + 2]).sub(T[i])); s += n.dot(m.copy(c).sub(T[i])); }
          const V0 = []; for (let i = 0; i < T.length; i += 3) for (const p of s < 0 ? [T[i], T[i + 2], T[i + 1]] : [T[i], T[i + 1], T[i + 2]]) V0.push(p.x, p.y, p.z); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(V0, 3)); g.computeVertexNormals(); b.add(g, col, Object.assign({ thresh: 20, soft: true }, o)); };
        const seq = (a, b, d) => { const n = Math.max(1, Math.round(Math.abs(b - a) / d)); return [...Array(n + 1).keys()].map(i => a + (b - a) * i / n); };
        const bar = (b, p, q, w, d, n, col = WELL_C.rib) => gBar(b, p, q, w * K, d * K, col, n, { soft: true });

        const rim = (b, s, pts, low, c, h = 0.09) => { for (let i = 0; i < pts.length - 1; i++) { const [z0, l0] = pts[i], [z1, l1] = pts[i + 1], qz = z0 === z1 ? 0.015 * Math.sign((c.x - gx(z0)) || 1) : 0, ql = l0 === l1 ? 0.015 * Math.sign(s * c.z / K - l0) : 0, n = Math.max(1, Math.round(Math.hypot(z1 - z0, l1 - l0) / 0.12)), A = [], B = []; for (let k = 0; k <= n; k++) { const z = z0 + (z1 - z0) * k / n + qz, l = l0 + (l1 - l0) * k / n + ql, y = low(z, l); A.push(V(z, y, s * l)); B.push(V(z, y + h, s * l)); } sheet(b, A, B, c, WELL_C.rim, { soft: false }); } };
        const lowM = (z, l) => (bellyLow(gx(z), l * K) - gy(0)) / K;
