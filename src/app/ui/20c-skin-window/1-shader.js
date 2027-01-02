    const SKW = (() => {
      const T = THREE.TSL, HU = plane.userData.hull, CR = plane.userData.cab, WELLS = plane.userData.wells, inv = new THREE.Matrix4(), rel = new THREE.Matrix4(), OPEN = 0.05, EPS = 0.004;
      plane.updateMatrixWorld(true); inv.copy(plane.matrixWorld).invert();

      const U = { c: T.uniform(new THREE.Vector3()), v: T.uniform(new THREE.Vector3(0, 1, 0)), r: T.uniform(1), k: T.uniform(0), full: T.uniform(0), e: T.uniform(0), f: T.uniform(new THREE.Vector3(1, 0, 0)) };

      const xr = T.attribute('xr', 'vec4'), xl = T.length(xr.xyz), tm = T.clamp(T.float(0.6).sub(xl).mul(4), 0, 1), nd0 = T.dot(T.normalize(T.modelWorldMatrix.mul(T.vec4(xr.xyz, 0)).xyz), U.v);
      const nd = T.varying(nd0.add(T.select(xl.lessThan(0.75), T.max(0, T.dot(U.f, U.v)).mul(tm).mul(1.5).add(0.45), 0))), bur = T.varying(xr.w);
      const q = T.positionWorld.sub(U.c), dist = T.length(q.sub(U.v.mul(T.dot(q, U.v))));
      const w0 = U.k.mul(T.float(1).sub(T.smoothstep(U.r.mul(0.62), U.r, dist))), w = w0.mul(T.smoothstep(0, 0.1, nd));
      const copy = (m, p) => { const n = new m.constructor(); for (const k in m) if (k !== 'uuid') n[k] = m[k]; Object.assign(n, p); n.userData = { xr: true }; if (/Basic/.test(m.type)) n.lights = false; return n; };
      const cuts = new Map(), cut = (m, cond) => {
        const c = m.colorNode || T.materialColor; if (!cuts.has(cond)) cuts.set(cond, new Map()); const M = cuts.get(cond); if (!M.has(c)) M.set(c, T.Fn(() => { T.Discard(cond); return c; })()); return M.get(c); };
      const HOLE = w.greaterThan(EPS).or(bur.greaterThan(0).and(w0.greaterThan(EPS)));
      const opG = (skin) => T.Fn(() => {
        const a = T.mix(T.materialOpacity, OPEN, w).mul(T.select(bur.greaterThan(0), T.float(1).sub(w0), 1)).toVar();
        T.Discard((skin ? U.full.lessThan(0.5).and(w.lessThanEqual(EPS)) : w.lessThanEqual(EPS)).or(a.lessThan(0.012))); return a;
      })();
      const opG1 = opG(true), opG0 = opG(false), opF = T.Fn(() => { T.Discard(nd.greaterThan(0).or(bur.greaterThan(0)).or(w0.lessThan(0.03))); return w0; })(), opW = T.materialOpacity.mul(T.float(1).sub(w.mul(1 - OPEN)));
      const sets = new Map(), setOf = (m, wing) => {
        const id = m.uuid + wing; if (sets.has(id)) return sets.get(id); let s;
        if (m.transparent && /Lambert/.test(m.type)) {
          const c = m.color.getHex(), low = wing ? 0.24 : [0xfffcf5, 0xf3efe0].includes(c) ? 0.3 : m.opacity;
          const S = copy(m, { transparent: false, opacity: 1, depthWrite: true });
          s = { S, low, H: copy(S, { side: THREE.DoubleSide, shadowSide: m.side, colorNode: cut(m, HOLE) }), G: copy(m, { opacity: 1, opacityNode: opG1 }), F: copy(m, { opacity: 1, side: THREE.DoubleSide, forceSinglePass: true, opacityNode: opF }) };
        } else if (!m.transparent) s = { S: m, H: copy(m, { colorNode: cut(m, HOLE) }), G: copy(m, { transparent: true, forceSinglePass: true, opacityNode: opG0 }) };
        else s = { W: copy(m, { opacityNode: opW }), glass: /Phong/.test(m.type) };
        sets.set(id, s); return s;
      };
