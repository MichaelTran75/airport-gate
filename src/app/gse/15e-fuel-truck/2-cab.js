      const ARC = 0.72;
      (() => {
        const sh = new THREE.Shape(), aS = Math.asin((0.86 - R) / ARC), a1 = Math.PI - Math.acos((AX_F - 5.86) / ARC);
        sh.moveTo(5.86, 1.95); sh.lineTo(7.36, 1.95); sh.lineTo(7.37, 0.86); sh.lineTo(AX_F + ARC * Math.cos(aS), 0.86);
        sh.absarc(AX_F, R, ARC, aS, a1, false);
        sh.lineTo(5.86, 1.95);
        const g = new THREE.ExtrudeGeometry(sh, { depth: 2.24, bevelEnabled: false, curveSegments: 20 }).translate(0, 0, -1.12);
        cb.add(g, WHITE, { thresh: 10 });
      })();
      box8(cb, 5.86, 7.36, 1.95, 2.72, 1.12, 1.06, WHITE, 5.88, 7.05);
      box8(cb, 5.88, 7.05, 2.72, 2.80, 1.06, 0.98, WHITE, 5.93, 6.95);
      cb.P(0.18, 0.42, 2.36, 7.33, 0.66, 0, DARK, {});
      for (const s of [-1, 1]) cb.P(0.2, 0.42, 0.12, 7.27, 0.66, s * 1.13, DARK, {});

      cb.P(0.03, 0.30, 1.40, 7.385, 1.08, 0, DARK, {});
      for (let i = 0; i < 3; i++) cb.P(0.03, 0.03, 1.32, 7.40, 0.98 + i * 0.1, 0, MID, { noEdge: true });
      cb.C(0.09, 0.02, 7.41, 1.08, 0, CREAM, { axis: 'x', seg: 14 });

      for (const s of [-1, 1]) {
        cb.P(0.03, 0.12, 0.32, 7.425, 0.73, s * 0.8, CREAM, {});
        cb.P(0.03, 0.10, 0.12, 7.425, 0.73, s * 1.07, ORANGE_GLOW, {});
        cb.P(0.03, 0.06, 0.14, 7.425, 0.53, s * 0.8, CREAM, {});
      }

      (() => {
        const g = rrGeo(2.0, 0.70, 0.12, 0.05);
        g.rotateY(Math.PI / 2); g.rotateZ(0.3829); g.translate(7.235, 2.35, 0);
        cb.add(g, GLASS, { noEdge: true });
      })();
      for (const s of [-1, 1]) {

        cb.add(onSide(winShape(), s, 0.012), GLASS, { noEdge: true });

        cb.add(onSide(polyShape([[7.17, 1.70], [6.97, 1.78], [7.10, 1.90]]), s, 0.02), DARK, { noEdge: true });
        cb.P(0.04, 0.04, 0.3, 7.12, 1.82, s * 1.27, DARK, {});
        cb.P(0.03, 0.03, 0.26, 7.14, 2.36, s * 1.27, DARK, {});
        cb.P(0.07, 0.52, 0.17, 7.14, 2.11, s * 1.42, DARK, {});
        cb.P(0.07, 0.16, 0.14, 7.17, 1.72, s * 1.4, DARK, {});

        cb.P(0.26, 0.41, 0.06, 7.04, 0.655, s * 1.15, DARK, {});
        for (const y of [0.55, 0.78]) cb.P(0.22, 0.03, 0.14, 7.04, y, s * 1.12, MID, { noEdge: true });
        arch(cb, AX_F, s * 1.0, 0.36, 0.70, DARK);

        cb.P(0.03, 0.75, 0.04, 5.93, 1.85, s * 1.14, DARK, {});
        cb.P(0.11, 0.11, 0.02, 6.11, 2.18, s * 1.105, PAINT, { rz: Math.PI / 4, noEdge: true });
      }

      cb.P(0.55, 0.035, 0.6, 6.35, 2.82, 0, DARK, {});
      for (const s of [-1, 1]) cb.C(0.07, 0.12, 6.88, 2.86, s * 0.78, ORANGE_GLOW, { seg: 10 });
      cb.P(0.02, 0.36, 0.02, 6.1, 2.98, -0.6, DARK, { noEdge: true });

      tb.P(2.3, 0.05, 1.86, 4.65, 1.12, 0, CREAM, { soft: true });
      tb.P(0.9, 0.12, 0.9, KP, 1.02, 0, DARK, { soft: true });
      tb.C(0.6, 0.1, KP, 1.13, 0, DARK, { seg: 20 });
      tb.C(0.29, 1.3, 4.45, 0.72, 0.84, DARK, { axis: 'x', seg: 14 });
      for (const x of [3.98, 4.92]) tb.C(0.305, 0.05, x, 0.72, 0.84, MID, { axis: 'x', seg: 14, soft: true });
      tb.P(1.05, 0.48, 0.5, 4.45, 0.75, -0.86, MID, { soft: true });
      tb.P(0.95, 0.02, 0.42, 4.45, 1.0, -0.86, CREAM, { soft: true });
      tb.C(0.06, 1.95, 5.7, 1.95, -0.92, DARK, { seg: 10 });
      tb.P(0.05, 0.75, 0.16, 5.7, 2.15, -1.0, MID, { soft: true });
      tb.P(0.28, 0.07, 0.07, 5.6, 2.94, -0.92, DARK, { rz: 0.35 });
      for (const x of [5.15, 5.45]) tb.P(0.04, 0.95, 0.04, x, 0.62, 1.02, MID, {});
      for (const y of [0.3, 0.55, 0.8]) tb.P(0.34, 0.03, 0.05, 5.3, y, 1.02, MID, {});

      for (const ax of [AX_F, AX_D]) tb.C(0.08, 2.0, ax, R, 0, DARK, { axis: 'z', seg: 8 });
      for (const s of [-1, 1]) {
        stdWheel(tb, AX_F, s * 0.945, R); tb.spin[tb.spin.length - 1][4] = 1;
        stdWheel(tb, AX_D, s * DZ_I, R); stdWheel(tb, AX_D, s * DZ_O, R);
        arch(tb, AX_D, s * 0.99, 0.66, 0.68, DARK);
        tb.P(0.03, 0.55, 0.62, AX_D - 0.74, 0.42, s * 0.99, DARK, { soft: true });
        tb.P(0.03, 0.1, 0.25, 1.42, 0.9, s * 0.72, PAINT, {});
      }
