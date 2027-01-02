    function fuelTruck(cabOnly = false) {
      const cb = Bag(), tb = cabOnly ? Bag() : cb, rb = Bag(); tb.spin = []; rb.spin = [];
      const R = 0.54, AX_F = 6.22, AX_D = 2.63, AX_T1 = -2.91, AX_T2 = -4.22, KP = 2.95;
      const DZ_I = 0.8, DZ_O = 1.18;

      const hull = (b, V, color, opt = {}) => {
        const cx = V.reduce((s, v) => s + v[0], 0) / 8, cy = V.reduce((s, v) => s + v[1], 0) / 8, cz = V.reduce((s, v) => s + v[2], 0) / 8;
        const quads = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
        const tris = [];
        for (const q of quads) {
          const [A, B, C, D] = q.map(i => V[i]);
          const ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2];
          const vx = C[0] - A[0], vy = C[1] - A[1], vz = C[2] - A[2];
          const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
          const fx = (A[0] + B[0] + C[0] + D[0]) / 4 - cx, fy = (A[1] + B[1] + C[1] + D[1]) / 4 - cy, fz = (A[2] + B[2] + C[2] + D[2]) / 4 - cz;
          const o = (nx * fx + ny * fy + nz * fz > 0) ? [A, B, C, A, C, D] : [A, D, C, A, C, B];
          for (const p of o) tris.push(p[0], p[1], p[2]);
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(tris, 3));
        g.computeVertexNormals();
        b.add(g, color, Object.assign({ thresh: 10 }, opt));
      };
      const box8 = (b, x0, x1, y0, y1, w0, w1, color, xt0 = x0, xt1 = x1) => hull(b, [
        [x0, y0, -w0], [x1, y0, -w0], [x1, y0, w0], [x0, y0, w0],
        [xt0, y1, -w1], [xt1, y1, -w1], [xt1, y1, w1], [xt0, y1, w1]], color);

      const rrShape = (w, h, r) => {
        const s = new THREE.Shape(), hw = w / 2, hh = h / 2;
        s.moveTo(-hw + r, -hh);
        s.lineTo(hw - r, -hh); s.quadraticCurveTo(hw, -hh, hw, -hh + r);
        s.lineTo(hw, hh - r); s.quadraticCurveTo(hw, hh, hw - r, hh);
        s.lineTo(-hw + r, hh); s.quadraticCurveTo(-hw, hh, -hw, hh - r);
        s.lineTo(-hw, -hh + r); s.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
        return s;
      };
      const rrGeo = (w, h, r, th) => new THREE.ExtrudeGeometry(rrShape(w, h, r), { depth: th, bevelEnabled: false, curveSegments: 4 }).translate(0, 0, -th / 2);

      const arch = (b, cx, z, w, Ra, color) => {
        for (let i = 0; i <= 7; i++) {
          const a = Math.PI * (0.1 + 0.8 * i / 7);
          b.P(0.27, 0.07, w, cx + Ra * Math.cos(a), R + Ra * Math.sin(a), z, color, { rz: a + Math.PI / 2, soft: true });
        }
      };

      const zSide = (y) => (y <= 1.95 ? 1.12 : 1.12 - (y - 1.95) / 0.77 * 0.06);
      const polyShape = (P, r = 0) => {
        const s = new THREE.Shape(), n = P.length;
        for (let i = 0; i < n; i++) {
          const [px, py] = P[i], [ax, ay] = P[(i + n - 1) % n], [bx, by] = P[(i + 1) % n];
          const la = Math.hypot(ax - px, ay - py), lb = Math.hypot(bx - px, by - py), k = Math.min(r, la / 2, lb / 2);
          const p0 = [px + (ax - px) / la * k, py + (ay - py) / la * k], p1 = [px + (bx - px) / lb * k, py + (by - py) / lb * k];
          if (i === 0) s.moveTo(p0[0], p0[1]); else s.lineTo(p0[0], p0[1]);
          s.quadraticCurveTo(px, py, p1[0], p1[1]);
        }
        s.closePath(); return s;
      };
      const WIN = [[7.13, 1.80], [6.27, 1.80], [6.27, 2.45], [7.00, 2.45]];
      const winShape = () => polyShape(WIN, 0.07);
      const onSide = (shape, s, off) => {
        const g = new THREE.ShapeGeometry(shape, 4), p = g.attributes.position;
        for (let i = 0; i < p.count; i++) p.setZ(i, s * (zSide(p.getY(i)) + off));
        if (s < 0) g.index.array.reverse();
        g.computeVertexNormals(); return g;
      };
      const tube = (b, pts, r, color) => b.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(p[0], p[1], p[2]))), 28, r, 6), color, { noEdge: true });

      for (const s of [-1, 1]) tb.P(5.9, 0.24, 0.14, 4.35, 0.86, s * 0.46, DARK, { soft: true });
      for (const cx of [6.9, 4.6, 1.6]) tb.P(0.14, 0.14, 0.92, cx, 0.86, 0, DARK, { soft: true });
