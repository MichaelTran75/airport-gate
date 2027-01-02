      for (const x of [-5.84, -6.26]) rb.P(0.04, 0.26, 0.08, x, 0.92, -1.2, DARK, {});
      rb.C(0.05, 0.38, -6.05, 0.86, -1.2, MID, { axis: 'x', seg: 10 });
      rb.C(0.022, 0.42, -6.05, 1.045, -1.2, DARK, { axis: 'x', seg: 8 });
      rb.C(0.07, 0.12, -5.05, TOP_M + 0.08, 0, ORANGE_GLOW, { seg: 10 });

      const INK = new THREE.MeshBasicMaterial({ color: 0x35342f, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
      const zAt = (y) => zSide(y) + 0.03;
      const ribbon = (tris, pts, w, closed) => {
        const n = pts.length, m = closed ? n : n - 1, h = w / 2;
        for (let i = 0; i < m; i++) {
          const a = pts[i], bb = pts[(i + 1) % n];
          let dx = bb.x - a.x, dy = bb.y - a.y; const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
          const ex = dx * h, ey = dy * h, nx = -dy * h, ny = dx * h;
          const ax = a.x - ex, ay = a.y - ey, bx = bb.x + ex, by = bb.y + ey;
          tris.push(ax + nx, ay + ny, a.z, ax - nx, ay - ny, a.z, bx + nx, by + ny, bb.z,
            ax - nx, ay - ny, a.z, bx - nx, by - ny, bb.z, bx + nx, by + ny, bb.z);
        }
      };
      const dt = [];
      for (const sd of [-1, 1]) {
        const p = (x, y) => new THREE.Vector3(x, y, sd * zAt(y));

        const door = [p(7.21, 1.07), p(7.21, 1.77), p(7.04, 2.58), p(5.98, 2.58)];
        const ra = ARC + 0.05, aEnd = Math.PI - Math.acos((AX_F - 5.98) / ra), aBeg = Math.asin((1.07 - R) / ra);
        for (let k = 0; k <= 10; k++) { const a = aEnd - (aEnd - aBeg) * k / 10; door.push(p(AX_F + ra * Math.cos(a), R + ra * Math.sin(a))); }
        ribbon(dt, door, 0.035, true);

        ribbon(dt, winShape().getPoints(4).map(v => p(v.x, v.y)), 0.03, true);

        ribbon(dt, [p(6.28, 1.62), p(6.43, 1.62), p(6.43, 1.66), p(6.28, 1.66)], 0.02, true);
        ribbon(dt, [p(6.30, 1.64), p(6.41, 1.64)], 0.035, false);
        ribbon(dt, [p(7.12, 1.76), p(6.27, 1.76)], 0.015, false);
      }
      const dm = new THREE.BufferGeometry(); dm.setAttribute('position', new THREE.Float32BufferAttribute(dt, 3));
      const doorMesh = new THREE.Mesh(dm, INK); doorMesh.userData.noFade = true; doorMesh.renderOrder = 4;

      const LIV = new THREE.MeshBasicMaterial({ color: PAINT, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
      const zBody = (S, y) => {
        const up = y >= S[3], n = up ? 1.8 : 2.2, u = Math.min(1, Math.abs(y - S[3]) / (up ? S[1] : S[2]));
        const sn = Math.pow(u, n / 2), c = Math.sqrt(Math.max(0, 1 - sn * sn));
        return S[0] * Math.pow(c, 2 / n);
      };
      const lc = [], lt = [];
      for (const sd of [-1, 1]) {
        ribbon(lc, [new THREE.Vector3(5.88, 1.5, sd * 1.132), new THREE.Vector3(7.36, 1.5, sd * 1.132)], 0.05, false);
        const zt = sd * (zBody(MS, 1.45) + 0.012);
        ribbon(lt, [new THREE.Vector3(0.55, 1.45, zt), new THREE.Vector3(-5.15, 1.45, zt)], 0.05, false);
      }
      const livMesh = (tris) => {
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(tris, 3));
        const m = new THREE.Mesh(g, LIV); m.userData.noFade = true; m.renderOrder = 4; return m;
      };

      if (cabOnly) { const cab = cb.build(); cab.add(doorMesh, livMesh(lc)); return cab; }
      const grp = new THREE.Group();
      const tractor = tb.build(); tractor.add(doorMesh, livMesh(lc)); grp.add(tractor);
      const pivot = new THREE.Group(); pivot.position.x = KP; pivot.userData.pivot = true;
      const trailer = rb.build(); trailer.add(livMesh(lt)); trailer.position.x = -KP; pivot.add(trailer); grp.add(pivot);
      grp.userData.trailer = pivot;
      grp.userData.hosePath = [[-6.05, 1.1, -0.12], [-6.05, 1.06, -0.55], [-6.05, 0.975, -1.0], [-6.05, 0.955, -1.2], [-6.04, 0.86, -1.37],
        [-6.0, 0.55, -1.5], [-5.92, 0.22, -1.61], [-5.75, 0.045, -1.82]].map(p => new THREE.Vector3(p[0], p[1], p[2]));
      return grp;
    }
