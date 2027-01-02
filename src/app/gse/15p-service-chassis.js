    const WSV = S747 * 1.1, SVC = { list: [] };

    function svcClone(g) { const c = g.clone(true), A = [], B = []; g.traverse(o => A.push(o)); c.traverse(o => B.push(o)); A.forEach((o, i) => { if (o.userData.lod) AP.lods.push(B[i]); const t = AP.tiers.find(q => q[0] === o); if (t) AP.tiers.push([B[i], t[1]]); }); return c; }

    function svcFuse(g) {
      g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert(), G = new Map(), L = new Map(), del = [];
      g.traverse(o => { if (!o.geometry || o.isInstancedMesh || o.isSprite || !o.visible) return; const m = o.material, line = o.isLineSegments; if (Array.isArray(m) || m.map || (o.isLine && !line) || (!line && (m.transparent || !m.isMeshLambertMaterial))) return;
        const q = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld)), a = new THREE.BufferGeometry(); a.setAttribute('position', q.attributes.position); const M = line ? L : G, k = line ? m.uuid + JSON.stringify(o.userData.lod || 0) : '' + o.castShadow;
        if (!line) { if (!q.attributes.normal) q.computeVertexNormals(); a.setAttribute('normal', q.attributes.normal); const n = q.attributes.position.count, c = new Float32Array(n * 3), v = o.geometry.attributes.color; for (let i = 0; i < n; i++) { c[i * 3] = m.color.r; c[i * 3 + 1] = m.color.g; c[i * 3 + 2] = m.color.b; } if (v && m.vertexColors) return; a.setAttribute('color', new THREE.BufferAttribute(c, 3)); }
        if (!M.has(k)) M.set(k, { o, list: [] }); M.get(k).list.push(a); del.push(o); });
      for (const o of del) o.removeFromParent();
      for (const { o, list } of G.values()) { const m = new THREE.Mesh(mergeGeometries(list), APX.MV); m.castShadow = o.castShadow; m.receiveShadow = o.receiveShadow; g.add(m); }
      for (const { o, list } of L.values()) { const m = new THREE.LineSegments(mergeGeometries(list), o.material); Object.assign(m.userData, o.userData); m.renderOrder = o.renderOrder; g.add(m); if (o.userData.lod) { const i = AP.lods.indexOf(o); if (i >= 0) AP.lods.splice(i, 1, m); } } return g;
    }

    const svcWin = (k, a, b) => { const u = Math.min(1, Math.max(0, (k - a) / (b - a))); return u * u * (3 - 2 * u); };

    function svcCyl(par, z, Lb, Lr, r = 0.055) {
      const { C, V } = GD, g = new THREE.Group(), rod = new THREE.Group(), a = AP.Kit(), b = AP.Kit(); g.position.z = z; g.add(rod); par.add(g);
      GD.rev(a, 'x', V(0, 0, 0), [[-0.02, r * 0.8], [0.02, r], [Lb - 0.06, r], [Lb - 0.059, r * 1.2], [Lb, r * 1.2]], C.orange, 12, 's'); a.rod(V(0, 0, -r * 1.5), V(0, 0, r * 1.5), r * 0.7, C.dsteel, { seg: 10, ink: 'f' });
      b.rod(V(-Lr, 0, 0), V(0, 0, 0), r * 0.6, C.alu, { seg: 10 }); b.rod(V(0, 0, -r * 1.5), V(0, 0, r * 1.5), r * 0.7, C.dsteel, { seg: 10, ink: 'f' }); APX.put(a, g, { name: 'svc-cyl' }); APX.put(b, rod, { name: 'svc-rod' });
      return (x0, y0, x1, y1) => { g.position.x = x0; g.position.y = y0; g.rotation.z = Math.atan2(y1 - y0, x1 - x0); rod.position.x = Math.hypot(x1 - x0, y1 - y0); };
    }

    const svcBase = (() => {
      let first = null;
      return () => {
        if (first) return svcClone(first);
        const b = Bag(); b.spin = []; for (const px of [2.25, -2.3]) for (const s of [-1, 1]) stdWheel(b, px, s * 0.98, 0.5, s); b.spin.forEach(w => { w[4] = w[0] > 0; });
        const g = new THREE.Group(), w = b.build(), cab = fuelTruck(true); cab.position.set(2.25 - 6.22, -0.04, 0); g.add(cab); svcFuse(g); g.add(w);
        const { C, V } = GD, PI = Math.PI, Q = GD.kits(), [K, M, F] = Q; GD.cab(Q, 2.25 - 6.22, -0.04);
        GD.frame(Q, -3.9, 3.2, 0.7, 0.96, 0.46, [-3.7, -2.9, -1.7, -0.6, 0.5, 1.5, 2.9]); GD.axle(Q, 2.25, 0.5, 0.46, 0.72, { steer: true }); GD.axle(Q, -2.3, 0.5, 0.46, 0.72); M.rod(V(-2.0, 0.52, 0), V(1.3, 0.66, 0), 0.045, C.dsteel, { seg: 10, ink: 'f' });
        for (const s of [-1, 1]) {
          K.box(V(-1.05, 1.05, s * 0.5), [5.7, 0.17, 0.09], C.dark, { ink: 's' }); for (const x of [-3.4, -1.5, 0.3, 1.5]) for (const d of [-0.05, 0.05]) F.rod(V(x + d, 0.9, s * 0.56), V(x + d, 1.12, s * 0.56), 0.012, C.steel, { seg: 6 });
          const P = [], A = 0.62; for (let i = 0; i <= 10; i++) { const a = PI * (0.08 + 0.84 * i / 10); P.push(V(-2.3 + A * Math.cos(a), 0.5 + A * 0.88 * Math.sin(a), 0)); }
          for (let i = 0; i < 10; i++) { const a = P[i], q = P[i + 1]; K.quad(V(a[0], a[1], s * 0.8), V(q[0], q[1], s * 0.8), V(q[0], q[1], s * 1.19), V(a[0], a[1], s * 1.19), C.white); K.line(V(a[0], a[1], s * 1.19), V(q[0], q[1], s * 1.19), 's'); }
          K.box(V(-3.0, 0.42, s * 0.98), [0.025, 0.42, 0.4], C.black, { ink: 'f' }); for (const y of [0.42, 0.62]) M.box(V(-0.1, y, s * 1.12), [2.5, 0.05, 0.04], C.steel, { ink: 'f' }); for (const x of [-1.2, -0.1, 1.0]) M.box(V(x, 0.7, s * 1.09), [0.05, 0.62, 0.04], C.dark, { ink: 'f' });
          GD.lamp(M, F, V(-3.965, 0.86, s * 0.85), 0.34, 0.11, C.red, -1); GD.lamp(M, F, V(-3.965, 0.86, s * 0.58), 0.1, 0.09, C.lamp, -1); GD.lamp(M, F, V(-3.965, 0.86, s * 1.08), 0.08, 0.1, C.orange, -1);
        }
        K.box(V(-3.93, 0.86, 0), [0.06, 0.22, 2.3], C.dark, { ink: 's' }); M.box(V(-3.97, 0.72, 0), [0.012, 0.1, 0.44], C.white, { ink: 'f' });
        GD.rev(K, 'x', V(0.35, 0.62, -0.78), [[-0.45, 0.2], [-0.42, 0.24], [0.42, 0.24], [0.45, 0.2]], C.dsteel, 18, 's'); for (const x of [0.1, 0.6]) GD.rev(M, 'x', V(x, 0.62, -0.78), [[-0.02, 0.25], [0.02, 0.25]], C.steel, 18, 'f');
        K.box(V(0.6, 0.64, 0.84), [0.62, 0.36, 0.42], C.panel, { ink: 's' }); for (const x of [0.42, 0.78]) GD.latch(F, x, 0.76, 1.056, 1); GD.airTank(K, M, V(-1.1, 0.66, -0.76), 0.7, 0.13);
        GD.put(g, Q, 'svc-base'); first = g; return g;
      };
    })();

    function svcTruck() { const o = new THREE.Group(); o.add(svcBase()); o.scale.setScalar(WSV); o.userData.brake = [[-4.02, 0.86, -0.85], [-4.02, 0.86, 0.85]]; o.userData.turn = [[-4.0, 0.86, 1.08]]; o.userData.beacon = [[2.95, 2.95, -0.78], [2.95, 2.95, 0.78]]; return o; }

    const svcSet = (o, a, b, ry) => { o.position.set(PPOS.x + PDIR.x * a + PPERP.x * b, VY, PPOS.z + PDIR.z * a + PPERP.z * b); o.rotation.y = ry; scene.add(o); o.updateMatrixWorld(true); return o; };
    const svcPt = (p) => { plane.updateWorldMatrix(true, false); const w = plane.localToWorld(p.clone()), dx = w.x - PPOS.x, dz = w.z - PPOS.z; return { w, a: dx * PDIR.x + dz * PDIR.z, b: dx * PPERP.x + dz * PPERP.z, m: (w.y - VY) / WSV }; };

    function svcHose(o, from, to, r, col, side) {
      o.updateMatrixWorld(true); const a = from.map(p => o.localToWorld(new THREE.Vector3(...p))), e = svcPt(to).w, b = a[a.length - 1], n = new THREE.Vector3(e.x - b.x, 0, e.z - b.z), s = new THREE.Vector3(-n.z, 0, n.x).multiplyScalar(side);
      const at = (t, y, k = 0) => b.clone().addScaledVector(n, t).addScaledVector(s, k).setY(y), P = [...a, at(0.12, VY + r * 1.2, 0.05), at(0.45, VY + r * 1.2, 0.28), at(0.8, VY + r * 1.2, 0.1), at(0.97, VY + 0.35, 0.01), e.clone().setY(e.y - 0.04), e];
      const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P, false, 'catmullrom', 0.4), 90, r, 8), M(col)); m.castShadow = true; const c = AP.Kit(); GD.rev(c, 'y', [e.x, e.y - 0.05, e.z], [[-0.03, r * 1.3], [0, r * 1.9], [0.045, r * 1.9]], GD.C.alu, 12, 'f'); const g = new THREE.Group(); g.add(m); APX.put(c, g, { name: 'svc-coupling' }); scene.add(g); return g;
    }
