    function gpu() {
      const b = Bag(); b.spin = [];
      b.P(2.1, 1.12, 1.28, -0.1, 1.13, 0, CREAM, {}); b.P(2.16, 0.1, 1.34, -0.1, 1.74, 0, WHITE, { soft: true }); b.P(1.1, 0.12, 0.9, -0.45, 1.85, 0, WHITE, { soft: true });
      b.C(0.08, 0.14, 0.7, 1.86, 0.42, ORANGE_GLOW, { seg: 12 }); for (const wx of [-0.75, 0.75]) for (const s of [-1, 1]) stdWheel(b, wx, s * 0.62, 0.3);
      b.spin.forEach(w => { w[4] = w[0] < 0; }); return b.build();
    }

    const CL_S = 0.476, LD3_K = 0.9966 / (2.05 * CL_S);
    function ldCluster(list) {
      const b = Bag();
      for (const [x, z, ry, onDolly] of list) {
        if (onDolly) dolly(b, x, z, ry);
        ld3(b, x, onDolly ? DOLLY_TOP : 0, z, ry, LD3_K);
      }
      return b.build();
    }
