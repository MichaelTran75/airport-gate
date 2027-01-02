    const DEPOT = {};
    const dpRoof = (z) => DP.EAVE + (DP.RIDGE - DP.EAVE) * (1 - Math.abs(z - DP.ZM) / (DP.Z1 - DP.ZM));

    (function depotShell() {
      const { C } = APX, { X0, X1, Z0, Z1, G, H, DW, XB, XL, ZM, EAVE, RIDGE, LANE, OUT, WX } = DP, V = (x, y, z) => [x, y, z];
      const K = AP.Kit(), M = AP.Kit(), F = AP.Kit(), N = AP.Kit(), P = AP.Kit(), R = AP.Kit();
      const flat = (Q, x0, z0, x1, z1, y, c) => Q.quad(V(x0, y, z1), V(x1, y, z1), V(x1, y, z0), V(x0, y, z0), c);
      const strip = (x0, z0, x1, z1, w, y, c) => { const l = Math.hypot(x1 - x0, z1 - z0), a = -(z1 - z0) / l * w / 2, b = (x1 - x0) / l * w / 2; P.quad(V(x0 + a, y, z0 + b), V(x1 + a, y, z1 + b), V(x1 - a, y, z1 - b), V(x0 - a, y, z0 - b), c); };
      const YF = 0.1245, YP = 0.129, PNT = 0x8a7355, RED = 0xb5795f;

      const [YX0, YX1, YZ0, YZ1] = DP.YARD, dx = (YX1 - YX0) / 12, dz = (YZ1 - YZ0) / 9;
      for (let i = 0; i < 12; i++) for (let j = 0; j < 9; j++) if ((i * 7 + j * 5) % 3 === 0) { const x = YX0 + i * dx, z = YZ0 + j * dz; flat(P, x, z, x + dx, z + dz, 0.1232, [0xf0ecdd, 0xeeeadb, 0xece8d9][(i + j) % 3]); }
      for (let i = 0; i <= 12; i++) F.line(V(YX0 + i * dx, 0.132, YZ0), V(YX0 + i * dx, 0.132, YZ1), 'f'); for (let j = 0; j <= 9; j++) F.line(V(YX0, 0.132, YZ0 + j * dz), V(YX1, 0.132, YZ0 + j * dz), 'f');
      flat(P, X0 + 0.02, Z0, X1 - 0.02, Z1, YF, 0xe9e3d2);
      for (const z of [LANE + 2.1, OUT - 2.0]) for (let x = YX0 + 1; x < X1 + 0.4; x += 1.6) strip(x, z, x + 0.9, z, 0.09, YP, PNT);
      for (let z = LANE + 2.1; z < OUT - 1; z += 1.6) strip(X1 + 1.05, z, X1 + 1.05, z + 0.9, 0.09, YP, PNT);
      const arrow = (x, z, a) => { const c = Math.cos(a), s = Math.sin(a), q = (u, v) => V(x + u * c - v * s, YP, z + u * s + v * c); P.quad(q(-0.7, 0.07), q(0.2, 0.07), q(0.2, -0.07), q(-0.7, -0.07), PNT); P.tri(q(0.2, 0.24), q(0.75, 0), q(0.2, -0.24), PNT); };
      arrow(YX0 + 2.6, LANE, 0); arrow(X1 - 1.4, LANE, Math.PI); arrow(YX0 + 3.4, OUT, Math.PI); arrow(XB[3] + 1.8, OUT, 0); for (const z of [OUT + 1.6, ZM + 2]) arrow((X1 + YX1) / 2 + 0.4, z, -Math.PI / 2);
      for (const x of XB) {
        for (const s of [-1, 1]) { strip(x + s * 1.36, Z0 + 0.35, x + s * 1.36, Z1 - 0.35, 0.07, YP, PNT); strip(x + s * 1.36, Z0 - 2.4, x + s * 1.36, Z0 - 0.2, 0.07, YP, PNT); strip(x + s * 1.36, Z1 + 0.2, x + s * 1.36, Z1 + 1.9, 0.07, YP, PNT); }
        strip(x - 1.3, Z0 - 1.3, x + 1.3, Z0 - 1.3, 0.13, YP + 0.002, RED); strip(x - 1.3, Z1 + 1.2, x + 1.3, Z1 + 1.2, 0.13, YP + 0.002, RED);
        for (let z = Z0 + 1; z < Z1 - 0.6; z += 0.9) strip(x, z, x, z + 0.42, 0.045, YP, 0xc9b489);
        strip(x - 0.75, Z1 - 0.85, x + 0.75, Z1 - 0.85, 0.09, YP + 0.002, 0xdf9e51);
      }
      for (const z of [Z0 - 0.62, Z1 + 0.62]) { flat(P, X0, z - 0.09, X1, z + 0.09, YP, 0xcfc8b8); for (const o of [-0.09, 0.09]) M.line(V(X0, YP + 0.006, z + o), V(X1, YP + 0.006, z + o), 'f'); for (let x = X0 + 0.07; x < X1; x += 0.14) F.line(V(x, YP + 0.006, z - 0.07), V(x, YP + 0.006, z + 0.07), 'f'); }

      const ib = (Q, x, y0, y1, z, along = 'z') => { const w = 0.15, t = 0.022; for (const s of [-1, 1]) Q.box(along === 'z' ? V(x, (y0 + y1) / 2, z + s * w / 2) : V(x + s * w / 2, (y0 + y1) / 2, z), along === 'z' ? [0.13, y1 - y0, t] : [t, y1 - y0, 0.13], C.steel, { ink: 's' }); Q.box(V(x, (y0 + y1) / 2, z), along === 'z' ? [t, y1 - y0, w] : [w, y1 - y0, t], C.steel, { ink: '' }); };
      const ZC = [Z0 + 0.13, Z1 - 0.13];
      for (const x of XL) for (const z of ZC) {
        ib(K, x, G, EAVE - 0.1, z); M.box(V(x, G + 0.02, z), [0.3, 0.04, 0.32], C.dsteel, { ink: 's' });
        for (const a of [-1, 1]) for (const b of [-1, 1]) APX.nut(F, x + a * 0.115, G + 0.04, z + b * 0.12, 0.018, 0.022, C.steel);
        for (const a of [-1, 1]) F.quad(V(x + a * 0.012, G + 0.04, z), V(x + a * 0.13, G + 0.04, z), V(x + a * 0.13, G + 0.07, z), V(x + a * 0.012, G + 0.2, z), C.steel);
        for (let i = 0; i < 5; i++) M.box(V(x, G + 0.16 + i * 0.13, z + (z < ZM ? -1 : 1) * 0.0), [0.16, 0.065, 0.19], i % 2 ? C.dark : C.orange, { ink: '' });
      }
      const yB = EAVE - 0.16;
      for (const x of XL) {
        K.box(V(x, yB, ZM), [0.07, 0.07, Z1 - Z0 - 0.3], C.steel, { ink: 's' }); const n = 10, zt = (i) => Z0 + 0.15 + (Z1 - Z0 - 0.3) * i / n;
        K.tube([V(x, EAVE - 0.05, Z0 + 0.05), V(x, RIDGE - 0.06, ZM), V(x, EAVE - 0.05, Z1 - 0.05)], 0.042, C.steel, { seg: 6 });
        for (let i = 0; i < n; i++) { const a = zt(i), b = zt(i + 1), m = (a + b) / 2; if (dpRoof(m) - yB < 0.16) continue; K.rod(V(x, yB, a), V(x, dpRoof(m) - 0.07, m), 0.017, C.steel, { seg: 5, cap: false }); K.rod(V(x, dpRoof(m) - 0.07, m), V(x, yB, b), 0.017, C.steel, { seg: 5, cap: false }); F.box(V(x, yB + 0.05, a), [0.012, 0.13, 0.16], C.dsteel, { ink: 'f' }); }
      }
      for (let i = 0; i <= 10; i++) { const z = Z0 + 0.1 + (Z1 - Z0 - 0.2) * i / 10; M.box(V((X0 + X1) / 2, dpRoof(z) - 0.02, z), [X1 - X0, 0.045, 0.03], C.alu, { ink: 'f' }); }
      for (const [a, b] of [[XL[0], XL[1]], [XL[3], XL[4]], [XL[6], XL[7]]]) for (const [z0, z1] of [[Z0 + 0.2, ZM], [ZM, Z1 - 0.2]]) { M.rod(V(a, dpRoof(z0) - 0.09, z0), V(b, dpRoof(z1) - 0.09, z1), 0.009, C.dsteel, { seg: 5 }); M.rod(V(b, dpRoof(z0) - 0.09, z0), V(a, dpRoof(z1) - 0.09, z1), 0.009, C.dsteel, { seg: 5 }); }

      const clad = (x0, z0, x1, z1, y0, y1, nrm2, col = C.wall) => {
        const l = Math.hypot(x1 - x0, z1 - z0), ry = -Math.atan2(z1 - z0, x1 - x0), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2; K.box(V(cx, (y0 + y1) / 2, cz), [l, y1 - y0, 0.05], col, { ry, ink: 's' });
        for (let t = 0.06; t < l - 0.03; t += 0.12) { const px = x0 + (x1 - x0) * t / l + nrm2[0] * 0.031, pz = z0 + (z1 - z0) * t / l + nrm2[1] * 0.031; M.box(V(px, (y0 + y1) / 2, pz), [0.036, y1 - y0 - 0.01, 0.014], col, { ry, ink: 'f' }); }
      };
      for (const [x, s] of [[X0, -1], [X1, 1]]) {
        K.box(V(x, G + 0.22, ZM), [0.12, 0.44, Z1 - Z0], C.conc, { ink: 's' });
        if (s < 0) clad(x, Z0, x, Z1, G + 0.44, EAVE - 0.03, [s, 0]);
        else { clad(x, Z0, x, Z0 + 1.6, G + 0.44, EAVE - 0.03, [s, 0]); clad(x, Z0 + 2.9, x, Z1, G + 0.44, G + 1.2, [s, 0]); clad(x, Z0 + 2.9, x, Z1, G + 2.2, EAVE - 0.03, [s, 0]); clad(x, Z0 + 1.6, x, Z0 + 2.9, G + 1.75, EAVE - 0.03, [s, 0]);

          K.quad(V(x + 0.01, G + 1.2, Z0 + 2.9), V(x + 0.01, G + 1.2, Z1), V(x + 0.01, G + 2.2, Z1), V(x + 0.01, G + 2.2, Z0 + 2.9), C.glass); for (let z = Z0 + 2.9; z <= Z1 + 0.01; z += 0.8) K.box(V(x + 0.02, G + 1.7, Math.min(z, Z1 - 0.02)), [0.045, 1.0, 0.035], C.alu, { ink: 's' }); for (const y of [1.2, 1.7, 2.2]) K.box(V(x + 0.02, G + y, (Z0 + 2.9 + Z1) / 2), [0.045, 0.035, Z1 - Z0 - 2.9], C.alu, { ink: 's' });
          K.box(V(x + 0.02, G + 1.09, Z0 + 2.25), [0.05, 1.3, 0.72], C.paint, { ink: 's' }); M.box(V(x + 0.055, G + 1.42, Z0 + 2.25), [0.012, 0.4, 0.4], C.glass, { ink: 's' }); M.box(V(x + 0.07, G + 1.02, Z0 + 2.5), [0.05, 0.02, 0.12], C.alu, { ink: 'f' }); K.box(V(x + 0.3, G + 0.03, Z0 + 2.25), [0.55, 0.06, 1.0], C.conc, { ink: 's' });
          M.box(V(x + 0.3, G + 1.86, Z0 + 2.25), [0.56, 0.03, 1.0], C.steel, { ink: 's' }); for (const d of [-0.42, 0.42]) M.rod(V(x + 0.03, G + 2.12, Z0 + 2.25 + d), V(x + 0.54, G + 1.88, Z0 + 2.25 + d), 0.012, C.dsteel); }

        K.tri(V(x, EAVE - 0.03, Z0), V(x, EAVE - 0.03, Z1), V(x, RIDGE - 0.02, ZM), C.wall); K.poly([V(x, EAVE - 0.03, Z0), V(x, RIDGE - 0.02, ZM), V(x, EAVE - 0.03, Z1)], 'h'); M.box(V(x + s * 0.02, EAVE + 0.36, ZM), [0.05, 0.4, 1.1], C.dsteel, { ink: 's' }); for (let i = 0; i < 7; i++) F.box(V(x + s * 0.05, EAVE + 0.2 + i * 0.053, ZM), [0.012, 0.02, 1.04], C.alu, { rz: s * 0.6, ink: 'f' });
      }
      const OPEN = [...XB.map(x => [x - DW / 2, x + DW / 2]), [WX - 1.7, WX + 1.7]];
      for (const [z, s] of [[Z0, -1], [Z1, 1]]) {
        let a = X0; for (const [o0, o1] of [...OPEN, [X1, X1]]) { if (o0 - a > 0.02) { K.box(V((a + o0) / 2, G + H / 2, z), [o0 - a, H, 0.1], C.wall, { ink: 's' }); K.box(V((a + o0) / 2, G + 0.2, z + s * 0.012), [o0 - a + 0.02, 0.4, 0.1], C.conc, { ink: 's' }); } a = o1; }
        clad(X0, z, X1, z, G + H, EAVE - 0.03, [0, s]); K.box(V((X0 + X1) / 2, G + H + 0.02, z), [X1 - X0, 0.05, 0.14], C.steel, { ink: 's' });
        for (const [o0, o1] of OPEN) for (const x of [o0, o1]) { const d = x === o0 ? -1 : 1; for (let i = 0; i < 7; i++) M.box(V(x + d * 0.02, G + 0.11 + i * 0.17, z + s * 0.066), [0.07, 0.085, 0.02], i % 2 ? C.dark : C.orange, { ink: '' }); K.tube([V(x + d * 0.1, G, z + s * 0.36), V(x + d * 0.1, G + 0.56, z + s * 0.36)], 0.048, C.orange, { seg: 10 }); for (const y of [0.2, 0.4]) M.tube([V(x + d * 0.1, G + y, z + s * 0.36), V(x + d * 0.1, G + y + 0.06, z + s * 0.36)], 0.0505, C.dark, { seg: 10, cap: false }); }

        for (let i = 0; i < 5; i++) { K.box(V(WX, G + (i + 0.5) * H / 5, z - s * 0.03), [3.36, H / 5 - 0.012, 0.05], C.panel, { ink: 's' }); if (i === 2 || i === 3) for (let k = 0; k < 4; k++) M.box(V(WX - 1.2 + k * 0.8, G + (i + 0.5) * H / 5, z - s * 0.03 + s * 0.03), [0.62, 0.3, 0.012], C.glass, { ink: 's' }); }
        M.box(V(WX + 0.1, G + 0.42, z + s * 0.01), [0.3, 0.03, 0.04], C.dark, { ink: 'f' });

        const zg = z + s * 0.12; K.box(V((X0 + X1) / 2, EAVE - 0.02, zg), [X1 - X0 + 0.16, 0.12, 0.15], C.alu, { ink: 's' });
        for (const x of [XL[0], XL[2], XL[4], XL[6]]) { K.tube([V(x, EAVE - 0.08, zg), V(x, EAVE - 0.22, zg), V(x, EAVE - 0.32, z + s * 0.09), V(x, G + 0.16, z + s * 0.09), V(x, G + 0.08, z + s * 0.17)], 0.032, C.alu, { seg: 8, ink: 'f', clamp: 0.6 }); F.box(V(x, G + 0.012, z + s * 0.24), [0.22, 0.024, 0.2], C.dsteel, { ink: 'f' }); }
      }

      for (const [za, zb] of [[Z0 - 0.2, ZM], [Z1 + 0.2, ZM]]) { const ya = EAVE - 0.02, yb = RIDGE; R.quad(V(X0 - 0.14, ya, za), V(X1 + 0.14, ya, za), V(X1 + 0.14, yb, zb), V(X0 - 0.14, yb, zb), C.white); K.line(V(X0 - 0.14, ya, za), V(X1 + 0.14, ya, za), 'h'); for (const x of [X0 - 0.14, X1 + 0.14]) K.line(V(x, ya, za), V(x, yb, zb), 'h'); for (let x = X0; x <= X1 + 0.01; x += 0.425) M.line(V(x, ya + 0.006, za), V(x, yb + 0.006, zb), 'f');
        for (let i = 0; i < 7; i++) { const x0 = XL[i] + 0.9, x1 = XL[i + 1] - 0.9, q = (x, t) => V(x, ya + (yb - ya) * t + 0.02, za + (zb - za) * t); R.quad(q(x0, 0.3), q(x1, 0.3), q(x1, 0.75), q(x0, 0.75), 0x9fb4be); K.poly([q(x0, 0.3), q(x1, 0.3), q(x1, 0.75), q(x0, 0.75)], 's', true); M.line(q((x0 + x1) / 2, 0.3), q((x0 + x1) / 2, 0.75), 'f'); } }
      K.box(V((X0 + X1) / 2, RIDGE + 0.015, ZM), [X1 - X0 + 0.3, 0.03, 0.26], C.alu, { ink: 's' });
      for (const i of [1, 3, 5]) { const x = XL[i]; APX.lathe(K, [[RIDGE, 0.19], [RIDGE + 0.16, 0.16], [RIDGE + 0.2, 0.2]], 14, C.alu, { x, z: ZM, ink: { 0: 's', 2: 's' } }); }

      for (const x of XB) {
        for (const z of [Z0 + 2.6, ZM, Z1 - 2.6]) { M.box(V(x, yB - 0.12, z), [0.09, 0.05, 1.2], C.white, { ink: 's' }); M.box(V(x, yB - 0.147, z), [0.07, 0.008, 1.16], C.lamp, { ink: '' }); for (const d of [-0.45, 0.45]) F.rod(V(x, yB - 0.1, z + d), V(x, yB - 0.03, z + d), 0.004, C.dsteel, { seg: 4 }); }
        const zx = ZM - 1.6, xx = x + 1.25; M.rod(V(xx, yB - 0.22, zx - 0.18), V(xx, yB - 0.22, zx + 0.18), 0.13, C.dsteel, { seg: 14, ink: 's' }); for (const d of [-0.19, 0.19]) M.rod(V(xx, yB - 0.22, zx + d - 0.008), V(xx, yB - 0.22, zx + d + 0.008), 0.18, C.orange, { seg: 18, ink: 's' });
        M.tube([V(xx - 0.12, yB - 0.24, zx), V(xx - 0.14, yB - 0.7, zx), V(xx - 0.12, G + 1.5, zx), V(xx - 0.05, G + 1.25, zx)], 0.034, C.black, { seg: 8 }); for (let y = G + 1.55; y < yB - 0.75; y += 0.05) N.loop(V(xx - 0.13, y, zx), [0.036, 0, 0], [0, 0, 0.036], 'r', 8);
      }
      for (const z of [Z0 + 1.4, Z1 - 1.4]) { M.tube([V(X0 + 0.1, yB - 0.05, z), V(X1 - 0.1, yB - 0.05, z)], 0.022, C.red, { seg: 7, clamp: 1.7 }); for (let x = X0 + 0.9; x < X1; x += 1.7) { F.rod(V(x, yB - 0.07, z), V(x, yB - 0.13, z), 0.009, C.red); F.rod(V(x, yB - 0.13, z), V(x, yB - 0.136, z), 0.03, C.copper, { seg: 10 }); } }
      M.box(V((X0 + X1) / 2, yB + 0.06, Z0 + 0.42), [X1 - X0 - 0.3, 0.03, 0.22], C.dsteel, { ink: 'f' }); for (const s of [-1, 1]) M.box(V((X0 + X1) / 2, yB + 0.09, Z0 + 0.42 + s * 0.11), [X1 - X0 - 0.3, 0.07, 0.01], C.steel, { ink: 'f' });

      APX.put(P, scene, { name: 'depot-paint', receive: true }); APX.put(K, scene, { name: 'depot', cast: true, receive: true }); APX.put(M, scene, { name: 'depot-m', cast: true, receive: true, min: 1.4 }); APX.put(F, scene, { name: 'depot-f', min: 3 }); APX.put(N, scene, { name: 'depot-n', min: 6 });
      R.build(scene, { name: 'depot-roof', op: 0.14, sro: 3 });

      const sg = (s, w, h, x, y, z, o = {}) => { const m = AP.sign(s, w, h, o); m.position.set(x, y, z); if (o.back) m.rotation.y = Math.PI; if (o.east) m.rotation.y = Math.PI / 2; m.userData.noFade = true; scene.add(m); return m; };
      sg('NHÀ CHỨA XE MẶT ĐẤT  ·  GSE DEPOT', 7.6, 0.44, XL[3], EAVE + 0.27, Z1 + 0.24, { px: 1024 }); for (const s of [-3.4, 3.4]) { const m = cyl(0.02, 0.3, DARK, 8); m.position.set(XL[3] + s, EAVE + 0.02, Z1 + 0.2); scene.add(m); }
      XB.forEach((x, i) => { sg(String(i + 1), 0.4, 0.4, x - 1.1, G + H + 0.37, Z1 + 0.055, { px: 96, bg: '#df9e51', fg: '#3a342c' }); sg(DP.NAME[i], 1.75, 0.3, x + 0.1, G + H + 0.37, Z1 + 0.055, { px: 320 }); sg(String(i + 1), 0.4, 0.4, x, G + H + 0.37, Z0 - 0.055, { px: 96, bg: '#df9e51', fg: '#3a342c', back: true });
        scene.add(paintText(String(i + 1), x, Z1 + 2.45, 0.95, [0, -1], { y: YP + 0.004, color: PNT })); });
      sg('XƯỞNG', 1.5, 0.3, WX, G + H + 0.37, Z1 + 0.055, { px: 256 }); sg('15 km/h', 0.7, 0.3, X1 + 0.09, G + 1.95, Z0 + 0.8, { px: 160, east: true, bg: AP.BE, fg: '#a33a2a' });
    })();
