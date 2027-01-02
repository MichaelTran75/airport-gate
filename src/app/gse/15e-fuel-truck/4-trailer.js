      for (const s of [-1, 1]) {
        rb.P(3.4, 0.16, 0.12, 2.9, 1.36, s * 0.42, DARK, { soft: true });
        rb.P(1.217, 0.16, 0.12, 0.65, 1.10, s * 0.44, DARK, { rz: 0.4417, soft: true });
        rb.P(7.3, 0.18, 0.12, -3.55, 0.84, s * 0.46, DARK, { soft: true });
      }
      rb.P(1.3, 0.05, 1.0, KP, 1.245, 0, DARK, { soft: true });
      rb.C(0.06, 0.12, KP, 1.17, 0, SILVER, { seg: 10 });
      for (const x of [4.0, 2.2]) rb.P(0.14, 0.12, 0.7, x, 1.48, 0, MID, { soft: true });

      for (const s of [-1, 1]) {
        rb.P(0.13, 0.62, 0.13, 1.0, 0.93, s * 0.62, DARK, { soft: true });
        rb.P(0.09, 0.36, 0.09, 1.0, 0.44, s * 0.62, SILVER, {});
        rb.P(0.28, 0.05, 0.28, 1.0, 0.24, s * 0.62, DARK, { soft: true });
      }
      rb.C(0.03, 1.24, 1.0, 0.85, 0, DARK, { axis: 'z', seg: 6, noEdge: true });
      rb.P(0.04, 0.04, 0.3, 1.0, 0.95, 0.85, MID, {});
      rb.P(0.04, 0.16, 0.04, 1.0, 0.88, 1.0, MID, {});

      rb.P(0.75, 0.3, 0.45, -0.7, 0.75, 0.78, MID, { soft: true });
      for (let i = 0; i < 3; i++) rb.C(0.05, 0.05, -0.95 + i * 0.25, 0.75, 1.02, DARK, { axis: 'z', seg: 10 });
      tube(rb, [[1.6, 1.4, 0.62], [0.6, 0.92, 0.62], [-0.4, 0.88, 0.62], [-5.0, 0.88, 0.62], [-5.7, 0.95, 0.62], [-6.4, 1.05, 0.62]], 0.04, DARK);

      for (const ax of [AX_T1, AX_T2]) {
        rb.C(0.08, 2.05, ax, R, 0, DARK, { axis: 'z', seg: 8 });
        for (const s of [-1, 1]) {
          rb.P(1.0, 0.08, 0.1, ax, 0.68, s * 0.46, DARK, { soft: true });
          stdWheel(rb, ax, s * DZ_I, R); stdWheel(rb, ax, s * DZ_O, R);
        }
      }
      const TM = (AX_T1 + AX_T2) / 2;
      for (const s of [-1, 1]) {
        rb.P(2.6, 0.05, 0.56, TM, 1.21, s * 1.04, WHITE, { soft: true });
        for (const dx of [-1.3, 1.3]) rb.P(0.05, 0.3, 0.56, TM + dx, 1.07, s * 1.04, WHITE, { soft: true });
        rb.P(0.03, 0.6, 0.6, AX_T2 - 0.72, 0.42, s * 1.0, DARK, { soft: true });
        rb.P(3.0, 0.1, 0.05, -0.75, 0.62, s * 1.2, MID, { soft: true });
        for (const x of [0.4, -1.9]) rb.P(0.06, 0.3, 0.72, x, 0.74, s * 0.86, DARK, { noEdge: true });
      }

      rb.P(1.75, 0.12, 2.3, -6.35, 0.72, 0, DARK, { soft: true });

      const RZ = -0.12, RY = 1.72;
      for (const x of [-5.8, -6.3]) rb.C(0.84, 0.05, x, RY, RZ, MID, { axis: 'x', seg: 24, soft: true });
      rb.C(0.62, 0.45, -6.05, RY, RZ, DARK, { axis: 'x', seg: 20 });
      rb.C(0.16, 0.6, -6.05, RY, RZ, CREAM, { axis: 'x', seg: 12 });
      for (let k = 0; k < 6; k++) rb.P(0.03, 1.5, 0.05, -6.335, RY, RZ, MID, { rx: k * Math.PI / 6, noEdge: true });
      for (const x of [-5.74, -6.36]) rb.P(0.06, 0.95, 0.06, x, 1.25, RZ, MID, {});

      rb.C(0.3, 1.4, -6.78, 1.32, 0.1, DARK, { axis: 'z', seg: 16 });
      for (const s of [-1, 1]) rb.C(0.3, 0.12, -6.78, 1.32, 0.1 + s * 0.76, DARK, { axis: 'z', seg: 16, r2: 0.18 });
      rb.C(0.305, 0.3, -6.78, 1.32, 0.1, PAINT, { axis: 'z', seg: 16, noEdge: true });
      tube(rb, [[-6.78, 1.6, 0.4], [-6.78, 1.95, 0.4], [-6.6, 2.05, 0.1], [-6.36, 1.72, RZ]], 0.045, DARK);

      rb.P(0.45, 0.4, 0.45, -6.6, 0.98, 0.78, DARK, {});
      rb.C(0.09, 0.02, -6.835, 1.05, 0.78, CREAM, { axis: 'x', seg: 12 });
      rb.P(0.42, 0.8, 0.46, -6.85, 1.18, -0.92, MID, { soft: true });
      rb.P(0.02, 0.5, 0.34, -7.07, 1.25, -0.92, DARK, {});
      for (const [y, z] of [[1.38, -1.0], [1.38, -0.84], [1.14, -0.92]]) rb.C(0.055, 0.02, -7.085, y, z, CREAM, { axis: 'x', seg: 10 });

      for (const x of [-5.62, -5.95]) rb.P(0.045, 2.5, 0.045, x, 1.66, 1.1, MID, {});
      for (let i = 0; i < 8; i++) rb.P(0.33, 0.03, 0.045, -5.785, 0.62 + i * 0.3, 1.1, MID, { noEdge: true });
      rb.P(0.4, 0.045, 0.045, -5.62, 2.9, 0.98, MID, {});

      rb.P(0.16, 0.26, 2.42, -7.17, 0.55, 0, DARK, {});
      for (const s of [-1, 1]) {
        rb.P(0.03, 0.14, 0.36, -7.255, 0.58, s * 0.86, PAINT, {});
        rb.P(0.03, 0.1, 0.12, -7.255, 0.58, s * 0.55, CREAM, {});
      }
      rb.P(0.02, 0.16, 0.4, -7.255, 0.4, 0, CREAM, {});
