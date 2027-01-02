      const PW_MAT = new THREE.MeshLambertMaterial({ color: WHITE, side: THREE.DoubleSide });
      function wingShapeGeo(lePts, tePts, depth, flipX, midFn) {
        let yMin = lePts[0][1], yMax = lePts[lePts.length - 1][1];
        const span = yMax - yMin;

        function interp(pts, y) {
          for (let i = 0; i < pts.length - 1; i++) {
            const p0 = pts[i], p1 = pts[i + 1];
            if (y >= p0[1] && y <= p1[1]) {
              const t = (y - p0[1]) / (p1[1] - p0[1]);
              return p0[0] + (p1[0] - p0[0]) * t;
            }
          }
          return pts[pts.length - 1][0];
        }

        const NS = 48, NC = 10;
        const vertices = [];
        const indices = [];

        for (let si = 0; si <= NS; si++) {
          const y = yMin + (si / NS) * span;
          const t_span = si / NS;

          const x_LE = interp(lePts, y);
          const x_TE = interp(tePts, y);

          const thickness_taper = 1.0 - 0.72 * t_span;
          const thick = typeof depth === 'function' ? depth(y, x_LE - x_TE) : depth * thickness_taper;
          const zm = midFn ? midFn(y) : 0;

          for (let ci = 0; ci <= NC; ci++) {
            const u = ci / NC;
            const x = x_LE + (x_TE - x_LE) * u;

            const t_chord = (u < 0.25) ? Math.sin((u / 0.25) * Math.PI / 2) : 1.0 - 0.9 * ((u - 0.25) / 0.75);
            const z = (thick / 2) * t_chord;

            vertices.push(x, y, zm + z);
            vertices.push(x, y, zm - z);
          }
        }

        for (let si = 0; si < NS; si++) {
          for (let ci = 0; ci < NC; ci++) {
            const i00 = (si * (NC + 1) + ci) * 2;
            const i01 = (si * (NC + 1) + (ci + 1)) * 2;
            const i10 = ((si + 1) * (NC + 1) + ci) * 2;
            const i11 = ((si + 1) * (NC + 1) + (ci + 1)) * 2;

            indices.push(i00, i10, i01);
            indices.push(i01, i10, i11);

            indices.push(i00 + 1, i01 + 1, i10 + 1);
            indices.push(i01 + 1, i11 + 1, i10 + 1);
          }
        }

        for (let ci = 0; ci < NC; ci++) {
          const i0 = (NS * (NC + 1) + ci) * 2;
          const i1 = (NS * (NC + 1) + (ci + 1)) * 2;
          indices.push(i0, i1, i0 + 1);
          indices.push(i1, i1 + 1, i0 + 1);
        }
        for (let ci = 0; ci < NC; ci++) {
          const i0 = ci * 2;
          const i1 = (ci + 1) * 2;
          indices.push(i0, i0 + 1, i1);
          indices.push(i1, i0 + 1, i1 + 1);
        }
        for (let si = 0; si < NS; si++) {
          const i0 = (si * (NC + 1)) * 2;
          const i1 = ((si + 1) * (NC + 1)) * 2;
          indices.push(i0, i0 + 1, i1);
          indices.push(i1, i0 + 1, i1 + 1);
        }
        for (let si = 0; si < NS; si++) {
          const i0 = (si * (NC + 1) + NC) * 2;
          const i1 = ((si + 1) * (NC + 1) + NC) * 2;
          indices.push(i0, i1, i0 + 1);
          indices.push(i1, i1 + 1, i0 + 1);
        }

        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
        g.setIndex(indices);
        g.computeVertexNormals();
        if (flipX !== null) {
          g.rotateX(flipX ? -Math.PI / 2 : Math.PI / 2);
        }
        return g;
      }

      const INK = new THREE.MeshBasicMaterial({ color: 0x3a3934, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
      function surfFn(lePts, tePts, depth, midFn) {
        const yMin = lePts[0][1], yMax = lePts[lePts.length - 1][1], span = yMax - yMin;
        function interp(pts, y) {
          for (let i = 0; i < pts.length - 1; i++) {
            const p0 = pts[i], p1 = pts[i + 1];
            if (y >= p0[1] && y <= p1[1]) { const t = (y - p0[1]) / (p1[1] - p0[1]); return p0[0] + (p1[0] - p0[0]) * t; }
          }
          return pts[pts.length - 1][0];
        }
        return (y, u, side) => {
          const x_LE = interp(lePts, y), x_TE = interp(tePts, y);
          const taper = 1.0 - 0.72 * ((y - yMin) / (span || 1));
          const tc = (u < 0.25) ? Math.sin((u / 0.25) * Math.PI / 2) : 1.0 - 0.9 * ((u - 0.25) / 0.75);
          const thick = typeof depth === 'function' ? depth(y, x_LE - x_TE) : depth * taper;
          return new THREE.Vector3(x_LE + (x_TE - x_LE) * u, y, (midFn ? midFn(y) : 0) + side * ((thick / 2) * tc + 0.015));
        };
      }
      function ribbonTris(tris, pts, w, closed) {
        const n = pts.length, m = closed ? n : n - 1, h = w / 2;
        for (let i = 0; i < m; i++) {
          const a = pts[i], b = pts[(i + 1) % n];
          let dx = b.x - a.x, dy = b.y - a.y; const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
          const ex = dx * h, ey = dy * h, nx = -dy * h, ny = dx * h;
          const ax = a.x - ex, ay = a.y - ey, bx = b.x + ex, by = b.y + ey;
          tris.push(
            ax + nx, ay + ny, a.z, ax - nx, ay - ny, a.z, bx + nx, by + ny, b.z,
            ax - nx, ay - ny, a.z, bx - nx, by - ny, b.z, bx + nx, by + ny, b.z);
        }
      }
      function inkMesh(tris, flipX) {
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(tris, 3));
        if (flipX !== null) g.rotateX(flipX ? -Math.PI / 2 : Math.PI / 2);
        const mesh = new THREE.Mesh(g, INK);
        mesh.userData.noFade = true;
        return mesh;
      }
      let inkTris = null;
      function beginInk() { inkTris = []; }
      function endInk(group, flipX) { if (inkTris && inkTris.length) group.add(inkMesh(inkTris, flipX)); inkTris = null; }
      function addWingPanel(wingGroup, lePts, tePts, depth, yStart, yEnd, uStart, uEnd, flipX, midFn) {
        const mk = surfFn(lePts, tePts, depth, midFn);
        const tris = inkTris || [], steps = 4;

        for (const side of [1, -1]) {
          const loop = [];
          for (let i = 0; i <= steps; i++) loop.push(mk(yStart + (i / steps) * (yEnd - yStart), uStart, side));
          for (let i = steps; i >= 0; i--) loop.push(mk(yStart + (i / steps) * (yEnd - yStart), uEnd, side));
          ribbonTris(tris, loop, 0.018, true);
        }
        if (!inkTris) wingGroup.add(inkMesh(tris, flipX));
      }

      function detailSegs(wingGroup, lePts, tePts, depth, flipX, segs, midFn) {
        const mk = surfFn(lePts, tePts, depth, midFn);
        const tris = inkTris || [];
        for (const side of [1, -1]) for (const [yA, uA, yB, uB] of segs)
          ribbonTris(tris, [mk(yA, uA, side), mk(yB, uB, side)], 0.018, false);
        if (!inkTris) wingGroup.add(inkMesh(tris, flipX));
      }
