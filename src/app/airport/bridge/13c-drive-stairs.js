      const zc = wC / 2 + 0.17, G0 = 0.12, WR = 0.22;
      const sw = tel.localToWorld(new THREE.Vector3(sx, 0, 0)), yF = sw.y;
      const dg = new THREE.Group(); dg.position.set(sw.x, 0, sw.z); dg.rotation.y = hd; g.add(dg);
      const dgT = new THREE.Group(), dgW = new THREE.Group(); dg.add(dgT, dgW); dgW.position.set(0.06, G0 + WR, 0);
      const db = Bag(), dt = Bag(), dw = Bag(), yBm = G0 + 0.58, yb = yBm + 0.07, yTop = yF - 0.18, hO = (yTop - yb) * 0.55;
      dt.P(0.32, 0.18, 2 * zc + 0.26, 0, yF - 0.09, 0, MID, { soft: true });
      for (const s of [-1, 1]) {
        db.P(0.22, hO, 0.22, 0, yb + hO / 2, s * zc, MID, {});
        dt.P(0.14, yTop - yb - hO + 0.35, 0.14, 0, yTop - (yTop - yb - hO + 0.35) / 2, s * zc, SILVER, {});
        db.P(0.17, 0.24, 0.1, -0.21, yb + 0.3, s * (zc + 0.03), CREAM, { soft: true });
      }
      db.P(0.26, 0.14, 2 * zc + 0.21, 0, yBm, 0, MID, { soft: true });
      db.C(0.29, 0.036, 0, G0 + 0.489, 0, DARK, { seg: 16 });
      db.P(0.66, 0.022, 0.68, 0, G0 + 0.459, 0, MID, { soft: true });
      for (const s of [-1, 1]) {
        db.P(0.65, 0.34, 0.03, 0, G0 + 0.278, s * 0.322, MID, { soft: true });
        db.P(0.17, 0.17, 0.16, -0.255, G0 + 0.21, s * 0.2, DARK, {});
        stdWheel(dw, 0, s * 0.2, WR, s);
      }
      db.C(0.05, 0.09, 0.06, yBm + 0.115, 0, ORANGE_GLOW, { seg: 8 });
      dg.add(fuse(db.build())); dgT.add(fuse(dt.build())); { const q = fuse(dw.build()); q.position.y = -WR; dgW.add(q); }
      MOV.push((r, swing, h, sl) => { dgT.position.y = -r * Math.sin(sl); dgW.rotation.z = h / WR; });

      const sp = tel.localToWorld(new THREE.Vector3(stx, 0, 0)), yS = sp.y;
      const sg = new THREE.Group(); sg.position.set(sp.x, 0, sp.z); sg.rotation.y = hd; g.add(sg);
      const sbg = Bag(), SZ0 = wC / 2 + 0.02, SZ1 = SZ0 + 0.82, nS = 26, tread = 0.14, rise = (yS - G0) / (nS + 1);
      const yNose = (z) => yS - rise * ((z - SZ1) / tread + 0.5), sAng = Math.atan2(rise, tread), sRun = 25.3 * tread, sLen = sRun / Math.cos(sAng);
      sbg.P(0.9, 0.05, SZ1 - SZ0, 0, yS - 0.025, (SZ0 + SZ1) / 2, MID, { soft: true });
      for (let i = 0; i < nS; i++) sbg.P(0.68, 0.022, 0.148, 0, yS - (i + 1) * rise - 0.011, SZ1 + (i + 0.5) * tread, MID, { noEdge: true });
      for (const s of [-1, 1]) {
        sbg.P(0.03, 0.15, sLen, s * 0.355, yNose(SZ1 + sRun / 2) - 0.012, SZ1 + sRun / 2, MID, { rx: sAng, soft: true });
        sbg.P(0.022, 0.022, sLen, s * 0.36, yNose(SZ1 + sRun / 2) + 0.49, SZ1 + sRun / 2, MID, { rx: sAng });
        for (let i = 0; i <= 6; i++) { const z = SZ1 + 0.07 + i / 6 * (sRun - 0.14); sbg.P(0.02, 0.5, 0.02, s * 0.36, yNose(z) + 0.24, z, MID, { noEdge: true }); }
        sbg.P(0.022, 0.022, SZ1 - SZ0 - 0.03, s * 0.44, yS + 0.49, (SZ0 + SZ1) / 2 + 0.015, MID, {});
        for (const z of [SZ0 + 0.045, SZ1 - 0.012]) sbg.P(0.02, 0.49, 0.02, s * 0.44, yS + 0.245, z, MID, { noEdge: true });
      }
      sg.add(fuse(sbg.build()));
