      const TK = [duo(), duo(), duo()], sx = lenS - 1.77;
      const RAIL = [[0.62, 0.7, 0.05], [0.76, 0.82, 0.11], [0.85, 0.91, 0.15]];
      secs.forEach(([a, b, w, h], si) => {
        const k = TK[si], { M, S } = k, W = w / 2, cy = h / 2, x0 = a + 0.12, x1 = b - 0.02;
        for (const s of [-1, 1]) {
          const mx = [], e = xEnd(si, s); for (let x = a + 0.3; x <= e + 0.03; x += 0.6) mx.push(x);
          skin(k, { x0: a + 0.18, x1: e, xw: b - 0.1, zw: W, s, yb: 0.11, ys: cy + 0.04, yh: cy + 0.54, yt: h - 0.01, mx, mw: 0.02, zg: W + 0.02, wave: 0.06, gap: si === 2 && s > 0 ? [stx - DOOR - 0.04, stx + DOOR + 0.04] : null });

          const [z0, z1, dp] = RAIL[si], zm = s * (z0 + z1) / 2, rl = si === 0 ? [[1.42, b]] : si === 1 ? [[a, b]] : [[a, sx - 0.18], [sx + 0.18, lenS - 0.45]];
          for (const [p, q] of rl) {
            const m = (p + q) / 2, L = q - p;
            M.box([m, -dp / 2, s * (z1 - 0.008)], [L, dp, 0.016], AC.white, { ink: 's' }); M.box([m, -dp + 0.006, zm], [L, 0.012, z1 - z0], AC.white, { ink: 'f' });
            if (si < 2) M.box([m, -dp - 0.003, zm], [L, 0.006, 0.035], AC.dsteel, { ink: null });
            for (let x = p + 0.3; x < q; x += 0.6) S.box([x, -dp / 2, zm], [0.012, dp - 0.012, z1 - z0 - 0.018], AC.panel, { ink: 'r' });
          }
          M.box([(x0 + x1) / 2, h - 0.018, s * (W + 0.018)], [x1 - x0, 0.024, 0.036], AC.panel, { ink: 'f' });

          for (const x of si === 2 ? [a + 0.14, stx - DOOR - 0.03, stx + DOOR + 0.03, b - 0.05] : [a + 0.14, b - 0.05]) { if (si === 2 && s < 0 && Math.abs(x - stx) < 1) continue; M.box([x, h / 2 + 0.02, s * (W + 0.018)], [0.05, h - 0.09, 0.036], AC.white, { ink: 'f' }); }

          if (si) {
            const wi = secs[si - 1][2] / 2, hi = secs[si - 1][3];
            M.box([a - 0.014, 0.06 + (hi + 0.1) / 2, s * (wi + 0.045 + (W - wi) / 2 - 0.005)], [0.028, hi + 0.06, W - wi], AC.rubber, { ink: 'f' });
            if (s > 0) M.box([a - 0.014, hi + 0.125, 0], [0.028, 0.055, 2 * W + 0.06], AC.rubber, { ink: 'f' });
            for (let y = 0.2, i = 0; y < 1.5; y += 0.13, i++) prism(S, [[a + 0.012, y, s * (W + 0.041)], [a + 0.098, y + 0.06, s * (W + 0.041)], [a + 0.098, y + 0.125, s * (W + 0.041)], [a + 0.012, y + 0.065, s * (W + 0.041)]], [0, 0, s * 0.008], AC.orange, 'r');

            const [pi, qi, di] = RAIL[si - 1], zr = s * (pi + qi) / 2, yr = -di - 0.006 - 0.032;
            for (const x of [a - 0.05, a + 0.05]) { M.rod([x, yr, zr - 0.028], [x, yr, zr + 0.028], 0.032, AC.rubber, { seg: 12, ink: 'f' }); S.rod([x, yr, zr - 0.05], [x, yr, zr + s * 0.05], 0.01, AC.steel, { seg: 6 }); }
            M.box([a + 0.005, yr + 0.02, zr + s * 0.05], [0.2, 0.1, 0.01], AC.steel, { ink: 'f' }); M.box([a + 0.005, yr - 0.005, zr - s * 0.05], [0.2, 0.06, 0.01], AC.steel, { ink: 'f' });
            M.box([a + 0.09, yr - 0.02, zr], [0.03, 0.03, 0.1], AC.steel, { ink: 'r' });
          }

          for (let x = a + 1.5; x < b - 1.2; x += 3) { if (si === 2 && s > 0 && Math.abs(x - stx) < 0.8) continue; S.box([x, cy - 0.12, s * (W + 0.018)], [0.12, 0.05, 0.036], AC.panel, { ink: 'f' }); S.box([x, cy - 0.147, s * (W + 0.02)], [0.1, 0.01, 0.034], AC.lamp, { ink: 'r' }); }
        }
        for (let x = a + (si ? 0.45 : 0.7); x < (si === 2 ? lenS - 0.45 : b); x += 1.2) { if (si === 2 && Math.abs(x - sx) < 0.24) continue; M.box([x, [-0.035, -0.0765, -0.1345][si], 0], [0.05, 0.025, 2 * RAIL[si][0]], AC.panel, { ink: 'f' }); }

        const n = Math.round((b - a - 0.2) / 0.6), st = (b - a - 0.2) / n; for (let i = 1; i < n; i++) { const x = a + 0.12 + i * st; M.box([x, h + 0.084, 0], [0.016, 0.009, w + 0.05], AC.white, { ink: null }); M.line([x, h + 0.091, -W - 0.025], [x, h + 0.091, W + 0.025], i % 2 ? 'f' : 's'); }
        if (si) prism(M, [[a - 0.03, h + 0.062, -W - 0.04], [a - 0.03, h + 0.074, -W - 0.04], [a + 0.13, h + 0.1, -W - 0.04], [a + 0.13, h + 0.08, -W - 0.04]], [0, 0, w + 0.08], AC.panel, 'f');
      });

      {
        const { M, S } = TK[2], z = wC / 2 + 0.02;
        for (const d of [-0.275, 0.275]) M.box([stx + d, 0.54, z + 0.006], [0.04, 1.066, 0.05], AC.white, { ink: 'f' }); M.box([stx, 1.05, z + 0.006], [0.59, 0.045, 0.05], AC.white, { ink: 'f' });
        M.box([stx, 1.092, z + 0.05], [0.66, 0.016, 0.15], AC.panel, { ink: 'f' });
        for (const y of [0.2, 0.55, 0.9]) S.rod([stx - 0.245, y - 0.03, z + 0.012], [stx - 0.245, y + 0.03, z + 0.012], 0.009, AC.steel, { seg: 6 });
        S.box([stx + 0.19, 0.5, z + 0.012], [0.03, 0.1, 0.012], AC.steel, { ink: 'r' }); S.tube([[stx + 0.19, 0.5, z + 0.014], [stx + 0.19, 0.5, z + 0.034], [stx + 0.12, 0.5, z + 0.034]], 0.006, AC.alu, { seg: 6 });
        S.box([stx, 0.13, z + 0.008], [0.44, 0.13, 0.008], AC.steel, { ink: 'r' }); rectX(S, stx - 0.13, stx + 0.13, 0.64, 0.86, z + 0.017); rectX(S, stx - 0.15, stx + 0.15, 0.62, 0.88, z + 0.004);
        S.box([stx + 0.41, 0.6, z + 0.008], [0.055, 0.09, 0.024], AC.dsteel, { ink: 'f' }); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) S.box([stx + 0.395 + j * 0.015, 0.572 + i * 0.013, z + 0.023], [0.01, 0.008, 0.007], AC.white, { ink: null }); S.box([stx + 0.41, 0.63, z + 0.022], [0.038, 0.014, 0.006], AC.green, { ink: null });
        S.box([stx, 1.16, z + 0.02], [0.18, 0.05, 0.05], AC.panel, { ink: 'f' }); S.box([stx, 1.132, z + 0.026], [0.15, 0.01, 0.045], AC.lamp, { ink: 'r' });
      }
