    const SVB = -3.1;
    const waterTruck = (() => {
      const { C, V } = GD, PI = Math.PI, p = svcPt(plane.userData.svcAt.water), o = svcTruck(), Q = GD.kits(), [K, M, F] = Q, cy = 2.02, R = 0.84, xa = -2.95, xb = 1.55;
      GD.rev(K, 'x', V(0, cy, 0), [[xa - 0.16, 0.34], [xa - 0.12, 0.6], [xa - 0.04, R - 0.06], [xa + 0.06, R], [xb - 0.06, R], [xb + 0.04, R - 0.06], [xb + 0.12, 0.6], [xb + 0.16, 0.34]], C.white, 32, 's');
      for (const x of [-2.3, -1.2, -0.1, 1.0]) { GD.rev(K, 'x', V(x, cy, 0), [[-0.035, R + 0.012], [0.035, R + 0.012]], C.alu, 32, 'f'); K.box(V(x, 1.2, 0), [0.12, 0.14, 1.5], C.dsteel, { ink: 's' }); for (const s of [-1, 1]) K.quad(V(x, 1.27, s * 0.2), V(x, 1.27, s * 0.74), V(x, 1.62, s * 0.74), V(x, cy - R, s * 0.2), C.dsteel); }

      GD.rev(K, 'y', V(-0.65, cy + R - 0.03, 0), [[0, 0.3], [0.12, 0.3], [0.121, 0.33], [0.16, 0.33], [0.19, 0.2]], C.alu, 22, 's'); GD.bolts(F, 'y', V(-0.65, cy + R + 0.12, 0), 0.31, 14, 0.012, 0.03, C.steel); GD.rev(M, 'y', V(0.35, cy + R - 0.02, 0), [[0, 0.05], [0.12, 0.05], [0.121, 0.1], [0.17, 0.1], [0.2, 0.05]], C.blue, 14, 'f');
      for (const s of [-1, 1]) { K.box(V(-0.7, cy + R - 0.1, s * 0.46), [4.1, 0.03, 0.22], C.panel, { ink: 'f' }); M.rod(V(-2.7, cy + R + 0.1, s * 0.58), V(1.3, cy + R + 0.1, s * 0.58), 0.018, C.steel, { seg: 7 }); for (let i = 0; i < 6; i++) M.rod(V(-2.7 + i * 0.8, cy + R - 0.1, s * 0.58), V(-2.7 + i * 0.8, cy + R + 0.1, s * 0.58), 0.014, C.steel, { seg: 6 }); }
      for (const z of [0.5, 0.84]) K.rod(V(-3.98, 1.1, z), V(-3.98, 2.95, z), 0.018, C.steel, { seg: 7 }); for (let i = 0; i < 7; i++) M.rod(V(-3.98, 1.2 + i * 0.26, 0.5), V(-3.98, 1.2 + i * 0.26, 0.84), 0.013, C.steel, { seg: 6 });

      for (const s of [-1, 1]) { K.box(V(-0.9, 1.12, s * 0.98), [4.6, 0.04, 0.42], C.panel, { ink: 's' }); GD.tape(F, -3.1, 1.3, 1.095, s * 1.192, 0.045, 20); } K.box(V(-0.3, 1.27, 1.0), [2.6, 0.24, 0.34], C.alu, { ink: 's' }); for (const x of [-1.2, 0.6]) GD.latch(F, x, 1.3, 1.172, 1);

      K.box(V(-3.52, 1.16, 0), [0.84, 0.08, 2.3], C.dsteel, { ink: 's' }); K.box(V(-3.52, 2.34, 0), [0.86, 0.06, 2.34], C.white, { ink: 's' }); K.box(V(-3.14, 1.75, 0), [0.05, 1.14, 2.26], C.white, { ink: 'f' }); for (const x of [-3.9, -3.16]) for (const s of [-1, 1]) K.box(V(x, 1.75, s * 1.11), [0.07, 1.16, 0.07], C.white, { ink: 'f' }); K.box(V(-3.9, 1.75, 0.35), [0.04, 1.1, 1.45], C.white, { ink: 's' });
      GD.rev(K, 'z', V(-3.52, 1.72, -0.72), [[-0.3, 0.42], [-0.28, 0.42], [-0.279, 0.16], [0.28, 0.16], [0.281, 0.42], [0.3, 0.42]], C.dsteel, 26, 's'); for (let i = 0; i < 8; i++) for (const r of [0.22, 0.29]) GD.ring(r > 0.25 ? K : M, 'z', V(-3.52, 1.72, -0.96 + i * 0.068), r, 0.034, C.blue, 24, 6);
      GD.rev(K, 'z', V(-3.52, 1.72, -1.03), [[0, 0.06], [-0.05, 0.06]], C.steel, 12, 'f'); GD.gauge(M, F, 'x', V(-3.93, 2.0, 0.1), 0.07, -1); GD.gauge(M, F, 'x', V(-3.93, 2.0, 0.32), 0.07, -1); M.box(V(-3.93, 1.65, 0.2), [0.02, 0.3, 0.5], C.dsteel, { ink: 'f' }); for (let i = 0; i < 4; i++) GD.rev(F, 'x', V(-3.94, 1.7, 0.04 + i * 0.11), [[0, 0.022], [-0.02, 0.022]], [C.green, C.red, C.orange, C.blue][i], 10, 'f');
      GD.ext(K, M, F, -3.96, 1.2, 0.98, 0.42, 0.07); GD.put(o, Q, 'water-body');
      for (const s of [-1, 1]) { GD.sign(o, 'NƯỚC SẠCH', 1.9, 0.34, -0.7, cy, s * (R + 0.012), s > 0 ? 0 : PI, { bg: AP.BE, fg: '#2f4a66', px: 320 }); }
      GD.sign(o, 'NS 04', 0.5, 0.16, -3.925, 2.2, 0.72, -PI / 2, { bg: AP.BE, fg: '#4a3728' });
      svcSet(o, p.a - 3.55 * WSV, SVB, Math.atan2(PDIR.z, -PDIR.x)); const hose = svcHose(o, [[-3.52, 1.3, -0.74], [-3.52, 1.2, -1.02], [-3.52, 0.9, -1.24], [-3.5, 0.3, -1.4]], plane.userData.svcAt.water, 0.02, GD.C.blue, 1);
      SVC.list.push({ o, k: 1, to: 1, v: 0, rate: 0.8, link: true, set() {}, hose, name: 'water' }); return o;
    })();

    const lavTruck = (() => {
      const { C, V } = GD, PI = Math.PI, p = svcPt(plane.userData.svcAt.waste), o = svcTruck(), Q = GD.kits(), [K, M, F] = Q, X0 = -2.25, X1 = 1.7, y0 = 1.16, y1 = 2.5, W = 1.1;

      const tank = (a, b, col) => { const c = 0.2, P = [[-W, y0], [W, y0], [W, y1 - c], [W - c, y1], [-W + c, y1], [-W, y1 - c]], A = P.map(q => V(a, q[1], q[0])), B = P.map(q => V(b, q[1], q[0])); K.strip([...A, A[0]], [...B, B[0]], col); K.fan(A, col); K.fan(B, col); K.poly(A, 'h', true); K.poly(B, 'h', true); A.forEach((q, i) => K.line(q, B[i], 's')); };
      tank(X0, 0.42, C.panel); tank(0.5, X1, C.white);
      for (const s of [-1, 1]) { for (let i = 0; i < 6; i++) M.box(V(X0 + 0.25 + i * 0.44, (y0 + y1) / 2 - 0.1, s * (W + 0.012)), [0.05, y1 - y0 - 0.32, 0.03], C.panel, { ink: 'f' }); K.box(V(-0.28, y0 + 0.08, s * (W + 0.01)), [3.95, 0.1, 0.03], C.blue, { ink: 'f' }); GD.tape(F, X0, X1, 1.0, s * 1.13, 0.045, 18); M.box(V(1.1, 1.8, s * (W + 0.01)), [0.05, 0.8, 0.02], C.glass, { ink: 'f' }); for (let i = 0; i < 9; i++) F.line(V(1.14, 1.44 + i * 0.09, s * (W + 0.012)), V(1.2, 1.44 + i * 0.09, s * (W + 0.012)), 'f'); }
      for (const [x, r] of [[-0.9, 0.27], [1.1, 0.2]]) { GD.rev(K, 'y', V(x, y1 - 0.01, 0), [[0, r], [0.08, r], [0.081, r + 0.03], [0.12, r + 0.03], [0.14, r * 0.6]], C.dsteel, 20, 's'); GD.bolts(F, 'y', V(x, y1 + 0.1, 0), r + 0.01, 12, 0.011, 0.03, C.steel); } K.tube([V(-1.8, y1 - 0.02, 0.4), V(-1.8, y1 + 0.3, 0.4), V(-1.68, y1 + 0.38, 0.4), V(-1.56, y1 + 0.3, 0.4)], 0.035, C.steel, { seg: 8 });

      K.box(V(-3.1, 1.12, 0), [1.6, 0.05, 2.3], C.panel, { ink: 's' }); K.rod(V(X0, 1.42, -0.62), V(X0 - 0.24, 1.42, -0.62), 0.1, C.dsteel, { seg: 16, ink: 's' }); GD.rev(K, 'x', V(X0 - 0.24, 1.42, -0.62), [[0, 0.15], [-0.04, 0.15]], C.steel, 18, 's'); GD.bolts(F, 'x', V(X0 - 0.28, 1.42, -0.62), 0.125, 8, 0.012, -0.02, C.dsteel); GD.wheelV(M, F, 'y', V(X0 - 0.13, 1.7, -0.62), 0.11); M.rod(V(X0 - 0.13, 1.5, -0.62), V(X0 - 0.13, 1.7, -0.62), 0.016, C.steel);
      for (const z of [0.66, 0.98]) K.rod(V(-3.9, 0.35, z), V(-3.9, 1.12, z), 0.018, C.steel, { seg: 7 }); for (let i = 0; i < 3; i++) K.box(V(-3.93, 0.42 + i * 0.26, 0.82), [0.12, 0.025, 0.34], C.steel, { ink: 'f' });
      GD.put(o, Q, 'lav-body');

      const cage = new THREE.Group(); o.add(cage); { const q = GD.kits(), [k, m, f] = q; for (const s of [-1, 1]) K.box(V(-2.42, 1.95, s * 0.3), [0.1, 1.66, 0.08], C.dsteel, { ink: 's' }); k.box(V(-3.18, 0.03, 0.05), [1.3, 0.06, 1.7], C.panel, { ink: 's' }); for (let i = 0; i < 14; i++) f.box(V(-3.76 + i * 0.09, 0.064, 0.05), [0.02, 0.008, 1.6], C.dsteel, { ink: '' });
        for (const y of [0.55, 1.05]) k.tube([V(-2.56, y, -0.78), V(-3.8, y, -0.78), V(-3.8, y, 0.88), V(-2.56, y, 0.88)], 0.02, C.orange, { seg: 7 }); for (const [x, z] of [[-2.56, -0.78], [-3.18, -0.78], [-3.8, -0.78], [-3.8, 0.05], [-3.8, 0.88], [-3.18, 0.88], [-2.56, 0.88]]) k.rod(V(x, 0.05, z), V(x, 1.05, z), 0.018, C.orange, { seg: 7 }); k.box(V(-2.5, 0.4, 0), [0.07, 0.8, 0.86], C.dsteel, { ink: 's' }); m.box(V(-2.62, 0.95, 0.5), [0.1, 0.18, 0.24], C.dark, { ink: 'f' }); for (const z of [0.43, 0.57]) f.rod(V(-2.67, 0.97, z), V(-2.7, 1.05, z), 0.014, z < 0.5 ? C.green : C.red, { seg: 6 }); GD.put(cage, q, 'lav-cage'); GD.put(o, Q, 'lav-mast'); }
      for (const s of [-1, 1]) GD.sign(o, 'VỆ SINH TÀU BAY', 2.1, 0.32, -0.95, 1.92, s * (W + 0.03), s > 0 ? 0 : PI, { bg: AP.BE, fg: '#2f4a66', px: 320 }); GD.sign(o, 'VS 02', 0.5, 0.16, -3.985, 0.98, -0.2, -PI / 2, { bg: AP.BE, fg: '#4a3728' });
      svcSet(o, p.a - 2.9 * WSV, SVB, Math.atan2(PDIR.z, -PDIR.x)); const hose = svcHose(o, [[X0 - 0.28, 1.42, -0.62], [X0 - 0.5, 1.4, -0.7], [X0 - 0.66, 1.12, -1.2], [X0 - 0.68, 0.4, -1.42]], plane.userData.svcAt.waste, 0.045, 0xb9b6aa, 1);
      const set = (k) => { cage.position.y = 1.15 + 1.1 * svcWin(k, 0, 1); }; set(1); SVC.list.push({ o, k: 1, to: 1, v: 0, rate: 0.35, link: true, set, hose, name: 'lav' }); return o;
    })();
