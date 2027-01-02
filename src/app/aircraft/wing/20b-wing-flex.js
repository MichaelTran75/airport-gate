    const _T = THREE.TSL;
    const FLEX = { k: 0, v: 0, tgt: 0, D: 2.6 * S747, S0: 3.3 * S747, S1: 34.37 * S747, live: false,
      inv: _T.uniform(new THREE.Matrix4()), up: _T.uniform(new THREE.Vector3(0, 1.1, 0)), amp: _T.uniform(0),
      ak: 0, av: 0, at: 0, mk: 0, mv: 0, asy: _T.uniform(0), m2: _T.uniform(0) };
    const flexW = (u) => (6 * u * u - 4 * u * u * u + u * u * u * u) / 3;
    const flexDy = (x, z, amp) => {
      const u = Math.min(1, Math.max(0, (Math.abs(z) - FLEX.S0) / (FLEX.S1 - FLEX.S0))), m = Math.min(1, Math.max(0, (x + 11.5) / 1.5));
      return ((amp + FLEX.asy.value * Math.sign(z)) * flexW(u) + FLEX.m2.value * 4 * u * u * (u - 0.78)) * m * m * (3 - 2 * m);
    };

    const WOB = _T.uniform(new THREE.Vector4(0, 0, 0, 0)), WOB_ENG = [];
    for (const sg of [1, -1]) for (const e of ENG) WOB_ENG.push([e.lip, e.y, sg * e.s]);
    const sStep = (a, b, x) => a < b ? _T.smoothstep(a, b, x) : _T.float(1).sub(_T.smoothstep(b, a, x));
    const FLEX_POS = _T.Fn(() => {
      const pp = FLEX.inv.mul(_T.modelWorldMatrix.mul(_T.vec4(_T.positionLocal, 1)));
      const u = _T.clamp(_T.abs(pp.z).sub(FLEX.S0).div(FLEX.S1 - FLEX.S0), 0, 1);
      const w = u.mul(u).mul(_T.float(6).sub(u.mul(4)).add(u.mul(u))).div(3);
      let dy = FLEX.amp.add(FLEX.asy.mul(_T.sign(pp.z))).mul(w).add(FLEX.m2.mul(u.mul(u).mul(u.sub(0.78)).mul(4))).mul(_T.smoothstep(-11.5, -10, pp.x));
      WOB_ENG.forEach(([lx, ey, ez], i) => {
        const r = _T.length(_T.vec2(pp.y.sub(ey), pp.z.sub(ez)));
        const m = sStep(1.05, 0.85, r).mul(sStep(lx - 3.8, lx - 3.3, pp.x)).mul(sStep(lx + 0.7, lx + 0.3, pp.x));
        dy = dy.add(m.mul(WOB['xyzw'[i]]));
      });
      const dW = FLEX.up.mul(dy);
      return _T.positionLocal.add(_T.modelWorldMatrixInverse.mul(_T.vec4(dW, 0)).xyz);
    })();

    const APU_Y = gy(3.69);
    const DIRT_COL = _T.Fn(() => {
      const pp = FLEX.inv.mul(_T.vec4(_T.positionWorld, 1)), dyF = pp.y.sub(FY), rho = _T.length(_T.vec2(dyF, pp.z));
      const belly = sStep(-0.6, -1.05, dyF).mul(sStep(1.12, 1.3, rho)).mul(sStep(3.5, 1.0, pp.x)).mul(sStep(-12.5, -9.5, pp.x));
      const streak = _T.float(0.55).add(_T.sin(pp.z.mul(19).add(_T.sin(pp.z.mul(7.3).add(pp.x.mul(0.35))).mul(1.7))).mul(0.45));
      const apu = sStep(0.42, 0.1, _T.length(_T.vec2(pp.y.sub(APU_Y), pp.z))).mul(sStep(-15.3, -16.3, pp.x));
      let a = _T.max(belly.mul(streak).mul(0.16), apu.mul(0.45));
      for (const [lx, ey, ez] of WOB_ENG) {
        const r = _T.length(_T.vec2(pp.y.sub(ey), pp.z.sub(ez)));
        a = _T.max(a, sStep(0.5, 0.36, r).mul(sStep(lx - 1.9, lx - 2.3, pp.x)).mul(sStep(lx - 3.2, lx - 2.9, pp.x)).mul(0.3));
      }
      return _T.materialColor.rgb.mul(_T.vec3(_T.float(1).sub(a.mul(0.92)), _T.float(1).sub(a.mul(0.96)), _T.float(1).sub(a)));
    })();
    {
      const CLS = { MeshLambertMaterial: THREE.MeshLambertNodeMaterial, MeshBasicMaterial: THREE.MeshBasicNodeMaterial, MeshPhongMaterial: THREE.MeshPhongNodeMaterial,
        MeshStandardMaterial: THREE.MeshStandardNodeMaterial, LineBasicMaterial: THREE.LineBasicNodeMaterial };
      const conv = new Map();
      const toNode = (m) => {
        if (!m || m.isNodeMaterial) return m;
        let n = conv.get(m); if (n) return n;
        const C = CLS[m.type]; if (!C) return m;
        n = new C(); for (const k in m) n[k] = m[k];
        n.positionNode = FLEX_POS; if (n.isMeshLambertMaterial || n.isMeshPhongMaterial) n.colorNode = DIRT_COL;
        conv.set(m, n); return n;
      };
      const walk = (o) => {
        if (o.userData.noFlex) return;
        if (o.material && !o.isSprite) o.material = Array.isArray(o.material) ? o.material.map(toNode) : toNode(o.material);
        for (const c of o.children) walk(c);
      };
      walk(plane);
      for (const A of [allCombMats, allFuelRingMats]) A.forEach((m, i) => { A[i] = conv.get(m) || m; });
      for (const L of plane.userData.lights.all) L.wing = L.m.parent === plane && Math.abs(L.base.z) > FLEX.S0;
    }

    const WB = { y: [0, 0, 0, 0], v: [0, 0, 0, 0], px: null, pz: null };
    function flexStep(dt) {
      const w = 2 * Math.PI * 1.1, z = 0.3, n = Math.max(1, Math.ceil(dt / 0.01)), h = dt / n;
      for (let i = 0; i < n; i++) { FLEX.v += (w * w * (FLEX.tgt - FLEX.k) - 2 * z * w * FLEX.v) * h; FLEX.k += FLEX.v * h;
        const wa = 10.7, wm = 19.5; FLEX.av += (wa * wa * (FLEX.at - FLEX.ak) - 0.24 * wa * FLEX.av) * h; FLEX.ak += FLEX.av * h; FLEX.mv += (-wm * wm * FLEX.mk - 0.14 * wm * FLEX.mv) * h; FLEX.mk += FLEX.mv * h; }
      FLEX.asy.value = FLEX.D * _cl(FLEX.ak, 0.25); FLEX.m2.value = FLEX.D * _cl(FLEX.mk, 0.2);
      wobStep(dt);
      const amp = FLEX.D * FLEX.k;
      const al = Math.abs(amp) + Math.abs(FLEX.asy.value) + Math.abs(FLEX.m2.value); if (al < 1e-5 && !FLEX.live) return;
      FLEX.live = al >= 1e-5; FLEX.amp.value = FLEX.live ? amp : 0;
      for (const L of plane.userData.lights.all) if (L.wing) { const y = L.base.y + flexDy(L.base.x, L.base.z, FLEX.amp.value); L.m.position.y = y; L.sp.position.y = y; }
      if (SKY.trails) for (const m of SKY.trails.children) m.position.y = flexDy(m.userData.fx, m.userData.fz, FLEX.amp.value);
    }

    function wobStep(dt) {
      const p = plane.position; let V = 0;
      if (WB.px !== null && dt > 0) { const d = Math.hypot(p.x - WB.px, p.z - WB.pz); if (d < 15) V = d / dt / WSC; }
      WB.px = p.x; WB.pz = p.z;
      const ground = !FLT.air, rate = ground ? Math.min(25, V / 7.5) : 1.2, A = ground ? (V > 0.5 ? 0.25 + 0.006 * V : 0) : 0.05;
      if (A > 0 && Math.random() < rate * dt) { const k = A * (0.4 + 0.6 * Math.random()); for (let i = 0; i < 4; i++) WB.v[i] -= k * (0.7 + 0.6 * Math.random()); }
      wobInt(dt);
    }
    function wobInt(dt) {
      const w = 2 * Math.PI * 2.6, z = 0.12, n = Math.max(1, Math.ceil(dt / 0.005)), h = dt / n;
      for (let i = 0; i < 4; i++) for (let j = 0; j < n; j++) { WB.v[i] += (-w * w * WB.y[i] - 2 * z * w * WB.v[i]) * h; WB.y[i] += WB.v[i] * h; }
      WOB.value.set(WB.y[0], WB.y[1], WB.y[2], WB.y[3]);
    }
    const wobKick = (k) => { for (let i = 0; i < 4; i++) WB.v[i] -= k * (0.8 + 0.4 * Math.random()); };

    function flexSync() { plane.updateWorldMatrix(true, false); FLEX.inv.value.copy(plane.matrixWorld).invert(); FLEX.up.value.setFromMatrixColumn(plane.matrixWorld, 1); }
    function flexReset() { FLEX.k = FLEX.v = FLEX.tgt = FLEX.ak = FLEX.av = FLEX.at = FLEX.mk = FLEX.mv = 0; FLEX.live = true; for (let i = 0; i < 4; i++) WB.y[i] = WB.v[i] = 0; WB.px = null; flexStep(0); }
