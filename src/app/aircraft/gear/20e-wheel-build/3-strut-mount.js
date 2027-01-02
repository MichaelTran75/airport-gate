      const link = (S, A, B, wA, wB, m) => {
        const d = [B[0] - A[0], B[1] - A[1]], L = Math.hypot(...d), a = Math.atan2(d[1], d[0]); S.at([A[0], A[1], 0], [-Math.sin(a), Math.cos(a), 0], () => {}); const M = (u, v) => [A[0] + d[0] / L * u, A[1] + d[1] / L * u, v];
        for (const s of [-1, 1]) S.rod(M(0.02, s * wA), M(L - 0.02, s * wB), [0.03, 0.024], m, 14); const g = new THREE.Vector3(-d[1] / L, d[0] / L, 0);
        const q = [M(0.09, 0), M(L * 0.5, 0), M(L - 0.08, 0)]; for (const p of q) S.at(p, [0, 0, 1], () => S.box([0, 0, 0], [0.028, 0.028, (wA + wB) * 0.95], m, 0.004), a); return g; };
      const strutGeo = (nose, q) => {
        const S = Solid(), bo = { lod: q }, YG = nose ? 0.5 : 0.8, R0 = nose ? 0.16 : 0.235, RT = nose ? 0.14 : 0.21, h = nose ? 0.05 : 0.08;
        S.lathe; S.at([0, YG - 0.012, 0], [0, 1, 0], () => { S.lathe([[R0 * 0.62, 0], [R0 + 0.004, 0], [R0 + 0.01, 0.006], [R0 + 0.01, 0.02], [R0 + 0.004, 0.026]], 56, 'cast'); S.ring(12, R0 + 0.004, 0.034, (u, v, a, t) => S.at([u, v, a + 0.012], [Math.cos(t), Math.sin(t), 0], () => S.box([0, 0, 0], [0.026, 0.02, 0.014], 'steel', 0.003))); S.ring(nose ? 12 : 18, R0 - 0.022, 0, (u, v, a) => S.bolt([u, v, a], [0, 0, -1], 0.007, 'bolt', bo)); });
        S.at([0, YG - 0.03, 0], [0, 1, 0], () => S.lathe([[R0 * 0.57, 0], [R0 * 0.62, 0.004], [R0 * 0.62, 0.018]], 40, 'black'));
        if (!nose) {
          for (const s of [-1, 1]) S.at([0, 0, s * 0.24], [0, 0, s], () => { S.lathe([[0.1, 0], [0.1, 0.012], [0.094, 0.018], [0.03, 0.018], [0.03, 0.026], [0, 0.026]], 36, 'steel'); S.ring(6, 0.078, 0.018, (u, v, a) => S.bolt([u, v, a], [0, 0, 1], 0.0085, 'bolt', bo)); });
          const U = [-0.19, YG + 0.2], D = [-0.19, 0.38], A = [-0.56, (YG + 0.58) / 2]; link(S, U, A, 0.085, 0.045, 'paintW'); link(S, A, D, 0.045, 0.085, 'paintW'); for (const [p, w] of [[U, 0.125], [A, 0.078], [D, 0.125]]) for (const s of [-1, 1]) S.bolt([p[0], p[1], s * w], [0, 0, s], 0.024, 'bolt', bo);
        } else { const U = [-0.18, YG + 0.13], D = [-0.13, 0.13], A = [-0.42, (YG + 0.26) / 2]; link(S, U, A, 0.065, 0.035, 'paintW'); link(S, A, D, 0.035, 0.065, 'paintW'); for (const [p, w] of [[U, 0.095], [A, 0.062], [D, 0.095]]) for (const s of [-1, 1]) S.bolt([p[0], p[1], s * w], [0, 0, s], 0.018, 'bolt', bo); }
        if (q > 1) { S.at([RT * 0.72, YG + (nose ? 0.95 : 0.62), RT * 0.7], [0.7, 0, 0.7], () => { S.box([0, 0, 0.004], [0.14, 0.09, 0.0025], 'plate', 0.0006); S.box([0, -0.085, 0.004], [0.1, 0.045, 0.0025], 'yellow', 0.0006); });
          S.at([RT * 0.98, YG + 0.3, 0], [1, 0, 0], () => { S.box([0, 0, 0.012], [0.05, 0.05, 0.03], 'steel', 0.004); S.lathe([[0.011, 0.027], [0.011, 0.042], [0, 0.042]], 6, 'steel', { flat: true }); S.lathe([[0.0062, 0.042], [0.0062, 0.062], [0.008, 0.063], [0.008, 0.08], [0, 0.081]], 14, 'brass'); }); }
        return S.build();
      };

      const mM = WHK.metal(), nR = 0.635, nW = 0.254, tMain = WHK.sideTex(['52X21.0R22', '36PR', 'TUBELESS', 'RADIAL'], ['SPEED RATING 235 MPH', 'AIRCRAFT', 'INFLATE WITH NITROGEN', 'MADE FOR 747-8', 'SERIAL 0361 4408']), tNose = WHK.sideTex(['50X20.0R22', '26PR', 'TUBELESS', 'RADIAL'], ['SPEED RATING 235 MPH', 'AIRCRAFT', 'INFLATE WITH NITROGEN', 'MADE FOR 747-8', 'SERIAL 0274 1175']);
      const GEO = { tm: (q) => tyreGeo(0.66, 0.2667, q), tn: (q) => tyreGeo(nR, nW, q), wm: (q) => wheelGeo(0.2667, true, q), wn: (q) => wheelGeo(nW, false, q), br: brakeGeo, tk: truckGeo, sm: (q) => strutGeo(false, q), sn: (q) => strutGeo(true, q) }, mem = new Map(), geo = (k, q) => { const id = k + q; if (!mem.has(id)) mem.set(id, GEO[k](q)); return mem.get(id); };
      const TM = WHK.tyre(0.66, 0.2667, geo('tm', 0).userData.S1, tMain), TN = WHK.tyre(nR, nW, geo('tn', 0).userData.S1, tNose), items = [], INK = plane.userData.gearInk = new THREE.LineBasicNodeMaterial({ color: 0x4a3728, transparent: true, opacity: 0.5, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }); INK.positionNode = FLEX_POS;
      const add = (par, k, m, p, ry, list, min = 0) => { const h = new THREE.Group(); h.position.copy(p); h.rotation.y = ry; h.scale.setScalar(K); h.userData.noFade = true; par.add(h); list.push({ h, k, m, min, L: [] }); };
      const at = (it, q) => { if (it.q === q) return; it.q = q; if (q >= it.min && !it.L[q]) { const m = it.L[q] = new THREE.Mesh(geo(it.k, q), it.m); m.castShadow = m.receiveShadow = true; m.userData.noFade = true; it.h.add(m); if (window.__ci) coarse.add(m, m.geometry); } it.L.forEach((m, i) => { m.visible = i === q; }); };
      const O = new THREE.Vector3();
      for (const R of plane.userData.gear) {
        const nose = R.kind === 'nose', base = R.g.steer || R.g.truck;
        for (const g of R.g.wheels) { const o = g.userData.o, L = [], ry = o > 0 ? 0 : Math.PI; add(g, nose ? 'tn' : 'tm', nose ? TN : TM, O, ry, L); add(g, nose ? 'wn' : 'wm', mM, O, ry, L); if (!nose) add(g.parent, 'br', mM, g.position, ry, L); items.push({ g, L, r: nose ? nR : 0.66 }); }
        { const L = []; if (!nose) add(R.g.truck, 'tk', mM, O, 0, L, 1); const y = R.pin[nose ? 'SG' : 'TP'].y - R.pin.T.y; add(nose ? R.g.steer : R.g.strut, nose ? 'sn' : 'sm', mM, nose ? O : new THREE.Vector3(0, y, 0), 0, L, 1); items.push({ g: base, L, r: 1.1 }); }

        const seen = new Set(), G = R.g; for (const k in G) for (const n of [].concat(G[k])) if (n && n.isGroup) n.traverse(o => { if (seen.has(o) || !o.material || o.userData.tag === 'skin' || o.isSprite || o.material.userData.wheel) return; for (let p = o; p; p = p.parent) if (p.name === 'gearDoor') return; seen.add(o); if (o.isLineSegments) o.material = INK; else if (o.isMesh && /Lambert/.test(o.material.type) && o.material.color) { const c = o.material.color.getHex(); if (c !== GLASS) { o.material = WHK.leg(c); o.receiveShadow = true; } } });
      }

      if (APRON_RM && APRON_RM.userData.chocks) {
        const mk = (nose) => { const S = Solid(), e = nose ? -0.018 : 0, H = 0.17; S.at([0, 0, 0], [0, 0, 1], () => S.plate([[0.315 + e, 0.006], [0.61 + e, 0.006], [0.61 + e, 0.05], [0.575 + e, H], [0.505 + e, H], [0.43 + e, 0.1]], 0.44, 'rubber', { bev: 0.012, holes: [[0.545 + e, 0.075, 0.022]] }));
          const a = Math.atan2(H - 0.05, 0.035), n = [Math.sin(a), Math.cos(a), 0]; for (const z of [-0.13, 0, 0.13]) S.at([0.5925 + e + n[0] * 0.0015, 0.11 + n[1] * 0.0015, z], n, () => S.box([0, 0, 0], [0.055, 0.075, 0.002], 'yellow', 0.0005), 0);
          S.hose([[0.545 + e, 0.075, 0.2], [0.55 + e, 0.08, 0.27], [0.6 + e, 0.02, 0.36], [0.71 + e, 0.012, 0.37], [0.76 + e, 0.012, 0.27], [0.69 + e, 0.012, 0.18], [0.63 + e, 0.02, 0.23], [0.56 + e, 0.07, 0.25]], 0.009, 'yellow', 7, 6); return S.build(); };
        const g = [mk(false), mk(true)], y0 = (0.12 / 1.1 - 0) * 1; for (const [x, z, d, nose] of APRON_RM.userData.chocks) { const m = new THREE.Mesh(g[+nose], mM); m.position.copy(plane.localToWorld(new THREE.Vector3(x, y0, z))); m.rotation.y = PROT + (d < 0 ? Math.PI : 0); m.scale.setScalar(K * 1.1); m.castShadow = m.receiveShadow = true; APRON_RM.add(m); }
      }
      const V = new THREE.Vector3(), todo = [1, 2].flatMap(q => Object.keys(GEO).map(k => [k, q])); let zl = -1, idle = 0;
      const step = () => {
        G0.value = FLT.set === 'sky' ? -1e6 : 0.12; const k = renderer.domElement.clientHeight * camera.zoom / (camera.top - camera.bottom) * K * 1.1 * 2;
        if (camera.zoom !== zl) { zl = camera.zoom; INK.opacity = 0.5 * (1 - 0.8 * Math.min(1, Math.max(0, (zl - 3) / 5))); }
        if (todo.length && k * 0.66 > (todo[0][1] === 1 ? 16 : 90) && ++idle > 3) { idle = 0; geo(...todo.shift()); }
        for (const it of items) { const px = k * it.r; let q = px < 46 ? 0 : 1; if (px > 190) { V.setFromMatrixPosition(it.g.matrixWorld).project(camera); const m = 1 + 2 * px / renderer.domElement.clientHeight; if (Math.abs(V.x) < m && Math.abs(V.y) < m) q = 2; } if (it.q !== undefined && q === 1 && it.q === 0 && px < 50) q = 0; for (const e of it.L) at(e, q); }
      };
      for (const it of items) for (const e of it.L) at(e, 0); return { step, items, geo, mem };
    })();
