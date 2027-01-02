      function scissor(xf, dir, yB, L, z, aF, aA, barrel) {
        const mk = (zz, hose) => {
          const q = Bag();
          for (const s of [-1, 1]) {
            q.P(L - 0.1, 0.17, 0.1, L / 2, 0, s * zz, WHITE, { soft: true }); q.P(L - 0.5, 0.05, 0.012, L / 2, 0, s * (zz + 0.056), CREAM, { noEdge: true });
            for (const x of [0, L / 2, L]) { q.C(0.13, 0.12, x, 0, s * zz, MID, { axis: 'z', seg: 16 }); q.C(0.05, 0.17, x, 0, s * zz, STEEL, { axis: 'z', seg: 10 }); }
            for (let x = 0.5; x < L - 0.3; x += 0.55) bolt(q, x, 0.05, s * (zz + 0.06), 'z', 0.016);
          }
          for (const x of [L * 0.27, L * 0.73]) q.C(0.05, zz * 2, x, 0, 0, MID, { axis: 'z', seg: 10 });
          if (hose) { for (const o of [0, 0.045]) rod(q, [0.15, 0.1, zz - 0.02 - o], [L * 0.94, 0.1, zz - 0.02 - o], 0.016, DARK, 6); for (let x = 0.4; x < L - 0.3; x += 0.7) q.P(0.05, 0.05, 0.12, x, 0.1, zz - 0.04, STEEL, { noEdge: true }); q.C(0.06, zz * 2, L * aF, 0, 0, STEEL, { axis: 'z', seg: 10 }); }
          else q.C(0.06, z * 2 + 0.24, L / 2, 0, 0, STEEL, { axis: 'z', seg: 12 });
          const g = q.build(); root.add(g); return g;
        };
        const A = mk(z, true), B = mk(z - 0.13, false), car = () => { const q = Bag(); for (const s of [-1, 1]) { q.C(0.095, 0.1, 0, 0, s * (z + 0.02), STEEL, { axis: 'z', seg: 14 }); q.P(0.03, 0.12, 0.015, 0, 0.03, s * (z + 0.075), DARK, { noEdge: true }); } q.C(0.05, z * 2 + 0.1, 0, 0, 0, MID, { axis: 'z', seg: 10 }); const g = q.build(); root.add(g); return g; };
        const c0 = car(), c1 = car(), q0 = Bag(), q1 = Bag();
        for (const s of [-1, 1]) { const zc = s * (z - 0.42); q0.C(0.1, barrel, 0, barrel / 2, zc, MID, { seg: 14 }); q0.C(0.115, 0.08, 0, barrel - 0.04, zc, DARK, { seg: 14 }); q0.C(0.09, 0.16, 0, 0, zc, MID, { axis: 'z', seg: 12 }); q0.P(0.07, 0.05, 0.05, 0.1, barrel - 0.16, zc, STEEL, { noEdge: true }); q0.C(0.016, barrel - 0.3, 0.12, barrel / 2, zc, DARK, { seg: 6, noEdge: true }); q1.C(0.055, barrel, 0, -barrel / 2, zc, STEEL, { seg: 12 }); q1.C(0.085, 0.16, 0, 0, zc, MID, { axis: 'z', seg: 12 }); }
        const cyl = q0.build(), rd = q1.build(); root.add(cyl, rd);
        return { c0, c1, set(yT) {
          const h = Math.max(0.05, yT - yB), sp = Math.sqrt(Math.max(0.01, L * L - h * h)), a = Math.atan2(h, sp);
          A.position.set(xf, yB, 0); A.rotation.set(0, dir > 0 ? 0 : Math.PI, 0); A.rotation.z = a;
          B.position.set(xf + dir * sp, yB, 0); B.rotation.set(0, dir > 0 ? Math.PI : 0, 0); B.rotation.z = a;
          c0.position.set(xf + dir * sp, yB, 0); c1.position.set(xf + dir * sp, yT, 0); c0.rotation.z = c1.rotation.z = -dir * sp / 0.095;
          const px = xf + dir * sp * aF, py = yB + h * aF, ax = xf + dir * aA, ay = yB - 0.02, an = Math.atan2(py - ay, px - ax) - Math.PI / 2;
          cyl.position.set(ax, ay, 0); cyl.rotation.z = an; rd.position.set(px, py, 0); rd.rotation.z = an;
        } };
      }
      const sc = [scissor(X1, -1, yB1, L1, 0.95, 0.42, 0.9, 1.08), scissor(X2, 1, yB2, L2, 0.8, 0.42, 1.9, 0.92)];
