    function pushTugBody(b) {
      for (const s of [-1, 1]) {
        b.P(2.8, 0.75, 0.75, -0.1, 0.65, s * 1.42, MID, {}); b.P(0.9, 0.35, 0.18, -0.95, 0.45, s * 0.98, DARK, { soft: true });

        gPin(b, twV([-0.35, 0.78, s * 1.0]), _gX, 0.055, 0.7, DARK, 12, NE); gPin(b, twV([-0.82, 0.78, s * 1.0]), _gX, 0.03, 0.4, TW.STEEL, 10, NE); b.C(0.07, 0.3, -1.25, 0.45, s * 0.86, TW.STEEL, { seg: 12, noEdge: true }); for (const y of [0.32, 0.58]) b.C(0.085, 0.03, -1.25, y, s * 0.86, DARK, { seg: 12, noEdge: true });
        gHose(b, [[0.0, 0.8, s * 1.02], [0.3, 0.92, s * 1.04], [0.7, 0.85, s * 1.02], [1.1, 0.95, s * 1.0]].map(twV), 0.022, DARK);
        twHaz(b, 'x', -1.45, 1.25, 0.94, s * 1.802, 0.14); b.P(5.0, 0.12, 0.012, 3.9, 0.95, s * 1.806, PAINT, NE);
        twArch(b, 0.2, 0.55, 1.8, s, 0.62, 0.36, MID, 0.3); twArch(b, 5.4, 0.55, 1.8, s, 0.62, 0.36, MID, 0.3);

        for (const x of [1.95, 2.95, 3.95]) { const o = s * 1.806; twPath(b, [[x - 0.44, 0.4, o], [x + 0.44, 0.4, o], [x + 0.44, 0.86, o], [x - 0.44, 0.86, o], [x - 0.44, 0.4, o]], 0.009, PAINT, 4); for (let i = 0; i < 6; i++) b.P(0.6, 0.022, 0.03, x, 0.48 + i * 0.055, s * 1.81, DARK, { rx: s * 0.5, noEdge: true }); b.P(0.08, 0.03, 0.03, x + 0.36, 0.63, s * 1.815, TW.STEEL, NE); }
        for (const x of [1.45, 4.55, 6.35]) b.P(0.1, 0.05, 0.02, x, 1.08, s * 1.81, TW.ORG, NE);

        b.P(0.05, 0.24, 0.62, 6.51, 0.82, s * 1.3, DARK, NE); for (const z of [1.14, 1.36]) { b.C(0.09, 0.04, 6.535, 0.82, s * z, TW.STEEL, { axis: 'x', seg: 16, noEdge: true }); b.C(0.072, 0.05, 6.54, 0.82, s * z, WHITE, { axis: 'x', seg: 16, noEdge: true }); } b.P(0.05, 0.16, 0.1, 6.53, 0.82, s * 1.54, TW.ORG, NE);
        b.P(0.04, 0.12, 0.3, -1.51, 0.82, s * 1.42, TW.RED, NE); twHaz(b, 'z', s * 1.1, s * 1.76, 0.5, -1.507, 0.12);
        b.P(0.24, 0.07, 0.36, 6.5, 0.36, s * 1.5, DARK, { soft: true });
      }
      b.P(5.2, 0.9, 3.6, 3.9, 0.75, 0, MID, {}); b.P(5.0, 0.12, 3.4, 3.9, 1.26, 0, CREAM, { soft: true }); b.P(1.6, 0.08, 2.1, -0.1, 0.12, 0, DARK, { soft: true }); b.P(0.25, 0.7, 2.1, 1.25, 0.6, 0, DARK, {});
      for (let i = 0; i < 7; i++) b.P(1.5, 0.015, 0.03, -0.1, 0.168, -0.9 + i * 0.3, TW.STEEL, NE); b.P(0.5, 0.05, 2.0, -1.12, 0.09, 0, TW.STEEL, { rz: 0.12, soft: true }); for (const z of [-0.6, 0.6]) { b.C(0.05, 0.3, 1.05, 0.62, z, TW.STEEL, { axis: 'x', seg: 10, noEdge: true }); b.C(0.13, 0.05, 0.9, 0.62, z, DARK, { axis: 'x', seg: 16, noEdge: true }); }

      for (const x of [2.15, 3.15]) { b.C(0.36, 0.03, x, 1.335, 0.85, DARK, { seg: 28, noEdge: true }); for (const r of [0.1, 0.2, 0.3, 0.37]) { const t = new THREE.TorusGeometry(r, 0.011, 5, 28); t.rotateX(Math.PI / 2); t.translate(x, 1.36, 0.85); b.add(t, TW.STEEL, NE); } for (let i = 0; i < 4; i++) b.P(0.72, 0.012, 0.02, x, 1.362, 0.85, TW.STEEL, { ry: i * Math.PI / 4, noEdge: true }); }
      for (let i = 0; i < 12; i++) b.P(0.05, 0.03, 1.1, 1.75 + i * 0.13, 1.335, -0.75, DARK, NE); for (const x of [4.35, 5.25]) { twPath(b, [[x - 0.38, 1.326, 0.35], [x + 0.38, 1.326, 0.35], [x + 0.38, 1.326, 1.4], [x - 0.38, 1.326, 1.4], [x - 0.38, 1.326, 0.35]], 0.01, PAINT, 4); twPath(b, [[x - 0.1, 1.32, 1.28], [x - 0.1, 1.38, 1.28], [x + 0.1, 1.38, 1.28], [x + 0.1, 1.32, 1.28]], 0.012, TW.STEEL); }
      twPath(b, [[3.75, 1.3, 1.45], [3.75, 1.95, 1.45], [3.66, 2.06, 1.45]], 0.06, DARK, 12); b.C(0.085, 0.4, 3.75, 1.62, 1.45, TW.STEEL, { seg: 14, noEdge: true }); for (const [x, z] of [[1.6, 1.5], [1.6, -1.5], [6.2, 1.5]]) { const t = new THREE.TorusGeometry(0.07, 0.016, 6, 14); t.translate(x, 1.38, z); b.add(t, TW.STEEL, NE); }

      for (const [a, c] of [[[3.9, 1.32, 1.6], [6.3, 1.32, 1.6]]]) for (const y of [0.35, 0.7]) twRod(b, [a[0], 1.32 + y, a[2]], [c[0], 1.32 + y, c[2]], 0.02, TW.ORG); for (const x of [3.9, 5.1, 6.3]) twRod(b, [x, 1.32, 1.6], [x, 2.02, 1.6], 0.02, TW.ORG);

      b.P(1.7, 1.15, 1.6, 4.9, 1.85, -0.9, CREAM, {}); b.P(1.78, 0.1, 1.68, 4.9, 2.47, -0.9, WHITE, { soft: true }); b.P(1.8, 0.02, 1.7, 4.9, 2.415, -0.9, DARK, NE);
      const win4 = (ax, o, a0, a1, y0, y1) => { const m = (a0 + a1) / 2, w = a1 - a0, p = (a, y) => ax === 'x' ? [o, y, a] : [a, y, o]; ax === 'x' ? b.P(0.03, y1 - y0, w, o, (y0 + y1) / 2, m, GLASS, NE) : b.P(w, y1 - y0, 0.03, m, (y0 + y1) / 2, o, GLASS, NE); const k = Math.sign(o - (ax === 'x' ? 4.9 : -0.9)) * 0.016; const q = (a, y) => { const v = p(a, y); v[ax === 'x' ? 0 : 2] += k; return v; }; twPath(b, [q(a0, y0), q(a1, y0), q(a1, y1), q(a0, y1), q(a0, y0)], 0.016, DARK, 5); };
      win4('x', 5.76, -1.6, -0.2, 1.62, 2.34); win4('x', 4.04, -1.55, -0.25, 1.62, 2.34); for (const z of [-1.71, -0.09]) { win4('z', z, 4.2, 4.86, 1.62, 2.34); win4('z', z, 4.98, 5.62, 1.62, 2.34); }
      for (const y of [1.45, 2.3]) b.C(0.02, 0.1, 4.92, y, -1.72, TW.STEEL, { seg: 6, noEdge: true }); b.P(0.14, 0.035, 0.035, 5.52, 1.52, -1.725, DARK, NE); twPath(b, [[5.72, 1.4, -1.72], [5.72, 1.42, -1.8], [5.72, 2.2, -1.8], [5.72, 2.22, -1.72]], 0.018, TW.ORG);
      for (const z of [-1.15, -0.45]) { twRod(b, [5.8, 1.64, z], [5.8, 2.02, z - 0.2], 0.011, DARK); twRod(b, [5.805, 1.82, z - 0.3], [5.805, 2.26, z - 0.12], 0.013, DARK); }
      for (const z of [-1.95, 0.15]) { twRod(b, [5.7, 2.36, z < -1 ? -1.72 : -0.08], [5.86, 2.3, z], 0.013, DARK); b.P(0.05, 0.34, 0.2, 5.87, 2.1, z, DARK, { soft: true }); }
      b.P(0.8, 0.14, 0.9, 4.62, 2.59, -0.9, WHITE, { soft: true }); for (let i = 0; i < 6; i++) b.P(0.6, 0.012, 0.04, 4.62, 2.666, -1.2 + i * 0.12, DARK, NE); for (const z of [-1.55, -0.25]) { b.P(0.1, 0.11, 0.22, 5.72, 2.58, z, DARK, NE); b.P(0.012, 0.08, 0.18, 5.776, 2.58, z, WHITE, NE); b.P(0.1, 0.11, 0.22, 4.08, 2.58, z, DARK, NE); b.P(0.012, 0.08, 0.18, 4.024, 2.58, z, WHITE, NE); }
      b.C(0.13, 0.05, 5.3, 2.545, -0.9, DARK, { seg: 16, noEdge: true }); b.C(0.09, 0.16, 5.3, 2.65, -0.9, ORANGE_GLOW, { seg: 16, noEdge: true }); b.C(0.1, 0.02, 5.3, 2.74, -0.9, DARK, { seg: 16, noEdge: true });

      for (const x of [4.7, 5.2]) twRod(b, [x, 0.25, -1.9], [x, 1.3, -1.84], 0.018, TW.STEEL); for (const y of [0.3, 0.62, 0.94]) b.P(0.5, 0.03, 0.14, 4.95, y, -1.88, TW.STEEL, NE);
      b.P(0.04, 0.34, 1.5, 6.51, 0.8, 0, DARK, NE); for (let i = 0; i < 8; i++) b.P(0.03, 0.02, 1.46, 6.535, 0.67 + i * 0.038, 0, TW.STEEL, NE); twHaz(b, 'z', -1.7, 1.7, 0.48, 6.507, 0.14); b.P(0.34, 0.1, 0.4, 6.6, 0.42, 0, PAINT, { soft: true }); b.C(0.035, 0.3, 6.68, 0.46, 0, TW.STEEL, { seg: 10, noEdge: true });
      b.C(0.09, 0.42, 3.85, 1.55, -1.45, 0x8a0303, { seg: 14, noEdge: true }); b.C(0.04, 0.08, 3.85, 1.8, -1.45, DARK, { seg: 8, noEdge: true });
      b.spin = []; for (const [x, s] of [[0.2, -1], [0.2, 1], [5.4, -1], [5.4, 1]]) stdWheel(b, x, s * 1.92, 0.55, s); b.spin.forEach(w => { w[4] = w[0] > 3; });
    }
