    const GEAR_CFG = plane.userData.gearCfg;
    const _gc = (v, ax) => ax === 'x' ? [v.y, v.z] : [v.x, v.y];
    const _ga = (a, b, ax) => { const [p1, p2] = _gc(a, ax), [q1, q2] = _gc(b, ax); return Math.atan2(q2 - p2, q1 - p1); };
    const _from = (c, ref, ax) => ax === 'x' ? new THREE.Vector3(ref.x, c[0], c[1]) : new THREE.Vector3(c[0], c[1], ref.z);
    function _rot(v, c, a, ax) {
      const [p1, p2] = _gc(v, ax), [c1, c2] = _gc(c, ax), d1 = p1 - c1, d2 = p2 - c2, co = Math.cos(a), si = Math.sin(a);
      return _from([c1 + d1 * co - d2 * si, c2 + d1 * si + d2 * co], v, ax);
    }
    function _cc(A, ra, B, rb, ax) {
      const [a1, a2] = _gc(A, ax), [b1, b2] = _gc(B, ax), dx = b1 - a1, dy = b2 - a2, d0 = Math.hypot(dx, dy) || 1e-9;
      const d = Math.min(ra + rb - 1e-6, Math.max(Math.abs(ra - rb) + 1e-6, d0)), ux = dx / d0, uy = dy / d0;
      const l = (ra * ra - rb * rb + d * d) / (2 * d), h = Math.sqrt(Math.max(0, ra * ra - l * l)), m1 = a1 + ux * l, m2 = a2 + uy * l;
      return [[m1 - uy * h, m2 + ux * h], [m1 + uy * h, m2 - ux * h]];
    }
    const _side = (a, b, c, ax) => { const [a1, a2] = _gc(a, ax), [b1, b2] = _gc(b, ax), [c1, c2] = _gc(c, ax); return Math.sign((b1 - a1) * (c2 - a2) - (b2 - a2) * (c1 - a1)); };

    const _bas = (d, n) => { const x = d.clone().normalize(), z = n.clone().addScaledVector(x, -n.dot(x)).normalize(); return new THREE.Matrix4().makeBasis(x, new THREE.Vector3().crossVectors(z, x), z); };
    const _ori = (a, n, b, m) => new THREE.Quaternion().setFromRotationMatrix(_bas(b, m).multiply(_bas(a, n).transpose()));
    const _ss = (a, b, t) => { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t * t * (3 - 2 * t); };
    const _qy = new THREE.Quaternion(), _qa = new THREE.Quaternion(), _uY = new THREE.Vector3(0, 1, 0), _uA = { x: new THREE.Vector3(1, 0, 0), z: new THREE.Vector3(0, 0, 1) };

    const _vy = new THREE.Vector3(), _link = (g, A, B, t, n = _uA.z) => { const d = B.clone().sub(A), L = d.length(); g.position.copy(A); g.quaternion.setFromRotationMatrix(_bas(d, n)); g.scale.x = L * t / S747; };

    function rigPose(R, th, truckRel, doorK, e = 0) {
      const ax = R.axis, p = R.pin, G = R.g, a = ax === 'x' ? R.u * th : th, C = GEAR_CFG[R.kind], ys = C.yaw ? C.yaw * e : 0, psi = ax === 'x' ? -R.u * ys : R.u * ys;
      const s1 = C.lead ? _ss(0, C.lead, e) : 0, s2 = C.lead ? _ss(C.lead, 1, e) : 0, s0 = _ss(0, 0.1, e) * (1 - s2);
      R.s1 = s1;
      const slide = (b, dp) => b ? new THREE.Vector3(b[2] * s1, b[0] * s2 - (dp[0] + dp[1] * s1) * s0, -R.u * (b[1] * s1 + b[3] * s2)).multiplyScalar(S747) : new THREE.Vector3(), off = slide(C.beam, C.dip);
      G.strut.position.copy(p.T).add(off); G.strut.rotation.order = 'YZX'; G.strut.rotation.y = psi;
      if (!R.len) R.len = { a: p.K.distanceTo(p.W), b: p.K.distanceTo(p.S), c: p.J.distanceTo(p.K), d: p.J.distanceTo(p.L), sj: _side(p.K, p.L, p.J, ax), sk: C.side * _side(p.W, p.S, p.T, ax) };
      G.strut.rotation[ax] = a; if (G.flag && th > 0.01) G.flag.visible = false;
      if (G.truck) { G.truck.rotation.z = truckRel - (ax === 'x' ? ys : 0); R.ty = ax === 'z' ? -psi : 0; if (ax === 'z') G.truck.rotation.y = R.ty; }
      for (const d of G.doors) { const o = 1 - (d.stay ? doorK[0] : doorK[1]); d.g.rotation.x = d.open * o; if ((d.hole.visible = o > 0.004)) _open.add(d.id); }
      if (R.kind === 'wing' && e < 1) _open.add('slot' + (R.u > 0 ? 'R' : 'L'));
      const S = _rot(p.S, p.T, a, ax), L = _rot(p.L, p.T, a, ax); _qy.setFromAxisAngle(_uY, psi);
      const Wm = p.W.clone().add(slide(C.hang, C.dipW)), W = Wm.clone().sub(p.T).sub(off).applyQuaternion(_qa.copy(_qy).invert()).add(p.T); G.up.position.copy(Wm);
      const dl = W[ax] - p.K[ax], ks = _cc(W, Math.sqrt(Math.max(1e-6, R.len.a * R.len.a - dl * dl)), S, R.len.b, ax);
      let K = _from(ks[0], p.K, ax); if (_side(W, S, K, ax) !== R.len.sk) K = _from(ks[1], p.K, ax);
      const bl = Math.min(1, Math.abs(a) / 0.07); if (bl < 1) K = p.K.clone().lerp(K, bl);
      const n = _uA[ax], Kp = K.clone().sub(p.T).applyQuaternion(_qy).add(p.T).add(off);
      G.up.quaternion.copy(_ori(p.K.clone().sub(p.W), n, Kp.sub(Wm), n.clone().applyQuaternion(_qy)));
      G.lo.rotation[ax] = _ga(S, K, ax) - _ga(p.S, p.K, ax) - a;

      const dn = _rot(p.T.clone().add(new THREE.Vector3(0, -1, 0)), p.T, a, ax).sub(p.T), KL = K.clone().sub(L), t = KL.dot(dn), m = R.len.c + R.len.d - 1e-5, h2 = KL.lengthSq() - t * t, sl = KL.lengthSq() > m * m ? t - Math.sqrt(Math.max(0, m * m - h2)) : 0;
      L.addScaledVector(dn, sl); G.k2.position.copy(p.L).sub(p.T); G.k2.position.y -= sl;
      const js = _cc(K, R.len.c, L, R.len.d, ax), j0 = _from(js[0], p.J, ax), j1 = _from(js[1], p.J, ax);
      const J = _side(K, L, j0, ax) === R.len.sj ? j0 : j1;
      G.k1.quaternion.copy(G.up.quaternion).invert().multiply(_qy).multiply(_qa.setFromAxisAngle(n, _ga(K, J, ax) - _ga(p.K, p.J, ax)));
      G.k2.rotation[ax] = _ga(L, J, ax) - _ga(p.L, p.J, ax) - a;
      if (G.yT) { R.s0 = s0; beamSet(R); }
    }

    function beamSet(R) {
      const G = R.g, K = S747, B = GEAR_CFG.wing.arm, A = G.strut.position, W = G.up.position, up = (v, y) => v.clone().add(_vy.set(0, y * K, 0)); G.yT.position.copy(A); G.yW.position.copy(W);
      _link(G.yR, up(A, B.tie + 0.06 * (1 - R.s0)), up(W, 0.13 * (1 - R.s0)), 1, _uA.x);
      const F0 = up(A, B.up); F0.x += B.front * K; const [zr, yr] = B.root, [zl, yl] = B.lip, z0 = (F0.x - gx(0)) / K, y0 = (F0.y - gy(0)) / K, lift = Math.max(0, yr + (yl - yr) * (zr - z0) / (zr - zl) - y0), F = up(F0, lift);
      G.a5.visible = lift > 0.02; if (G.a5.visible) _link(G.a5, F0, F, 1);
      const O = new THREE.Vector3(gx(B.root[0]), gy(B.root[1]), R.u * B.root[2] * K), L = F.distanceTo(O) / K, t = (B.tube + 0.45 * Math.max(0, L - B.tube)) / L;
      _link(G.a3, O, F, 1); _link(G.a2, O, F, t); G.a4.position.copy(O).lerp(F, t); G.a4.quaternion.copy(G.a2.quaternion);
    }

    let _gearLast = '', _open = new Set();
    function gearUpdate(k0, tilt, lvl = 0) {
      const key = k0.toFixed(4) + '|' + tilt.toFixed(4) + '|' + lvl.toFixed(4); if (key === _gearLast) return; _gearLast = key;
      _open = new Set(); let k = k0; const sm = (a, b) => { const u = Math.min(1, Math.max(0, (k - a) / (b - a))); return u * u * (3 - 2 * u); };
      for (const R of plane.userData.gear || []) {
        const C = GEAR_CFG[R.kind]; k = Math.min(1, Math.max(0, k0 * 1.07 - (R.kind === 'nose' ? 0 : R.kind === 'wing' ? 0.02 : 0.045) - (R.u > 0 ? 0.025 : 0)));
        const st = sm(0, 0.12);
        if (R.kind === 'nose') { const c = sm(0.84, 1); rigPose(R, C.swing * sm(0.06, 0.8), 0, [c, 1 - sm(0, 0.06) * (1 - c)]); continue; }
        const e = R.kind === 'wing' ? sm(0.1, 0.86) : sm(0.14, 0.9), th = C.swing * e;
        rigPose(R, th, C.tilt * tilt * (1 - st) - lvl * (1 - st) - (R.kind === 'body' ? th : 0), [sm(0.9, 1), 1 - sm(0, 0.1) * (1 - sm(0.9, 1))], e);
      }
      plane.userData.wells.set(_open);
    }
    gearUpdate(0, 0);
    window.__gearUpdate = gearUpdate; window.__gear = () => plane.userData.gear;

    const WHL = { px: 0, pz: 0, init: false, a: { main: 0, nose: 0 }, w: { main: 0, nose: 0 } };

    const STEER = { nose: 0, body: 0, live: false, MAX: 70 * Math.PI / 180, RATE: 20 * Math.PI / 180 };
    function wheelSpin(dt) {
      const gear = plane.userData.gear; if (!gear || !(dt > 0)) return;
      const x = plane.position.x, z = plane.position.z, dx = x - WHL.px, dz = z - WHL.pz; WHL.px = x; WHL.pz = z;
      const tele = !WHL.init || dx * dx + dz * dz > 225; WHL.init = true;
      const h = plane.rotation.y, d = tele ? 0 : (dx * Math.cos(h) - dz * Math.sin(h)) / WSC;
      if (!STEER.live) STEER.nose -= Math.max(-STEER.RATE * dt, Math.min(STEER.RATE * dt, STEER.nose));
      STEER.live = false;
      const kt = Math.abs(d) / Math.max(1e-4, dt * FLT.rate) / 0.5144, bn = Math.abs(STEER.nose) * 180 / Math.PI;
      const bT = !FLT.air && kt < 15 && bn > 20 ? -Math.sign(STEER.nose) * Math.min(13, (bn - 20) * 13 / 50) * Math.PI / 180 : 0;
      STEER.body += Math.max(-0.2 * dt, Math.min(0.2 * dt, bT - STEER.body));
      const towed = DEP.active && push.phase >= 1 && push.phase < 4;
      const on = { main: !FLT.air, nose: !FLT.air && !towed && !((FLT.phase === 'roll' || FLT.phase === 'rollout') && F.th > 0.004) };
      for (const k of ['main', 'nose']) {
        if (on[k]) WHL.w[k] = -d / (k === 'nose' ? 0.635 : 0.66) / dt;
        else WHL.w[k] *= Math.exp(-dt / (FLT.gear ? 0.35 : 3));
        WHL.a[k] = (WHL.a[k] + Math.max(-0.12, Math.min(0.12, WHL.w[k] * dt))) % (2 * Math.PI);
      }
      for (const R of gear) {
        const a = WHL.a[R.kind === 'nose' ? 'nose' : 'main']; for (const g of R.g.wheels) g.rotation.z = a;
        if (R.g.steer) R.g.steer.rotation.y = STEER.nose;
        if (R.kind === 'body' && R.g.truck) R.g.truck.rotation.y = STEER.body + (R.ty || 0);
      }
    }
