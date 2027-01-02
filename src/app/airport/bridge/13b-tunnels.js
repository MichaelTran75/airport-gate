      const tel = new THREE.Group(); tel.position.set(R0.x, FLR, R0.z); tel.rotation.set(0, hd, Math.atan2(FLC - FLR, len)); g.add(tel);
      telGroup = tel;
      const secs = [[0.9, lenS * 0.42, 1.48, 1.51], [lenS * 0.38, lenS * 0.72, 1.64, 1.61], [lenS * 0.68, lenS + 0.15, 1.82, 1.72]];

      const stx = lenS - 3.9, wC = 1.82, DOOR = 0.34;
      const xEnd = (si, s) => si === 2 && s < 0 ? lenS - 0.36 : secs[si][1] - 0.18;
      const secBags = [Bag(), Bag(), Bag()], ribs = [[], [], []];
      secs.forEach(([a, b, w, h], si) => {
        const tb = secBags[si], telRib = ribs[si];
        const cx = (a + b) / 2, cy = h / 2, L = b - a;
        tb.P(L, h, w, cx, cy, 0, CREAM, {});
        tb.P(L + 0.02, 0.08, w + 0.07, cx, h + 0.04, 0, WHITE, { soft: true });
        tb.P(L, 0.1, w + 0.03, cx, 0.05, 0, MID, { soft: true });
        tb.P(0.11, h + 0.08, w + 0.08, a + 0.055, cy + 0.02, 0, WHITE, { soft: true });
        for (const s of [-1, 1]) {
          const gap = si === 2 && s > 0, e = xEnd(si, s), run = gap ? [[a + 0.18, stx - DOOR - 0.04], [stx + DOOR + 0.04, e]] : [[a + 0.18, e]];
          for (const [p, q] of run) tb.P(q - p, 0.5, 0.03, (p + q) / 2, cy + 0.29, s * (w / 2 + 0.005), GLASS, { noEdge: true });
          for (let x = a + 0.3; x <= e + 0.03; x += 0.6) if (!gap || Math.abs(x - stx) > DOOR) tb.P(0.04, 0.52, 0.03, x, cy + 0.29, s * (w / 2 + 0.015), WHITE, { soft: true });
          for (let x = a + 0.3; x < b - 0.1; x += 0.3) telRib.push(new THREE.Vector3(x, 0.12, s * (w / 2 + 0.01)), new THREE.Vector3(x, cy + 0.02, s * (w / 2 + 0.01)));
        }
      });

      secBags[2].P(0.5, 0.98, 0.02, stx, 0.52, wC / 2 + 0.01, DARK, { soft: true });
      secBags[2].P(0.26, 0.22, 0.015, stx, 0.75, wC / 2 + 0.025, GLASS, { noEdge: true });

      const px = lenS * 0.5;
      secBags[1].P(1.46, 0.44, 0.78, px, -0.31, 0, CREAM, {});
      for (const s of [-1, 1]) for (let i = 0; i < 4; i++) secBags[1].P(0.62, 0.02, 0.02, px - 0.29, -0.46 + i * 0.083, s * 0.4, DARK, { noEdge: true });
      for (const hx of [px - 0.57, px + 0.57]) for (const s of [-1, 1]) secBags[1].P(0.04, 0.12, 0.04, hx, -0.05, s * 0.31, MID, {});
      secBags[1].C(0.13, 0.22, px + 0.83, -0.31, 0, MID, { axis: 'x', seg: 12 });
      const secG = secBags.map((bg, si) => { const gg = new THREE.Group(); gg.add(fuse(bg.build())); if (ribs[si].length) gg.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(ribs[si]), LINE_FAINT)); tel.add(gg); return gg; });
      g.updateMatrixWorld(true);
