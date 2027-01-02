      {
        const { M, S } = TK[1], y0 = -0.53, y1 = -0.09, yc = -0.31, X = (d) => px + d;
        for (const s of [-1, 1]) {
          const Z = (d) => s * (0.39 + d);
          for (const y of [y0 + 0.012, y1 - 0.012]) M.box([px, y, Z(0.006)], [1.47, 0.026, 0.024], AC.white, { ink: 's' }); for (const d of [-0.722, 0.04, 0.722]) M.box([X(d), yc, Z(0.006)], [0.028, 0.44, 0.024], AC.white, { ink: 'f' });

          for (const d of [-0.625, 0.045 - 0.03]) S.box([X(d), yc, Z(0.012)], [0.016, 0.36, 0.024], AC.panel, { ink: 'r' }); for (let i = 0; i < 9; i++) { const y = -0.485 + i * 0.0415; prism(S, [[X(-0.615), y, Z(0.004)], [X(-0.615), y + 0.008, Z(0.004)], [X(-0.615), y - 0.012, Z(0.026)], [X(-0.615), y - 0.02, Z(0.026)]], [0.625, 0, 0], AC.wall, 'r'); }

          for (const d of [0.215, 0.545]) {
            const c = [X(d), yc, 0], q = (r, a, z) => [c[0] + r * Math.cos(a), yc + r * Math.sin(a), Z(z)];
            const R = (r, z) => Array.from({ length: 21 }, (_, i) => q(r, i / 20 * 2 * Math.PI, z)); M.strip(R(0.152, 0.004), R(0.152, 0.032), AC.panel); M.strip(R(0.152, 0.032), R(0.138, 0.032), AC.white); M.strip(R(0.138, 0.032), R(0.138, 0.004), AC.panel); M.poly(R(0.152, 0.033), 's'); M.poly(R(0.138, 0.033), 'f'); M.fan(R(0.139, 0.012), AC.dsteel);
            for (let i = 0; i < 7; i++) { const a = i / 7 * 2 * Math.PI; S.quad(q(0.04, a, 0.016), q(0.132, a - 0.1, 0.016), q(0.132, a + 0.38, 0.026), q(0.04, a + 0.55, 0.026), AC.steel); S.line(q(0.04, a, 0.017), q(0.132, a - 0.1, 0.017), 'r'); }
            M.rod(q(0, 0, 0.014), q(0, 0, 0.03), 0.04, AC.panel, { seg: 12, ink: 'f' }); for (const r of [0.07, 0.1, 0.125]) S.poly(R(r, 0.034), 'r'); for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * Math.PI; S.line(q(0.04, a, 0.034), q(0.14, a, 0.034), 'r'); }
          }

          for (const d of [-0.57, 0.57]) { M.box([X(d), y1 + 0.012, s * 0.31], [0.09, 0.022, 0.07], AC.rubber, { ink: 'f' }); M.box([X(d), y1 + 0.028, s * 0.31], [0.11, 0.01, 0.09], AC.steel, { ink: 'f' }); }
        }

        { const x = X(-0.734); for (const [z0, z1] of [[-0.36, -0.01], [0.01, 0.36]]) S.poly([[x, y0 + 0.04, z0], [x, y1 - 0.04, z0], [x, y1 - 0.04, z1], [x, y0 + 0.04, z1]], 'f', true); for (const z of [-0.03, 0.03]) S.box([x - 0.006, yc, z], [0.012, 0.07, 0.014], AC.dsteel, { ink: 'r' });
          M.box([x - 0.02, yc + 0.05, 0.2], [0.04, 0.17, 0.16], AC.panel, { ink: 'f' }); for (const [z, c] of [[0.16, AC.green], [0.2, AC.orange], [0.24, AC.red]]) S.rod([x - 0.04, yc + 0.1, z], [x - 0.05, yc + 0.1, z], 0.01, c, { seg: 8 }); S.box([x - 0.043, yc + 0.05, 0.2], [0.008, 0.035, 0.1], AC.glass, { ink: 'r' }); }
        for (const d of [0.735, 0.93]) M.rod([X(d), yc, 0], [X(d + 0.02), yc, 0], 0.16, AC.steel, { seg: 18, ink: 'f' }); for (let i = 0; i < 10; i++) { const a = i / 10 * 2 * Math.PI; bolt(S, [X(0.755), yc + 0.145 * Math.sin(a), 0.145 * Math.cos(a)], [1, 0, 0], 0.009, 0.01); }
        M.tube([[X(-0.45), y0 + 0.02, 0.2], [X(-0.45), y0 - 0.05, 0.2], [X(-0.45), y0 - 0.1, 0.2]], 0.014, AC.steel, { seg: 6 });
        for (const d of [-0.1, 0.1]) M.tube([[X(-0.72), -0.2, d - 0.2], [X(-0.86), -0.2, d - 0.2], [X(-0.92), -0.15, d - 0.3], [X(-0.92), -0.11, -0.53]], 0.012, AC.black, { seg: 6 });

        {
          const a = X(0.9), b = X(1.72), z0 = 0.2, z1 = 0.62, yb = -0.52, yt = -0.24, P = (x, y, z) => [x, y, z];
          for (const [p, q] of [[P(a, yt, z0), P(b, yt, z0)], [P(a, yt, z1), P(b, yt, z1)], [P(a, yt, z0), P(a, yt, z1)], [P(b, yt, z0), P(b, yt, z1)], [P(a, yb, z0), P(b, yb, z0)], [P(a, yb, z1), P(b, yb, z1)], [P(a, yb, z0), P(a, yb, z1)], [P(b, yb, z0), P(b, yb, z1)]]) M.rod(p, q, 0.01, AC.steel, { seg: 5 });
          for (const x of [a, b]) for (const z of [z0, z1]) M.rod(P(x, yb, z), P(x, -0.06, z), 0.01, AC.steel, { seg: 5 });
          for (let x = a + 0.082; x < b - 0.02; x += 0.082) for (const L of [[P(x, yt, z0), P(x, yb, z0), P(x, yb, z1), P(x, yt, z1)]]) S.tube(L, 0.0045, AC.dsteel, { seg: 4 });
          for (const y of [-0.45, -0.38, -0.31]) S.tube([P(a, y, z0), P(b, y, z0), P(b, y, z1), P(a, y, z1), P(a, y, z0)], 0.0045, AC.dsteel, { seg: 4 });
          const H = []; for (let i = 0; i <= 44; i++) { const t = i / 44 * 4 * Math.PI, m = (a + b) / 2, r = 0.11; const u = Math.cos(t), v = Math.sin(t); H.push([m + (0.2 * Math.sign(u) * Math.min(1, Math.abs(u) * 1.6)) + r * u * 0.9, yb + 0.085 + i / 44 * 0.15, (z0 + z1) / 2 + 0.115 * v]); }
          M.tube(H, 0.062, AC.wall, { seg: 9, ink: 'f', clamp: 0.12 });
        }
      }
      secG.forEach((q, i) => settle(TK[i], q, 'tunnel' + 'ABC'[i]));
