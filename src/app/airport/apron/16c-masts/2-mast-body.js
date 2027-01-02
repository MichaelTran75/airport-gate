    (function floodMasts() {
      const { C, T2 } = APX, PI = Math.PI, H = 16.4;
      const MATS = [[-36, -44.6], [10, -44.6]].map(([x, z]) => APX.mat(x, 0, z, Math.atan2(z, -12 - x)));
      const RS = (y) => 0.34 - 0.18 * Math.min(1, Math.max(0, (y - 0.4) / (H - 0.4)));
      const J1 = 5.7, J2 = 11.0, PL = 15.45, REST = [J1 + 0.35, J2 + 0.35];
      const ROWS = [16.4, 17.06], LZ = [-1.25, -0.42, 0.42, 1.25], TILT = -0.55, RX = 0.2;
      const inHole = (a) => Math.abs(Math.atan2(Math.sin(a - PI), Math.cos(a - PI))) < PI / 6;

      const M2 = AP.Kit(), M3 = AP.Kit(), M4 = AP.Kit();

      {
        const K = AP.Kit();
        APX.lathe(K, [[0, 0.8], [0.31, 0.8], [0.36, 0.75]], 16, C.wall, { ink: { 0: 'h', 1: 'h', 2: 's' } });
        APX.lathe(K, [[0.36, 0.5], [0.4, 0.5]], 24, C.white, { ink: { 0: 's', 1: 's' } });
        APX.lathe(K, [[0.4, RS(0.4)], [J1, RS(J1)], [J1, RS(J1) + 0.016], [J2, RS(J2) + 0.004], [J2, RS(J2) + 0.018], [H, 0.166], [17.2, 0.155]], 16, C.white, { ink: { 0: 's', 1: 's', 2: 's', 3: 's', 4: 's', 6: 's' } });
        APX.ringPlate(K, PL, 0.05, RS(PL), 0.6, -PI * 5 / 6, PI * 5 / 6, 20, C.white, 's'); APX.ringPlate(K, PL, 0.05, 0.6, 0.75, 0, T2, 24, C.white, 'h');
        for (const y of ROWS) K.box([RX, y, 0], [0.1, 0.1, 3.36], C.white, { ink: 's' });
        APX.lathe(K, [[17.2, 0.17], [17.25, 0.17], [17.25, 0.06], [17.31, 0.06]], 12, C.white, { ink: { 1: 's' } }); APX.lathe(K, [[17.3, 0.09], [17.32, 0.095], [17.42, 0.085], [17.47, 0.045]], 12, C.red, { ink: { 1: 'f' } });
        APX.put(K, scene, { mats: MATS, name: 'mast', cast: true });
      }

      {
        const K = M3, L = M2;
        for (let i = 0; i < 12; i++) {
          const a = (i + 0.5) / 12 * T2, x = 0.435 * Math.cos(a), z = 0.435 * Math.sin(a);
          APX.nut(K, x, 0.4, z, 0.036, 0.008, C.steel, 10); APX.nut(K, x, 0.408, z, 0.026, 0.026, C.dsteel); APX.nut(K, x, 0.434, z, 0.013, 0.03, C.steel, 6);
          APX.gusset(K, i / 12 * T2, 0.4, RS(0.5) - 0.012, 0.475, 0.19, 0.012, C.white, 'f');
        }

        const xd = (y) => RS(y) * Math.cos(PI / 16), door = (ya, yb, w, o, col) => { const q = [[xd(ya) + o, ya, -w], [xd(ya) + o, ya, w], [xd(yb) + o, yb, w], [xd(yb) + o, yb, -w]], p = q.map(v => [v[0] - 0.03, v[1], v[2]]); K.fan(q, col); K.strip([...q, q[0]], [...p, p[0]], col); K.poly(q, 'f', true); };
        door(0.72, 1.24, 0.085, 0.012, C.panel); door(0.75, 1.21, 0.066, 0.018, C.white);
        for (const y of [0.83, 1.13]) K.rod([xd(y) + 0.02, y - 0.03, -0.07], [xd(y) + 0.02, y + 0.03, -0.07], 0.009, C.steel, { seg: 6 });
        K.box([xd(1) + 0.026, 0.98, 0.045], [0.014, 0.05, 0.02], C.dsteel, { ink: 'r' });
        K.box([RS(1.6) - 0.004, 1.6, 0], [0.018, 0.18, 0.24], C.white, { ink: 'f' });

        K.tube([[0.1, 0.43, 0.47], [0.13, 0.41, 0.6], [0.16, 0.38, 0.74], [0.17, 0.3, 0.815], [0.17, 0.03, 0.83]], 0.01, C.copper, { seg: 5 }); K.box([0.17, 0.03, 0.88], [0.13, 0.06, 0.13], C.conc, { ink: 'f' });

        for (let i = 0; i < 4; i++) { const a = PI / 4 + i * PI / 2, x = 1.22 * Math.cos(a), z = 1.22 * Math.sin(a), o = { x, z }; APX.lathe(L, [[0, 0.055], [0.5, 0.055], [0.53, 0.042], [0.545, 0.012]], 10, C.white, o); APX.lathe(L, [[0.34, 0.057], [0.43, 0.057]], 10, C.orange, { x, z, cap: false }); APX.lathe(L, [[0, 0.09], [0.015, 0.09]], 10, C.conc, o); L.poly(APX.arc(0.056, 0, T2, 10, 0.5, x, z), 'f'); }

        const zt = 1.95; L.box([0.1, 0.05, zt], [0.34, 0.1, 0.62], C.conc, { ink: 's' }); L.box([0.1, 0.41, zt], [0.26, 0.62, 0.54], C.wall, { ink: 's' }); L.box([0.11, 0.735, zt], [0.34, 0.03, 0.62], C.white, { ink: 's' });
        for (const s of [-1, 1]) { K.poly([[0.232, 0.13, zt + s * 0.01], [0.232, 0.13, zt + s * 0.255], [0.232, 0.69, zt + s * 0.255], [0.232, 0.69, zt + s * 0.01]], 'f', true); for (let i = 0; i < 5; i++) K.box([0.235, 0.18 + i * 0.022, zt + s * 0.13], [0.012, 0.01, 0.16], C.steel, { ink: false }); for (const y of [0.2, 0.62]) K.box([0.236, y, zt + s * 0.245], [0.016, 0.05, 0.014], C.dsteel, { ink: false }); }
        K.box([0.242, 0.42, zt + 0.035], [0.02, 0.09, 0.018], C.dsteel, { ink: 'r' }); { const q = [[0.234, 0.5, zt - 0.17], [0.234, 0.5, zt - 0.07], [0.234, 0.59, zt - 0.12]]; K.fan(q, C.orange); K.poly(q, 'r', true); }
        K.tube([[0.1, 0.03, zt - 0.31], [0.1, 0.03, 0.8]], 0.022, C.steel, { seg: 6, cap: false });
      }
