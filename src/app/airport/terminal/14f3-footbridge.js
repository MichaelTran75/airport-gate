      {
        const C = AP.COL, { bar, oq } = LSK, { k0, k1, k2 } = LS;
        const AX = 60, AZ0 = Z1 + 0.34, AZ1 = 66, AL = AZ1 - AZ0, AZC = (AZ0 + AZ1) / 2, HW = 1.6, TX = 1.73, YB = 2.12, YT = FL + 3.1, PN = 1.6, zN = (k) => Z1 + k * PN, NK = 17, PIER = [46, 54, 62];

        tb.P(2 * HW + 0.06, 0.1, AL, AX, FL - 0.05, AZC, MID, { soft: true }); tb.P(3.84, 0.14, AL, AX, FL + 3.29, AZC, WHITE, { soft: true });
        for (const s of [-1, 1]) {
          tb.P(0.06, 1.55, AL, AX + s * HW, FL + 0.775, AZC, CREAM, { soft: true }); tb.P(0.06, 0.56, AL, AX + s * HW, FL + 2.93, AZC, CREAM, { soft: true });
          tb.P(0.03, 1.1, AL - 0.1, AX + s * HW, FL + 2.1, AZC, GLASS, { noEdge: true });
          for (const y of [FL + 1.55, FL + 2.65]) k0.box([AX + s * HW, y, AZC], [0.1, 0.05, AL], C.white, { ink: 'f' });
          for (let k = 1; k <= 34; k++) { const z = Z1 + k * 0.8; if (z < AZ1 - 0.2) k0.box([AX + s * HW, FL + 2.1, z], [k % 2 ? 0.045 : 0.09, 1.06, k % 2 ? 0.035 : 0.06], C.white, { ink: 'f' }); }
          for (let k = 1; k <= 34; k++) { const z = Z1 + k * 0.8; if (z > AZ1 - 0.2) continue; const X = AX + s * (HW + 0.034); k1.line([X, FL + 0.02, z], [X, FL + 1.52, z], 'f'); k1.line([X, FL + 2.68, z], [X, FL + 3.2, z], 'f'); }

          const X = AX + s * TX, z0 = zN(0) + 0.42, z1 = AZ1 - 0.1;
          k0.box([X, YB, (z0 + z1) / 2], [0.14, 0.18, z1 - z0], C.steel); k0.box([X, YT, (z0 + z1) / 2], [0.14, 0.14, z1 - z0], C.steel);
          for (let k = 0; k <= NK; k++) {
            const z = k ? zN(k) : z0 + 0.05; k0.box([X, (YB + YT) / 2, z], [0.08, YT - YB - 0.16, 0.08], C.steel, { ink: 's' });
            for (const [y, e] of [[YB + 0.1, 1], [YT - 0.08, -1]]) { const a = [[-0.2, 0], [0.2, 0], [0.12, 0.2], [-0.12, 0.2]].map(([u, v]) => [X + s * 0.05, y + e * v, z + (k || u > 0 ? u : u * 0.2)]); oq(k1, a, C.dsteel, [AX, y, z]); k1.poly(a.map(p => [p[0] + s * 0.004, p[1], p[2]]), 'f', true); for (const u of [-0.07, 0.07]) for (const v of [0.05, 0.13]) k2.rod([X + s * 0.05, y + e * v, z + u], [X + s * 0.066, y + e * v, z + u], 0.013, C.steel, { seg: 6 }); }
            if (k < NK) { const up = k % 2 === 0, za = k ? z : z, zb = zN(k + 1); bar(k0, [X, up ? YB + 0.08 : YT - 0.06, za], [X, up ? YT - 0.06 : YB + 0.08, zb], 0.055, 0.075, C.steel, 's', { ends: false }); }
          }

          k0.box([AX + s * 1.98, FL + 3.27, AZC], [0.12, 0.12, AL + 0.04], C.white, { ink: 's' }); k1.box([AX + s * 1.98, FL + 3.332, AZC], [0.09, 0.006, AL], C.dsteel, { ink: null });
          k1.rod([AX + s * (HW - 0.09), FL + 0.45, AZ0 + 0.1], [AX + s * (HW - 0.09), FL + 0.45, AZ1 - 0.15], 0.014, C.wood, { seg: 6 }); for (let k = 1; k <= NK; k++) k2.rod([AX + s * (HW - 0.03), FL + 0.42, zN(k)], [AX + s * (HW - 0.09), FL + 0.44, zN(k)], 0.008, C.dsteel, { seg: 5 });
        }

        for (let k = 1; k <= NK; k++) { const z = zN(k); k0.box([AX, 2.115, z], [2 * TX - 0.14, 0.17, 0.09], C.steel, { ink: 's' }); k1.box([AX, FL + 3.16, z], [2 * TX - 0.14, 0.11, 0.07], C.steel, { ink: 'f' }); k1.box([AX, FL + 3.085, z - 0.8], [0.1, 0.03, 1.35], C.lamp, { ink: 'f' }); for (const e of [-0.4, 0.4]) k2.rod([AX, FL + 3.1, z - 0.8 + e], [AX, FL + 3.22, z - 0.8 + e], 0.006, C.dsteel, { seg: 4 });
          if (k < NK) for (const e of [-1, 1]) k1.rod([AX + e * 1.6, 2.06, z + 0.06], [AX - e * 1.6, 2.06 + (e > 0 ? 0 : 0.02), z + PN - 0.06], 0.012, C.dsteel, { seg: 5 }); }
        for (const x of [-0.7, 0.7]) k1.box([AX + x, 2.165, AZC], [0.06, 0.07, AL - 0.2], C.steel, { ink: 'f' });

        for (let k = 1; k <= 68; k++) { const z = Z1 + k * 0.4; if (z > AZ0 + 0.05 && z < AZ1 - 0.05) k1.box([AX, FL + 3.372, z], [3.78, 0.024, 0.014], C.panel, { ink: k % 2 ? 'f' : 's' }); }
        k1.box([AX, FL + 3.39, AZC], [0.16, 0.03, AL], C.white, { ink: 'f' });

        for (const z of PIER) {
          const yc = 1.93, hz = 0.42, pr = [[-1.95, yc], [-1.95, yc - 0.18], [-0.42, yc - 0.42], [0.42, yc - 0.42], [1.95, yc - 0.18], [1.95, yc]].map(([x, y]) => [AX + x, y]);
          for (const e of [-1, 1]) { oq(k0, pr.map(p => [p[0], p[1], z + e * hz]), C.conc, [AX, yc - 0.1, z]); k0.poly(pr.map(p => [p[0], p[1], z + e * hz]), 's', true); }
          for (let i = 0; i < 6; i++) { const a = pr[i], b = pr[(i + 1) % 6]; oq(k0, [[a[0], a[1], z - hz], [b[0], b[1], z - hz], [b[0], b[1], z + hz], [a[0], a[1], z + hz]], C.conc, [AX, yc - 0.1, z]); k0.line([a[0], a[1], z - hz], [a[0], a[1], z + hz], 's'); }
          k0.rod([AX, H0 + 0.05, z], [AX, yc - 0.42, z], 0.3, C.conc, { seg: 20, ink: 's' }); for (const y of [0.55, 1.05]) k1.poly(Array.from({ length: 20 }, (_, i) => [AX + 0.302 * Math.cos(i * Math.PI / 10), H0 + y, z + 0.302 * Math.sin(i * Math.PI / 10)]), 'f', true);
          k0.box([AX, H0 + 0.03, z], [1.3, 0.06, 1.3], C.conc, { ink: 's' }); k1.box([AX, H0 + 0.075, z], [0.9, 0.03, 0.9], C.conc, { ink: 'f' });
          for (const s of [-1, 1]) {
            const x = AX + s * TX, fix = z === 54; k1.box([x, yc + 0.012, z], [0.3, 0.024, 0.3], C.conc, { ink: 'f' }); k0.rod([x, yc + 0.024, z], [x, yc + 0.07, z], 0.09, C.dsteel, { seg: 12, ink: 'f' }); k1.box([x, yc + 0.082, z], [0.24, 0.024, fix ? 0.24 : 0.4], C.steel, { ink: 'f' });
            if (!fix) for (const e of [-1, 1]) k2.box([x + e * 0.13, yc + 0.075, z], [0.018, 0.05, 0.4], C.dsteel, { ink: 'r' }); k1.box([x - s * 0.3, yc + 0.06, z], [0.12, 0.12, 0.24], C.conc, { ink: 'f' });

            const zo = z + 0.49; k0.tube([[AX + s * 1.98, FL + 3.22, zo], [AX + s * 1.9, FL + 3.0, zo], [AX + s * 1.9, 1.9, zo], [AX + s * 1.72, 1.66, zo], [AX + s * 0.2, 1.3, zo], [AX + s * 0.14, 1.18, z + 0.31], [AX + s * 0.14, H0 + 0.02, z + 0.31]], 0.036, C.white, { seg: 7 }); for (const y of [2.6, 3.7, 4.8]) k1.box([AX + s * 1.85, y, zo - 0.0], [0.1, 0.03, 0.09], C.dsteel, { ink: 'r' }); for (const y of [0.45, 0.95]) k1.box([AX + s * 0.14, H0 + y, z + 0.31], [0.1, 0.025, 0.075], C.dsteel, { ink: 'r' });
          }
        }

        const ringY = [FL - 0.02, FL + 3.3], frame = (K, z, d, t, hw, col, ink) => { for (const s of [-1, 1]) K.box([AX + s * hw, (ringY[0] + ringY[1]) / 2, z], [t, ringY[1] - ringY[0] + t, d], col, { ink }); for (const y of ringY) K.box([AX, y, z], [2 * hw - t, t, d], col, { ink }); };
        frame(k0, Z1 + 0.08, 0.1, 0.14, 1.66, C.white, 's'); for (let i = 0; i < 4; i++) frame(k1, Z1 + 0.155 + i * 0.045, 0.024, i % 2 ? 0.07 : 0.1, 1.64, C.rubber, 'f'); frame(k0, AZ0, 0.05, 0.12, 1.65, C.white, 's');
        k1.box([AX, FL + 0.012, Z1 + 0.24], [3.0, 0.014, 0.42], C.steel, { ink: 'f' });
        for (const s of [-1, 1]) { k0.box([AX + s * 0.44, FL + 0.66, Z1 + 0.05], [0.84, 1.3, 0.02], C.glass, { ink: 's' }); for (const e of [-0.4, 0.4]) k1.box([AX + s * 0.44 + e, FL + 0.66, Z1 + 0.065], [0.04, 1.3, 0.03], C.white, { ink: 'f' }); k2.rod([AX + s * 0.1, FL + 0.35, Z1 + 0.1], [AX + s * 0.1, FL + 0.75, Z1 + 0.1], 0.012, C.steel, { seg: 6 }); }

        frame(k0, AZ1 - 0.05, 0.1, 0.14, 1.63, C.white, 's'); { const z = AZ1 - 0.05; LS.gl.quad([AX - 1.56, FL + 0.05, z], [AX + 1.56, FL + 0.05, z], [AX + 1.56, FL + 3.22, z], [AX - 1.56, FL + 3.22, z], C.glass);
          for (const x of [-0.78, 0, 0.78]) k0.box([AX + x, FL + 1.64, z], [0.05, 3.18, 0.07], C.white, { ink: 'f' }); for (const y of [1.1, 2.2]) k0.box([AX, FL + y, z], [3.12, 0.05, 0.07], C.white, { ink: 'f' }); for (const y of [0.25, 0.5]) k1.rod([AX - 1.55, FL + y, z - 0.12], [AX + 1.55, FL + y, z - 0.12], 0.014, C.steel, { seg: 6 });
          k0.box([AX, FL + 2.5, z + 0.055], [1.5, 0.3, 0.03], C.dark, { ink: 's' }); LS.signs.push({ t: 'Concourse B →', w: 1.44, h: 0.25, p: [AX, FL + 2.5, z + 0.073] }); }
        LSK.done(LS, scene, 'landside', { m1: 1.5, m2: 4 });
      }
