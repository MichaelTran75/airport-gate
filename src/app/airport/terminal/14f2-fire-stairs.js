      {
        const C = AP.COL, { bar, plate } = LSK, { k0, k1, k2 } = LS, S = C.dark;
        const RS = (FL - H0) / 24, TR = 0.15, W2 = 0.3, XA = 78.4, XB = XA + 11 * TR, XT0 = 77.1, XM1 = 81.05, YM = FL - 12 * RS;
        for (const [zw, dz] of [[Z0, -1], [Z1, 1]]) {
          const P = (x, y, d) => [x, y, zw + dz * d], bx = (K, x, y, d, w, h, t, col, ink = 's') => K.box(P(x, y, d), [w, h, t], col, { ink });

          const chan = (a, b, side) => { bar(k0, a, b, 0.012, 0.1, S, 's'); const o = side; for (const t of [-1, 1]) { const u = [0, t * 0.045, 0]; bar(k1, [a[0] + o[0], a[1] + u[1], a[2] + o[2]], [b[0] + o[0], b[1] + u[1], b[2] + o[2]], 0.036, 0.01, S, 'f'); } };

          const landing = (x0, x1, d0, d1, y, nx) => {
            const yb = y - 0.065; chan(P(x0, yb, d1), P(x1, yb, d1), [0, 0, -dz * 0.02]); chan(P(x0, yb, d0), P(x1, yb, d0), [0, 0, dz * 0.02]); chan(P(x0, yb, d0), P(x0, yb, d1), [0.02, 0, 0]); chan(P(x1, yb, d0), P(x1, yb, d1), [-0.02, 0, 0]);
            for (let i = 1; i <= nx; i++) bar(k1, P(x0 + (x1 - x0) * i / (nx + 1), y - 0.02, d0 + 0.01), P(x0 + (x1 - x0) * i / (nx + 1), y - 0.02, d1 - 0.01), 0.04, 0.07, S, 'f', { top: true });
            k0.box(P((x0 + x1) / 2, y - 0.0075, (d0 + d1) / 2), [x1 - x0, 0.015, d1 - d0], C.white, { ink: 's' });
            for (let x = x0 + 0.05; x < x1 - 0.02; x += 0.05) k2.line(P(x, y + 0.006, d0 + 0.01), P(x, y + 0.006, d1 - 0.01), 'r'); for (let d = d0 + 0.2; d < d1 - 0.05; d += 0.2) k2.line(P(x0 + 0.01, y + 0.006, d), P(x1 - 0.01, y + 0.006, d), 'f');
          };
          landing(XT0, XA, 0.02, 2.0, FL, 3); landing(XB, XM1, 0.3, 2.0, YM, 2);

          for (const [dc, xs, dir, y0, last] of [[0.75, XA, 1, FL, false], [1.55, XB, -1, YM, true]]) {
            const X = (i) => xs + dir * i * TR, Y = (i) => y0 - i * RS;
            for (let i = 1; i <= 11; i++) {
              const xm = X(i - 0.5), xn = X(i) - dir * 0.012; bx(k0, xm, Y(i) - 0.0125, dc, TR + 0.012, 0.025, 2 * W2 - 0.03, C.white, 'f');
              k1.box(P(xn, Y(i) + 0.002, dc), [0.026, 0.006, 2 * W2 - 0.034], C.panel, { ink: 'f' });
              for (const s of [-1, 1]) { k2.box(P(xm, Y(i) - 0.03, dc + s * (W2 - 0.012)), [TR - 0.02, 0.04, 0.008], C.dsteel, { ink: 'r' }); for (const e of [-0.045, 0.045]) k2.rod(P(xm + e, Y(i) - 0.032, dc + s * (W2 + 0.004)), P(xm + e, Y(i) - 0.032, dc + s * (W2 + 0.016)), 0.007, C.steel, { seg: 6 }); }
              for (let k = 1; k < 5; k++) k2.line(P(X(i - 1) + dir * k * TR / 5, Y(i) + 0.004, dc - W2 + 0.03), P(X(i - 1) + dir * k * TR / 5, Y(i) + 0.004, dc + W2 - 0.03), 'r');
            }
            for (const s of [-1, 1]) {
              const d = dc + s * (W2 + 0.006), a = P(X(0), Y(0) - 0.05, d), b = P(X(11), Y(11) - (last ? 0.035 : 0.05), d); chan(a, b, [0, 0, s * dz * 0.02]);
              if (last) { bx(k0, X(11) + dir * 0.02, H0 + 0.03, d, 0.16, 0.06, 0.09, C.conc, 's'); k1.box(P(X(11) + dir * 0.0, H0 + 0.068, d), [0.13, 0.016, 0.08], C.dsteel, { ink: 'f' }); }
              else k1.box(P(X(11) + 0.0, Y(11) - 0.07, d), [0.014, 0.16, 0.09], C.dsteel, { ink: 'f' });

              const dr = dc + s * (W2 + 0.03), r = (i, h) => P(X(i), Y(i) + h, dr);
              for (const i of [0.4, 4, 7.5, 10.8]) { k0.rod(r(i, -0.09), r(i, 0.47), 0.012, S, { seg: 6 }); k2.box(r(i, -0.06), [0.04, 0.05, 0.012], C.dsteel, { ink: 'r' }); }
              k0.tube([r(0, 0.47), r(10.8, 0.47), P(X(10.8) + dir * 0.17, Y(10.8) + 0.47, dr), P(X(10.8) + dir * 0.17, Y(10.8) + 0.39, dr)], 0.015, S, { seg: 7 });
              for (const h of [0.16, 0.31]) k0.rod(r(0.4, h), r(10.8, h), 0.008, S, { seg: 5 });
            }
          }

          const rail = (x0, d0, x1, d1, y) => {
            const L = Math.hypot(x1 - x0, d1 - d0), n = Math.max(1, Math.round(L / 0.55)); for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, d = d0 + (d1 - d0) * t; k0.rod(P(x, y - 0.06, d), P(x, y + 0.5, d), 0.012, S, { seg: 6 }); }
            k0.rod(P(x0, y + 0.5, d0), P(x1, y + 0.5, d1), 0.015, S, { seg: 7 }); for (const h of [0.18, 0.34]) k0.rod(P(x0, y + h, d0), P(x1, y + h, d1), 0.008, S, { seg: 5 });
            k1.box(P((x0 + x1) / 2, y + 0.032, (d0 + d1) / 2), [Math.max(0.008, Math.abs(x1 - x0)), 0.05, Math.max(0.008, Math.abs(d1 - d0))], S, { ink: 'f' });
          };
          rail(XT0 + 0.02, 0.08, XT0 + 0.02, 1.98, FL); rail(XT0 + 0.02, 1.98, XA - 0.02, 1.98, FL); rail(XA - 0.02, 1.1, XA - 0.02, 1.98, FL); rail(XA - 0.02, 0.08, XA - 0.02, 0.4, FL);
          rail(XM1 - 0.02, 0.32, XM1 - 0.02, 1.98, YM); rail(XB + 0.02, 1.98, XM1 - 0.02, 1.98, YM); rail(XB + 0.02, 0.32, XM1 - 0.02, 0.32, YM); rail(XB + 0.02, 1.1, XB + 0.02, 1.2, YM);

          const post = (x, d, y) => { const p = P(x, 0, d); k0.box([p[0], H0 + 0.02, p[2]], [0.26, 0.04, 0.26], C.conc, { ink: 's' }); plate(k1, k2, p[0], H0 + 0.04, p[2], 0.18, C.dsteel); k0.box([p[0], (H0 + 0.05 + y - 0.115) / 2, p[2]], [0.075, y - 0.115 - H0 - 0.05, 0.075], S); k1.box([p[0], y - 0.12, p[2]], [0.13, 0.014, 0.13], C.dsteel, { ink: 'f' }); };
          post(XT0 + 0.06, 1.94, FL); post(XA - 0.06, 1.94, FL); for (const d of [0.36, 1.94]) { post(XB + 0.07, d, YM); post(XM1 - 0.06, d, YM); }
          { const ya = H0 + 0.12, yb = YM - 0.16, br = (a, b) => k0.rod(a, b, 0.012, S, { seg: 5 }), X0b = XB + 0.07, X1b = XM1 - 0.06; br(P(X1b, ya, 0.36), P(X1b, yb, 1.94)); br(P(X1b, yb, 0.36), P(X1b, ya, 1.94)); br(P(X0b, ya, 0.36), P(X1b, yb, 0.36)); br(P(X0b, yb, 0.36), P(X1b, ya, 0.36));
            br(P(XT0 + 0.06, FL - 0.62, 1.94), P(XT0 + 0.5, FL - 0.13, 1.94)); br(P(XA - 0.06, FL - 0.62, 1.94), P(XA - 0.5, FL - 0.13, 1.94)); }
          for (const x of [XT0 + 0.12, (XT0 + XA) / 2, XA - 0.12]) { k1.box(P(x, FL - 0.14, 0.03), [0.12, 0.1, 0.05], C.dsteel, { ink: 'f' }); for (const e of [-0.035, 0.035]) k2.rod(P(x + e, FL - 0.14, 0.055), P(x + e, FL - 0.14, 0.07), 0.01, C.steel, { seg: 6 }); }

          { const xc = 77.75, w = 0.56, h = 1.12, d = 0.035; for (const s of [-1, 1]) k0.box(P(xc + s * (w / 2 + 0.025), FL + h / 2, d), [0.05, h, 0.06], C.dsteel); k0.box(P(xc, FL + h + 0.025, d), [w + 0.1, 0.05, 0.06], C.dsteel);
            k0.box(P(xc, FL + h / 2, d), [w - 0.01, h - 0.02, 0.03], C.panel, { ink: 'f' }); k1.box(P(xc + 0.13, FL + 0.8, d + 0.016), [0.12, 0.34, 0.006], C.glass, { ink: 'f' }); k1.rod(P(xc - 0.22, FL + 0.5, d + 0.045), P(xc + 0.22, FL + 0.5, d + 0.045), 0.012, C.red, { seg: 6, ink: 'f' }); for (const s of [-1, 1]) k2.box(P(xc + s * 0.21, FL + 0.5, d + 0.028), [0.03, 0.05, 0.03], C.dsteel, { ink: 'r' });
            for (const y of [0.12, 0.56, 1.0]) k2.rod(P(xc - w / 2 - 0.004, FL + y - 0.03, d + 0.034), P(xc - w / 2 - 0.004, FL + y + 0.03, d + 0.034), 0.01, C.steel, { seg: 6 });
            k0.box(P(xc, FL + h + 0.17, d + 0.01), [0.42, 0.16, 0.05], C.white, { ink: 'f' }); LS.signs.push({ t: 'EXIT', w: 0.38, h: 0.13, p: P(xc, FL + h + 0.17, d + 0.038), ry: dz > 0 ? 0 : Math.PI, bg: '#5f8a66', fg: '#fffaf0', k: 0.75 }); k1.box(P(xc + 0.42, FL + h + 0.1, d + 0.03), [0.12, 0.07, 0.07], C.lamp, { ink: 'f' }); }
        }
      }
