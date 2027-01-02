        const TE = [[1.11, 3.4, 'fix'], [3.4, 11.3, 'flap2'], [11.3, 11.45, 'fix'], [11.45, 13.35, 'ail'], [13.35, 13.5, 'fix'],
          [13.5, 20.9, 'flap1'], [20.9, 21.1, 'fix'], [21.1, 29.6, 'ail'], [29.6, 34.37, 'fix']];
        const SPOIL = [[6.3, 8.65], [8.75, 11.2]];
        for (let k = 0; k < 4; k++) SPOIL.push([13.6 + k * 1.8 + 0.03, 13.6 + (k + 1) * 1.8 - 0.03]);
        const KR = []; const addK = (a, b, n, vc) => { const w = (b - a) / n; for (let k = 0; k < n; k++) KR.push([a + k * w + 0.05, a + (k + 1) * w - 0.05, vc]); };
        addK(4.3, 11.15, 3, false); addK(12.75, 20.4, 5, true); addK(21.85, 30.2, 5, true);
        const TRACKS = [6.28, 8.82, 14.82, 18.25];
        const U_FS = 0.15, U_RS = 0.60, U_SP = 0.778, U_FL = 0.745;

        const BAY = { s: 6.27, u: (y) => { const x = gx(-2.27 - 0.07 * Math.max(0, (y + WROOT) / S747 - 4)); return (LEx(y) - x) / (LEx(y) - TEx(y)); } }, bayU = (d) => (y) => BAY.u(y) + d * S747 / (LEx(y) - TEx(y));
        Object.assign(WS, { yOf, LEx, TEx, hT, PT, TE, SPOIL, KR, TRACKS, U_FS, U_RS, U_SP, U_FL });
        return function (sg) {
          const fixed = [];
          fixed.push(solid(sg, 1.11, 34.37, 0, U_RS, SKIN, 10, 1.2));
          for (const [a, b, t] of TE) {
            if (t === 'fix') { fixed.push(solid(sg, a, b, U_RS, 1, SKIN, 6, 1.2)); continue; }
            const bay = t === 'flap2', a1 = bay ? BAY.s : a;
            fixed.push(solid(sg, a1, b, U_RS, U_FL + 0.02, PLATE_LO(0, 0.012), 3, 1));
            if (bay) fixed.push(solid(sg, a, a1, U_RS, bayU(0.06), PLATE_LO(0, 0.012), 5, 1.4), solid(sg, a, a1, bayU(-0.1), bayU(-0.07), INNER(0.004), 1, 1.4), solid(sg, a1 - 0.03, a1, U_RS + 0.005, bayU(-0.07), INNER(0.008), 4, 1));

            const sp = SPOIL.filter(([p, q]) => p >= a - 1e-6 && q <= b + 1e-6);
            let c0 = a; for (const [p, q] of sp) {
              if (p - c0 > 0.05) fixed.push(solid(sg, c0, p - 0.03, U_RS, bay && c0 === a ? bayU(0.42) : U_SP, PLATE_UP(0, 0.012), 5, 1.4));

              const yp = yOf(p), yq = yOf(q), uh = U_RS + 0.005;
              const S = hinged(solid(sg, p, q, uh, U_SP, PLATE_UP(0.004, 0.014), 3, 1), PT(sg, yp, uh, hT(yp, uh) + 0.004), PT(sg, yq, uh, hT(yq, uh) + 0.004));
              plane.add(S.g); WING_MOV.push({ kind: 'sp', g: S.g, H: S.H, axis: S.axis, ang: -45, dx: 0, dy: 0, gnd: q < 12, sg, sp: [p, q] });
              c0 = q + 0.03;
            }
            if (b - c0 > 0.05) fixed.push(solid(sg, c0, b, U_RS, U_SP, PLATE_UP(0, 0.012), 3, 1));
            const ym = yOf((a + b) / 2), ch = LEx(ym) - TEx(ym);
            if (t === 'ail') {
              const A = hinged(solid(sg, a + 0.04, b - 0.04, 0.775, 1, NOSED(0.775, 0.05), 6, 1), PT(sg, yOf(a + 0.04), 0.79, 0), PT(sg, yOf(b - 0.04), 0.79, 0));
              WS.mov.push({ g: A.g, H: A.H, a: a + 0.04, b: b - 0.04, u0: 0.775, u1: 1, sg, kind: 'ail' }); plane.add(A.g); WING_MOV.push({ kind: 'ail', g: A.g, H: A.H, axis: A.axis, sg, out: a > 15, sp: [a, b] }); continue;
            }
            if (t === 'flap2') {
              const uM = 0.95;
              const u1 = bayU(0.02), mainG = mergeGeometries([solid(sg, a + 0.04, a1, u1, uM, NOSED(u1, 0.022), 6, 1.4), solid(sg, a1, b - 0.04, U_FL, uM, NOSED(U_FL, 0.05), 6, 1)]);
              const yA = yOf(a + 0.04), yB = yOf(b - 0.04);
              const M1 = hinged(mainG, PT(sg, yA, U_FL + 0.012, 0), PT(sg, yB, U_FL + 0.012, 0));
              const aftG = solid(sg, a + 0.1, b - 0.1, 0.935, 1, NOSED(0.935, 0.025, 0.8), 4, 1);
              const A2 = PT(sg, yOf(a + 0.1), 0.94, 0), B2 = PT(sg, yOf(b - 0.1), 0.94, 0);
              const M2 = hinged(aftG, A2, B2); M2.g.position.sub(M1.H); M1.g.add(M2.g);
              WS.mov.push({ g: M1.g, H: M1.H, a: a + 0.04, b: a1, u0: u1, u1: uM, sg, kind: 'flap' }, { g: M1.g, H: M1.H, a: a1, b: b - 0.04, u0: U_FL, u1: uM, sg, kind: 'flap' }, { g: M2.g, H: M2.H, a: a + 0.1, b: b - 0.1, u0: 0.935, u1: 1, sg, kind: 'aft' });
              plane.add(M1.g);
              WING_MOV.push({ kind: 'flap', g: M1.g, H: M1.H, axis: M1.axis, ang: 20, dx: -0.30 * (uM - U_FL) * ch, dy: -0.10 * (uM - U_FL) * ch, sg, sp: [a, b], u0: (y) => y < yOf(a1) ? u1(y) : U_FL, u1: uM });
              WING_MOV.push({ kind: 'flap', g: M2.g, H: M2.g.position.clone(), Hw: M2.H, par: WING_MOV[WING_MOV.length - 1], axis: M2.axis, ang: 14, dx: -0.03 * ch, dy: -0.01 * ch, sg, sp: [a, b], u0: () => 0.935, u1: 1 });
            } else {
              const fg = solid(sg, a + 0.04, b - 0.04, U_FL, 1, NOSED(U_FL, 0.05), 6, 1);
              const F = hinged(fg, PT(sg, yOf(a + 0.04), U_FL + 0.012, 0), PT(sg, yOf(b - 0.04), U_FL + 0.012, 0));
              plane.add(F.g); WS.mov.push({ g: F.g, H: F.H, a: a + 0.04, b: b - 0.04, u0: U_FL, u1: 1, sg, kind: 'flap' });
              WING_MOV.push({ kind: 'flap', g: F.g, H: F.H, axis: F.axis, ang: 20, dx: -0.32 * (1 - U_FL) * ch, dy: -0.08 * (1 - U_FL) * ch, sg, sp: [a, b], u0: () => U_FL, u1: 1 });
            }
          }

          for (const [a, b, vc] of KR) {
            const g = solid(sg, a, b, 0.012, 0.135, PLATE_LO(0.008, 0.018), 5, 1);
            const ya = yOf(a), yb = yOf(b);
            const K = hinged(g, PT(sg, ya, 0.012, -hT(ya, 0.012) - 0.008), PT(sg, yb, 0.012, -hT(yb, 0.012) - 0.008));
            plane.add(K.g);
            WING_MOV.push({ kind: 'kr', g: K.g, H: K.H, axis: K.axis, ang: vc ? 125 : 112, dx: 0, dy: 0, sg, sp: [a, b] });
          }
          const st = new THREE.Group(); st.userData.isWing = true;
          st.add(edged(mergeGeometries(fixed), WHITE, { mat: PW_MAT, thresh: 14 })); plane.add(st);

          wb.add(solid(sg, 1.11, 33.0, U_FS - 0.003, U_FS + 0.003, INNER(0.012), 1, 1.2), SPAR, { thresh: 30, soft: true });
          wb.add(solid(sg, 1.11, 32.2, U_RS - 0.006, U_RS - 0.001, INNER(0.012), 1, 1.2), SPAR, { thresh: 30, soft: true });
        };
      })();
