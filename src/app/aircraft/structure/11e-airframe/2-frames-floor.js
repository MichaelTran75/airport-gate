        const FR = []; for (let z = -36.45; z < 2.2; z += 0.5) FR.push(z); for (let z = 2.35; z < 13; z += 0.5) FR.push(z); for (let z = 13.45; z < 26.6; z += 0.5) FR.push(z); for (let z = 27.1; z < 32.7; z += 0.5) FR.push(z);
        const heavy = (z) => z < -28 && [-28.95, -30.95, -33.45, -35.95].some(q => Math.abs(z - q) < 0.02);
        const ring = (z, dp, k = 's') => {
          let run = []; const fl = 0.028 * S747, flush = () => { if (run.length > 1) { const A = run.map(t => skP(z, t, 0.025)), B = run.map(t => skP(z, t, dp)); K.strip(A, B, C.frame); K.strip(B.map(p => [p[0] - fl, p[1], p[2]]), B.map(p => [p[0] + fl, p[1], p[2]]), C.beam); K.poly(B, k); if (run.length < N) { K.line(A[0], B[0], k); K.line(A[A.length - 1], B[B.length - 1], k); } } run = []; };
          for (let i = 0; i <= N; i++) { const t = -Math.PI / 2 + i / N * TAU, c = Math.cos(t), th = t; if (cutout(z, c < 0 ? Math.PI - th : th, c < 0 ? -1 : 1)) flush(); else run.push(th); } flush();
        };
        for (const z of FR) ring(z, heavy(z) ? 0.36 : 0.13);

        for (let i = 0; i < 64; i++) {
          const th = -Math.PI / 2 + (i + 0.5) / 64 * TAU, sd = Math.cos(th) < 0 ? -1 : 1, tr = sd < 0 ? Math.PI - th : th; let A = [], B = []; const flush = () => { if (A.length > 1) { K.strip(A, B, C.web); K.poly(B, 'f'); } A = []; B = []; };
          for (let z = -36.4; z <= 32.8; z += 0.8) { const y = yMof(skRaw(z, tr)); if ((y > 1.5 && y < 1.94 && z > -23.6 && z < 32.2) || cutout(z, tr, sd, 0.12)) { flush(); continue; } A.push(skP(z, th, 0.02)); B.push(skP(z, th, 0.062)); } flush();
        }

        const doorway = (z0, hw, y0, y1, sds, ystep) => { for (const sd of sds) {
          for (const e of [-1, 1]) { const zz = z0 + e * (hw + 0.07), P = []; for (let k = 0; k <= 8; k++) P.push(y0 - 0.1 + (y1 - y0 + 0.2) * k / 8); const A = P.map(y => skS(zz, y, sd, 0.02)), B = P.map(y => skS(zz, y, sd, 0.19)); K.strip(A, B, C.beam); K.poly(B, 'h'); K.poly(A, 's');
            for (let k = 0; k < ystep; k++) { const p = skS(z0 + e * (hw + 0.01), y0 + (y1 - y0) * (k + 0.7) / (ystep + 0.4), sd, 0.09); K.box(p, [0.05 * S747, 0.07 * S747, 0.07 * S747], C.steel, { ink: 'f' }); } }
          for (const y of [y0 - 0.06, y1 + 0.06]) { const A = [], B = []; for (let k = -4; k <= 4; k++) { A.push(skS(z0 + k / 4 * (hw + 0.07), y, sd, 0.02)); B.push(skS(z0 + k / 4 * (hw + 0.07), y, sd, 0.19)); } K.strip(A, B, C.beam); K.poly(B, 'h'); } } };
        for (const z of DOORZ) { doorway(z, 0.55, 0.75, 2.7, [-1, 1], 6); for (const sd of [-1, 1]) { K.tube([skS(z + 0.6, 1.5, sd, 0.16), skS(z + 0.3, 1.56, sd, 0.28), skS(z, 1.62, sd, 0.12)], 0.03 * S747, C.mech); K.rod(skS(z - 0.16, 1.9, sd, 0.1), skS(z + 0.16, 1.9, sd, 0.1), 0.016 * S747, C.hyd); K.box(skS(z, 1.02, sd, 0.13), [0.72 * S747, 0.34 * S747, 0.16 * S747], C.air, { ink: 'f' }); } }
        doorway(20.8, 0.6, 3.43, 5.38, [-1, 1], 6); doorway(17.5, 1.32, -1.23, 0.45, [1], 5); doorway(-13.0, 1.32, -1.23, 0.45, [1], 5); doorway(-19.5, 0.56, -0.95, 0.25, [1], 3);

        const beam = (z, y1, dep, inset) => {
          const w = Math.min(hwS(z, y1), hwS(z, y1 - dep)) - inset; if (w < 0.4) return; const y0 = y1 - dep, f = 0.05 * S747;
          K.quad(P3(z, y0, -w), P3(z, y0, w), P3(z, y1, w), P3(z, y1, -w), C.beam);
          for (const y of [y0, y1]) { const a = P3(z, y, -w), b = P3(z, y, w); K.quad([a[0] - f, a[1], a[2]], [b[0] - f, b[1], b[2]], [b[0] + f, b[1], b[2]], [a[0] + f, a[1], a[2]], C.frame); K.line(a, b, 's'); }
          for (let l = 0.22; l < w - 0.15; l += 0.45) for (const s of [-1, 1]) K.loop(P3(z, (y0 + y1) / 2, s * l), [0, dep * 0.29 * S747, 0], [0, 0, dep * 0.4 * S747], 'f', 10);
          return w;
        };
        for (const z of FR) {
          if (z > -26.4 && z < 32.4) beam(z, 0.685, 0.21, 0.14);
          if (z > 13.1 && z < 31.1) beam(z, 3.365, 0.15, 0.2);
          if (z > -26 && z < 30 && !(z < zFS + 0.3 && z > WELL - 0.1) && hwS(z, 0.3) > 2.35) for (const s of [-1, 1]) K.rod(P3(z, 0.475, s * 2.18), P3(z, lowY(z, 2.18) + 0.1, s * 2.18), 0.026 * S747, C.steel, { seg: 6 });
        }
        for (const [y, ls, z0, z1] of [[0.762, [0.3, 0.75, 1.2, 1.65, 2.1, 2.55, 2.9], -26, 32], [3.445, [0.42, 0.9, 1.4, 1.85], 13.2, 27.2]]) for (const l of ls) for (const s of [-1, 1]) {
          let P = []; const flush = () => { if (P.length > 1) { const w = 0.02 * S747; K.strip(P.map(p => add(p, [0, 0, -w])), P.map(p => add(p, [0, 0, w])), C.steel); K.poly(P, 's'); } P = []; };
          for (let z = z0; z <= z1; z += 1) { if (hwS(z, y) - 0.16 > l) P.push(P3(z, y, s * l)); else flush(); } flush();
        }

        for (const [z0, z1] of [[11.6, 23.0], [-16.0, -8.2]]) for (const l of [-1.35, -0.45, 0.45, 1.35]) {
          for (let z = z0; z < z1; z += 0.28) { const y = Bm(z) + 0.36; if (hwS(z, y) < Math.abs(l) + 0.12) continue; K.rod(P3(z, y, l - 0.1), P3(z, y, l + 0.1), 0.026 * S747, C.steel, { seg: 6 }); }
          for (const e of [-0.12, 0.12]) { const P = []; for (let z = z0; z <= z1; z += 1) if (hwS(z, Bm(z) + 0.33) > Math.abs(l) + 0.14) P.push(P3(z, Bm(z) + 0.33, l + e)); if (P.length > 1) { K.strip(P, P.map(p => add(p, [0, 0.07 * S747, 0])), C.beam); K.poly(P.map(p => add(p, [0, 0.07 * S747, 0])), 'f'); } }
        }
        for (const zc of [17.5, -13.0]) for (let i = -5; i <= 5; i++) for (let j = 0; j < 7; j++) { const z = zc + i * 0.2, l = 0.7 + j * 0.2, y = Bm(z) + 0.4; if (hwS(z, y) > l + 0.1) K.loop(P3(z, y + 0.02, l), [0.03 * S747, 0, 0], [0, 0, 0.03 * S747], 'f', 8); }
