      {
        const sl = Math.atan2(FLC - FLR, len), ux = dx / len, uz = dz / len, home = { cab: cab.position.clone(), dg: dg.position.clone(), sg: sg.position.clone() };
        Object.assign(BRIDGE, { secG, cab, cabF, dg, sg, home, sl, ux, uz, R_MAX: 4.0 });
        let r0 = NaN, w0 = NaN, nudge = 0;
        BRIDGE.set = (r, swing) => {
          if (r === r0 && swing === w0) return; r0 = r; w0 = swing;

          nudge = (nudge + 1) % 10000; g.position.x = nudge * 1e-8;
          secG[2].position.x = -r; secG[1].position.x = -r * 0.5;
          const h = r * Math.cos(sl);
          cab.position.set(home.cab.x - ux * h, home.cab.y - r * Math.sin(sl), home.cab.z - uz * h); cab.rotation.y = PROT + swing;
          dg.position.set(home.dg.x - ux * h, home.dg.y, home.dg.z - uz * h); sg.position.set(home.sg.x - ux * h, home.sg.y, home.sg.z - uz * h);
          cabF.position.set(cab.position.x, cab.position.y, cab.position.z);
          for (const f of MOV) f(r, swing, h, sl);
        };
        BRIDGE.set(0, 0);
      }

      const mb = Bag(), bw = dg.position;
      const ms = (w, d, lx, lz, ry) => mb.P(w, 0.002, d, bw.x + lx * Math.cos(hd) + lz * Math.sin(hd), 0.141, bw.z - lx * Math.sin(hd) + lz * Math.cos(hd), PAINT, { ry: hd + ry, noEdge: true });
      for (const s of [-1, 1]) { ms(0.1, 1.5, s * 0.75, 0, 0); ms(1.5, 0.1, 0, s * 0.75, 0); ms(2.0, 0.07, 0, 0, s * Math.PI / 4); }
      const RA = len + 0.6;
      for (let a = hd - 0.3; a <= hd + 0.24; a += 1.4 / RA)
        mb.P(0.7, 0.002, 0.1, R0.x + RA * Math.cos(a), 0.141, R0.z - RA * Math.sin(a), PAINT, { ry: a + Math.PI / 2, noEdge: true });
      scene.add(mb.build({ cast: false, receive: true }));

      (function pcaHose() {
        const V = (x, y, z) => new THREE.Vector3(x, y, z), dW = V(dx / len, 0, dz / len);
        const o = tel.localToWorld(V(px + 0.95, -0.31, 0)), port = lw(5.6, gy(-2.31) - 0.02, -0.6).setY(1.15);
        const pts = [o, o.clone().addScaledVector(dW, 0.3).setY(o.y - 0.5), o.clone().addScaledVector(dW, 0.56).setY(0.62), o.clone().addScaledVector(dW, 0.95).setY(0.24),
          V(2.8, 0.2, -5.7), V(-0.6, 0.2, -6.0), V(-3.3, 0.2, -5.0), V(-5.3, 0.2, -3.1), V(-8.8, 0.22, -0.3), port.clone().setY(0.62), port];
        const cv = onGround(pts, 0.075);
        const hose = new THREE.Mesh(new THREE.TubeGeometry(cv, 140, 0.075, 8), M(CREAM)); hose.castShadow = true; scene.add(hose); BRIDGE.pca = [hose];
        const rings = [], N = Math.floor(cv.getLength() / 0.24);
        for (let i = 1; i < N; i++) {
          const u = i / N, p = cv.getPointAt(u), tg = cv.getTangentAt(u);
          const r = new THREE.TorusGeometry(0.078, 0.013, 4, 10);
          r.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), tg)); r.translate(p.x, p.y, p.z);
          rings.push(stripUV(r));
        }
        const rm = new THREE.Mesh(mergeGeometries(rings), M(PAINT)); scene.add(rm); BRIDGE.pca.push(rm);

        const k = duo(), A3 = (p) => [p.x, p.y, p.z], frame = (tg) => { const u = V(0, 1, 0).cross(tg); if (u.lengthSq() < 0.01) u.set(1, 0, 0); u.normalize(); return [A3(u), A3(tg.clone().cross(u))]; };
        for (let i = 1; i < N * 4; i++) { if (i % 4 === 0) continue; const [u, v] = frame(cv.getTangentAt(i / N / 4)); k.S.loop(A3(cv.getPointAt(i / N / 4)), u.map(q => q * 0.0765), v.map(q => q * 0.0765), 'f', 10); }
        for (const [a, b] of [[0.012, 0.0], [0.991, 1]]) { const p = cv.getPointAt(a), q = cv.getPointAt(b), [u] = frame(cv.getTangentAt(a)), r = AP.add(A3(p), u, 0.09); k.M.rod(A3(p), A3(q), 0.088, AC.steel, { seg: 16, ink: 'f' }); k.S.rod(r, AP.add(r, AP.sub(A3(q), A3(p)), 0.7), 0.009, AC.orange, { seg: 6 }); }
        bake(k.M, hose, { name: 'pcaHose', min: 2 }); bake(k.S, hose, { name: 'pcaHoseS', min: 5.5 });
      })();
    })();
