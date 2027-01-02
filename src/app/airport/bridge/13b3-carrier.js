      {
        const [A, B, C] = TK, a1 = secs[1][0], a2 = secs[2][0], ZF = -0.4, XC = 7.18;

        A.M.box([(1.35 + XC) / 2, -0.095, -0.12], [XC - 1.35, 0.008, 0.18], AC.steel, { ink: 'f' }); for (const d of [-0.21, -0.03]) A.M.box([(1.35 + XC) / 2, -0.08, d], [XC - 1.35, 0.035, 0.006], AC.steel, { ink: 'f' });
        for (const d of [-0.17, -0.12, -0.07]) A.M.rod([1.3, -0.078, d], [XC, -0.078, d], 0.012, AC.black, { seg: 5 });
        for (let x = 1.6; x < XC; x += 1.2) for (const d of [-0.215, -0.025]) A.M.box([x, -0.055, d], [0.03, 0.09, 0.008], AC.steel, { ink: 'r' });

        const yR = -0.165, rx0 = a1 - 3.75, rx1 = a1 + 0.35;
        for (const [y, w, h] of [[yR + 0.022, 0.05, 0.008], [yR - 0.022, 0.05, 0.008], [yR, 0.008, 0.044]]) B.M.box([(rx0 + rx1) / 2, y, ZF], [rx1 - rx0, h, w], AC.white, { ink: h < 0.01 ? 's' : null });
        for (const x of [rx1 - 0.05, a1 + 0.06]) { B.M.box([x, -0.112, ZF], [0.05, 0.06, 0.012], AC.steel, { ink: 'f' }); B.M.box([x, -0.0765, 0], [0.05, 0.025, 1.52], AC.panel, { ink: 'f' }); }
        for (const d of [-0.045, 0.045]) A.M.box([XC - 0.12, -0.125, ZF + d], [0.05, 0.19, 0.01], AC.steel, { ink: 'f' }); A.S.rod([XC - 0.12, yR - 0.04, ZF - 0.05], [XC - 0.12, yR - 0.04, ZF + 0.05], 0.013, AC.rubber, { seg: 8, ink: 'r' }); A.M.box([XC - 0.12, -0.03, ZF], [0.08, 0.02, 0.14], AC.steel, { ink: 'r' });

        A.M.tube([[XC, -0.078, -0.12], [XC + 0.02, -0.1, -0.22], [XC + 0.02, -0.225, ZF + 0.07], [XC + 0.02, -0.235, ZF]], 0.018, AC.black, { seg: 6 }); A.M.box([XC + 0.02, -0.13, ZF + 0.075], [0.04, 0.22, 0.01], AC.steel, { ink: 'f' }); A.M.box([XC + 0.02, -0.235, ZF + 0.01], [0.04, 0.03, 0.14], AC.steel, { ink: 'f' });

        const N = 6, LC = 0.74, SEG = 10, yT = yR - 0.075, tk = duo().M;
        tk.box([0, 0.03, 0], [0.05, 0.03, 0.03], AC.steel, { ink: 'f' }); for (const d of [-0.02, 0.02]) tk.rod([d, 0.062, -0.022], [d, 0.062, 0.022], 0.012, AC.dsteel, { seg: 8 }); tk.box([0, 0, 0], [0.032, 0.035, 0.085], AC.orange, { ink: 'f' });
        const setT = flock(tk, N - 1, secG[1], { name: 'festoonCar', min: 2 });
        const lk = AP.Kit(); for (const d of [-0.026, 0, 0.026]) lk.box([0.5, 0, d], [1, 0.012, 0.02], AC.black, { ink: null }); const setL = flock(lk, N * SEG, secG[1], { name: 'festoonCable', min: 2 });
        const loop = (p, sag) => { const Q = []; for (let i = 0; i <= SEG; i++) { const u = i / SEG, v = 2 * u - 1; Q.push([p * (u + 0.07 * Math.sin(2 * Math.PI * u)), -sag * (1 - v * v * (0.6 + 0.4 * v * v)), ZF]); } return Q; };
        const lenOf = (Q) => Q.reduce((l, q, i) => i ? l + Math.hypot(q[0] - Q[i - 1][0], q[1] - Q[i - 1][1]) : 0, 0);
        MOV.push((r) => {
          const xa = XC + 0.02 + r / 2, xb = a1 + 0.05, p = (xb - xa) / N; let lo = 0, hi = 0.5; for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; lenOf(loop(p, m)) < LC ? lo = m : hi = m; }
          const Q = loop(p, lo), T4 = [], L4 = []; for (let i = 1; i < N; i++) T4.push(new THREE.Matrix4().makeTranslation(xa + i * p, yT, ZF));
          for (let i = 0; i < N; i++) for (let j = 0; j < SEG; j++) { const o = (q) => [q[0] + xa + i * p, q[1] + yT, q[2]]; L4.push(segMat(o(Q[j]), o(Q[j + 1]), 0.006)); }
          setT(T4); setL(L4);
        });
        B.M.box([a1 + 0.05, yT, ZF], [0.05, 0.05, 0.11], AC.steel, { ink: 'f' }); B.M.box([a1 + 0.05, -0.16, ZF - 0.05], [0.05, 0.15, 0.01], AC.steel, { ink: 'f' });

        const xm = a2 - 2.5, ZC = -0.62; for (const d of [0, 1]) B.M.tube([[a1 + 0.08, yT, ZF - 0.05], [a1 + 0.2, yT, ZF - 0.08], [a1 + 0.35, -0.103, -0.47 - d * 0.035], [xm - 0.25, -0.103, -0.47 - d * 0.035], [xm - 0.02, -0.1, -0.575]], 0.012, AC.steel, { seg: 6 });
        for (let x = a1 + 0.9; x < xm - 0.4; x += 0.8) B.S.box([x, -0.103, -0.4875], [0.02, 0.035, 0.075], AC.dsteel, { ink: 'r' });

        const RB = 0.075, yL = -0.3, xf = a2 - 1.5, t0 = a2 - 2.78, t1 = a2 + 0.3, LF = 1.1;
        C.M.box([(t0 + t1) / 2, yL - 0.026, ZC], [t1 - t0, 0.01, 0.13], AC.white, { ink: 's' }); for (const d of [-0.065, 0.065]) C.M.box([(t0 + t1) / 2, yL, ZC + d], [t1 - t0, 0.06, 0.008], AC.white, { ink: 's' });
        for (let x = t0 + 0.2; x < t1; x += 0.4) C.S.box([x, yL, ZC - 0.074], [0.02, 0.06, 0.012], AC.panel, { ink: 'r' });
        for (const x of [a2 + 0.08, t1 - 0.04]) for (const d of [-0.073, 0.073]) C.M.box([x, -0.2, ZC + d], [0.05, 0.17, 0.008], AC.steel, { ink: 'f' });
        C.M.box([a2 + 0.18, -0.125, ZC], [0.3, 0.014, 0.17], AC.steel, { ink: 'f' });
        C.M.tube([[t0 + 0.05, yL - 0.04, ZC - 0.06], [t0 + 0.05, yL - 0.04, -0.85], [t0 + 0.05, -0.12, -0.85]], 0.01, AC.steel, { seg: 6 }); C.M.rod([t0 + 0.05, -0.142, -0.86], [t0 + 0.05, -0.142, -0.77], 0.024, AC.rubber, { seg: 10, ink: 'f' });
        B.M.box([xm, -0.105, ZC], [0.09, 0.045, 0.1], AC.steel, { ink: 'f' });
        const NL = 24, pit = (LF + Math.PI * RB) / NL, ck = AP.Kit();
        for (const d of [-0.044, 0.044]) ck.box([0, 0, d], [pit * 1.12, 0.036, 0.01], AC.black, { ink: 'f' }); for (const y of [-0.014, 0.014]) ck.box([0, y, 0], [pit * 0.45, 0.006, 0.08], AC.dsteel, { ink: null });
        const setC = flock(ck, NL, secG[2], { name: 'cableChain', min: 2 });
        MOV.push((r) => {
          const x1 = xm + r / 2, xb = (xf + x1 - LF) / 2, l0 = xf - xb, arc = Math.PI * RB, out = [];
          for (let i = 0; i < NL; i++) { let s = (i + 0.5) * pit, x, y, th; if (s < l0) { x = xf - s; y = yL; th = Math.PI; } else if (s < l0 + arc) { th = (s - l0) / RB; x = xb - RB * Math.sin(th); y = yL + RB - RB * Math.cos(th); th = Math.PI - th; } else { x = xb + s - l0 - arc; y = yL + 2 * RB; th = 0; }
            out.push(new THREE.Matrix4().makeRotationZ(th).setPosition(x, y, ZC)); }
          setC(out);
        });
        for (const d of [-0.02, 0.02]) C.M.tube([[xf, yL, ZC + d], [t1 + 0.05, yL, ZC + d], [t1 + 0.25, -0.2, ZC + d], [t1 + 0.45, -0.17, ZC - 0.1 + d], [sx - 0.5, -0.17, ZC - 0.1 + d], [sx - 0.25, -0.24, ZC - 0.1 + d]], 0.012, AC.black, { seg: 6 });
        for (let x = t1 + 0.9; x < sx - 0.6; x += 0.8) C.S.box([x, -0.165, ZC - 0.1], [0.02, 0.045, 0.09], AC.dsteel, { ink: 'r' });

        const rk = AP.Kit(), ZR = 0.72; for (const s of [-1, 1]) rk.rod([0, 0, s * ZR], [1, 0, s * ZR], 0.007, AC.dsteel, { seg: 5 }); const rg = new THREE.Group(); rg.position.set(a1 + 0.3, -0.135, 0); secG[1].add(rg); bake(rk, rg, { name: 'eqRope', min: 2 });
        for (const s of [-1, 1]) { B.M.rod([a1 + 0.3, -0.175, s * (ZR - 0.012)], [a1 + 0.3, -0.175, s * (ZR + 0.012)], 0.04, AC.dsteel, { seg: 14, ink: 'f' }); B.M.box([a1 + 0.3, -0.13, s * (ZR + 0.025)], [0.05, 0.16, 0.008], AC.steel, { ink: 'f' }); C.M.box([a2 + 0.01, -0.13, s * ZR], [0.06, 0.05, 0.03], AC.steel, { ink: 'f' }); C.S.rod([a2 - 0.09, -0.135, s * ZR], [a2 - 0.01, -0.135, s * ZR], 0.013, AC.steel, { seg: 6, ink: 'r' }); }

        {
          const { M, S } = C, X = lenS - 0.95, y = -0.35, z = -0.46, ax = (r, d0, d1, col, o) => M.rod([X, y, z + d0], [X, y, z + d1], r, col, o);
          M.box([X, -0.159, z], [0.34, 0.018, 0.34], AC.steel, { ink: 'f' }); M.box([X, -0.1345, 0], [0.3, 0.025, 1.7], AC.panel, { ink: 'f' }); for (const d of [-0.145, 0.145]) prism(M, [[X - 0.12, -0.168, z + d], [X + 0.12, -0.168, z + d], [X + 0.04, y - 0.04, z + d], [X - 0.04, y - 0.04, z + d]], [0, 0, 0.012], AC.white, 'f');
          ax(0.095, -0.1, 0.1, AC.black, { seg: 18, cap: false }); for (const d of [-0.112, 0.1]) ax(0.155, d, d + 0.012, AC.white, { seg: 22, ink: 's' }); for (let i = 0; i < 6; i++) M.loop([X, y, z - 0.08 + i * 0.032], [0.098, 0, 0], [0, 0.098, 0], 'f', 18); ax(0.05, 0.157, 0.3, AC.panel, { seg: 12, ink: 'f' }); ax(0.018, -0.17, 0.16, AC.dsteel, { seg: 8 }); for (let i = 0; i < 4; i++) S.loop([X, y, z + 0.18 + i * 0.03], [0.052, 0, 0], [0, 0.052, 0], 'r', 14);
          M.tube([[X + 0.097, y, z], [X + 0.1, y - 0.12, z], [X + 0.1, y - 0.4, z]], 0.016, AC.black, { seg: 7 }); M.rod([X + 0.1, y - 0.4, z], [X + 0.1, y - 0.47, z], 0.024, AC.orange, { seg: 9, ink: 'f' }); M.box([X + 0.1, y - 0.52, z], [0.045, 0.11, 0.075], AC.black, { ink: 'f' }); S.tube([[X + 0.12, y - 0.48, z], [X + 0.155, y - 0.5, z], [X + 0.155, y - 0.55, z], [X + 0.12, y - 0.565, z]], 0.007, AC.dsteel, { seg: 5 });
          for (const d of [-0.02, 0.02]) M.rod([X + 0.097 + d * 1.6, y - 0.11, z - 0.03], [X + 0.097 + d * 1.6, y - 0.11, z + 0.03], 0.012, AC.dsteel, { seg: 8 }); M.box([X + 0.06, y - 0.095, z + 0.035], [0.12, 0.05, 0.008], AC.steel, { ink: 'r' }); S.box([X - 0.15, y + 0.02, z + 0.2], [0.05, 0.1, 0.08], AC.panel, { ink: 'r' });
        }
        MOV.push((r) => { rg.scale.x = a2 - r / 2 - (a1 + 0.3); });
      }
