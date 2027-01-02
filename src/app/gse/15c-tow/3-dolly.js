    const xfBag = (b, x, z, ry) => { const q = Bag(), m = new THREE.Matrix4().makeRotationY(ry).setPosition(x, 0, z); q.add = (g, c, o) => { g.applyMatrix4(m); b.add(g, c, o); return q; }; return q; };
    const D_ROLL = []; for (const x of [-0.59, 0.59]) for (let i = 0; i < 9; i++) D_ROLL.push([x, -0.72 + i * 0.18]);
    function dollyFrame(b) {
      for (const s of [-1, 1]) {
        b.P(2.5, 0.12, 0.035, 0, 0.45, s * 0.9, MID, { soft: true }); for (const y of [0.395, 0.505]) b.P(2.5, 0.016, 0.09, 0, y, s * 0.875, MID, NE); for (let i = 0; i < 6; i++) b.C(0.013, 0.012, -1.1 + i * 0.44, 0.45, s * 0.922, DARK, { axis: 'z', seg: 6, noEdge: true });
        for (const x of [-1, 1]) { b.P(0.03, 0.34, 0.12, x * 1.24, 0.66, s * 0.86, DARK, NE); b.P(0.12, 0.34, 0.03, x * 1.19, 0.66, s * 0.925, DARK, NE); b.P(0.026, 0.1, 0.12, x * 1.262, 0.865, s * 0.86, TW.ORG, { rz: -x * 0.42, noEdge: true }); }
        for (const x of [-0.75, 0.75]) b.P(0.14, 0.05, 0.012, x, 0.45, s * 0.924, TW.ORG, NE); b.P(0.02, 0.06, 0.14, -1.262, 0.45, s * 0.7, TW.RED, NE);
        for (let i = 0; i < 3; i++) b.P(0.5 - i * 0.13, 0.014, 0.05, -0.85, 0.32 - i * 0.016, s * 0.6, TW.STEEL, NE); for (const x of [-1.09, -0.61]) b.P(0.03, 0.08, 0.05, x, 0.35, s * 0.6, DARK, NE);
      }
      for (const x of [-1.235, -0.62, 0, 0.62, 1.235]) b.P(0.05, 0.1, 1.76, x, 0.44, 0, MID, Math.abs(x) > 1 ? { soft: true } : NE); b.P(2.4, 0.06, 0.1, 0, 0.4, 0, MID, NE);
      for (const x of [-1.17, -0.01, 1.17]) b.P(0.025, 0.07, 1.62, x, 0.52, 0, TW.STEEL, NE);
      b.P(0.03, 0.06, 1.5, -1.25, 0.6, 0, DARK, NE); b.P(0.03, 0.06, 1.5, 1.25, 0.6, 0, DARK, NE);
      b.C(0.035, 1.5, -0.85, 0.19, 0, DARK, { axis: 'z', seg: 8, noEdge: true }); b.P(0.3, 0.012, 0.16, 0.3, 0.45, 0.925, WHITE, { rx: Math.PI / 2, noEdge: true });
      b.P(0.14, 0.03, 0.2, -1.32, 0.38, 0, DARK, NE); b.P(0.14, 0.03, 0.2, -1.32, 0.28, 0, DARK, NE); b.P(0.03, 0.16, 0.26, -1.26, 0.34, 0, DARK, NE); b.C(0.018, 0.2, -1.35, 0.35, 0, TW.STEEL, { seg: 8, noEdge: true });
    }
    function dollyFore(b, x0 = 0) {
      const X = (x) => x0 + x, e = TW.EYE - TW.PIV; b.C(0.3, 0.025, X(0), 0.385, 0, DARK, { seg: 24, noEdge: true }); b.C(0.26, 0.03, X(0), 0.355, 0, TW.STEEL, { seg: 24, noEdge: true });
      b.P(0.1, 0.09, 1.3, X(0), 0.3, 0, MID, NE); b.C(0.035, 1.5, X(0), 0.19, 0, DARK, { axis: 'z', seg: 8, noEdge: true }); for (const s of [-1, 1]) { b.P(0.09, 0.16, 0.04, X(0), 0.25, s * 0.62, DARK, NE);
        gBar(b, twV([X(0.05), 0.3, s * 0.34]), twV([X(e - 0.16), 0.33, s * 0.035]), 0.05, 0.05, DARK, new THREE.Vector3(0, 1, 0), { soft: true }); }
      b.P(0.05, 0.05, 0.44, X(0.36), 0.31, 0, DARK, NE); b.C(0.035, 0.2, X(e - 0.13), 0.33, 0, DARK, { axis: 'x', seg: 10, noEdge: true }); { const t = new THREE.TorusGeometry(0.058, 0.02, 7, 16); t.rotateX(Math.PI / 2); t.translate(X(e), 0.33, 0); b.add(t, TW.STEEL, NE); }
      { const P = []; for (let i = 0; i <= 40; i++) { const a = i * 0.94; P.push(new THREE.Vector3(X(0.1 + i * 0.0062), 0.375 + 0.022 * Math.cos(a), 0.022 * Math.sin(a))); } b.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 60, 0.006, 4), TW.ORG, NE); }
      twPath(b, [[X(0.85), 0.34, -0.11], [X(0.85), 0.47, -0.09], [X(0.85), 0.47, 0.09], [X(0.85), 0.34, 0.11]], 0.012, TW.ORG);
    }
    function dolly(b, x, z, ry = 0) {
      const q = xfBag(b, x, z, ry); dollyFrame(q); dollyFore(q, TW.PIV); for (const [rx, rz] of D_ROLL) q.C(TW.RR, 1.12, rx, DOLLY_TOP - TW.RR, rz, TW.STEEL, { axis: 'x', seg: 7, noEdge: true });
      for (const s of [-1, 1]) for (const lx of [-0.6, 0.6]) q.P(0.18, 0.17, 0.025, lx, 0.59, s * 0.935, TW.ORG, NE);
      for (const wx of [-0.85, 0.85]) for (const s of [-1, 1]) stdWheel(q, wx, s * 0.8, 0.19, s);
    }
    const ROLL_GEO = (() => { const P = [], add = (g, c) => { g = g.toNonIndexed(); stripUV(g); const n = g.attributes.position.count, a = new Float32Array(n * 3), k = new THREE.Color(c); for (let i = 0; i < n; i++) k.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); P.push(g); };
      const c = new THREE.CylinderGeometry(TW.RR, TW.RR, 1.12, 12); c.rotateZ(Math.PI / 2); add(c, TW.STEEL); for (const x of [-0.5, 0.5]) { const r = new THREE.BoxGeometry(0.05, TW.RR * 2.03, 0.012); r.translate(x, 0, 0); add(r, DARK); } return mergeGeometries(P); })();
    function dollyCart() {
      const g = new THREE.Group(), b = Bag(), f = Bag(); b.spin = []; f.spin = []; dollyFrame(b); dollyFore(f); for (const s of [-1, 1]) { stdWheel(b, -0.85, s * 0.8, 0.19, s); stdWheel(f, 0, s * 0.8, 0.19, s); }
      const tt = f.build(); tt.position.x = TW.PIV; tt.userData.tt = true; g.add(b.build(), tt);
      const im = new THREE.InstancedMesh(ROLL_GEO, new THREE.MeshLambertMaterial({ vertexColors: true }), D_ROLL.length); im.frustumCulled = false; g.add(im);
      const lock = [-1, 1].map(s => { const q = Bag(); q.C(0.014, 1.5, 0, 0, 0, TW.STEEL, { axis: 'x', seg: 7, noEdge: true }); for (const x of [-0.6, 0.6]) { q.P(0.18, 0.17, 0.025, x, 0.08, 0, TW.ORG, { soft: true }); q.P(0.06, 0.05, 0.05, x, 0.02, 0, DARK, NE); q.P(0.12, 0.05, 0.012, x, 0.12, -s * 0.018, DARK, NE); } const h = q.build(); h.position.set(0, 0.515, s * 0.94); h.userData.s = s; g.add(h); return h; });
      const D = { tt, lock, k: [0, 0], a: 0, last: null, oz: null, roll() { if (D.a === D.last) return; D.last = D.a; D_ROLL.forEach(([x, z], i) => { _gm.makeRotationX(D.a + i * 0.9); _gm.setPosition(x, DOLLY_TOP - TW.RR, z); im.setMatrixAt(i, _gm); }); im.instanceMatrix.needsUpdate = true; } };
      D.roll(); g.userData.dolly = D; return g;
    }

    function dollyStep(c, dt, oz, open) {
      const D = c.userData.dolly; if (oz !== null && D.oz !== null && Math.abs(oz - D.oz) < 0.4 && Math.abs(oz) < 1.6 * CL_S) D.a += (oz - D.oz) / (TW.RR * CL_S); D.oz = oz; D.roll();
      D.lock.forEach((h, i) => { const s = h.userData.s, t = open === s ? 1 : 0; D.k[i] += Math.max(-dt / 0.45, Math.min(dt / 0.45, t - D.k[i])); h.rotation.x = s * 2.5 * ease(D.k[i]); });
    }
