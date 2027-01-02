        const floor = (z0, z1, y, inset, col) => { for (let z = z0; z < z1 - 1e-6; z += 1.0) { const zb = Math.min(z1, z + 1.0), zm = (z + zb) / 2, w = 2 * (Math.min(hwAt(z, y), hwAt(zb, y)) - inset); if (w > 0.3) B(zm, y - 0.03, 0, zb - z, 0.06, w, col, { noEdge: true }); } };
        floor(-26.3, 32.4, MD, 0.08, CREAM);

        const SEAT = { e: { w: 0.46, a: 0.48, c: ECO }, w: { w: 0.5, a: 0.5, c: ECO }, j: { w: 0.66, a: 0.55, c: BIZ }, f: { w: 0.82, a: 0.6, c: FST } };

        const SEATS = [], ROWS = [];
        function seat(z, l, k, y0, aisle) {
          SEATS.push({ z, l, k, y: y0, aisle }); const S = SEAT[k], bed = k === 'j' || k === 'f';
          B(z, y0 + 0.24, l, S.a, 0.48, S.w * 0.92, S.c, bed ? {} : { noEdge: true }); B(z - S.a / 2 + 0.05, y0 + 0.8, l, 0.1, 0.7, S.w * 0.92, S.c);
        }

        function row(z, k, cfgs, y0 = MD, hwFix, cap = 99) {
          const S = SEAT[k], avail = (hwFix ?? Math.min(hwAt(z - 0.4, y0 + 0.15), hwAt(z + 0.3, y0 + 0.15), hwAt(z, y0 + 0.65)) - 0.12) * 2;
          const cfg = cfgs.find(c => c.reduce((a, n) => a + n, 0) <= cap && c.reduce((a, n) => a + n * S.w, 0) + (c.length - 1) * S.a <= avail); if (!cfg) return 0;
          let x = -(cfg.reduce((a, n) => a + n * S.w, 0) + (cfg.length - 1) * S.a) / 2, cnt = 0;
          const ai = []; { let q = x; for (let b = 0; b < cfg.length - 1; b++) { q += cfg[b] * S.w; ai.push(q + S.a / 2); q += S.a; } } ROWS.push({ z, k, y: y0, ai });
          cfg.forEach((n, bi) => { for (let i = 0; i < n; i++) { const l = x + (i + 0.5) * S.w; seat(z, l, k, y0, Math.sign(ai.reduce((m, q) => Math.abs(q - l) < Math.abs(m - l) ? q : m, 1e9) - l)); cnt++; } x += n * S.w + S.a; });
          return cnt;
        }

        const bins = (z0, z1, centre) => {
          const n = Math.max(1, Math.round((z1 - z0) / 1.5)), L = (z1 - z0) / n;
          for (let k = 0; k < n; k++) { const zm = z0 + (k + 0.5) * L;
            for (const s of [-1, 1]) B(zm, 2.48, s * 9, L - 0.04, 0.45, 0.62, CREAM);
            if (centre) B(zm, 2.6, 0, L - 0.04, 0.4, 1.5, CREAM); }
        };
        const hwBox = (z, dz) => Math.min(hwAt(z - dz / 2, MD + 0.1), hwAt(z + dz / 2, MD + 0.1), hwAt(z, MD + 2.1)) - 0.05;
        const lav = (z, l) => { const m = hwBox(z, 1.0) - 0.475; B(z, MD + 1.05, Math.sign(l) * Math.min(Math.abs(l), m), 1.0, 2.1, 0.95, GAL); };
        const galley = (z, l, w) => { const m = hwBox(z, 0.8); w = Math.min(w, 2 * (m - Math.abs(l))); B(z, MD + 0.55, l, 0.8, 1.1, w, GAL); B(z, MD + 1.65, l, 0.5, 0.9, w, GAL); };
        const N = { f: 0, j: 0, w: 0, e: 0 };

        for (const z of [29.2, 27.55]) N.f += row(z, 'f', [[1, 2, 1]]);
        galley(26.0, 0, 1.8); lav(26.0, -2.0); lav(26.0, 2.0);
        for (let z = 25.0; z > 16.5; z -= 1.2) N.j += row(z, 'j', [[2, 2, 2]]);
        bins(16.1, 25.5, true);
        galley(12.4, 1.2, 1.6); lav(12.4, -0.6);
        for (let z = 11.5; z > 8.0; z -= 1.0) N.w += row(z, 'w', [[2, 4, 2]]);
        bins(7.9, 12.0, true); lav(7.3, -0.6); lav(7.3, 0.6);
        const Y = (z, cfgs) => { const c = row(z, 'e', cfgs, MD, undefined, 244 - N.e); N.e += c; return c; };
        for (let z = 6.6; z > 2.3; z -= 0.81) Y(z, [[3, 4, 3]]);
        for (let z = 0.6; z > -8.6; z -= 0.81) Y(z, [[3, 4, 3]]);
        bins(-8.8, 6.9, true);
        galley(-10.0, 0, 2.4); lav(-9.6, -2.1); lav(-9.6, 2.1); lav(-10.7, -2.1); lav(-10.7, 2.1);
        let zE = -11.6; for (; zE > -22.9 && N.e < 244; zE -= 0.81) Y(zE, [[3, 4, 3], [3, 3, 3], [2, 4, 2], [2, 3, 2], [2, 2, 2], [2, 2], [2]]);
        bins(zE + 0.4, -11.3, true);
        for (let z = zE - 0.3; z > -23.4; z -= 1.15) { lav(z, -1.5); lav(z, 1.5); }
        galley(-24.4, 0, 2.6); galley(-25.4, 0, 2.2);
        B(-19.0, 3.55, 0, 6.0, 0.75, 2.4, SHELL);

        for (let i = 0; i < 14; i++) {
          const t = i / 13, z = 15.85 - 2.45 * t, l = -1.45 + 0.4 * Math.sin(Math.PI * t), y = MD + (i + 1) * (UD - MD) / 14;
          B(z, y - 0.02, l, 0.28, 0.04, 0.95, SHELL, { ry: 0.35 * (t - 0.5) });
          B(z, y + 0.5, l - 0.5, 0.05, 1.0, 0.04, GAL, { noEdge: true });
        }
