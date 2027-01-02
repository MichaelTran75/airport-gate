      {
        const F1 = tKit(), F2 = tKit(), FG = tKit(), C = Object.assign({}, AP.COL, { steel: 0xafb4b8 }), za = Z0 + 0.15, zb = Z1 - 0.15, UZ = [0, 0, 1], UY = [0, 1, 0], UX = [1, 0, 0];
        for (const [x, s, ys, port] of [[X0, -1, [FL + 0.08, 3.8, 5.25, 6.7, 8.15], true], [X1, 1, [FL + 0.08, 3.8, 5.25, 6.7], false]]) {
          const yT = yU(x) - HEAD, inPort = (z) => port && z > PZ0 && z < PZ1;

          for (let i = 0; i <= NMOD; i++) {
            const z = zMod(i), big = i % 6 === 0, x0 = big ? 0.13 : 0.045, x1 = big ? 0.16 : 0.1, y0 = inPort(z) ? PY + 0.1 : FL + 0.125;
            (big ? FG : F1).box([x + s * (x0 + x1) / 2, (y0 + yT - 0.045) / 2, z], [x1 - x0, yT - 0.045 - y0, big ? 0.11 : 0.045], big ? C.steel : C.white, { ink: 'f' });
          }
          for (const y of ys) for (let i = 0; i < NMOD; i++) {
            let a = zMod(i) + (i % 6 ? 0.026 : 0), b = zMod(i + 1) - ((i + 1) % 6 ? 0.026 : 0);
            if (port && y < PY) { if (a < PZ1 && b > PZ0) { if (a < PZ0 && b > PZ0) b = PZ0 - 0.046; else if (b > PZ1) a = PZ1 + 0.046; else continue; } }
            if (b - a < 0.05) continue;
            (y > 8 ? FG : F1).box([x + s * 0.087, y, (a + b) / 2], [0.014, 0.06, b - a], y > 8 ? C.steel : C.white, { ink: 'f' });
          }

          for (let i = 1; i < NMOD; i++) if (i % 6) for (const y of ys.slice(1)) { if (inPort(zMod(i)) && y < PY + 0.2) continue;
            const c = [x + s * 0.106, y, zMod(i)]; F2.box(c, [0.012, 0.03, 0.15], C.steel, { ink: 'r' }); F2.box(c, [0.0125, 0.15, 0.03], C.steel, { ink: 'r' }); bolt(F2, [c[0] + s * 0.006, y, zMod(i)], UZ, UY, [s, 0, 0], 0.013); }
          const Y = ys.concat(yT);
          for (let i = 0; i < NMOD; i++) for (let j = 0; j < Y.length - 1; j++) {
            const a = zMod(i) + (i % 6 ? 0.055 : 0.12), b = zMod(i + 1) - ((i + 1) % 6 ? 0.055 : 0.12), xg = x + s * 0.028; if (port && Y[j] < PY && b > PZ0 && a < PZ1) continue;
            F2.poly([[xg, Y[j] + 0.065, a], [xg, Y[j] + 0.065, b], [xg, Y[j + 1] - 0.065, b], [xg, Y[j + 1] - 0.065, a]], 'r', true);
          }

          const gaps = [[zb, zb]].concat(port ? [[PZ0 - 0.05, PZ1 + 0.05]] : [], port ? ZG.filter(z => Math.abs(z - R0.z) > 3).map(z => [z - 0.2, z + 0.2]) : []).sort((p, q) => p[0] - q[0]);
          let z0 = za;
          for (const [g0, g1] of gaps) {
            if (g0 - z0 > 0.1) prism(F1, [[0.03, 0.055], [0.19, 0.02], [0.19, -0.05], [0.178, -0.05], [0.178, 0.005], [0.03, 0.005]], (p, w) => [x + s * p[0], FL + p[1], w], z0, g0, C.wall, 'f');
            z0 = Math.max(z0, g1);
          }

          for (let i = 0; i < NMOD; i++) { const z = (zMod(i) + zMod(i + 1)) / 2; if (port && z > PZ0 - 0.5 && z < PZ1 + 0.5) continue; F1.line([x + s * 0.004, FB + 0.01, zMod(i)], [x + s * 0.004, FL - 0.06, zMod(i)], 'f'); }
          F1.box([x + s * 0.02, FB + 0.02, (za + (port ? PZ0 - 0.1 : zb)) / 2], [0.04, 0.03, (port ? PZ0 - 0.1 : zb) - za], C.wall, { ink: 'f' });
          if (port) F1.box([x + s * 0.02, FB + 0.02, (zb + PZ1 + 0.1) / 2], [0.04, 0.03, zb - PZ1 - 0.1], C.wall, { ink: 'f' });

          FG.box([x, yT + 0.052, ZM], [0.13, 0.014, zb - za], C.steel, { ink: 0 });
          for (let k = 0; k < 9; k++) { const a = ZG[k] + 0.1, b = ZG[k + 1] - 0.1; prism(FG, [[0.062, 0.3], [0.075, 0.3], [0.135, 0.02], [0.135, -0.03], [0.122, -0.03], [0.122, 0.015]], (p, w) => [x + s * p[0], yU(x) - EB + p[1] * 0.96, w], a, b, C.steel, 'f'); }
          for (let i = 1; i < NMOD; i++) if (i % 6) { F2.box([x - s * 0.115, yT + 0.05, zMod(i)], [0.016, 0.2, 0.06], C.steel, { ink: 'r' }); for (const dy of [-0.02, 0.12]) bolt(F2, [x - s * 0.123, yT + dy, zMod(i)], UZ, UY, [-s, 0, 0], 0.012); }

          for (const y of port ? [5.25, 8.15] : [5.25]) for (let k = 0; k < 9; k++) {
            const P = [], bow = (t) => 0.1 + 0.3 * 4 * t * (1 - t);
            for (let j = 0; j <= 12; j++) { const t = j / 12; P.push([x - s * bow(t), y, zMod(6 * k) + 0.1 + (zMod(6 * k + 6) - zMod(6 * k) - 0.2) * t]); }
            FG.tube(P, 0.028, C.steel, { seg: 6 });
            for (let i = 1; i < 6; i++) { const z = zMod(6 * k + i), t = (z - zMod(6 * k) - 0.1) / (zMod(6 * k + 6) - zMod(6 * k) - 0.2); FG.rod([x - s * 0.08, y, z], [x - s * (bow(t) - 0.02), y, z], 0.018, C.steel, { seg: 5, cap: false }); F2.box([x - s * 0.087, y, z], [0.014, 0.12, 0.12], C.steel, { ink: 'r' }); }
          }
        }

        for (const y0 of [5.25, 8.15]) {
          for (let i = 0; i <= NMOD; i++) {
            const z = zMod(i), at = (p, w) => [X0 + p[0], y0 + p[1], z + w], r = i % 6 ? 0.1 : 0.16;
            prism(i % 6 || y0 < 8 ? F2 : FG, [[-r, 0.045], [-0.56, 0.03], [-0.56, -0.01], [-r, -0.045]], at, -0.009, 0.009, C.steel, 'f');
            prism(i % 6 || y0 < 8 ? F2 : FG, [[-0.56, 0.05], [-0.44, 0.05], [-0.44, -0.54], [-0.56, -0.54]], at, -0.0095, 0.0095, C.steel, 'f');
            if (!(i % 6)) continue;
            for (let j = 0; j < 3; j++) { const yb = y0 - 0.1 - j * 0.17; F2.box([X0 - 0.5, yb - 0.022, z], [0.1, 0.02, 0.1], C.dsteel, { rz: 0.3, ink: 'r' }); }
            for (const w of [-1, 1]) for (const dx of [-0.53, -0.47]) bolt(F2, [X0 + dx, y0 + 0.02, z + w * 0.0095], UX, UY, [0, 0, w], 0.012);
          }
          for (const z of [za, zb]) for (let j = 0; j < 3; j++) F1.box([X0 - 0.5, y0 - 0.1 - j * 0.17, z], [0.64, 0.06, 0.03], C.white, { rz: 0.3, ink: 'f' });
          for (let k = 0; k < 3; k++) { const yb = y0 - 0.1 - k * 0.17; for (let i = 3; i < NMOD; i += 6) F2.line([X0 - 0.787, yb - 0.07, zMod(i) + 0.2], [X0 - 0.213, yb + 0.107, zMod(i) + 0.2], 'r'); }
        }

        {
          const zc = R0.z, xo = X0 - 0.1;
          for (const [w, h, x, col] of [[0.86, 1.83, xo - 0.03, C.wall], [0.835, 1.808, xo - 0.075, C.dsteel], [0.86, 1.83, xo - 0.12, C.wall], [0.835, 1.808, xo - 0.165, C.dsteel], [0.86, 1.83, xo - 0.21, C.wall]]) {
            const t = 0.045, y0 = FL - 0.15, yt = FL + h, W = w + t;
            for (const e of [-1, 1]) F1.box([x, (y0 + yt) / 2, zc + e * (w + t / 2)], [t, yt - y0, t], col, { ink: 'f' });
            F1.box([x, yt + t / 2, zc], [t, t, 2 * W], col, { ink: 'f' }); F1.box([x, y0 - t / 2, zc], [t, t, 2 * W], col, { ink: 'f' });
          }
          prism(F1, [[-0.1, 0.12], [-0.42, 0.0], [-0.42, -0.05], [-0.4, -0.05], [-0.4, -0.02], [-0.1, 0.1]], (p, w) => [X0 + p[0], FL + 1.96 + p[1], w], zc - 0.98, zc + 0.98, C.wall, 'f');
          for (const e of [-1, 1]) {
            const zd = zc + e * 0.36, x = X0 + 0.055;
            for (const [y, z, h, d] of [[FL + 0.03, zd, 0.06, 0.68], [FL + 1.27, zd, 0.06, 0.68], [FL + 0.65, zd - 0.32, 1.18, 0.04], [FL + 0.65, zd + 0.32, 1.18, 0.04]]) F1.box([x, y, z], [0.035, h, d], C.wall, { ink: 'f' });
            F1.box([x, FL + 0.65, zd], [0.012, 1.18, 0.6], C.glass, { ink: 0 }); F2.rod([x + 0.045, FL + 0.4, zc + e * 0.07], [x + 0.045, FL + 0.8, zc + e * 0.07], 0.01, C.steel, { seg: 6 });
            F1.box([X0 + 0.055, FL + 0.93, zc + e * 0.79], [0.05, 1.86, 0.16], C.white, { ink: 'f' });
          }
          F1.box([X0 + 0.055, FL + 1.58, zc], [0.05, 0.54, 1.42], C.white, { ink: 'f' });
        }

        F1.box([X0 - 0.165, 6.6, R0.z], [0.09, 1.2, 2.66], C.wall, { ink: 'f' });
        for (const y of [6.15, 7.05]) for (const i of [19, 20]) F1.rod([X0 - 0.09, y, zMod(i)], [X0 - 0.125, y, zMod(i)], 0.03, C.steel, { seg: 6, cap: false });

        for (const [z, e] of [[Z0 + 0.05, -1], [Z1 - 0.05, 1]]) {
          const x0 = 77.2, x1 = 78.2, zf = z + e * 0.05, yd = FL + 1.1;

          for (const [a, b] of e > 0 ? [[X0, BX0 - 0.05], [BX1 + 0.05, X1]] : [[X0, X1]]) prism(F1, [[0.03, 0.055], [0.19, 0.02], [0.19, -0.05], [0.178, -0.05], [0.178, 0.005], [0.03, 0.005]], (p, w) => [w, FL + p[1], z + e * p[0]], a, b, C.wall, 'f');
        }

        const sx0 = X0 - 0.15, sy0 = FL + 0.05, sx1 = RX0 + 1.4, sy1 = yBC(RX0 + 1.4), sl = Math.hypot(sx1 - sx0, sy1 - sy0), ux = (sx1 - sx0) / sl, uy = (sy1 - sy0) / sl;
        const st = (t, v) => [sx0 + ux * t - uy * v, sy0 + uy * t + ux * v];
        for (const z of ZG) if (Math.abs(z - R0.z) >= 3) {
          F1.box([X0 - 0.02, FL - 0.16, z], [0.04, 0.3, 0.42], C.steel, { ink: 'f' });
          for (const w of [-0.125, 0.125]) prism(F1, [[0, -0.3], [0, 0.02], [-0.06, 0.12], [-0.17, 0.18], [-0.27, 0.12], [-0.27, 0.0]], (p, q) => [X0 + p[0], FL + p[1], z + w + q], -0.012, 0.012, C.steel, 'f');
          F1.rod([sx0 - 0.02, sy0 + 0.02, z - 0.165], [sx0 - 0.02, sy0 + 0.02, z + 0.165], 0.045, C.dsteel, { seg: 10, ink: 'f' });
          for (const w of [-0.17, 0.17]) for (const y of [-0.05, -0.16, -0.27]) bolt(F2, [X0 - 0.04, FL + y, z + w], UZ, UY, [-1, 0, 0], 0.016);
          const n = 0.112;
          for (const w of [-n, n]) { prism(FG, [st(sl - 0.6, -0.07), st(sl - 0.6, 0.07), st(sl + 0.02, 0.17), st(sl + 0.1, -0.17)], (p, q) => [p[0], p[1], z + w + q], -0.01, 0.01, C.steel, 'f'); for (const t of [0.5, 0.36, 0.22, 0.05]) { const c = st(sl - t, 0); bolt(FG, [c[0], c[1], z + w * 1.09], UX, UY, [0, 0, Math.sign(w)], 0.017); } }
        }

        for (const k of [1, 2, 4, 5, 6, 8]) {
          const z = ZG[k] + 0.17, q = (t) => { const c = st(t, 0.03); return [c[0], c[1], z]; };
          const P = [[RX0 + 0.2, 7.76, z], [RX0 + 0.2, 7.12, z], [q(sl - 0.5)[0] - 0.55, 6.95, z], q(sl - 0.9), q(0.35), [sx0 - 0.05, 2.45, z + 0.12], [sx0 - 0.05, 1.96, z + 0.12], [sx0 + 0.04, 1.86, z + 0.12], [XW - 0.14, 1.84, z + 0.12]];
          F2.tube(P, 0.05, C.wall, { seg: 8, ink: 'f' });
          for (let t = 0.8; t < sl - 0.9; t += 0.95) { const c = q(t); F2.tube([[c[0] - ux * 0.02, c[1] - uy * 0.02, z], [c[0] + ux * 0.02, c[1] + uy * 0.02, z]], 0.058, C.steel, { seg: 8, ink: 'r' }); F2.rod([c[0], c[1], z - 0.05], [c[0], c[1], z - 0.09], 0.014, C.steel, { seg: 5, cap: false }); }
          F2.tube([[XW - 0.2, 1.84, z + 0.12], [XW - 0.152, 1.84, z + 0.12]], 0.085, C.steel, { seg: 10, ink: 'r' });
        }

        for (let k = 1; k <= 7; k++) {
          const z = ZG[k] + 0.24, x = X1 + 0.24;
          F1.tube([[RX1 - 0.2, 7.76, z], [RX1 - 0.2, 7.1, z], [x + 0.35, 6.85, z], [x, 6.65, z], [x, 3.56, z], [x + 0.12, 3.46, z]], 0.05, C.wall, { seg: 8, ink: 'f' });
          F1.box([x + 0.2, 3.395, z], [0.4, 0.03, 0.3], C.wall, { ink: 'f' });
          for (const y of [4.1, 5.2, 6.3]) { F2.tube([[x, y - 0.02, z], [x, y + 0.02, z]], 0.058, C.steel, { seg: 8, ink: 'r' }); F2.box([x - 0.07, y, z - 0.07], [0.02, 0.05, 0.2], C.steel, { ink: 'r' }); F2.box([x - 0.1, y, z - 0.16], [0.08, 0.05, 0.02], C.steel, { ink: 'r' }); }
        }

        {
          const x = xT(2), yr = 7.36, yp = yU(x) - EB;
          for (const [w, h, y] of [[0.1, 0.014, yr + 0.07], [0.014, 0.14, yr], [0.1, 0.014, yr - 0.07]]) FG.box([x, y, ZM], [w, h, LZ + 1.6], C.steel, { ink: h > 0.1 ? 0 : 'f' });
          for (let k = 0; k < 9; k++) for (const t of [1 / 6, 0.5, 5 / 6]) { const z = ZG[k] + t * LZ / 9; FG.rod([x, yr + 0.07, z], [x, yp, z], 0.012, C.steel, { seg: 5, cap: false }); F2.rod([x, (yr + yp) / 2 - 0.06, z], [x, (yr + yp) / 2 + 0.06, z], 0.024, C.steel, { seg: 6, ink: 'r' }); F2.box([x, yr + 0.085, z], [0.12, 0.016, 0.09], C.steel, { ink: 'r' }); }
          for (const z of [Z0 - 0.8, Z1 + 0.8]) FG.box([x, yr, z], [0.12, 0.2, 0.02], C.steel, { ink: 'f' });
          const zc = -40, y = 6.35;
          for (const z of [zc - 0.45, zc + 0.45]) { FG.box([x, yr - 0.1, z], [0.14, 0.09, 0.16], C.steel, { ink: 'f' }); for (const e of [-0.05, 0.05]) FG.rod([x + e, yr - 0.14, z], [x + e, y + 0.5, z], 0.006, C.steel, { seg: 4, cap: false }); FG.rod([x, y + 0.5, z - 0.02], [x, y + 0.5, z + 0.02], 0.06, C.steel, { seg: 8, ink: 'f' }); for (const e of [-0.17, 0.17]) FG.rod([x + e, y, z], [x + e * 0.25, y + 0.5, z], 0.013, C.steel, { seg: 5 }); }
          FG.box([x, y - 0.01, zc], [0.38, 0.03, 1.3], C.steel, { ink: 'f' }); for (const e of [-0.18, 0.18]) { FG.box([x + e, y + 0.06, zc], [0.012, 0.1, 1.3], C.steel, { ink: 'f' }); for (const h of [0.27, 0.5]) FG.rod([x + e, y + h, zc - 0.65], [x + e, y + h, zc + 0.65], 0.012, C.steel, { seg: 5 }); for (const z of [-0.64, 0, 0.64]) FG.rod([x + e, y, zc + z], [x + e, y + 0.5, zc + z], 0.011, C.steel, { seg: 5 }); }
          for (const z of [-0.64, 0.64]) for (const h of [0.27, 0.5]) FG.rod([x - 0.18, y + h, zc + z], [x + 0.18, y + h, zc + z], 0.012, C.steel, { seg: 5 });
        }
        kitAdd(F1, 0, { name: 'facade-1', min: 2.6 }); kitAdd(FG, 0, { name: 'facade-ghost', min: 2.6, op: 0.7 }); kitAdd(F2, 0, { name: 'facade-2', min: 7 });
      }
