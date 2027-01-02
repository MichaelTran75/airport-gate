    const RIGS = [], WH_CAP = 128, _gm = new THREE.Matrix4(), _gn = new THREE.Matrix4(), _gv = new THREE.Vector3(), _gq = new THREE.Quaternion(), _ge = new THREE.Euler(), _g1 = new THREE.Vector3(1, 1, 1);
    const WHI = (() => {
      const parts = [], add = (g, col) => { if (g.index) g = g.toNonIndexed(); stripUV(g); const n = g.attributes.position.count, c = new Float32Array(n * 3), k = new THREE.Color(col); for (let i = 0; i < n; i++) k.toArray(c, i * 3); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); parts.push(g); };
      const lat = (p, seg, col) => { const g = new THREE.LatheGeometry(p.map(([r, h]) => new THREE.Vector2(r, h)), seg); g.rotateX(Math.PI / 2); add(g, col); };
      lat([[0.58, -0.36], [0.8, -0.4], [0.93, -0.36], [0.985, -0.27], [1, -0.17], [0.965, -0.15], [0.965, -0.12], [1, -0.1], [1, -0.02], [0.965, 0], [0.965, 0.03], [1, 0.05], [1, 0.13], [0.965, 0.15], [0.965, 0.18], [0.985, 0.27], [0.93, 0.36], [0.8, 0.4], [0.58, 0.36]], 28, 0x3f342b);
      lat([[0.6, 0.35], [0.56, 0.37], [0.52, 0.31], [0.34, 0.2], [0.2, 0.2], [0.18, 0.32], [0.13, 0.36], [0.001, 0.36]], 20, 0xf0ead9); lat([[0.001, -0.3], [0.6, -0.3]], 16, 0x8c7d68);
      const cy = (r, h, x, y, z, col, s = 8) => { const g = new THREE.CylinderGeometry(r, r, h, s); g.rotateX(Math.PI / 2); g.translate(x, y, z); add(g, col); };
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; cy(0.032, 0.09, 0.27 * Math.cos(a), 0.27 * Math.sin(a), 0.22, 0x8a7355, 6); if (i % 2) cy(0.065, 0.02, 0.43 * Math.cos(a), 0.43 * Math.sin(a), 0.262, 0x2c241d, 10); }
      cy(0.018, 0.12, 0.49, 0.06, 0.32, 0x2c241d, 6);

      { const P = [], n = 26, R1 = 1.004, q = (a, b, c, d) => P.push(...a, ...b, ...c, ...a, ...c, ...d); for (const s of [-1, 1]) for (let i = 0; i < n; i++) { const a = (i + (s > 0 ? 0.5 : 0)) / n * 2 * Math.PI, w = Math.PI / n * 0.56, p = (t, r, z) => [r * Math.cos(t), r * Math.sin(t), z], z0 = s * 0.2, z1 = s * 0.33, A = p(a - w, R1, z0), B = p(a + w, R1, z0), C2 = p(a + w, 0.985, z1), D = p(a - w, 0.985, z1), E = p(a - w, 0.9, z1 + s * 0.05), G = p(a + w, 0.9, z1 + s * 0.05), H = p(a - w, 0.95, z0), J = p(a + w, 0.95, z0); q(A, B, C2, D); q(D, C2, G, E); q(H, A, D, E); q(B, J, G, C2); q(H, J, B, A); }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); add(g, 0x4a3d32); }
      lat([[0.7, 0.402], [0.72, 0.414], [0.74, 0.402]], 28, 0x4a3d32); lat([[0.11, 0.36], [0.1, 0.39], [0.04, 0.4], [0.001, 0.4]], 14, 0xb9b6aa);
      const m = new THREE.InstancedMesh(mergeGeometries(parts), new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), WH_CAP); m.castShadow = true; m.frustumCulled = false; m.userData.n = 0; m.userData.unit = 0.3; for (let i = 0; i < WH_CAP; i++) m.setMatrixAt(i, _gm.makeScale(0, 0, 0)); scene.add(m);

      parts.length = 0; lat([[0.58, -0.36], [0.93, -0.36], [1, -0.17], [1, 0.17], [0.93, 0.36], [0.58, 0.36]], 14, 0x3f342b); lat([[0.6, 0.35], [0.34, 0.2], [0.18, 0.32], [0.001, 0.36]], 10, 0xf0ead9);
      const lo = m.userData.lo = new THREE.InstancedMesh(mergeGeometries(parts), m.material, WH_CAP); lo.instanceMatrix = m.instanceMatrix; lo.userData.unit = 0.3; lo.castShadow = true; lo.frustumCulled = false; m.visible = false; scene.add(lo); return m;
    })();
    const BEACON_TEX = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,236,190,1)'); r.addColorStop(0.18, 'rgba(255,176,60,0.85)'); r.addColorStop(0.5, 'rgba(255,140,30,0.22)'); r.addColorStop(1, 'rgba(255,120,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();

    function gseRig(o, beacons = [], body = 1) {
      o.updateMatrixWorld(true); const inv = o.matrixWorld.clone().invert(), W = [];
      o.traverse(c => { const L = c.userData.wheels; if (!L) return; _gn.copy(inv).multiply(c.matrixWorld); const k = _gv.setFromMatrixScale(_gn).x; for (const [x, z, R, side, st] of L) { const p = new THREE.Vector3(x, R, z).applyMatrix4(_gn); W.push({ i: WHI.userData.n++, p, R: R * k, side, st: !!st, a: Math.random() * 6, d: 0, w: null, tt: c.userData.tt || c.parent.userData.tt ? c : c.parent.userData.pivot ? c.parent : null }); } });
      o.rotation.order = 'YXZ';
      const sp = beacons.map((p, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: BEACON_TEX, color: 0xffb878, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, fog: false })); s.position.set(...p); s.scale.setScalar(0.9 / o.scale.x); s.userData.noFade = true; s.renderOrder = 4; o.add(s); return { s, ph: (RIGS.length * 0.37 + i * 0.5) % 1 }; });
      const lamp = (p, col, k) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: BEACON_TEX, color: col, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, fog: false })); s.position.set(...p); s.scale.setScalar(k / o.scale.x); s.userData.noFade = true; s.renderOrder = 4; o.add(s); return s; };
      const U = o.userData, br = (U.brake || []).map(p => lamp(p, 0xff4a30, 0.34)), tn = (U.turn || []).flatMap(([x, y, z]) => [1, -1].map(q => ({ q, s: lamp([x, y, z * q], 0xffffff, 0.3) })));
      const r = { o, W, sp, br, tn, bl: 0, st: 0, ant: U.ant, an: 0, av: 0, body, x: o.position.x, z: o.position.z, ry: o.rotation.y, v: 0, a: 0, al: 0, th: 0, tv: 0, ro: 0, rv: 0, steer: 0 }; RIGS.push(r); return r;
    }
    function gseMotion(dt) {
      { const near = renderer.domElement.clientHeight * camera.zoom / (camera.top - camera.bottom) > (WHI.visible ? 26 : 30); if (near !== WHI.visible) { WHI.visible = near; WHI.userData.lo.visible = !near; } }
      if (WHI.count > WHI.userData.n) WHI.count = WHI.userData.lo.count = WHI.userData.n;
      if (FLT.set !== 'gate') return; const t = clock.elapsedTime; let dirty = false;
      for (const r of RIGS) {
        const o = r.o, P = o.position, c = Math.cos(o.rotation.y), s = Math.sin(o.rotation.y), k = o.scale.x, dx = P.x - r.x, dz = P.z - r.z, jump = Math.hypot(dx, dz) > 1 || dt <= 0;
        let dy = o.rotation.y - r.ry; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); r.x = P.x; r.z = P.z; r.ry = o.rotation.y;
        const f = jump ? 0 : dx * c - dz * s, v = jump ? 0 : f / dt, move = Math.abs(f) + Math.abs(dy);
        if (r.body && dt > 0) {
          const a = jump ? 0 : (v - r.v) / dt, e = Math.min(1, dt / 0.12); r.a += (Math.max(-3, Math.min(3, a)) - r.a) * e; r.al += ((jump ? 0 : v * dy / dt) - r.al) * e; r.v = v;
          const w = 2 * Math.PI * 1.7, n = Math.max(1, Math.ceil(dt / 0.012)), h = dt / n; for (let i = 0; i < n; i++) { r.tv += (-w * w * (r.th - 0.035 * r.a * r.body) - 0.76 * w * r.tv) * h; r.th += r.tv * h; r.rv += (-w * w * (r.ro - 0.03 * r.al * r.body) - 0.76 * w * r.rv) * h; r.ro += r.rv * h; }
          o.rotation.z = r.th; o.rotation.x = r.ro;
        }
        for (const q of r.W) {
          let X = q.p.x * k, Z = q.p.z * k; if (q.tt) { const e = q.tt.rotation.y, px = q.tt.position.x * k, lx = X - px, lz = Z; q.d = e; X = px + lx * Math.cos(e) + lz * Math.sin(e); Z = -lx * Math.sin(e) + lz * Math.cos(e); }
          if (!o.visible) { if (q.w !== false) { WHI.setMatrixAt(q.i, _gm.makeScale(0, 0, 0)); q.w = false; dirty = true; } continue; }
          if (move < 1e-6 && q.w === true && !jump) continue; q.w = move >= 1e-6 ? null : true; dirty = true;
          const lon = f - 0 + dy * Z, lat = jump ? 0 : dx * s + dz * c - dy * X;
          if (q.st && Math.abs(lon) > 1e-5) { const g = Math.max(-0.75, Math.min(0.75, Math.atan2(-lat * Math.sign(lon), Math.abs(lon)))); q.d += (g - q.d) * Math.min(1, dt * 8); r.steer = q.d; }
          q.a -= (jump ? 0 : lon * Math.cos(q.d) - lat * Math.sin(q.d)) / (q.R * k);
          const m = q.side < 0 ? Math.PI : 0; _gq.setFromEuler(_ge.set(0, o.rotation.y + q.d, 0)); _gm.compose(_gv.set(P.x + X * c + Z * s, P.y + q.p.y * k, P.z - X * s + Z * c), _gq, _g1);
          _gn.makeRotationZ(q.a); _gm.multiply(_gn); if (m) _gm.multiply(_gn.makeRotationY(m)); _gm.multiply(_gn.makeScale(q.R * k, q.R * k, q.R * k)); WHI.setMatrixAt(q.i, _gm);
        }
        if (r.br.length && dt > 0) {
          const on = r.a * Math.sign(r.v || 1) < -0.12 ? 1 : 0; r.bl += (on - r.bl) * Math.min(1, dt / (on ? 0.05 : 0.18)); for (const q of r.br) q.material.opacity = 0.85 * r.bl;
          r.st = Math.abs(r.steer) > 0.12 && Math.abs(r.v) > 0.05 ? 0.9 : Math.max(0, r.st - dt); const f2 = r.st > 0 && (t * 1.5) % 1 < 0.55 ? 0.9 : 0; for (const q of r.tn) q.s.material.opacity = q.q === -Math.sign(r.steer) ? f2 : 0;
          if (r.ant) { const w2 = 2 * Math.PI * 2.3, n = Math.max(1, Math.ceil(dt / 0.01)), h = dt / n, F0 = 0.1 * r.a + 0.02 * r.v * Math.sin(t * 13); for (let i = 0; i < n; i++) { r.av += (-w2 * w2 * (r.an - F0) - 0.09 * w2 * r.av) * h; r.an += r.av * h; } r.ant.rotation.z = r.an; }
        }
        for (const b of r.sp) { const u = (t * 1.35 + b.ph) % 1; b.s.material.opacity = 0.9 * Math.exp(-(((u - 0.5) / 0.085) ** 2)); }
      }
      if (dirty) WHI.instanceMatrix.needsUpdate = true;
    }

    const trap = (u, r = 0.18) => { u = Math.max(0, Math.min(1, u)); const v = 1 / (1 - r); return u < r ? v * u * u / (2 * r) : u > 1 - r ? 1 - v * (1 - u) * (1 - u) / (2 * r) : v * (u - r / 2); };
    const LC = { st: 'fetch', t: 0, k: 0, kF: 0, stop: 0, flap: 1, jack: 1, x: 8.6, has: true, i: 0, sway: 0, sv: 0, T: { fetch: 11, down: 11, drop: 0.9, off: 5.5, up: 8 }, DOCK: -7.15 };
    const loaderReset = () => Object.assign(LC, { st: 'fetch', t: -1, x: 8.6, has: true, stop: 0 });

    function loaderStep(dt, dock, box) {
      const L = belt.userData.lift, T = LC.T, x0 = LC.x; let kT = LC.k, conv = 0;
      if (DEP.loader !== null) {
        const d = DEP.loader; LC.k = Math.max(d, Math.min(LC.k, 1)); if (d < LC.kD) LC.k = d; LC.kD = d; LC.kF = d; LC.flap = 1 - win(d, 0, 0.25); LC.jack = 1 - win(d, 0.7, 1); LC.stop = Math.max(0, LC.stop - dt); if (d >= 1 || LC.st !== 'fetch') { loaderReset(); LC.k = Math.max(LC.k, d); }
      } else {
        LC.kD = 0; LC.kF = Math.max(0, LC.kF - dt / 3); LC.flap = Math.min(1, LC.flap + dt / 1.2); LC.jack = Math.min(1, LC.jack + dt / 1.5); LC.t += dt; const u = LC.t / T[LC.st === 'wait' ? 'drop' : LC.st];
        if (LC.st === 'fetch') { LC.k = Math.max(0, LC.k - dt / 6); if (LC.k > 0) LC.t = Math.min(LC.t, 0); LC.x = 8.6 - 11.6 * trap(u, 0.12); conv = 1; if (u >= 1) { LC.st = 'down'; LC.t = -0.6; LC.sv -= 0.05; } }
        else if (LC.st === 'down') { LC.k = trap(u); if (u >= 1) { LC.st = 'wait'; LC.t = 0; } }
        else if (LC.st === 'wait') { const d = dock(); if (d < 0) LC.t = 0; else LC.i = d; LC.stop = Math.max(0, Math.min(1, u)); if (u >= 1) { LC.st = 'off'; LC.t = 0; } }
        else if (LC.st === 'off') { const e = trap(u, 0.2); LC.x = -3 + (LC.DOCK + 3) * e; conv = 1; box(e, L, u >= 1); if (u >= 1) { LC.st = 'up'; LC.t = -0.5; LC.has = false; } }
        else if (LC.st === 'up') { LC.stop = Math.max(0, LC.stop - dt / 0.9); LC.k = 1 - trap(u); LC.x = 8.6; if (u >= 1) { LC.st = 'fetch'; LC.t = -0.8; LC.has = true; } }
      }

      if (dt > 0) { const w = 2 * Math.PI * 2.2; LC.sv += ((LC.k - (LC.k1 ?? LC.k)) / dt * 0.0 - w * w * LC.sway - 0.5 * w * LC.sv) * Math.min(dt, 0.03); const dv = (LC.k - (LC.k1 ?? LC.k)) / dt; LC.sv += (dv - (LC.dv ?? 0)) * 0.18; LC.dv = dv; LC.k1 = LC.k; LC.sway += LC.sv * Math.min(dt, 0.03); }
      const yM = L.yTop + (L.yMin - L.yTop) * LC.k + LC.sway * 0.35, yF = L.yTop - LD_G.dropF * LC.kF, off = LC.st === 'off';
      L.sc[0].set(yM - 0.2); L.sc[1].set(yF - 0.2); L.deckM.position.y = yM; L.deckF.position.y = yF;
      L.stop.rotation.z = LC.stop * 1.62; L.flap.rotation.z = (1 - LC.flap) * 1.5; for (const j of L.jacks) j.position.y = 0.16 * (1 - LC.jack);
      const U = L.uld, onF = Math.max(0, Math.min(1, (LC.x - 0.2) / 1.2)); if (DEP.loader === null) U.visible = LC.has && !off && !(LC.st === 'fetch' && LC.t < 0);
      U.position.set(LC.x, LD_G.top + yM + (yF - yM) * onF, 0); U.rotation.z = 0.006 * Math.sin(LC.x * 5) * (LC.x > -1.2 && LC.x < 2.2 ? 1 : 0.25) * (conv && LC.t > 0 ? 1 : 0);

      const dx = conv ? LC.x - x0 : 0; for (let i = 0; i < 2; i++) {
        const R = L.rollers[i], near = i ? LC.x > -0.2 : LC.x < 1.7; if (near && Math.abs(dx) < 1) R.a -= dx / LD_G.roll; if (R.last === R.a) continue; R.last = R.a;
        R.xs.forEach(([x, z], j) => { _gm.makeRotationZ(R.a + (x * 7.3) % 1.2); _gm.setPosition(x, 0.047, z); R.im.setMatrixAt(j, _gm); }); R.im.instanceMatrix.needsUpdate = true; }

      const busy = LC.t > 0 && LC.st !== 'wait' && DEP.loader === null ? 1 : 0; LC.busy = (LC.busy ?? 0) + (busy - (LC.busy ?? 0)) * Math.min(1, dt * 5); L.lever.rotation.z = -0.32 * LC.busy; L.wheel.rotation.y = (LC.rig ? LC.rig.steer : 0) * 5;
    }
