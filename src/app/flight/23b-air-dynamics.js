    const CTL = { el: 0, ai: 0, ru: 0, p0: null, r0: 0, q0: 0, y0: 0, pr: 0, qr: 0, yr: 0, pd: 0 };
    const GU = { t: 0, phi: 0, psi: 0, th: 0 };
    const CRAB = 4.5 * D2R, WLOW = -1.4 * D2R, TRK = 5.5 * WSC;
    const tri = (t, a, b, c) => Math.max(0, Math.min((t - a) / (b - a), (c - t) / (c - b), 1));
    function ctlStep(dt, dtR) {
      const r = plane.rotation, ph = FLT.phase, C = CTL;
      if (C.p0 !== null && dt > 1e-4 && FLT.rate < 2.5) { const cl = (v, m) => Math.max(-m, Math.min(m, v)), e = Math.min(1, dt / 0.1), p = cl((r.x - C.p0) / dt / D2R, 12), q = cl((r.z - C.q0) / dt / D2R, 6), y = cl((r.y - C.y0) / dt / D2R, 8), o = C.pr; C.pr += (p - C.pr) * e; C.qr += (q - C.qr) * e; C.yr += (y - C.yr) * e; C.pd += (cl((C.pr - o) / dt, 12) - C.pd) * e; }
      C.p0 = r.x; C.q0 = r.z; C.y0 = r.y;
      let el = 0, ai = 0.07 * C.pr + 0.05 * C.pd, ru = 0.1 * C.yr;
      if (ph === 'rtaxi') { ai = ru = 0; if (F.stage === 1) { const w = F.w; el = -tri(w, 0.3, 0.9, 1.4) + tri(w, 1.4, 1.9, 2.5); ai = -tri(w, 2.5, 3.0, 3.6) + tri(w, 3.6, 4.1, 4.7); ru = tri(w, 4.7, 5.2, 5.7) - tri(w, 5.7, 6.2, 6.7); } }
      else if (ph === 'roll') { const v = Math.min(1, F.V / 80); el = F.V >= 158 * KT ? -0.78 + 0.42 * Math.min(1, F.th / (8 * D2R)) : 0.12; ai = -0.22 * v; ru = (0.1 * GU.psi + 0.12) * (1 - 0.5 * v); }
      else if (ph === 'climb') el = -0.12 - 0.05 * C.qr - 0.06 * GU.th;
      else if (ph === 'sky' || ph === 'desc') { ai *= 0.8; el = -0.35 * (1 / Math.cos(FLT.bank || 0) - 1) * 4 - 0.04 * C.qr; }
      else if (ph === 'appr') { el = F.stage ? -0.42 - 0.14 * Math.sin(GU.t * 4.1) - 0.1 * C.qr : -0.06 - 0.12 * GU.th; if (F.stage) ru += 0.35; }
      else if (ph === 'rollout') { el = F.stage ? 0.12 : -0.3; ai = -0.35 * Math.min(1, F.V / 60); ru = 0.12 * GU.psi; }
      else { el = ai = ru = 0; }
      const e = Math.min(1, dtR / 0.12), c = (v) => Math.max(-1, Math.min(1, v)); C.el += (c(el) - C.el) * e; C.ai += (c(ai) - C.ai) * e; C.ru += (c(ru) - C.ru) * e;
    }

    function ctlAngle(m) {
      if (m.kind === 'el') return CTL.el * (CTL.el < 0 ? 23 : 17);
      if (m.kind === 'ru') return CTL.ru * 25 * (FLT.set === 'sky' ? 0.15 : 1);
      return -m.sg * CTL.ai * 20 * (m.out ? Math.min(1, wingK.flap * 3 + (FLT.air ? 0 : 1)) : 1) + (m.out ? 0 : 5 * wingK.flap);
    }
    const rollSpoil = (m) => m.gnd ? 0 : Math.max(0, Math.min(0.35, (m.sg * CTL.ai - 0.3) * 0.6));

    const VAP = { N: 44, life: 0.85, tr: [], mesh: null, sheet: null, k: 0, pre: 0 };
    {
      for (const sg of [-1, 1]) for (const [s, tip] of [[20.95, 0], [34.2, 1]]) { const y = S747 * s - WROOT; VAP.tr.push({ L: new THREE.Vector3(wingAt(WING_TE, y) - (tip ? 0 : 0.12), wingMidY(S747 * s) - (tip ? 0 : 0.05), sg * S747 * s), tip, q: [] }); }
      const n = VAP.tr.length * VAP.N, g = new THREE.BufferGeometry(), I = []; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 6), 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('va', new THREE.BufferAttribute(new Float32Array(n * 4), 2).setUsage(THREE.DynamicDrawUsage));
      for (let t = 0; t < VAP.tr.length; t++) for (let i = 0; i < VAP.N - 1; i++) { const a = (t * VAP.N + i) * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } g.setIndex(I);
      const T = THREE.TSL, m = new THREE.MeshBasicNodeMaterial(); m.transparent = true; m.depthWrite = false; m.side = THREE.DoubleSide; const va = T.attribute('va', 'vec2'); m.colorNode = T.vec3(0.96, 0.97, 0.98); m.opacityNode = va.x.mul(T.oneMinus(va.y.mul(va.y)).max(0).pow(1.5));
      VAP.mesh = new THREE.Mesh(g, m); VAP.mesh.frustumCulled = false; VAP.mesh.visible = false; VAP.mesh.renderOrder = 5; VAP.mesh.userData.noFade = true; scene.add(VAP.mesh);
      const V = [], U = [], Q = [], NS = 36, NC = 12; let b = 0;
      for (const sg of [-1, 1]) { for (let i = 0; i <= NS; i++) { const s = S747 * (3.7 + (25 - 3.7) * i / NS), y = s - WROOT, le = wingAt(WING_LE, y), te = wingAt(WING_TE, y); for (let j = 0; j <= NC; j++) { const v = j / NC, u = 0.08 + 0.66 * v, x = le + (te - le) * u; V.push(x, wingMidY(s) + wingHalfT(x, s) + 0.02 + 0.16 * Math.max(0, Math.sin(Math.PI * v)) ** 0.8, sg * s); U.push(i / NS, v); } } for (let i = 0; i < NS; i++) for (let j = 0; j < NC; j++) { const a = b + i * (NC + 1) + j; Q.push(a, a + 1, a + NC + 1, a + 1, a + NC + 2, a + NC + 1); } b += (NS + 1) * (NC + 1); }
      const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); sg.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); sg.setIndex(Q);
      const sm = new THREE.MeshBasicNodeMaterial(); sm.transparent = true; sm.depthWrite = false; sm.side = THREE.DoubleSide; VAP.sk = T.uniform(0); VAP.st = T.uniform(0); const uv = T.uv(), p = T.positionLocal;
      const nz = T.mx_fractal_noise_float(T.vec3(p.x.mul(1.1).add(VAP.st.mul(7)), p.z.mul(2.6), VAP.st.mul(1.4)), 3, 2.1, 0.5).mul(0.9).add(0.45);
      sm.colorNode = T.vec3(0.97, 0.98, 0.99); sm.opacityNode = T.clamp(nz, 0, 1).mul(T.smoothstep(0, 0.16, uv.y)).mul(T.smoothstep(1, 0.55, uv.y)).mul(T.smoothstep(0, 0.12, uv.x)).mul(T.smoothstep(1, 0.7, uv.x)).mul(VAP.sk); sm.positionNode = FLEX_POS;
      VAP.sheet = new THREE.Mesh(sg, sm); VAP.sheet.userData.noFade = true; VAP.sheet.visible = false; VAP.sheet.renderOrder = 4; plane.add(VAP.sheet);
    }
    const _v1 = new THREE.Vector3(), _v2 = new THREE.Vector3(), _v3 = new THREE.Vector3();

    const VBOX = new THREE.Box3(); let vboxOk = false;
    function onSet(p, d) { if (d.y > -0.02) return false; if (!vboxOk && RWY.set) { VBOX.setFromObject(RWY.set); vboxOk = true; } const t = -p.y / d.y, x = p.x + d.x * t, z = p.z + d.z * t; return x > VBOX.min.x && x < VBOX.max.x && z > VBOX.min.z && z < VBOX.max.z; }
    function vaporStep(dt, cam) {
      const ph = FLT.phase, on = FLT.set === 'rwy', th = plane.rotation.z / D2R; let flap = 0, tip = 0, sheet = 0;
      if (on && ph === 'climb') { flap = 0.34; tip = 0.26 * win(th, 7, 12); sheet = 0.5 * win(th, 6, 11) * (1 - win(FLT.t, 5, 9)); }
      else if (on && ph === 'roll' && th > 3) { flap = 0.3 * win(th, 3, 8); sheet = 0.5 * win(th, 5, 10); }
      else if (on && ph === 'appr') { flap = 0.3; tip = F.stage ? 0.15 : 0; sheet = F.stage ? 0.38 * win(th, 3, 5.5) : 0; }
      VAP.sk.value += (sheet - VAP.sk.value) * Math.min(1, dt * 3); VAP.st.value += dt; VAP.sheet.visible = VAP.sk.value > 0.01;
      const pos = VAP.mesh.geometry.attributes.position, va = VAP.mesh.geometry.attributes.va, N = VAP.N; let any = false; cam.getWorldDirection(_v3);
      VAP.tr.forEach((r, ti) => {
        for (const q of r.q) q.a += dt / VAP.life; while (r.q.length && (r.q[r.q.length - 1].a >= 1 || r.q.length >= N)) r.q.pop();
        const s = r.tip ? tip : flap; _v1.copy(r.L); _v1.y += flexDy(r.L.x, r.L.z, FLEX.amp.value); plane.localToWorld(_v1);
        if (!on || (r.q.length && r.q[0].p.distanceTo(_v1) > 12)) r.q.length = 0; if (s > 0.01 || r.q.length) r.q.unshift({ p: _v1.clone(), a: 0, s: s * (0.8 + 0.2 * Math.sin(GU.t * 9 + ti)) });
        const n = r.q.length; if (n > 1) any = true;
        for (let i = 0; i < N; i++) {
          const q = r.q[Math.min(i, n - 1)], k = (ti * N + i) * 2; if (!q || n < 2) { pos.setXYZ(k, 0, -50, 0); pos.setXYZ(k + 1, 0, -50, 0); va.setXY(k, 0, 1); va.setXY(k + 1, 0, 1); continue; }
          const a = r.q[Math.max(0, Math.min(i, n - 1) - 1)].p, c = r.q[Math.min(n - 1, i + 1)].p; _v2.copy(a).sub(c).cross(_v3); const l = _v2.length() || 1, w = (r.tip ? 0.03 : 0.05) + (r.tip ? 0.14 : 0.3) * q.a; _v2.multiplyScalar(w / l);
          pos.setXYZ(k, q.p.x + _v2.x, q.p.y + _v2.y, q.p.z + _v2.z); pos.setXYZ(k + 1, q.p.x - _v2.x, q.p.y - _v2.y, q.p.z - _v2.z); const e = i / (n - 1); let op = q.s * Math.min(1, q.a * 14) * Math.max(0, 1 - q.a * q.a) ** 1.5 * Math.max(0, 1 - e * e * e); if (!onSet(q.p, _v3)) op = 0.09 * op ** 2.2;
          va.setXY(k, op, 0); va.setXY(k + 1, op, 0);
        }
      });
      VAP.mesh.visible = any; if (any) { pos.needsUpdate = true; va.needsUpdate = true; }

      if (on && VAP.pre < 2) {
        const c = VAP.pre++ > 0, cull = (o) => { o.frustumCulled = c; }; VAP.sheet.visible = VAP.mesh.visible = true; cull(VAP.sheet);
        for (const r of revSleeves) { r.c.visible = true; r.c.traverse(cull); }
        if (!c) { smokePuff(plane.position.x, 0.5, plane.position.z, 1, 1, 0.3, 0); cull(SMOKE.list[SMOKE.list.length - 1].sp); }
      }
    }

    function revDust(dt) {
      if (FLT.phase !== 'rollout' || wingK.rev < 0.85 || F.V < 22) return; F.rd = (F.rd ?? 0) - dt; if (F.rd > 0) return; F.rd = 0.05;
      for (const e of WOB_ENG) { if (Math.random() < 0.35) continue; _v1.set(e[0] - 1.2, 0.2, e[2] + (Math.random() - 0.5) * 0.8); plane.localToWorld(_v1); smokePuff(_v1.x + F.V * WSC * 0.04, 0.5, _v1.z, 1.3, 5.5 + Math.random() * 2, 1.1, 0.13 * Math.min(1, F.V / 45)); }
    }
