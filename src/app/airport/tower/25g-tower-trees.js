    (function towerTrees() {
      const V3 = THREE.Vector3, UP = new V3(0, 1, 0), rng = (a) => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let z = Math.imul(a ^ a >>> 15, 1 | a); z = (z + Math.imul(z ^ z >>> 7, 61 | z)) ^ z; return ((z ^ z >>> 14) >>> 0) / 4294967296; };
      const LEAF = [0x82966b, 0x748c61, 0x94a778, 0x627e57, 0x71926c, 0x597950], BARK = 0x938c77, wood = [], crown = [];
      const lump = Array.from({ length: 3 }, (_, n) => { const g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), b = 1 + 0.09 * Math.sin(x * 4.3 + y * 3.7 + z * 5.1 + n * 1.8); p.setXYZ(i, x * b, y * b, z * b); } return g; });
      const push = (to, g, M, col, k = 1) => { const q = (g.index ? g.toNonIndexed() : g.clone()).applyMatrix4(M), n = q.attributes.position.count, c = new THREE.Color(col).multiplyScalar(k), a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3); q.deleteAttribute('uv'); q.setAttribute('color', new THREE.BufferAttribute(a, 3)); to.push(q); };
      function tree(x, z, H, seed) {
        const R = rng(seed), limbs = [], tips = [], spread = 0.54 + (seed % 3) * 0.065;
        (function grow(a, dir, len, r, d) {
          const b = a.clone().addScaledVector(dir, len); if (d) { b.x += (R() - 0.5) * len * 0.3; b.z += (R() - 0.5) * len * 0.3; } limbs.push([a, b, r, r * 0.6]); if (d >= 3) { tips.push(b); return; }
          const n = d ? 2 + (R() * 2 | 0) : 2 + seed % 2, u = new V3().crossVectors(dir, Math.abs(dir.x) > 0.9 ? new V3(0, 0, 1) : new V3(1, 0, 0)).normalize(), w = new V3().crossVectors(dir, u).normalize();
          for (let k = 0; k < n; k++) { const az = (k / n + R() * 0.35) * 6.283, ax = w.clone().multiplyScalar(Math.cos(az)).addScaledVector(u, Math.sin(az)).normalize(), nd = dir.clone().applyAxisAngle(ax, spread * (d ? 0.6 + R() * 0.8 : 0.48 * (0.75 + R() * 0.5))); nd.y += 0.26; grow(b, nd.normalize(), len * 0.72 * (d ? 0.75 + R() * 0.5 : 0.6 + R() * 0.6), r * 0.6, d + 1); }
        })(new V3(), UP.clone(), 1.55 + (seed % 4) * 0.1, 0.165, 0);
        const L = tips.map((t) => { const q = 0.62 + R() * 0.2; return [t, [q * (0.9 + R() * 0.2), q * (0.72 + R() * 0.25), q * (0.9 + R() * 0.2)], new THREE.Euler(R() * 0.3, R() * Math.PI, R() * 0.3)]; });
        const s = H / Math.max(...L.map(([t, d]) => t.y + d[1])), T = new THREE.Matrix4().makeRotationY(R() * 6.283).scale(new V3(s, s, s)).setPosition(x, 0, z), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), c0 = seed % LEAF.length;
        for (const [a, b, r0, r1] of limbs) { const d = b.clone().sub(a), l = d.length(); Q.setFromUnitVectors(UP, d.normalize()); push(wood, new THREE.CylinderGeometry(r1, r0, l * 1.03, 7, 1, true), M.compose(a.clone().add(b).multiplyScalar(0.5), Q, new V3(1, 1, 1)).premultiply(T), BARK); }
        L.sort((a, b) => a[0].y - b[0].y).forEach(([t, d, e], i) => push(crown, lump[i % 3], M.compose(t, Q.setFromEuler(e), new V3(...d)).premultiply(T), LEAF[(c0 + i % 3) % LEAF.length]));
      }
      [[-7.8, 9.2, 2.9], [1.0, 9.4, 2.7], [1.0, 12.4, 2.3], [-7.9, 12.5, 2.3], [20.4, -6, 3.3], [20.4, -9.5, 3.0], [6, -16.6, 3.1]].forEach(([x, z, h], i) => tree(x, z, h, 20260708 + i * 9173));
      const g = new THREE.Group(); g.name = 'tower-trees'; TOWER.yard.add(g);
      const a = new THREE.Mesh(mergeGeometries(wood), new THREE.MeshLambertMaterial({ vertexColors: true })), b = new THREE.Mesh(mergeGeometries(crown), new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, transparent: true, opacity: 0.88, depthWrite: false }));
      for (const m of [a, b]) { m.castShadow = m.receiveShadow = true; g.add(m); }
    })();
