    {
      const F = plane.userData.flow, T = THREE.TSL, IDS = ['b0', 'b1', 'b2', 'b3', 'wR', 'wL', 'ice', 'apu', 'air', 'f0', 'f1', 'f2', 'f3', 'ctr', 'rf', 'hyd', 'el'];
      const HUE = { b: 0xffb27a, w: 0xffb27a, i: 0xffb27a, a: 0xfffaf0, f: 0xffe08a, c: 0xffe08a, r: 0xffe08a, h: 0xf0917c, e: 0x8fc3ea };
      const ST = IDS.map(() => new THREE.Vector4()), on = IDS.map(() => 0), U = T.uniformArray(ST, 'vec4');

      const V = [], S = [], I = [], C = [], N = 6, { sub, add, crs, len, nrm } = AP, col = new THREE.Color();
      for (const { sys, P, r, d } of F.paths) {
        const id = IDS.indexOf(sys), lam = 0.16 + 2.6 * r, R = r * 1.16 + 0.004; col.setHex(sys === 'apu' ? HUE.b : HUE[sys[0]]); let up = null, s = 0;
        for (let i = 0; i < P.length; i++) {
          if (i) s += len(sub(P[i], P[i - 1]));
          const t = nrm(add(i ? nrm(sub(P[i], P[i - 1])) : [0, 0, 0], i < P.length - 1 ? nrm(sub(P[i + 1], P[i])) : [0, 0, 0])); if (!up) up = Math.abs(t[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
          const a = nrm(crs(t, up)), b = V.length / 3; up = nrm(crs(a, t));
          for (let k = 0; k < N; k++) { const q = k / N * 2 * Math.PI; V.push(...add(add(P[i], a, Math.cos(q) * R), up, Math.sin(q) * R)); S.push(d * s / lam, id); C.push(col.r, col.g, col.b); if (i) I.push(b - N + k, b + k, b + (k + 1) % N, b - N + k, b + (k + 1) % N, b - N + (k + 1) % N); }
        }
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); g.setAttribute('run', new THREE.Float32BufferAttribute(S, 2)); g.setAttribute('hue', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I);
      const run = T.attribute('run', 'vec2'), st = T.varying(U.element(T.int(run.y.add(0.5)))), sv = T.varying(run.x), M = new THREE.MeshBasicNodeMaterial(); M.positionNode = FLEX_POS;
      M.colorNode = T.Fn(() => { const f = T.fract(sv.sub(st.x)); T.Discard(f.lessThan(T.float(1).sub(st.y.mul(0.46)))); return T.attribute('hue', 'vec3').mul(T.mix(0.72, 1, T.smoothstep(0.55, 1, f))); })();
      const flow = new THREE.Mesh(g, M);

      const Q = [], J = [], tanks = F.tanks.map(k => {
        const a = k.B.length, b = k.B[0].length, o = Q.length / 3, id = (i, j, w) => o + (i * b + j) * 2 + w; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) Q.push(...k.B[i][j], ...k.B[i][j]);
        const q = (p, r, s, t) => J.push(p, r, s, p, s, t); for (let i = 0; i < a - 1; i++) { for (let j = 0; j < b - 1; j++) q(id(i, j, 1), id(i + 1, j, 1), id(i + 1, j + 1, 1), id(i, j + 1, 1)); for (const j of [0, b - 1]) q(id(i, j, 0), id(i + 1, j, 0), id(i + 1, j, 1), id(i, j, 1)); }
        for (const i of [0, a - 1]) for (let j = 0; j < b - 1; j++) q(id(i, j, 0), id(i, j + 1, 0), id(i, j + 1, 1), id(i, j, 1));
        const lo = Math.min(...k.B.flat().map(p => p[1])), hi = Math.max(...k.T.flat().map(p => p[1])), vol = (y) => { let v = 0; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) v += Math.min(k.T[i][j][1] - k.B[i][j][1], Math.max(0, y - k.B[i][j][1])); return v; }, full = vol(hi);
        return { k, a, b, o, last: -1, set(P, x) { let l = lo, h = hi; for (let n = 0; n < 18; n++) { const c = (l + h) / 2; if (vol(c) < x * full) l = c; else h = c; } for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { const B = k.B[i][j], t = k.T[i][j], y = Math.min(t[1], Math.max(B[1], h)), e = (o + (i * b + j) * 2 + 1) * 3, f = (y - B[1]) / Math.max(1e-6, t[1] - B[1]); P[e] = B[0] + (t[0] - B[0]) * f; P[e + 1] = y; P[e + 2] = B[2] + (t[2] - B[2]) * f; } } };
      });
      const gt = new THREE.BufferGeometry(); gt.setAttribute('position', new THREE.Float32BufferAttribute(Q, 3).setUsage(THREE.DynamicDrawUsage)); gt.setIndex(J);
      const Mt = new THREE.MeshBasicNodeMaterial({ color: 0xd9a443, transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false, forceSinglePass: true }); Mt.positionNode = FLEX_POS;
      const oil = new THREE.Mesh(gt, Mt); oil.renderOrder = -1;
      const box = new THREE.Group(); box.name = 'systems'; box.userData.noFade = true; for (const o of [flow, oil]) { o.frustumCulled = false; o.userData.noFade = true; box.add(o); } plane.add(box);

      const FULL = 0.9, LOW = 0.18, cl = (x) => Math.min(1, Math.max(0, x)); let level = 0.6, act = 0, sig = 0;
      Object.assign(F, { ids: IDS, on, get level() { return level; }, set level(v) { level = v; }, state: null,
        step(dt) {
          const gate = FLT.set === 'gate', E = [0, 1, 2, 3].map(i => SPOOL[ENG_SPOOL[i]]), lit = E.map(e => e.lit && e.n2 > 0.4), n = lit.filter(Boolean).length, crank = E.map((e, i) => e.starter && !lit[i]);
          const gpu = gate && !FLT.phase && GSE_X.gpuCable.visible, pca = gate && !FLT.phase && BRIDGE.pca[0].visible, apu = !gpu && !FLT.air && n < 4, hose = gate && !FLT.phase && GSE_X.fuelHose.visible && level < FULL;
          const mv = wingK.kr + wingK.flap + wingK.f30 + wingK.sp + wingK.spG + (FLT.gearK || 0) * 3 + (FLT.spoil || 0); act += ((Math.abs(mv - sig) > 1e-4 * Math.max(1, dt * 60) ? 1 : 0) - act) * Math.min(1, dt * 3); sig = mv;
          if (hose) level = Math.min(FULL, level + dt * 0.01); else if (n) level = Math.max(LOW, level - dt * 0.0055 * E.reduce((a, e) => a + e.n1, 0) / 4);
          const pump = (i) => lit[i] ? [1, 0.7 + 2 * E[i].n1] : [0, 0], bl = (i) => lit[i] ? [1, 1 + 1.4 * E[i].n1] : crank[i] ? [1, -1.8] : [0, 0], side = (a, b) => lit[a] || lit[b] ? [1, 2] : crank[a] || crank[b] ? [1, -1.8] : [0, 0];
          const W = { b0: bl(0), b1: bl(1), b2: bl(2), b3: bl(3), wR: side(0, 1), wL: side(2, 3), ice: [FLT.air && n ? 1 : 0, 1.6], apu: [apu ? 1 : 0, 1.8], air: [pca || apu || n ? 1 : 0, 1.3], f0: pump(0), f1: pump(1), f2: pump(2), f3: pump(3),
            ctr: [n && level > 0.6 ? 1 : 0, 1.6], rf: [hose ? 1 : 0, 2.2], hyd: [n || apu ? 1 : 0, 0.6 + 1.8 * act], el: [1, 0.9] };
          IDS.forEach((k, i) => { const [o, v] = W[k]; on[i] += (o - on[i]) * Math.min(1, dt * 2.5); if (on[i] < 0.004) on[i] = 0; const s = ST[i]; s.x = (s.x + v * dt) % 1; s.y = on[i]; });
          F.state = { gpu, pca, apu, hose, n, level };
          if (!box.visible) return; let hit = false; const part = { c: cl((level - 0.6) / 0.4), m: cl(level / 0.6), r: cl(level / 0.35) };
          for (const t of tanks) { const x = part[t.k.part]; if (Math.abs(x - t.last) < 0.002) continue; t.last = x; t.set(gt.attributes.position.array, x); hit = true; }
          if (hit) gt.attributes.position.needsUpdate = true;
        } });
    }
