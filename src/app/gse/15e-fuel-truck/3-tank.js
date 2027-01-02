      const NS = 40;
      const FS = [0.99, 0.64, 0.64, 2.10], MS = [1.26, 1.12, 0.87, 1.84];
      const st = (x, S, k = 1) => [x, S[0] * k, S[1] * k, S[2] * k, S[3]];
      const mix = (A, B, t) => A.map((v, i) => v + (B[i] - v) * t);
      const ring = (s, i, grow) => {
        const t = i / NS * Math.PI * 2, c = Math.cos(t), sn = Math.sin(t), n = sn >= 0 ? 1.8 : 2.2;
        const h = (sn >= 0 ? s[2] : s[3]) + grow, a = s[1] + grow;
        return [s[0], s[4] + h * Math.sign(sn) * Math.pow(Math.abs(sn), 2 / n), a * Math.sign(c) * Math.pow(Math.abs(c), 2 / n)];
      };
      const loft = (stns, color, opt = {}) => {
        const pos = [], idx = [], grow = opt.grow || 0;
        for (const s of stns) for (let i = 0; i < NS; i++) pos.push(...ring(s, i, grow));
        for (let j = 0; j < stns.length - 1; j++) for (let i = 0; i < NS; i++) {
          const a = j * NS + i, b = j * NS + (i + 1) % NS, c = (j + 1) * NS + (i + 1) % NS, d = (j + 1) * NS + i;
          idx.push(a, b, c, a, c, d);
        }
        if (!opt.noCap) for (const [j, front] of [[0, true], [stns.length - 1, false]]) {
          const ci = pos.length / 3; pos.push(stns[j][0], stns[j][4], 0);
          for (let i = 0; i < NS; i++) { const a = j * NS + i, b = j * NS + (i + 1) % NS; if (front) idx.push(ci, b, a); else idx.push(ci, a, b); }
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
        rb.add(g, color, Object.assign({ thresh: 16 }, opt));
      };
      loft([st(4.66, FS, 0.30), st(4.62, FS, 0.62), st(4.55, FS, 0.83), st(4.45, FS, 0.95), st(4.32, FS),
        st(1.80, FS), st(1.40, mix(FS, MS, 1 / 3)), st(1.00, mix(FS, MS, 2 / 3)), st(0.60, MS),
        st(-5.20, MS), st(-5.33, MS, 0.95), st(-5.44, MS, 0.83), st(-5.52, MS, 0.62), st(-5.56, MS, 0.30)],
        WHITE);

      for (const [x, S] of [[4.32, FS], [1.80, FS], [0.60, MS], [-1.30, MS], [-3.25, MS], [-5.20, MS]])
        loft([st(x + 0.03, S), st(x - 0.03, S)], MID, { grow: 0.022, noCap: true, thresh: 40, soft: true });

      const TOP_F = FS[3] + FS[1], TOP_M = MS[3] + MS[1];
      for (const s of [-1, 1]) {
        rb.P(2.5, 0.035, 0.035, 3.05, TOP_F + 0.05, s * 0.28, MID, {});
        rb.P(5.4, 0.035, 0.035, -2.25, TOP_M + 0.05, s * 0.3, MID, {});
        for (let x = 0.3; x >= -4.8; x -= 1.27) rb.P(0.06, 0.06, 0.06, x, TOP_M + 0.03, s * 0.3, DARK, { noEdge: true });
      }
      for (const [x, y] of [[3.25, TOP_F], [-0.4, TOP_M], [-2.3, TOP_M], [-4.2, TOP_M]]) {
        rb.C(0.26, 0.08, x, y + 0.01, 0, MID, { seg: 18, soft: true });
        rb.C(0.19, 0.05, x, y + 0.06, 0, CREAM, { seg: 18, soft: true });
        rb.P(0.07, 0.05, 0.18, x + 0.26, y + 0.04, 0, DARK, { noEdge: true });
      }
      rb.P(0.42, 0.1, 0.28, -3.25, TOP_M + 0.04, 0, MID, { soft: true });
      for (const z of [-0.07, 0.07]) rb.C(0.04, 0.12, -3.25, TOP_M + 0.14, z, DARK, { seg: 8 });

      for (const z of [-0.24, 0.24]) tube(rb, [[4.70, 1.55, z], [4.76, 2.0, z], [4.72, 2.4, z], [4.55, 2.72, z], [4.25, 2.86, z], [3.95, 2.86, z]], 0.025, MID);
      for (const [x, y] of [[4.73, 1.75], [4.76, 2.0], [4.75, 2.25], [4.69, 2.5]]) rb.C(0.018, 0.48, x, y, 0, MID, { axis: 'z', seg: 6, noEdge: true });

      for (const s of [-1, 1]) {
        rb.P(0.42, 0.28, 0.02, 3.55, 2.12, s * 1.0, ORANGE_GLOW, {});
        rb.P(0.40, 0.02, 0.022, 3.55, 2.12, s * 1.0, DARK, { noEdge: true });
        rb.P(0.2, 0.2, 0.02, 3.12, 2.12, s * 1.0, WHITE, { rz: Math.PI / 4 });
        rb.P(0.14, 0.14, 0.022, 3.12, 2.12, s * 1.0, PAINT, { rz: Math.PI / 4, noEdge: true });
      }
