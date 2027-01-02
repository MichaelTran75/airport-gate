    function tug() {
      const b = Bag(); b.spin = [];
      const hull = (V, color) => {
        const c = [0, 1, 2].map(k => V.reduce((s, v) => s + v[k], 0) / 8), T = [];
        for (const q of [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]]) {
          const [A, B, C, D] = q.map(i => twV(V[i])), n = B.clone().sub(A).cross(C.clone().sub(A)), f = A.clone().add(B).add(C).add(D).multiplyScalar(0.25).sub(twV(c));
          for (const p of (n.dot(f) > 0 ? [A, B, C, A, C, D] : [A, D, C, A, C, B])) T.push(p.x, p.y, p.z);
        }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(T, 3)); g.computeVertexNormals(); b.add(g, color, { thresh: 10 });
      };
      const loftX = (x0, b0, t0, w0, x1, b1, t1, w1, col) => hull([[x0, b0, -w0], [x0, b0, w0], [x0, t0, w0], [x0, t0, -w0], [x1, b1, -w1], [x1, b1, w1], [x1, t1, w1], [x1, t1, -w1]], col);
      loftX(-1.75, 0.3, 0.86, 0.78, 1.5, 0.3, 0.82, 0.78, WHITE);
      loftX(-0.05, 0.82, 1.34, 0.8, 0.95, 0.82, 1.24, 0.78, WHITE); loftX(0.95, 0.82, 1.24, 0.78, 1.56, 0.8, 1.02, 0.68, WHITE);
      hull([[-1.7, 0.86, -0.84], [0.1, 0.86, -0.84], [0.1, 0.86, 0.84], [-1.7, 0.86, 0.84], [-1.66, 2.32, -0.7], [-0.48, 2.32, -0.7], [-0.48, 2.32, 0.7], [-1.66, 2.32, 0.7]], WHITE);
      const cz = (y) => 0.84 - 0.14 * (y - 0.86) / 1.46, fx = (y) => 0.1 - 0.58 * (y - 0.86) / 1.46;

      b.P(0.06, 1.2, 1.24, -0.155, 1.6, 0, GLASS, { rz: 0.378, noEdge: true }); b.P(0.06, 0.75, 1.15, -1.71, 1.8, 0, GLASS, NE);
      const loop = (P, r, c) => twPath(b, [...P, P[0]], r, c);
      loop([[1.03, -0.64], [1.03, 0.64], [2.16, 0.6], [2.16, -0.6]].map(([y, z]) => [fx(y) + 0.035, y, z]), 0.018, DARK);
      loop([[1.43, -0.58], [1.43, 0.58], [2.17, 0.58], [2.17, -0.58]].map(([y, z]) => [-1.745, y, z]), 0.014, DARK);
      for (const s of [-1, 1]) {
        const at = (x, y, o = 0) => [x, y, s * (cz(y) + o)];
        for (const [xa, xb] of [[-1.55, -1.02], [-0.95, -0.42]]) { b.P(xb - xa, 0.78, 0.05, (xa + xb) / 2, 1.72, s * (cz(1.72) - 0.012), GLASS, { rx: -s * 0.096, noEdge: true }); loop([at(xa, 1.33, 0.012), at(xb, 1.33, 0.012), at(xb, 2.11, 0.012), at(xa, 2.11, 0.012)], 0.013, DARK); }
        twPath(b, [at(-0.36, 0.95, 0.004), at(-0.36, 2.24, 0.004), at(-0.985, 2.24, 0.004), at(-0.985, 0.95, 0.004), at(-0.36, 0.95, 0.004)], 0.007, PAINT, 4);
        b.P(0.13, 0.035, 0.03, -0.88, 1.22, s * (cz(1.22) + 0.02), DARK, NE); for (const y of [1.08, 1.24, 2.18]) b.C(0.016, 0.08, -0.35, y, s * (cz(y) + 0.012), TW.STEEL, { seg: 6, noEdge: true });
        twPath(b, [at(-0.27, 1.05, 0), at(-0.27, 1.1, 0.07), at(-0.3, 1.62, 0.07), at(-0.3, 1.67, 0)], 0.016, TW.ORG, 7);

        for (const x of [-0.24, 0.14]) twRod(b, [x, 0.8, s * 0.8], [x, 0.2, s * 0.9], 0.014, DARK); for (const [y, z] of [[0.22, 0.9], [0.46, 0.87]]) { b.P(0.42, 0.028, 0.17, -0.05, y, s * z, TW.STEEL, { soft: true }); for (let i = 0; i < 5; i++) b.P(0.018, 0.012, 0.15, -0.2 + i * 0.075, y + 0.018, s * z, DARK, NE); }

        twPath(b, [at(-0.32, 2.12), [-0.24, 2.12, s * 0.93], [-0.24, 1.72, s * 0.95], at(-0.24, 1.72)], 0.012, DARK); b.P(0.05, 0.3, 0.17, -0.23, 1.93, s * 0.97, DARK, { soft: true }); b.P(0.008, 0.26, 0.14, -0.26, 1.93, s * 0.97, TW.STEEL, NE);

        b.P(0.62, 0.25, 0.012, 0.44, 1.07, s * 0.797, DARK, NE); for (let i = 0; i < 7; i++) b.P(0.6, 0.018, 0.03, 0.44, 0.97 + i * 0.034, s * 0.806, WHITE, { rx: s * 0.5, noEdge: true });
        for (const x of [0.03, 0.86]) { b.P(0.035, 0.12, 0.02, x, 0.9, s * 0.8, DARK, NE); b.P(0.055, 0.03, 0.03, x, 0.96, s * 0.8, TW.STEEL, NE); }
        b.P(0.1, 0.03, 0.06, -0.02, 1.35, s * 0.5, DARK, NE); b.C(0.055, 0.03, 0.62, 0.72, s * 0.79, s > 0 ? TW.RED : DARK, { axis: 'z', seg: 12, noEdge: true });

        b.P(0.07, 0.17, 0.42, 1.585, 0.76, s * 0.5, DARK, { soft: true }); b.C(0.066, 0.03, 1.625, 0.765, s * 0.42, TW.STEEL, { axis: 'x', seg: 16, noEdge: true }); b.C(0.052, 0.04, 1.63, 0.765, s * 0.42, WHITE, { axis: 'x', seg: 16, noEdge: true }); b.P(0.03, 0.1, 0.1, 1.62, 0.765, s * 0.62, TW.ORG, NE);

        b.P(0.04, 0.12, 0.34, -1.99, 0.9, s * 0.48, DARK, NE); for (const [z, c] of [[0.6, TW.ORG], [0.49, TW.RED], [0.38, WHITE]]) b.P(0.03, 0.085, 0.09, -2.005, 0.9, s * z, c, NE); b.P(0.02, 0.05, 0.16, -1.99, 0.5, s * 0.55, TW.RED, NE);
        b.P(0.02, 0.3, 0.24, -1.52, 0.3, s * 0.93, DARK, { soft: true }); b.P(0.03, 0.03, 0.24, -1.515, 0.46, s * 0.93, TW.STEEL, NE);

        for (const [x, d] of [[-0.42, 1], [-1.72, -1]]) { b.P(0.09, 0.1, 0.2, x, 2.52, s * 0.5, DARK, { soft: true }); b.P(0.012, 0.07, 0.16, x + d * 0.05, 2.52, s * 0.5, WHITE, NE); }
        for (const x of [0.9, -1.0]) { for (let i = 0; i < 3; i++) b.P(0.62 - i * 0.16, 0.018, 0.06, x, 0.335 - i * 0.02, s * 0.62, TW.STEEL, NE); twArch(b, x, 0.42, 0.785, s, 0.5, 0.29, WHITE, 0.3); }
        twHaz(b, 'z', s * 0.45, s * 0.8, 0.52, 1.665, 0.2);
      }

      for (const z of [-0.12, 0.5]) { const A = [fx(1.02) + 0.05, 1.02, z], B = [fx(1.55) + 0.055, 1.55, z - 0.24], u = 0.24; twRod(b, A, B, 0.01, DARK); twRod(b, [fx(1.3) + 0.055, 1.3, z - 0.24 - u * 0.35], [fx(1.86) + 0.055, 1.86, z - 0.24 + u * 0.2], 0.012, DARK); b.C(0.025, 0.04, A[0], A[1], z, DARK, { axis: 'x', seg: 8, noEdge: true }); }
      b.P(1.34, 0.12, 1.52, -1.07, 2.4, 0, WHITE, { soft: true }); b.P(1.38, 0.025, 1.56, -1.07, 2.35, 0, DARK, NE); b.P(0.5, 0.1, 0.62, -1.22, 2.5, 0, WHITE, { soft: true }); for (let i = 0; i < 6; i++) b.P(0.36, 0.012, 0.03, -1.22, 2.555, -0.2 + i * 0.08, DARK, NE);
      b.C(0.12, 0.05, -0.75, 2.485, 0, DARK, { seg: 14, noEdge: true }); b.C(0.08, 0.17, -0.75, 2.59, 0, ORANGE_GLOW, { seg: 14, noEdge: true }); b.C(0.085, 0.02, -0.75, 2.685, 0, DARK, { seg: 14, noEdge: true });
      for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2, x = -0.75 + 0.115 * Math.cos(a), z = 0.115 * Math.sin(a); twRod(b, [x, 2.5, z], [x, 2.72, z], 0.007, TW.STEEL, 5); } { const t = new THREE.TorusGeometry(0.115, 0.007, 5, 18); t.rotateX(Math.PI / 2); t.translate(-0.75, 2.72, 0); b.add(t, TW.STEEL, NE); }

      b.P(0.04, 0.2, 0.96, 1.58, 0.945, 0, DARK, NE); for (let i = 0; i < 6; i++) b.P(0.03, 0.014, 0.92, 1.605, 0.862 + i * 0.033, 0, TW.STEEL, NE);
      b.P(0.12, 0.3, 1.62, 1.6, 0.52, 0, MID, { soft: true }); b.P(0.05, 0.07, 1.64, 1.675, 0.4, 0, DARK, { soft: true }); b.P(0.012, 0.11, 0.36, 1.668, 0.56, 0, WHITE, NE); for (let i = 0; i < 4; i++) b.P(0.014, 0.055, 0.03, 1.672, 0.56, -0.11 + i * 0.073, DARK, NE);
      b.P(1.0, 0.012, 0.02, 0.45, 1.296, 0, PAINT, { rz: -0.1, noEdge: true });
      const hitch = (x, d) => { for (const y of [0.39, 0.51]) b.P(0.26, 0.035, 0.24, x, y, 0, PAINT, { soft: true }); b.P(0.06, 0.2, 0.34, x - d * 0.13, 0.45, 0, DARK, { soft: true }); b.C(0.028, 0.3, x + d * 0.05, 0.47, 0, TW.STEEL, { seg: 10, noEdge: true }); const t = new THREE.TorusGeometry(0.045, 0.01, 5, 12); t.translate(x + d * 0.05, 0.66, 0); b.add(t, TW.STEEL, NE); };
      hitch(1.78, 1); hitch(-1.92, -1);

      twPath(b, [[0.16, 1.28, -0.68], [0.16, 2.28, -0.68], [0.08, 2.4, -0.68]], 0.034, DARK, 10); b.C(0.058, 0.62, 0.16, 1.72, -0.68, TW.STEEL, { seg: 14, noEdge: true }); for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) b.P(0.012, 0.05, 0.02, 0.16 + 0.056 * Math.cos(i * 1.047), 1.49 + j * 0.115, -0.68 + 0.056 * Math.sin(i * 1.047), DARK, { ry: -i * 1.047, noEdge: true });
      b.P(0.36, 0.66, 1.36, -1.8, 0.72, 0, WHITE, { soft: true }); for (const z of [-0.23, 0, 0.23]) b.P(0.012, 0.3, 0.012, -1.985, 0.73, z, PAINT, NE); twHaz(b, 'z', -0.66, 0.66, 0.99, -1.985, 0.06);
      for (const z of [-0.5, 0.5]) twPath(b, [[-1.86, 1.05, z - 0.06], [-1.86, 1.12, z - 0.04], [-1.86, 1.12, z + 0.04], [-1.86, 1.05, z + 0.06]], 0.012, TW.STEEL);
      b.C(0.062, 0.3, -1.81, 1.23, 0.3, 0x8a0303, { seg: 14, noEdge: true }); b.C(0.03, 0.07, -1.81, 1.41, 0.3, DARK, { seg: 8, noEdge: true }); b.P(0.13, 0.02, 0.14, -1.81, 1.28, 0.3, TW.STEEL, NE);
      for (const [z, c] of [[-0.2, TW.RED], [-0.3, TW.ORG]]) { b.C(0.03, 0.05, -2.0, 0.6, z, c, { axis: 'x', seg: 10, noEdge: true }); gHose(b, [[-2.02, 0.6, z], [-2.08, 0.5, z], [-2.03, 0.42, z + 0.05], [-1.96, 0.4, z + 0.08]].map(twV), 0.012, DARK); }

      for (const x of [0.9, -1.0]) { b.C(0.05, 1.7, x, 0.42, 0, DARK, { axis: 'z', seg: 10, noEdge: true }); b.C(0.12, 0.18, x, 0.38, 0, DARK, { axis: 'z', seg: 14, noEdge: true }); }
      for (const wx of [0.9, -1.0]) for (const s of [-1, 1]) stdWheel(b, wx, s * 0.95, 0.42);
      b.spin.forEach(w => { w[4] = w[0] > 0; });
      const g = new THREE.Group(), body = b.build(); g.add(body);
      const q = Bag(); q.C(0.008, 0.95, 0, 0.475, 0, DARK, { seg: 5, r2: 0.004, noEdge: true }); q.C(0.02, 0.08, 0, 0.04, 0, DARK, { seg: 8, noEdge: true }); const ant = q.build(); ant.position.set(-1.6, 2.46, -0.62); g.add(ant);
      g.userData.ant = ant; g.userData.brake = [[-2.05, 0.9, -0.49], [-2.05, 0.9, 0.49]]; g.userData.turn = [[1.68, 0.765, 0.62], [-2.05, 0.9, 0.6]]; return g;
    }
