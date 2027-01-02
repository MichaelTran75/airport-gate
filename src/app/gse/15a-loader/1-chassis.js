    const LD_G = { x0: -5.7, x1: 0.62, f0: 0.75, f1: 7.12, roll: 0.045, top: 0.092, dropF: 1.35 };
    function cargoLoader() {
      const dY = LOADER_DECK, ORG = 0xd98a3a, STEEL = SILVER, root = new THREE.Group(), V = (x, y, z) => new THREE.Vector3(x, y, z);
      const rod = (b, a, c, r, col, seg = 8) => gRod(b, V(...a), V(...c), r, r, col, seg);
      const bolt = (b, x, y, z, ax = 'y', r = 0.022) => b.C(r, 0.02, x, y, z, DARK, { axis: ax, seg: 6, noEdge: true });
      const hazard = (b, x0, x1, y, z, h, s) => { const n = Math.round((x1 - x0) / 0.24); for (let i = 0; i < n; i++) b.P(0.12, h, 0.012, x0 + (i + 0.5) * (x1 - x0) / n, y, z + s * 0.007, i % 2 ? DARK : ORG, { noEdge: true, rz: -0.35 }); };

      const b = Bag(); b.spin = [];
      b.P(10.7, 0.07, 2.3, -0.35, 0.262, 0, CREAM, { soft: true });
      for (const s of [-1, 1]) { b.P(10.7, 0.17, 0.09, -0.35, 0.235, s * 1.12, WHITE, { soft: true }); b.P(10.5, 0.1, 0.16, -0.35, 0.18, s * 0.5, MID, { soft: true }); hazard(b, -5.6, -4.6, 0.235, s * 1.165, 0.12, s); hazard(b, 3.95, 4.9, 0.235, s * 1.165, 0.12, s); }
      for (let i = 0; i < 9; i++) { const x = -5.2 + i * 0.62; b.P(0.02, 0.012, 2.1, x, 0.302, 0, PAINT, { noEdge: true }); for (const z of [-0.95, -0.32, 0.32, 0.95]) bolt(b, x + 0.06, 0.304, z); }
      for (const [x, sx] of [[-5.72, -1], [5.02, 1]]) { b.P(0.1, 0.26, 2.3, x, 0.24, 0, WHITE, { soft: true }); for (const s of [-1, 1]) { b.P(0.03, 0.09, 0.2, x + sx * 0.06, 0.25, s * 0.92, sx < 0 ? 0xc23a2a : 0xf2e2b8, { soft: true }); b.P(0.03, 0.09, 0.1, x + sx * 0.06, 0.25, s * 0.74, ORG, { soft: true }); } b.C(0.07, 0.05, x + sx * 0.1, 0.24, 0, DARK, { seg: 10 }); b.P(0.14, 0.05, 0.12, x + sx * 0.08, 0.24, 0, MID, {}); }
      b.P(4.2, 0.619, 1.8, 3.1, 0.616, 0, WHITE, { soft: true }); b.P(4.24, 0.05, 1.84, 3.1, 0.94, 0, MID, { soft: true });
      for (const s of [-1, 1]) {
        for (const x of [3.05, 3.95, 4.7]) { b.P(0.78, 0.46, 0.02, x, 0.62, s * 0.905, CREAM, { soft: true }); b.P(0.1, 0.03, 0.03, x + 0.28, 0.62, s * 0.925, DARK, { noEdge: true }); for (const hx of [-0.3, 0.3]) b.C(0.018, 0.08, x + hx, 0.84, s * 0.915, STEEL, { axis: 'x', seg: 6, noEdge: true }); }
        for (let i = 0; i < 7; i++) b.P(0.5, 0.022, 0.03, 3.95, 0.48 + i * 0.05, s * 0.918, DARK, { rx: s * 0.5, noEdge: true });
        b.P(0.98, 0.05, 0.3, 2.1, 0.86, s * 1.02, MID, { soft: true }); b.P(0.05, 0.3, 0.3, 1.63, 0.74, s * 1.02, MID, { soft: true, rz: 0.35 }); b.P(0.05, 0.3, 0.3, 2.57, 0.74, s * 1.02, MID, { soft: true, rz: -0.35 });
        b.P(0.9, 0.42, 0.34, 0.45, 0.52, s * 0.9, s > 0 ? MID : DARK, { soft: true }); for (const x of [0.2, 0.7]) b.P(0.05, 0.45, 0.36, x, 0.52, s * 0.9, PAINT, { noEdge: true });
      }
      b.C(0.05, 0.06, 0.45, 0.75, 0.9, DARK, { seg: 10 }); rod(b, [4.9, 0.9, -0.7], [4.9, 1.5, -0.7], 0.045, STEEL); rod(b, [4.9, 1.5, -0.7], [5.05, 1.62, -0.7], 0.045, STEEL);
      rod(b, [0.9, 0.42, 0.7], [-1.1, 0.36, 0.7], 0.022, DARK, 6); rod(b, [0.9, 0.42, 0.62], [-1.1, 0.36, 0.62], 0.022, DARK, 6);
      for (const s of [-1, 1]) { stdWheel(b, 2.1, s * 1.0, 0.396); b.C(0.05, 0.3, 2.1, 0.396, s * 0.8, STEEL, { axis: 'z', seg: 10 }); }
      b.spin.forEach(w => { w[4] = 1; });
      for (const ax of [-4.24, -1.76, 4.0]) for (const s of [-1, 1]) { stdWheel(b, ax, s * 1.0, 0.11); b.P(0.05, 0.14, 0.03, ax, 0.16, s * 1.07, MID, { noEdge: true }); }

      const LX = 1.5, LZ = 1.56; const ladder = (bg, y0, y1, w, z) => { for (const s of [-1, 1]) rod(bg, [LX + s * w, y0, z], [LX + s * w, y1, z], 0.032, MID); const n = Math.round((y1 - y0) / 0.36); for (let i = 0; i < n; i++) rod(bg, [LX - w, y0 + (i + 0.5) * (y1 - y0) / n, z], [LX + w, y0 + (i + 0.5) * (y1 - y0) / n, z], 0.022, STEEL, 6); };
      ladder(b, 0.2, 2.45, 0.33, LZ); for (const y of [0.32, 0.85]) for (const s of [-1, 1]) rod(b, [LX + s * 0.33, y, LZ], [LX + s * 0.33, y, 0.9], 0.026, MID, 6);

      const yB1 = 0.405, yB2 = 1.02, X1 = -0.3, X2 = 1.25, L1 = Math.hypot(4.5, 2.817), L2 = Math.hypot(2.9, dY - yB2);
      for (const s of [-1, 1]) {
        b.P(3.3, 0.03, 0.2, -4.0, 0.312, s * 0.95, STEEL, { noEdge: true }); b.P(3.3, 0.03, 0.1, -4.0, 0.5, s * 1.03, MID, { soft: true }); b.P(3.3, 0.2, 0.03, -4.0, 0.41, s * 1.075, MID, { soft: true });
        b.P(1.6, 0.03, 0.18, 4.45, 0.97, s * 0.8, STEEL, { noEdge: true }); b.P(1.6, 0.12, 0.03, 4.45, 1.02, s * 0.9, MID, { soft: true });
        for (const [x, y, z] of [[X1, yB1, 0.95], [X2, yB2, 0.8]]) { b.P(0.3, 0.2, 0.05, x, y - 0.03, s * (z + 0.1), MID, { soft: true }); b.P(0.3, 0.2, 0.05, x, y - 0.03, s * (z - 0.1), MID, { soft: true }); }
      }
      root.add(b.build()); root.children[0].userData.wheels = b.spin;
