      {
        const C = AP.COL, { bar, oq, plate } = LSK, { k0, k1, k2, g1, gl } = LS;
        const CX = 88.72, XL = 86.18, XG = 89.3, CZ0 = -38, CZ1 = 30, yT = (x) => 3.43 - (x - XL) * 0.032, pZ = (i) => -36 + 8 * i;

        bar(k0, [XL, yT(XL) - 0.03, CZ0], [XL, yT(XL) - 0.03, CZ1], 0.1, 0.2, C.steel, 's', { top: true });
        for (let i = 4; i < 54; i++) { const z = zMod(i); if (z > CZ0 && z < CZ1) k1.box([X1 + 0.1, yT(XL) - 0.13, z], [0.09, 0.14, 0.05], C.dsteel, { ink: 'f' }); }
        const yE = yT(CX) - 0.03 - 0.055 - 0.15;
        bar(k0, [CX, yE, CZ0 + 0.04], [CX, yE, CZ1 - 0.04], 0.15, 0.2, C.steel, 's', { top: true });
        for (let i = 0; i < 9; i++) {
          const z = pZ(i); plate(k1, k2, CX, H0, z, 0.34, C.dsteel);
          k0.tube([[CX, H0 + 0.01, z], [CX, yE - 0.26, z]], [0.1, 0.08], C.white, { seg: 14, ink: 's' }); k0.tube([[CX, yE - 0.26, z], [CX, yE - 0.2, z]], [0.08, 0.13], C.steel, { seg: 14, ink: 'f' });
          k1.rod([CX, H0 + 0.02, z], [CX, H0 + 0.24, z], 0.112, C.steel, { seg: 14, ink: 'f' });
          k1.box([CX, H0 + 1.1, z + 0.084], [0.1, 0.14, 0.012], C.dark, { ink: 'f' });
          LS.signs.push({ t: String(i + 1), w: 0.09, h: 0.13, p: [CX, H0 + 1.1, z + 0.092], k: 0.8 });
          k1.tube([[CX + 0.05, H0 + 0.1, z - 0.06], [CX + 0.13, H0 + 0.055, z - 0.06], [89.03, H0 + 0.03, z - 0.06]], 0.025, C.steel, { seg: 7, ink: 'f' });
          k1.tube([[XG + 0.04, yT(XG) - 0.12, z + 0.09], [XG - 0.06, yE - 0.12, z + 0.09], [CX + 0.05, yE - 0.26, z + 0.03]], 0.03, C.steel, { seg: 7 });
        }

        const NR = 34, rz = (k) => CZ0 + 0.03 + k * (CZ1 - CZ0 - 0.06) / NR, dep = (x) => x < CX ? 0.1 + 0.1 * Math.pow((x - XL) / (CX - XL), 2) : 0.2 - 0.13 * (x - CX) / (XG - CX);
        for (let k = 0; k <= NR; k++) {
          const z = rz(k), xs = [XL + 0.05, 87.4, CX, XG], top = xs.map(x => yT(x) - 0.045);
          for (let i = 0; i < 3; i++) {
            const a = xs[i], b = xs[i + 1], ta = top[i], tb2 = top[i + 1], ba = ta - dep(a), bb = tb2 - dep(b);
            bar(k0, [a, ta, z], [b, tb2, z], 0.07, 0.014, C.white, null, { top: true });
            for (const s of [-1, 1]) oq(k0, [[a, ta - 0.01, z + s * 0.006], [b, tb2 - 0.01, z + s * 0.006], [b, bb, z + s * 0.006], [a, ba, z + s * 0.006]], C.white, [a, ta, z]);
            bar(k0, [a, ba + 0.007, z], [b, bb + 0.007, z], 0.07, 0.014, C.white, null, { top: true });
            for (const s of [-1, 1]) { k1.line([a, ta, z + s * 0.035], [b, tb2, z + s * 0.035], 'f'); k1.line([a, ba - 0.007, z + s * 0.035], [b, bb - 0.007, z + s * 0.035], 's'); }
          }
          k1.box([CX, yE - 0.02 + 0.03, z], [0.13, 0.02, 0.09], C.dsteel, { ink: 'r' }); for (const s of [-1, 1]) k2.box([CX, (top[2] + yE) / 2, z + s * 0.02], [0.01, top[2] - yE - 0.03, 0.028], C.white, { ink: 'r' });
        }

        const rows = [XL + 0.02, 87.2, 88.24, XG - 0.02];
        for (const x of rows.slice(1, 3)) bar(k0, [x, yT(x) - 0.012, CZ0], [x, yT(x) - 0.012, CZ1], 0.045, 0.034, C.white, null, { top: true });
        for (let k = 0; k < NR; k++) for (let i = 0; i < 3; i++) { const a = rows[i] + 0.012, b = rows[i + 1] - 0.012, z0 = rz(k) + 0.015, z1 = rz(k + 1) - 0.015; gl.quad([a, yT(a), z0], [a, yT(a), z1], [b, yT(b), z1], [b, yT(b), z0], C.white); gl.poly([[a, yT(a) + 0.008, z0], [a, yT(a) + 0.008, z1], [b, yT(b) + 0.008, z1], [b, yT(b) + 0.008, z0]], 'f', true); }
        for (let k = 0; k <= NR; k++) bar(k1, [rows[0], yT(rows[0]) + 0.012, rz(k)], [rows[3], yT(rows[3]) + 0.012, rz(k)], 0.03, 0.012, C.alu, 'f');

        { const y = yT(XG) - 0.13, x0 = XG - 0.01, x1 = 89.42; const zc = (CZ0 + CZ1) / 2, zl = CZ1 - CZ0; k0.box([x0, y + 0.065, zc], [0.012, 0.13, zl], C.white, { ink: null }); k0.box([(x0 + x1) / 2, y + 0.006, zc], [x1 - x0 - 0.012, 0.012, zl], C.white, { ink: null }); k0.box([x1 - 0.006, y + 0.085, zc], [0.012, 0.17, zl], C.white, { ink: null });
          k0.line([x1, y + 0.17, CZ0], [x1, y + 0.17, CZ1], 'h'); k0.line([x1, y, CZ0], [x1, y, CZ1], 's'); k0.line([XL, yT(XL) + 0.01, CZ0], [XL, yT(XL) + 0.01, CZ1], 'h');
          for (const z of [CZ0, CZ1]) { oq(k0, [[x0, y, z], [x1, y, z], [x1, y + 0.17, z], [x0, y + 0.13, z]], C.white, [x0, y, zc]); k0.poly([[XL, yT(XL) + 0.01, z], [XG, yT(XG) + 0.01, z], [x1, y + 0.17, z], [x1, y, z], [x0, y, z]], 'h'); } }

        for (let k = 1; k < NR; k++) { const z = rz(k), a = 86.75, b = 88.2, f = (x) => yT(x) - 0.045 - dep(x) - 0.01; if (k % 2) continue; bar(k1, [a, f(a), z], [b, f(b), z], 0.05, 0.024, C.alu, 'f', { top: true }); bar(k1, [a + 0.03, f(a) - 0.026, z], [b - 0.03, f(b) - 0.026, z], 0.034, 0.008, C.lamp, null, { top: true }); }

        [-26, -10, 6, 22].forEach((z, n) => {
          const x = X1 + 0.03, h = 1.55, w = 3.0, y0 = H0, yb = y0 + 1.27;
          for (const s of [-1, 1]) k0.box([x + 0.02, y0 + h / 2, z + s * (w / 2 - 0.035)], [0.12, h, 0.07], C.white);
          k0.box([x + 0.02, y0 + h - 0.03, z], [0.12, 0.06, w - 0.14], C.white); k0.box([x + 0.055, yb + 0.04, z], [0.15, 0.09, w - 0.14], C.steel);
          const leaf = (za, zb, dx, solid) => { const c = (za + zb) / 2, W = zb - za, X = x + dx; oq(k0, [[X, y0 + 0.05, za + 0.03], [X, y0 + 0.05, zb - 0.03], [X, yb - 0.03, zb - 0.03], [X, yb - 0.03, za + 0.03]], C.glass, [X - 1, y0, za]);
            for (const e of [za + 0.017, zb - 0.017]) k0.box([X, (y0 + yb) / 2, e], [0.035, yb - y0 - 0.02, 0.034], C.white, { ink: 'f' }); for (const [y, t] of [[y0 + 0.035, 0.05], [yb - 0.02, 0.035]]) k0.box([X, y, c], [0.035, t, W - 0.068], C.white, { ink: 'f' });
            k1.box([X + 0.002, y0 + 0.52, c], [0.006, 0.03, W - 0.07], C.white, { ink: null }); if (!solid) k2.rod([X + 0.045, y0 + 0.35, za < z ? zb - 0.075 : za + 0.075], [X + 0.045, y0 + 0.75, za < z ? zb - 0.075 : za + 0.075], 0.01, C.steel, { seg: 6, ink: 'r' }); };
          leaf(z - 1.43, z - 0.7, 0, true); leaf(z + 0.7, z + 1.43, 0, true);
          oq(k0, [[x, yb + 0.09, z - 1.43], [x, yb + 0.09, z + 1.43], [x, y0 + h - 0.06, z + 1.43], [x, y0 + h - 0.06, z - 1.43]], C.glass, [x - 1, yb, z]); for (const e of [-0.72, 0, 0.72]) k1.box([x, yb + 0.155, z + e], [0.03, 0.13, 0.03], C.white, { ink: 'f' });
          k1.box([x + 0.14, yb + 0.03, z], [0.03, 0.035, 0.12], C.rubber, { ink: 'f' });
          k1.box([x + 0.05, y0 + 0.008, z], [0.2, 0.014, 1.5], C.steel, { ink: 'f' });
          g1.box([86.52, H0 + 0.006, z], [0.62, 0.006, 1.7], C.dsteel, { ink: null }); for (let i = 0; i <= 14; i++) g1.line([86.22 + i * 0.0428, H0 + 0.022, z - 0.84], [86.22 + i * 0.0428, H0 + 0.022, z + 0.84], 'r'); g1.poly([[86.21, H0 + 0.022, z - 0.85], [86.83, H0 + 0.022, z - 0.85], [86.83, H0 + 0.022, z + 0.85], [86.21, H0 + 0.022, z + 0.85]], 'f', true);

          k0.box([89.46, 3.36, z], [0.03, 0.34, 2.3], C.dark, { ink: 's' }); for (const e of [-0.8, 0.8]) k1.box([89.434, 3.3, z + e], [0.03, 0.2, 0.05], C.steel, { ink: 'r' });
          LS.signs.push({ t: 'Cửa ' + (n + 1) + ' · Ga đến · Arrivals', w: 2.24, h: 0.29, p: [89.4765, 3.36, z], ry: Math.PI / 2, k: 0.56 });
          const zh = rz(Math.round((z + 2 - CZ0) / 2)); k0.box([87.6, 2.72, zh], [1.1, 0.3, 0.045], C.dark, { ink: 's' }); for (const e of [-0.45, 0.45]) { const X = 87.6 + e; k1.rod([X, 2.86, zh], [X, yT(X) - 0.05 - dep(X), zh], 0.01, C.dsteel, { seg: 6 }); }
          for (const s of [-1, 1]) LS.signs.push({ t: s > 0 ? '← ' + (n + 1) + '  Arrivals' : (n + 1) + '  Arrivals →', w: 1.04, h: 0.25, p: [87.6, 2.72, zh + s * 0.025], ry: s > 0 ? 0 : Math.PI });
        });

        for (const z of [-19.4, -16.6, -3.4, 0.4, 28]) {
          for (const e of [-0.45, 0.45]) { k1.box([86.42, H0 + 0.11, z + e], [0.3, 0.025, 0.03], C.dsteel, { ink: 'r' }); for (const d of [-0.12, 0.12]) k1.box([86.42 + d, H0 + 0.055, z + e], [0.025, 0.11, 0.03], C.dsteel, { ink: null }); k1.box([86.29, H0 + 0.25, z + e], [0.025, 0.3, 0.03], C.dsteel, { ink: 'r', rz: 0.12 }); }
          for (let i = 0; i < 4; i++) k1.box([86.335 + i * 0.065, H0 + 0.135, z], [0.052, 0.022, 1.2], C.wood, { ink: 'f' }); for (let i = 0; i < 3; i++) k1.box([86.287 - i * 0.009, H0 + 0.23 + i * 0.075, z], [0.02, 0.058, 1.2], C.wood, { ink: 'f', rz: 0.12 });
        }
        for (const z of [-18, 1.6, 29.1]) { k0.box([86.35, H0 + 0.26, z], [0.24, 0.5, 0.42], C.panel); k1.box([86.35, H0 + 0.525, z], [0.26, 0.03, 0.44], C.dsteel, { ink: 'f' }); for (const e of [-0.1, 0.1]) k1.box([86.474, H0 + 0.4, z + e], [0.008, 0.07, 0.13], C.rubber, { ink: 'f' }); k1.line([86.476, H0 + 0.02, z], [86.476, H0 + 0.5, z], 'f'); }

        const cart = (x, z) => {
          const y = H0, P = (a, b, c) => [x + a, y + b, z + c];
          oq(k1, [P(-0.13, 0.085, -0.3), P(0.13, 0.085, -0.3), P(0.2, 0.12, 0.17), P(-0.2, 0.12, 0.17)], C.steel, P(0, -1, 0)); k1.poly([P(-0.13, 0.092, -0.3), P(0.13, 0.092, -0.3), P(0.2, 0.127, 0.17), P(-0.2, 0.127, 0.17)], 'f', true);
          for (const s of [-1, 1]) { k1.tube([P(s * 0.13, 0.08, -0.3), P(s * 0.205, 0.115, 0.17), P(s * 0.205, 0.44, 0.25)], 0.011, C.alu, { seg: 5, cap: false }); k1.rod(P(s * 0.19, 0.035, 0.19), P(s * 0.215, 0.035, 0.19), 0.035, C.rubber, { seg: 8, ink: 'r' }); k2.rod(P(s * 0.2, 0.05, 0.19), P(s * 0.205, 0.12, 0.18), 0.01, C.dsteel, { seg: 5 }); }
          k1.rod(P(-0.012, 0.03, -0.27), P(0.012, 0.03, -0.27), 0.03, C.rubber, { seg: 8, ink: 'r' }); k2.rod(P(0, 0.03, -0.27), P(0, 0.085, -0.25), 0.01, C.dsteel, { seg: 5 });
          k1.rod(P(-0.215, 0.45, 0.255), P(0.215, 0.45, 0.255), 0.016, C.orange, { seg: 6, ink: 'f' }); k1.rod(P(-0.2, 0.3, 0.215), P(0.2, 0.3, 0.215), 0.008, C.alu, { seg: 4 });
          oq(k1, [P(-0.19, 0.31, 0.2), P(0.19, 0.31, 0.2), P(0.17, 0.33, 0.09), P(-0.17, 0.33, 0.09)], C.alu, P(0, -1, 0)); for (let i = 0; i <= 6; i++) k2.line(P(-0.18 + i * 0.06, 0.14, 0.18), P(-0.18 + i * 0.06, 0.42, 0.245), 'r'); };
        for (const [z0, n] of [[12.6, 11], [-34.2, 11]]) {
          for (const x of [86.5, 87.02]) for (let i = 0; i < n; i++) cart(x, z0 + i * 0.125 + (x > 86.8 && i === n - 1 ? 0.5 : 0));
          for (const x of [86.22, 86.76, 87.3]) { for (const y of [0.1, 0.34]) k0.rod([x, H0 + y, z0 - 0.42], [x, H0 + y, z0 + 1.7], 0.013, C.steel, { seg: 6 }); for (const e of [-0.42, 0.64, 1.7]) { k0.rod([x, H0, z0 + e], [x, H0 + 0.34, z0 + e], 0.016, C.steel, { seg: 6 }); k1.box([x, H0 + 0.006, z0 + e], [0.08, 0.012, 0.08], C.dsteel, { ink: 'r' }); } }
          k0.box([86.76, H0 + 0.03, z0 - 0.45], [1.16, 0.06, 0.05], C.dsteel, { ink: 'f' });
        }
      }
