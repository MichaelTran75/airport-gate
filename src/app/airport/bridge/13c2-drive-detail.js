      {
        const k = duo(), q = duo(), w = duo(), { M, S } = k, TM = q.M, TS = q.S, yo = yb + hO;
        for (const s of [-1, 1]) {
          const z = s * zc, Z = (d) => z + s * d;

          M.box([0, yo - 0.014, z], [0.26, 0.028, 0.26], AC.steel); M.box([0, yo + 0.012, z], [0.18, 0.026, 0.18], AC.rubber, { ink: 'f' }); M.box([0, yb + 0.012, z], [0.27, 0.024, 0.25], AC.steel, { ink: 'f' });
          for (const [a, b] of [[-0.115, -0.115], [-0.115, 0.115], [0.115, -0.115], [0.115, 0.115]]) bolt(S, [a, yo, z + b], [0, 1, 0], 0.012, 0.012);
          for (const d of [-1, 1]) prism(M, [[d * 0.11, yb + 0.024, z - 0.01], [d * 0.135, yb + 0.024, z - 0.01], [d * 0.11, yb + 0.2, z - 0.01]], [0, 0, 0.02], AC.white, 'f');
          S.box([0.113, yb + 0.5, z], [0.012, 0.16, 0.12], AC.panel, { ink: 'f' }); for (const [a, b] of [[-0.06, -0.045], [-0.06, 0.045], [0.06, -0.045], [0.06, 0.045]]) bolt(S, [0.119, yb + 0.5 + a, z + b], [1, 0, 0], 0.007, 0.006);
          for (let i = 0; i < 9; i++) S.box([0.112, yb + 0.08 + i * 0.034, z - 0.085], [0.006, 0.004, i % 4 ? 0.02 : 0.035], AC.dark, { ink: null });

          TM.box([0.15, yTop - 0.055, z], [0.17, 0.11, 0.17], AC.panel); TM.rod([0.175, yTop - 0.11, z], [0.175, yTop - 0.33, z], 0.058, AC.white, { seg: 14, ink: 's' }); for (let i = 0; i < 7; i++) TS.loop([0.175, yTop - 0.135 - i * 0.022, z], [0.0595, 0, 0], [0, 0, 0.0595], 'r', 14); TM.rod([0.175, yTop - 0.33, z], [0.175, yTop - 0.355, z], 0.046, AC.dsteel, { seg: 14, ink: 'f' }); TS.box([0.175, yTop - 0.2, Z(0.065)], [0.06, 0.07, 0.03], AC.panel, { ink: 'f' });
          TM.box([0, yTop - 0.012, z], [0.24, 0.024, 0.24], AC.steel, { ink: 'f' }); for (const [a, b] of [[-0.1, -0.1], [-0.1, 0.1]]) bolt(TS, [a, yTop - 0.024, z + b], [0, -1, 0], 0.012, 0.012);

          for (const d of [-0.05, 0.05]) prism(TM, [[-0.1, yF - 0.02, s * 0.965 + d], [0.1, yF - 0.02, s * 0.965 + d], [0.06, yF + 0.12, s * 0.965 + d], [-0.06, yF + 0.12, s * 0.965 + d]], [0, 0, 0.014], AC.white, 'f'); TM.rod([0, yF + 0.06, s * 0.9], [0, yF + 0.06, s * 1.04], 0.024, AC.dsteel, { seg: 10, ink: 'f' });

          M.box([-0.21, yb + 0.428, Z(0.03)], [0.2, 0.014, 0.13], AC.panel, { ink: 'f' }); M.box([-0.115, yb + 0.3, Z(0.02)], [0.03, 0.18, 0.05], AC.steel, { ink: 'f' }); S.poly([[-0.2955, yb + 0.2, Z(-0.012)], [-0.2955, yb + 0.4, Z(-0.012)], [-0.2955, yb + 0.4, Z(0.072)], [-0.2955, yb + 0.2, Z(0.072)]].map(p => [p[0] - 0.004, p[1], p[2]]), 'r', true); S.box([-0.3, yb + 0.3, Z(0.06)], [0.012, 0.035, 0.01], AC.dsteel, { ink: 'r' });

          M.tube([[-0.25, yF - 0.24, s * 0.72], [-0.3, yF - 0.36, s * 0.78], [-0.34, yF - 0.75, s * 0.95], [-0.33, yb + 0.72, Z(0.0)], [-0.25, yb + 0.55, Z(0.03)], [-0.21, yb + 0.43, Z(0.03)]], 0.014, AC.black, { seg: 6 }); S.box([-0.27, yF - 0.21, s * 0.72], [0.05, 0.06, 0.05], AC.dsteel, { ink: 'r' });

          for (const f of [-1, 1]) for (let i = 0; i < 6; i++) { const z0 = s * (0.18 + i * 0.13), x = f * 0.131; prism(M, [[x, yBm - 0.066, z0], [x, yBm - 0.066, z0 + s * 0.055], [x, yBm + 0.066, z0 + s * 0.11], [x, yBm + 0.066, z0 + s * 0.055]], [f * 0.007, 0, 0], i % 2 ? AC.dark : AC.orange, null); }
          for (const y of [yBm - 0.074, yBm + 0.074]) M.box([0, y, s * (zc / 2 + 0.05)], [0.3, 0.012, zc - 0.32], AC.white, { ink: 'f' });

          M.rod([-0.255, G0 + 0.21, s * 0.13], [-0.255, G0 + 0.21, s * 0.36], 0.05, AC.dsteel, { seg: 12, ink: 'f' }); M.rod([-0.255, G0 + 0.21, s * 0.36], [-0.255, G0 + 0.21, s * 0.41], 0.036, AC.steel, { seg: 12, ink: 'f' }); M.rod([0.06, G0 + WR, s * 0.3], [0.06, G0 + WR, s * 0.355], 0.06, AC.steel, { seg: 14, ink: 'f' }); M.rod([0.06, G0 + WR, s * 0.355], [0.06, G0 + WR, s * 0.375], 0.034, AC.dsteel, { seg: 10, ink: 'f' });
          for (let i = 0; i < 6; i++) { const a = i / 6 * 2 * Math.PI; bolt(S, [0.06 + 0.048 * Math.cos(a), G0 + WR + 0.048 * Math.sin(a), s * 0.355], [0, 0, s], 0.007, 0.007); }
          for (const d of [-0.015, 0.02]) S.tube([[-0.255 + d, G0 + 0.255, s * 0.39], [-0.28 + d, G0 + 0.42, s * 0.42], [-0.2 + d, G0 + 0.55, s * 0.37], [-0.135, yBm, s * (0.3 + d)]], 0.008, AC.black, { seg: 5 });
          for (const x of [-0.24, 0.24]) M.box([x, G0 + 0.4, s * 0.345], [0.02, 0.12, 0.03], AC.white, { ink: 'f' }); S.poly([[-0.15, G0 + 0.14, s * 0.341], [-0.08, G0 + 0.4, s * 0.341], [0.2, G0 + 0.4, s * 0.341], [0.27, G0 + 0.14, s * 0.341]], 'r');

          TM.box([-0.2, yF - 0.22, s * 0.35], [0.08, 0.07, 0.12], AC.panel, { ink: 'f' }); TS.box([-0.205, yF - 0.258, s * 0.35], [0.06, 0.01, 0.1], AC.lamp, { ink: 'r' }); M.rod([0.04, yBm + 0.08, s * 0.72], [0.04, yBm + 0.13, s * 0.72], 0.03, AC.orange, { seg: 10, ink: 'f' });
        }
        TM.box([0, yF - 0.176, 0], [0.34, 0.012, 1.6], AC.white, { ink: 'f' }); for (let i = -4; i <= 4; i++) TS.box([0, yF - 0.09, i * 0.22], [0.335, 0.15, 0.012], AC.panel, { ink: 'r' });
        annulus(M, [0, 0, 0], 0.29, 0.325, G0 + 0.472, G0 + 0.486, AC.steel, { n: 28 }); for (let i = 0; i < 20; i++) { const a = i / 20 * 2 * Math.PI; bolt(S, [0.308 * Math.cos(a), G0 + 0.486, 0.308 * Math.sin(a)], [0, 1, 0], 0.008, 0.007); }
        M.box([0.06, G0 + 0.3, 0], [0.16, 0.29, 0.14], AC.white, { ink: 'f' }); M.rod([0.06, G0 + WR, -0.31], [0.06, G0 + WR, 0.31], 0.03, AC.dsteel, { seg: 10, cap: false });

        for (const [y, r] of [[G0 + 0.1, 0.02], [G0 + 0.24, 0.012]]) { const X = 0.52, Z = 0.52, e = 0.12, L = []; for (const [cx, cz, a0] of [[X - e, Z - e, 0], [-X + e, Z - e, 1], [-X + e, -Z + e, 2], [X - e, -Z + e, 3]]) for (let i = 0; i <= 4; i++) { const a = (a0 + i / 4) * Math.PI / 2; L.push([cx + e * Math.cos(a), y, cz + e * Math.sin(a)]); } L.push(L[0], L[1]); M.tube(L, r, r > 0.015 ? AC.orange : AC.steel, { seg: 7, cap: false }); if (r > 0.015) M.poly(L.map(p => [p[0], p[1] + r + 0.002, p[2]]), 's'); }
        for (const x of [-0.3, 0.3]) for (const s of [-1, 1]) { M.tube([[x, G0 + 0.44, s * 0.33], [x, G0 + 0.44, s * 0.47], [x, G0 + 0.4, s * 0.52], [x, G0 + 0.1, s * 0.52]], 0.011, AC.steel, { seg: 6 }); S.box([x, G0 + 0.44, s * 0.4], [0.05, 0.05, 0.07], AC.dsteel, { ink: 'r' }); }

        M.box([0.06, yBm + 0.074, 0], [0.13, 0.012, 0.13], AC.steel, { ink: 'f' }); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.4; S.tube([[0.06 + 0.062 * Math.cos(a), yBm + 0.08, 0.062 * Math.sin(a)], [0.06 + 0.062 * Math.cos(a), yBm + 0.175, 0.062 * Math.sin(a)], [0.06, yBm + 0.2, 0]], 0.004, AC.dsteel, { seg: 4 }); }
        M.box([0, yBm + 0.13, 0.36], [0.15, 0.12, 0.2], AC.panel); S.poly([[0.079, yBm + 0.085, 0.275], [0.079, yBm + 0.175, 0.275], [0.079, yBm + 0.175, 0.445], [0.079, yBm + 0.085, 0.445]], 'r', true); M.tube([[0.03, yBm + 0.11, -0.34], [0.1, yBm + 0.11, -0.34], [0.14, yBm + 0.11, -0.34]], [0.02, 0.022, 0.05], AC.dsteel, { seg: 10, ink: 'f' }); M.box([0.03, yBm + 0.09, -0.34], [0.05, 0.04, 0.05], AC.panel, { ink: 'f' });
        for (const d of [-0.02, 0.02]) M.tube([[-0.05 + d, yBm + 0.09, 0.45], [-0.05 + d, yBm + 0.09, zc - 0.13]], 0.01, AC.black, { seg: 5 });

        for (const s of [-1, 1]) { const Rk = WR / 0.535, zw = s * 0.2, R = (rr, a, d) => [rr * Rk * 1.004 * Math.cos(a), rr * Rk * 1.004 * Math.sin(a), zw + d * Rk]; for (let i = 0; i < 28; i++) { const a = i / 28 * 2 * Math.PI, e = 0.06; w.S.poly([R(0.44, a, -0.18), R(0.507, a, -0.115), R(0.534, a + e, -0.02)], 'f'); w.S.poly([R(0.44, a + e * 1.8, 0.18), R(0.507, a + e * 1.8, 0.115), R(0.534, a + e, 0.02)], 'f'); } for (const d of [-0.115, 0.115]) w.S.poly(Array.from({ length: 36 }, (_, i) => R(0.507, i / 36 * 2 * Math.PI, d)), 'f', true); for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8 * 2 * Math.PI; bolt(w.S, [0.088 * Math.cos(a), 0.088 * Math.sin(a), zw + s * 0.086], [0, 0, s], 0.008, 0.008); } }
        settle(k, dg, 'drive'); settle(q, dgT, 'driveTop'); settle(w, dgW, 'driveWheel');
      }

      {
        const k = duo(), { M, S } = k, zE = SZ1 + sRun, X = 0.36, yl = (z, d) => yNose(z) + d, rail = (d, r, z0 = SZ1 + 0.02, z1 = zE - 0.02) => { for (const s of [-1, 1]) M.rod([s * X, yl(z0, d), z0], [s * X, yl(z1, d), z1], r, AC.white, { seg: 6 }); };
        rail(0.26, 0.007); rail(0.13, 0.005);
        for (let i = 0; i < nS; i++) {
          const y = yS - (i + 1) * rise, z = SZ1 + (i + 0.5) * tread; M.line([-0.338, y + 0.001, z + 0.075], [0.338, y + 0.001, z + 0.075], 's'); M.line([-0.338, y - 0.022, z + 0.075], [0.338, y - 0.022, z + 0.075], 'f');
          S.box([0, y - 0.004, z + 0.068], [0.67, 0.016, 0.02], i && i < nS - 1 ? AC.paint : AC.orange, { ink: 'r' }); for (let j = 0; j < 4; j++) S.line([-0.33, y + 0.003, z - 0.055 + j * 0.03], [0.33, y + 0.003, z - 0.055 + j * 0.03], 'r'); for (let j = -5; j <= 5; j++) S.line([j * 0.06, y + 0.003, z - 0.07], [j * 0.06, y + 0.003, z + 0.056], 'r');
          for (const s of [-1, 1]) bolt(S, [s * 0.37, y - 0.02, z], [s, 0, 0], 0.008, 0.007);
        }

        for (let x = -0.42; x <= 0.43; x += 0.04) S.line([x, yS + 0.004, SZ0 + 0.02], [x, yS + 0.004, SZ1 - 0.02], 'r'); for (let z = SZ0 + 0.06; z < SZ1; z += 0.12) S.line([-0.44, yS + 0.004, z], [0.44, yS + 0.004, z], 'r');
        for (const s of [-1, 1]) {
          M.box([s * 0.446, yS + 0.04, (SZ0 + SZ1) / 2], [0.008, 0.08, SZ1 - SZ0 - 0.02], AC.white, { ink: 'f' }); for (const d of [0.17, 0.33]) M.rod([s * 0.44, yS + d, SZ0 + 0.04], [s * 0.44, yS + d, SZ1 - 0.01], 0.007, AC.white, { seg: 6 });
          M.box([s * 0.43, yS - 0.085, (SZ0 + SZ1) / 2], [0.03, 0.07, SZ1 - SZ0], AC.white, { ink: 's' }); M.rod([s * 0.43, yS - 0.1, SZ1 - 0.12], [s * 0.43, yS - 0.42, SZ0 + 0.03], 0.018, AC.white, { seg: 6 }); M.rod([s * 0.43, yS - 0.12, SZ0 + 0.03], [s * 0.43, yS - 0.46, SZ0 + 0.03], 0.018, AC.white, { seg: 6 });
          M.box([s * 0.43, yS - 0.1, SZ0 + 0.01], [0.05, 0.07, 0.09], AC.steel, { ink: 'f' }); M.rod([s * 0.43, yS - 0.44, SZ0 + 0.03], [s * 0.43, yS - 0.13, SZ0 - 0.26], 0.016, AC.white, { seg: 6 });

          for (const d of [0.49, 0.26]) M.tube([[s * 0.44, yS + d, SZ1 - 0.015], [s * X, yS + d, SZ1 + 0.01], [s * X, yl(SZ1 + 0.03, d), SZ1 + 0.03]], d > 0.4 ? 0.011 : 0.007, AC.white, { seg: 6 });
        }
        for (const z of [SZ1 - 0.02, SZ0 + 0.12]) M.box([0, yS - 0.085, z], [0.86, 0.06, 0.03], AC.white, { ink: 'f' }); M.rod([-0.43, yS - 0.44, SZ0 + 0.03], [0.43, yS - 0.44, SZ0 + 0.03], 0.014, AC.white, { seg: 6 });
        for (let i = 0; i < 6; i++) M.box([-0.42 + i * 0.168, yS + 0.006, SZ1 - 0.03], [0.084, 0.012, 0.045], i % 2 ? AC.dark : AC.orange, { ink: null });

        M.tube([[0.4, yS + 0.44, SZ1 - 0.06], [0.4, yS + 0.44, SZ1 - 0.68], [0.4, yS + 0.18, SZ1 - 0.68], [0.4, yS + 0.18, SZ1 - 0.06], [0.4, yS + 0.44, SZ1 - 0.06]], 0.009, AC.orange, { seg: 6 }); M.rod([0.4, yS + 0.31, SZ1 - 0.06], [0.4, yS + 0.31, SZ1 - 0.68], 0.006, AC.orange, { seg: 6 }); for (const d of [0.22, 0.4]) S.rod([0.4, yS + d, SZ1 - 0.06], [0.44, yS + d, SZ1 - 0.06], 0.012, AC.dsteel, { seg: 6 });

        const wz = SZ1 + 24.1 * tread, wy = G0 + 0.062;
        for (const s of [-1, 1]) { M.rod([s * 0.385, wy, wz], [s * 0.435, wy, wz], 0.06, AC.rubber, { seg: 16, ink: 'f' }); M.rod([s * 0.38, wy, wz], [s * 0.44, wy, wz], 0.026, AC.steel, { seg: 10, ink: 'r' }); prism(M, [[s * 0.373, wy + 0.17, wz - 0.13], [s * 0.373, wy + 0.1, wz + 0.05], [s * 0.373, wy - 0.02, wz + 0.02], [s * 0.373, wy - 0.02, wz - 0.03]], [s * 0.01, 0, 0], AC.steel, 'f');
          const z1 = zE - 0.02, yh = yl(z1, 0.49); M.tube([[s * X, yh + 0.012, z1 - 0.02], [s * X, yh - 0.01, z1 + 0.05], [s * X, yh - 0.06, z1 + 0.07], [s * X, yl(z1, 0.26), z1 + 0.03], [s * X, yl(z1, 0.26), z1]], 0.011, AC.white, { seg: 6 }); }
        M.rod([-0.43, wy, wz], [0.43, wy, wz], 0.013, AC.dsteel, { seg: 8, cap: false });
        for (const i of [6, 12, 18]) { const z = SZ1 + i * tread; M.rod([-0.34, yl(z, -0.075), z], [0.34, yl(z, -0.075), z], 0.012, AC.steel, { seg: 6 }); }
        settle(k, sg, 'stairs');
      }
