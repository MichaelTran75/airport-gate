      {
        const V = (P) => P.map(p => new THREE.Vector2(p[0], p[1])), s = new THREE.Shape(V([[X0, Z0], [X1, Z0], [X1, Z1], [X0, Z1]]));
        for (const [a, b, c, d] of OPEN) s.holes.push(new THREE.Path(V([[a, c], [a, d], [b, d], [b, c]])));
        fb.add(new THREE.ExtrudeGeometry(s, { depth: FL - FB, bevelEnabled: false }).rotateX(Math.PI / 2).translate(0, FL, 0), WHITE, {});
      }

      const NMOD = 54, zMod = (i) => Z0 + 0.15 + i * (LZ - 0.3) / NMOD, HEAD = EB + 0.06;

      const PZ0 = R0.z - 0.93, PZ1 = R0.z + 0.93, PY = 4.2;
      const facade = (x, ys, port) => {
        const yT = yU(x) - HEAD, za = Z0 + 0.15, zb = Z1 - 0.15;
        if (port) { glassBox(0.05, PY - FL, PZ0 - za, x, (FL + PY) / 2, (za + PZ0) / 2); glassBox(0.05, PY - FL, zb - PZ1, x, (FL + PY) / 2, (PZ1 + zb) / 2); glassBox(0.05, yT - PY, zb - za, x, (PY + yT) / 2, ZM); }
        else glassBox(0.05, yT - FL, zb - za, x, (FL + yT) / 2, ZM);
        for (let i = 0; i <= NMOD; i++) { const big = i % 6 === 0, y0 = port && zMod(i) > PZ0 && zMod(i) < PZ1 ? PY : FL; tb.P(big ? 0.26 : 0.09, yT - y0, big ? 0.2 : 0.07, x, (y0 + yT) / 2, zMod(i), WHITE, { soft: !big }); }
        for (const y of ys) for (const [a, b] of port && y < PY ? [[za, PZ0], [PZ1, zb]] : [[za, zb]]) tb.P(0.16, 0.09, b - a, x, y, (a + b) / 2, WHITE, { soft: true });
        tb.P(0.22, 0.09, zb - za, x, yT, ZM, WHITE, { soft: true });
        for (let k = 0; k < 9; k++) sb.P(0.12, EB, LZ / 9 - 0.2, x, yU(x) - EB / 2, (ZG[k] + ZG[k + 1]) / 2, STEEL, { soft: true });
      };
      facade(X0, [FL + 0.08, 3.8, 5.25, 6.7, 8.15], true);
      facade(X1, [FL + 0.08, 3.8, 5.25, 6.7], false);
      for (const z of [PZ0, PZ1]) tb.P(0.2, PY - FL, 0.09, X0, (FL + PY) / 2, z, WHITE, {});
      tb.P(0.2, 0.1, zMod(21) - zMod(19), X0, PY + 0.05, (zMod(19) + zMod(21)) / 2, WHITE, {});

      for (const y0 of [5.25, 8.15]) {
        for (let k = 0; k < 3; k++) tb.P(0.6, 0.035, LZ - 0.3, X0 - 0.5, y0 - 0.1 - k * 0.17, ZM, WHITE, { soft: true, rz: 0.3 });
        for (let i = 0; i <= NMOD; i += 6) tb.P(0.7, 0.05, 0.05, X0 - 0.48, y0 - 0.565, zMod(i), WHITE, { soft: true });
      }

      const BX0 = 58.24, BX1 = 61.76, BY = 5.74;
      for (const z of [Z0 + 0.05, Z1 - 0.05]) {
        const S = z > 0, s = new THREE.Shape(); s.moveTo(X0, FL);
        if (S) { s.lineTo(BX0, FL); s.lineTo(BX0, BY); s.lineTo(BX1, BY); s.lineTo(BX1, FL); }
        s.lineTo(X1, FL);
        for (let i = 0; i <= 24; i++) { const x = X1 - (X1 - X0) * i / 24; s.lineTo(x, yU(x)); }
        glass(new THREE.ShapeGeometry(s).translate(0, 0, z));
        for (let k = 1; X0 + 1.475 * k < X1 - 1; k++) {
          const x = X0 + 1.475 * k, main = k % 2 === 0, y0 = S && x > BX0 && x < BX1 ? BY : FL;
          tb.P(main ? 0.12 : 0.05, yU(x) - y0, main ? 0.14 : 0.06, x, (y0 + yU(x)) / 2, z, WHITE, { soft: true });
        }
        for (const [y, h, d] of [[4.65, 0.14, 0.18], [3.48, 0.05, 0.06], [5.9, 0.05, 0.06], [7.1, 0.05, 0.06], [8.3, 0.05, 0.06], [9.4, 0.05, 0.06]]) {
          let xa = X0, xb = X1; while (yU(xa) < y + 0.05) xa += 0.05; while (yU(xb) < y + 0.05) xb -= 0.05;
          for (const [a, b] of S && y < BY ? [[xa, BX0], [BX1, xb]] : [[xa, xb]]) tb.P(b - a, h, d, (a + b) / 2, y, z, WHITE, { soft: true });
        }
        if (S) { for (const x of [BX0, BX1]) tb.P(0.1, BY - FL, 0.2, x, (FL + BY) / 2, z, WHITE, {}); tb.P(BX1 - BX0 + 0.1, 0.1, 0.2, (BX0 + BX1) / 2, BY + 0.05, z, WHITE, {}); }
      }
