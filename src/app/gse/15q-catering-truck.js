    const cater = (() => {
      const { C, V } = GD, PI = Math.PI, door = svcPt(plane.userData.svcAt.tail.sill), H = door.m, o = svcTruck(), grp = (p = o) => { const g = new THREE.Group(); p.add(g); return g; };
      const L = 4.7, PX = -3.62, BY = 1.24, F0 = 1.6, HP0 = 0.2, PY0 = 3.02, X0 = -3.88, X1 = 1.74, BH = 2.12, BW = 1.2;
      { const Q = GD.kits(), [K, M, F] = Q;
        for (const s of [-1, 1]) { K.box(V(-1.05, 1.17, s * 0.7), [5.5, 0.08, 0.1], C.dsteel, { ink: 's' }); for (const x of [-3.35, 1.55]) { K.box(V(x, 0.78, s * 1.08), [0.14, 0.7, 0.14], C.panel, { ink: 's' }); K.box(V(x, 1.08, s * 0.8), [0.12, 0.1, 0.5], C.dsteel, { ink: 'f' }); } GD.tape(F, -3.2, 1.4, 0.985, s * 1.12, 0.05, 20); }
        for (const x of [-3.6, -2, -0.4, 1.2]) K.box(V(x, 1.15, 0), [0.1, 0.09, 1.4], C.dsteel, { ink: 'f' }); GS_box(K, M, F); GD.put(o, Q, 'cater-low'); }
      function GS_box(K, M, F) { K.box(V(-0.55, 0.8, 0.86), [0.9, 0.42, 0.44], C.panel, { ink: 's' }); GD.louver(M, F, V(-0.55, 0.8, 1.082), 0.7, 0.28, 6, 1); GD.gauge(M, F, 'z', V(-0.02, 0.86, 1.09), 0.05); }

      const legs = grp(); { const K = AP.Kit(); for (const x of [-3.35, 1.55]) for (const s of [-1, 1]) { K.rod(V(x, 0.03, s * 1.08), V(x, 0.95, s * 1.08), 0.045, C.alu, { seg: 10 }); GD.rev(K, 'y', V(x, 0, s * 1.08), [[0, 0.14], [0.03, 0.14], [0.05, 0.06]], C.dsteel, 16, 's'); } APX.put(K, legs, { name: 'cater-legs' }); }

      const arm = (z0) => { const g = grp(), K = AP.Kit(), F = AP.Kit(); for (const s of [-1, 1]) { const z = s * z0; K.box(V(L / 2, 0, z), [L, 0.13, 0.07], C.orange, { ink: 's' }); for (const x of [0, L / 2, L]) GD.rev(K, 'z', V(x, 0, z), [[-0.05, 0.075], [0.05, 0.075]], C.dsteel, 14, 'f'); for (let i = 1; i < 10; i++) if (i !== 5) F.loop(V(i * L / 10, 0, z + s * 0.036), [0.03, 0, 0], [0, 0.03, 0], 'f', 10); } for (const x of [L * 0.3, L * 0.72]) K.rod(V(x, 0, -z0), V(x, 0, z0), 0.04, C.dsteel, { seg: 10 }); K.rod(V(L, 0, -z0 - 0.06), V(L, 0, z0 + 0.06), 0.03, C.steel, { seg: 8 }); APX.put(K, g, { name: 'cater-arm', cast: true }); APX.put(F, g, { name: 'cater-arm-f', min: 3 }); return g; };
      const A = arm(0.7), B = arm(0.58), cyl = [-0.36, 0.36].map(z => svcCyl(o, z, 1.75, 1.7, 0.07));
      A.position.set(PX, BY, 0);

      const box = grp(); { const Q = GD.kits(), [K, M, F] = Q, xm = (X0 + X1) / 2, W = X1 - X0, dw = 0.78, dh = 1.96;
        K.box(V(xm, -0.05, 0), [W, 0.1, BW * 2], C.panel, { ink: 's' }); K.box(V(xm, BH + 0.03, 0), [W, 0.06, BW * 2], C.white, { ink: 'h' }); for (const s of [-1, 1]) K.box(V(xm, BH / 2, s * (BW - 0.025)), [W, BH, 0.05], C.white, { ink: 'h' });
        for (const s of [-1, 1]) K.box(V(X1 - 0.025, BH / 2, s * (dw + BW) / 2), [0.05, BH, BW - dw], C.white, { ink: 's' }); K.box(V(X1 - 0.025, (dh + BH) / 2, 0), [0.05, BH - dh, dw * 2], C.white, { ink: 's' }); K.box(V(X0 + 0.025, BH / 2, 0), [0.05, BH, BW * 2], C.white, { ink: 's' });
        K.box(V(xm, -0.14, -0.58), [W - 0.1, 0.09, 0.1], C.dsteel, { ink: 's' }); K.box(V(xm, -0.14, 0.58), [W - 0.1, 0.09, 0.1], C.dsteel, { ink: 's' });
        for (const s of [-1, 1]) { const z = s * (BW + 0.004); for (let i = 1; i < 15; i++) M.box(V(X0 + i * W / 15, BH / 2, z), [0.03, BH - 0.16, 0.012], C.panel, { ink: 'f' }); for (const x of [X0 + 0.03, X1 - 0.03]) K.box(V(x, BH / 2, s * (BW - 0.01)), [0.07, BH + 0.06, 0.07], C.alu, { ink: 'f' }); K.box(V(xm, 0.09, z), [W - 0.12, 0.13, 0.016], C.green, { ink: 'f' }); GD.tape(F, X0 + 0.1, X1 - 0.1, 0.0, s * (BW + 0.014), 0.045, 24); for (const x of [X0 + 0.2, xm, X1 - 0.2]) GD.lamp(M, F, V(x, BH - 0.07, s * (BW + 0.01)), 0.08, 0.04, C.orange, s, 'z'); }

        M.line(V(X0 - 0.002, 0.06, 0), V(X0 - 0.002, BH - 0.06, 0), 's'); for (const s of [-1, 1]) { for (const z of [0.3, 0.78]) M.rod(V(X0 - 0.03, 0.04, s * z), V(X0 - 0.03, BH - 0.04, s * z), 0.016, C.steel, { seg: 8, ink: 'f' }); for (const z of [0.3, 0.78]) F.box(V(X0 - 0.05, 0.8, s * z), [0.02, 0.03, 0.26], C.dsteel, { ink: 'f' }); for (const y of [0.25, 0.8, 1.35, 1.9]) F.box(V(X0 - 0.02, y, s * (BW - 0.06)), [0.03, 0.07, 0.16], C.dsteel, { ink: 'f' }); }

        K.box(V(X1 - 0.62, BH + 0.2, 0), [0.9, 0.28, 1.5], C.white, { ink: 's' }); for (const z of [-0.36, 0.36]) { GD.ring(M, 'y', V(X1 - 0.62, BH + 0.345, z), 0.27, 0.014, C.dsteel, 22, 5); for (let i = 0; i < 6; i++) { const a = i * PI / 3; F.line(V(X1 - 0.62, BH + 0.352, z), V(X1 - 0.62 + 0.26 * Math.cos(a), BH + 0.352, z + 0.26 * Math.sin(a)), 'f'); } } GD.louver(M, F, V(X1 - 1.072, BH + 0.2, 0), 1.3, 0.2, 5, -1, 'x');

        for (const s of [-1, 1]) K.box(V(X1 + 0.03, 1.2, s * 1.0), [0.05, 2.36, 0.09], C.dsteel, { ink: 's' });
        { const T = AP.Kit(), M = T; for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const x = X1 - 0.42 - i * 0.34, z = s * 0.72; M.box(V(x, 0.57, z), [0.3, 0.98, 0.8], C.alu, { ink: 's' }); M.box(V(x, 1.07, z), [0.31, 0.03, 0.81], C.dsteel, { ink: '' }); T.box(V(x, 0.92, z - s * 0.405), [0.2, 0.04, 0.012], C.red, { ink: 'f' }); } APX.put(T, box, { name: 'cater-trolley' }); }
        GD.put(box, Q, 'cater-box'); for (const s of [-1, 1]) GD.sign(box, 'SUẤT ĂN HÀNG KHÔNG', 3.3, 0.42, xm, 1.25, s * (BW + 0.02), s > 0 ? 0 : PI, { bg: AP.BE, fg: '#3f5a34', px: 384 }); GD.sign(box, 'SA 09', 0.6, 0.2, X0 - 0.01, BH - 0.22, 0.55, -PI / 2, { bg: AP.BE, fg: '#4a3728' }); }

      const shut = grp(box); shut.position.set(X1 + 0.004, 1.96, 0); { const K = AP.Kit(); K.box(V(0, -0.97, 0), [0.02, 1.94, 1.54], C.alu, { ink: 's' }); for (let i = 1; i < 16; i++) K.line(V(0.011, -i * 0.121, -0.77), V(0.011, -i * 0.121, 0.77), 's'); APX.put(K, shut, { name: 'cater-shutter' }); }

      const plat = grp(), PF = 3.95; { const Q = GD.kits(), [K, M, F] = Q, xm = (X1 + PF) / 2 + 0.03, W = PF - X1 - 0.06; K.box(V(xm, -0.04, 0), [W, 0.08, 2.24], C.panel, { ink: 's' }); for (let i = 0; i < 26; i++) F.box(V(X1 + 0.12 + i * 0.081, 0.004, 0), [0.02, 0.008, 2.1], C.dsteel, { ink: '' });
        for (const s of [-1, 1]) { const z = s * 1.09; for (const y of [0.55, 1.05]) K.rod(V(X1 + 0.08, y, z), V(PF - 0.03, y, z), 0.022, C.orange, { seg: 8 }); for (let i = 0; i <= 4; i++) K.rod(V(X1 + 0.1 + i * (W - 0.1) / 4, 0, z), V(X1 + 0.1 + i * (W - 0.1) / 4, 1.05, z), 0.02, C.orange, { seg: 8 }); K.box(V(xm, 0.06, z), [W, 0.12, 0.02], C.orange, { ink: 'f' }); K.box(V(X1 + 0.09, -0.12, s * 1.0), [0.08, 0.4, 0.13], C.dsteel, { ink: 's' }); K.rod(V(X1 + 0.1, -0.3, s * 1.0), V(X1 + 1.2, -0.08, s * 1.0), 0.03, C.dsteel, { seg: 8 }); GD.lamp(M, F, V(PF, -0.04, s * 1.0), 0.12, 0.05, C.orange, 1); }
        GD.put(plat, Q, 'cater-plat'); }
      const brid = grp(plat); { const Q = GD.kits(), [K, M, F] = Q; K.box(V(PF - 0.45, -0.11, 0), [0.96, 0.05, 1.5], C.alu, { ink: 's' }); for (const s of [-1, 1]) { K.box(V(PF - 0.45, 0.42, s * 0.77), [0.9, 0.9, 0.03], C.panel, { ink: 's' }); M.rod(V(PF - 0.9, 0.9, s * 0.77), V(PF, 0.9, s * 0.77), 0.022, C.orange, { seg: 8 }); } GD.rev(K, 'z', V(PF + 0.06, -0.09, 0), [[-0.8, 0.06], [0.8, 0.06]], C.black, 12, 's'); for (let i = 0; i < 10; i++) F.line(V(PF - 0.88 + i * 0.09, -0.084, -0.72), V(PF - 0.88 + i * 0.09, -0.084, 0.72), 'f'); GD.put(brid, Q, 'cater-bridge'); }
      const RE = 0.74, set = (k) => {
        legs.position.y = 0.36 * (1 - svcWin(k, 0, 0.12)); const f = F0 + (H - F0) * svcWin(k, 0.12, 0.8), h = HP0 + f - F0, a = Math.asin(h / L), sx = L * Math.cos(a); A.rotation.z = a; B.position.set(PX, BY + h, 0); B.rotation.z = -a;
        box.position.y = f; plat.position.y = Math.max(f, PY0); shut.scale.y = 1 - 0.93 * svcWin(k, 0.74, 0.9); brid.position.x = RE * svcWin(k, 0.86, 1); const c = 2.95; for (const q of cyl) q(PX + 0.62, BY - 0.02, PX + c * Math.cos(a), BY + c * Math.sin(a));
      };
      set(1); svcSet(o, door.a, door.b + (PF + RE + 0.13) * WSV, Math.atan2(PPERP.z, -PPERP.x)); SVC.list.push({ o, k: 1, to: 1, v: 0, rate: 0.125, link: true, set, name: 'cater' }); o.userData.parts = { box, plat, brid, A, B, legs, shut }; return o;
    })();
