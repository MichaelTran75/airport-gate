      const cb = Bag(), C = D.clone().add(NOUT.clone().multiplyScalar(1.31));
      cb.P(1.78, 1.5, 1.36, 0, 0.75, 0, CREAM, {});
      cb.P(1.84, 0.12, 1.42, 0, 1.56, 0, WHITE, { soft: true });
      cb.P(1.8, 0.1, 1.39, 0, 0.05, 0, MID, { soft: true });
      for (const s of [-1, 1]) {
        const z1 = s > 0 ? 0.27 : 0.31; cb.P(0.03, 0.55, z1 + 0.57, s * 0.9, 1.0, (z1 - 0.57) / 2, GLASS, { noEdge: true });
        for (const zz of s > 0 ? [-0.57, -0.13, 0.27] : [-0.57, -0.13, 0.31]) cb.P(0.04, 0.58, 0.04, s * 0.91, 1.0, zz, WHITE, { soft: true });
        cb.P(0.18, 0.1, 0.12, s * 0.57, -0.05, 0.47, CREAM, {});
        cb.P(0.14, 0.02, 0.09, s * 0.57, -0.11, 0.47, GLASS, { noEdge: true });
      }

      const LEAN = [[0, 0], [0.55, 0], [0.75, 0.045], [1, 0.13], [1.2, 0.23], [1.35, 0.32], [1.6, 0.42]];
      const lean = (y) => { let i = 1; while (i < LEAN.length - 1 && y > LEAN[i][0]) i++; const [a, u] = LEAN[i - 1], [b, v] = LEAN[i]; return u + (v - u) * Math.min(1, Math.max(0, (y - a) / (b - a))); };
      const flare = (x, y, t = 1) => t * (lean(y) + (x + 0.68) * (0.07 - 0.05 * Math.min(1, Math.max(0, (y - 0.6) / 0.6))));
      const pleat = (w, h, x, y, z, t, c, o) => { const q = new THREE.BoxGeometry(w, h, 0.062, 1, h > 0.5 ? 9 : 1).translate(x, y, z), p = q.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) + flare(p.getX(i), p.getY(i), t)); q.computeVertexNormals(); cb.add(q, c, o); };
      for (let i = 0; i < 9; i++) {
        const big = i % 2 === 0, w = big ? 1.36 : 1.28, h = big ? 1.495 : 1.4, t = 0.13, c = big ? 0xd6d1c4 : 0xc4bdae, z = 1.214 - i * 0.068, o = { soft: true, noEdge: !big, thresh: 40 };
        pleat(w, t, 0, h - t / 2, z, 1 - i / 8, c, o); for (const s of [-1, 1]) pleat(t, h - t, s * (w - t) / 2, (h - t) / 2, z, 1 - i / 8, c, o);
      }
      for (let i = 0; i < 8; i++) {
        const web = (w, h, x, y) => { const q = new THREE.BoxGeometry(w, h, 1, 1, h > 0.5 ? 9 : 1).translate(x, y, 0), p = q.attributes.position; for (let k = 0; k < p.count; k++) { const j = p.getZ(k) > 0 ? i : i + 1; p.setZ(k, 1.214 - j * 0.068 + flare(p.getX(k), p.getY(k), 1 - j / 8)); } q.computeVertexNormals(); cb.add(q, 0xc4bdae, { noEdge: true }); };
        web(1.22, 0.02, 0, 1.33); for (const s of [-1, 1]) web(0.02, 1.33, s * 0.6, 0.665);
      }
      cb.P(1.08, 0.05, 0.56, 0, 0.0, 0.95, MID, { soft: true });
      cb.P(1.3, 0.07, 0.11, 0, 0.09, 1.18, DARK, {});
      cb.P(0.18, 0.62, 0.34, 0.98, 0.31, 0.47, CREAM, { soft: true }); cb.P(0.21, 0.05, 0.38, 0.985, 1.43, 0.47, WHITE, { soft: true });
      const cab = fuse(cb.build()); cab.position.set(C.x, FLC, C.z); cab.rotation.y = PROT; g.add(cab);
      const cabF = new THREE.Group(); cabF.position.copy(cab.position); cabF.rotation.y = PROT; g.add(cabF);
      cabGroup = cab; bellowsMeshes = cab.children;

      {
        const k = duo(), { M, S } = k, X = 0.68;

        const side = (s, z0, z1, mz) => { const x = (d) => s * (0.89 + d), L = (a, b, k) => S.line(a, b, k);
          for (const y of [0.712, 1.288]) M.box([x(0.017), y, (z0 + z1) / 2], [0.034, 0.022, z1 - z0], AC.white, { ink: 'f' });
          for (let z = -0.64; z < z1 + 0.02; z += 0.064) { L([x(0.004), 0.12, z], [x(0.004), 0.69, z], 'f'); L([x(0.004), 1.31, z], [x(0.004), 1.49, z], 'r'); }
          for (let i = 0; i < mz.length - 1; i++) { const a = mz[i] + 0.03, b = mz[i + 1] - 0.03; for (const e of [0, 0.016]) S.poly([[x(0.029), 0.735 + e, a + e], [x(0.029), 1.265 - e, a + e], [x(0.029), 1.265 - e, b - e], [x(0.029), 0.735 + e, b - e]], 'r', true); }
          for (const z of [-0.66, 0.66]) M.box([x(0.012), 0.8, z], [0.024, 1.38, 0.04], AC.white, { ink: 'f' }); };
        M.box([-0.93, 0.77, -0.71], [0.05, 1.36, 0.05], AC.white, { ink: 'f' });
        side(-1, -0.6, 0.6, [-0.57, -0.13, 0.31]); side(1, -0.6, 0.27, [-0.57, -0.13, 0.27]);
        S.poly([[-0.894, 0.735, 0.36], [-0.894, 1.265, 0.36], [-0.894, 1.265, 0.6], [-0.894, 0.735, 0.6]], 'f', true);

        const px0 = 0.89, px1 = 1.07, pz0 = 0.3, pz1 = 0.64;
        for (const [x, z] of [[px1 - 0.012, pz0 + 0.012], [px1 - 0.012, pz1 - 0.012], [px0 + 0.02, pz0 + 0.012], [px0 + 0.02, pz1 - 0.012]]) M.box([x, 1.013, z], [0.024, 0.786, 0.024], AC.white, { ink: 'f' });
        for (const y of [0.632, 1.394]) { M.box([px1 - 0.01, y, 0.47], [0.03, 0.024, 0.35], AC.white, { ink: 'f' }); for (const z of [pz0 + 0.01, pz1 - 0.01]) M.box([(px0 + px1) / 2, y, z], [0.18, 0.024, 0.03], AC.white, { ink: 'f' }); }
        prism(M, [[0.9, 0.62, 0.33], [1.03, 0.62, 0.33], [1.03, 0.7, 0.33], [0.93, 0.78, 0.33], [0.9, 0.78, 0.33]], [0, 0, 0.28], AC.panel, 'f'); prism(M, [[0.915, 0.79, 0.35], [0.94, 0.79, 0.35], [0.925, 0.96, 0.35], [0.9, 0.96, 0.35]], [0, 0, 0.17], AC.black, 'f');
        S.quad([0.943, 0.805, 0.362], [0.943, 0.805, 0.508], [0.93, 0.945, 0.508], [0.93, 0.945, 0.362], AC.green); M.tube([[0.98, 0.735, 0.55], [0.985, 0.79, 0.55], [0.99, 0.82, 0.55]], [0.008, 0.008, 0.016], AC.black, { seg: 7 });
        for (let i = 0; i < 5; i++) S.rod([0.985, 0.732, 0.36 + i * 0.032], [0.993, 0.748, 0.36 + i * 0.032], 0.009, [AC.green, AC.green, AC.orange, AC.white, AC.red][i], { seg: 7 });
        S.tube([[1.07, 1.38, 0.62], [1.14, 1.36, 0.68], [1.14, 1.3, 0.68]], 0.007, AC.dsteel, { seg: 5 }); S.rod([1.14, 1.25, 0.665], [1.145, 1.25, 0.685], 0.045, AC.alu, { seg: 14, ink: 'r' });
        { const G = AP.Kit(); G.quad([px1, 0.645, pz0 + 0.02], [px1, 0.645, pz1 - 0.02], [px1, 1.38, pz1 - 0.02], [px1, 1.38, pz0 + 0.02], AC.glass); for (const z of [pz0, pz1]) G.quad([px0 + 0.03, 0.645, z], [px1 - 0.02, 0.645, z], [px1 - 0.02, 1.38, z], [px0 + 0.03, 1.38, z], AC.glass); G.build(cab, { name: 'cabGlass', op: 0.3, sro: 2 }); }

        for (const s of [-1, 1]) M.box([s * 0.5, 0.66, 0.692], [0.06, 1.24, 0.024], AC.white, { ink: 'f' }); M.box([0, 1.28, 0.7], [1.06, 0.13, 0.04], AC.panel, { ink: 'f' }); M.box([0, 0.63, 0.6855], [0.94, 1.18, 0.011], AC.panel, { ink: null }); for (let y = 0.07; y < 1.2; y += 0.045) M.line([-0.47, y, 0.695], [0.47, y, 0.695], 'f'); M.box([0, 0.05, 0.698], [0.94, 0.035, 0.03], AC.steel, { ink: 'f' });

        for (let x = -0.5; x < 0.52; x += 0.05) S.line([x, 0.029, 0.7], [x, 0.029, 1.12], 'r'); for (let z = 0.75; z < 1.12; z += 0.05) S.line([-0.53, 0.029, z], [0.53, 0.029, z], 'r'); M.box([0, 0.03, 0.72], [1.06, 0.012, 0.03], AC.steel, { ink: 'f' });

        const YS = [0.02, 0.2, 0.4, 0.55, 0.7, 0.85, 1, 1.1, 1.2, 1.3, 1.4], zf = (x, y) => 1.245 + flare(x, y);
        for (const s of [-1, 1]) for (let i = 0; i < YS.length - 1; i++) { const x0 = s * 0.61, x1 = s * 0.684, y0 = YS[i], y1 = YS[i + 1], A = [x0, y0, zf(x0, y0) + 0.012], B = [x1, y0, zf(x1, y0) + 0.012], Bb = [x1, y1, zf(x1, y1) + 0.012], Aa = [x0, y1, zf(x0, y1) + 0.012], bk = (p) => [p[0], p[1], p[2] - 0.02]; M.quad(A, B, Bb, Aa, AC.rubber); M.quad(A, Aa, bk(Aa), bk(A), AC.rubber); M.quad(B, bk(B), bk(Bb), Bb, AC.rubber); M.line(A, Aa, 'f'); }
        { const T = (x, y) => [x, y, zf(x, y) + 0.012]; M.quad(T(-0.684, 1.4), T(0.684, 1.4), T(0.684, 1.505), T(-0.684, 1.505), AC.rubber); M.quad(T(-0.684, 1.505), T(0.684, 1.505), [0.684, 1.505, zf(0.684, 1.505) - 0.01], [-0.684, 1.505, zf(-0.684, 1.505) - 0.01], AC.rubber); M.line(T(-0.61, 1.4), T(0.61, 1.4), 'f'); }
        for (let i = 0; i < 9; i += 2) { const z = 1.214 - i * 0.068, t = 1 - i / 8; for (const s of [-1, 1]) for (const d of [-0.02, 0.02]) S.poly(YS.map(y => [s * 0.684, y, z + d + flare(s * 0.68, y, t)]), 'r'); for (const d of [-0.02, 0.02]) S.line([-0.67, 1.499, z + d + flare(-0.67, 1.495, t)], [0.67, 1.499, z + d + flare(0.67, 1.495, t)], 'r'); }
        for (const s of [-1, 1]) {
          const x = (d) => s * (0.7 + d);
          for (const [y0, y1] of [[0.32, 0.78], [0.78, 1.24]]) { const e0 = 1.2 + flare(s * 0.7, y0), e1 = 1.2 + flare(s * 0.7, y1), u = (e1 - 0.7), v = (e0 - 0.7), k0 = v / (u + v), yc = y0 + (y1 - y0) * k0, zc2 = 0.7 + u * k0; M.tube([[x(0.006), y0, 0.7], [x(0.006), y1, e1]], 0.013, AC.white, { seg: 6, ink: 'f' }); M.tube([[x(0.032), y1, 0.7], [x(0.032), y0, e0]], 0.013, AC.white, { seg: 6, ink: 'f' }); M.rod([x(-0.01), yc, zc2], [x(0.055), yc, zc2], 0.02, AC.dsteel, { seg: 10, ink: 'r' }); }
          M.box([x(0.02), 0.78, 0.7], [0.06, 1.06, 0.04], AC.white, { ink: 'f' }); M.tube([0.25, 0.5, 0.75, 1, 1.15, 1.31].map(y => [x(0.012), y, 1.2 + flare(s * 0.7, y)]), 0.021, AC.white, { seg: 6, ink: 'f' }); for (const y of [0.32, 0.78, 1.24]) for (const z of [0.7, 1.2 + flare(s * 0.7, y)]) S.rod([x(0.02), y, z], [x(0.06), y, z], 0.016, AC.dsteel, { seg: 6, ink: 'r' });
          const ze = 1.214 + flare(s * 0.4, 1.495); M.rod([s * 0.4, 1.55, 0.7], [s * 0.4, 1.538, 1.15], 0.022, AC.panel, { seg: 9, ink: 'f' }); M.rod([s * 0.4, 1.538, 1.15], [s * 0.4, 1.52, ze], 0.011, AC.alu, { seg: 8 }); M.box([s * 0.4, 1.51, ze], [0.07, 0.03, 0.05], AC.steel, { ink: 'r' });

          S.box([s * 0.57, -0.112, 0.47], [0.16, 0.012, 0.105], AC.steel, { ink: 'r' }); S.box([s * 0.57, -0.121, 0.47], [0.12, 0.01, 0.07], AC.lamp, { ink: 'r' }); M.tube([[s * 0.8, 1.62, 0.6], [s * 0.8, 1.7, 0.6], [s * 0.8, 1.72, 0.66]], 0.01, AC.steel, { seg: 6 }); M.box([s * 0.8, 1.72, 0.7], [0.14, 0.09, 0.07], AC.panel); S.box([s * 0.8, 1.72, 0.738], [0.12, 0.07, 0.008], AC.lamp, { ink: 'r' }); for (let i = 0; i < 4; i++) S.box([s * 0.8 - 0.045 + i * 0.03, 1.72, 0.66], [0.008, 0.08, 0.014], AC.dsteel, { ink: null });
        }

        for (let i = 0; i < 6; i++) M.box([-0.5375 + i * 0.215, 0.09, 1.241], [0.195, 0.05, 0.016], AC.rubber, { ink: 'f' }); for (const x of [-0.43, 0, 0.43]) { S.rod([x, 0.04, 1.215], [x, 0.04, 1.246], 0.013, AC.dsteel, { seg: 9, ink: 'r' }); S.rod([x, 0.04, 1.246], [x, 0.04, 1.25], 0.009, AC.orange, { seg: 9 }); S.box([x, 0.04, 1.2], [0.03, 0.03, 0.05], AC.steel, { ink: 'r' }); }
        M.box([0.6, -0.02, 0.98], [0.05, 0.09, 0.07], AC.panel, { ink: 'f' }); M.tube([[0.6, -0.03, 1.0], [0.6, -0.06, 1.16], [0.6, -0.055, 1.378]], 0.012, AC.steel, { seg: 6 }); M.rod([0.585, -0.055, 1.378], [0.615, -0.055, 1.378], 0.048, AC.rubber, { seg: 14, ink: 'f' }); S.rod([0.58, -0.055, 1.378], [0.62, -0.055, 1.378], 0.018, AC.steel, { seg: 8, ink: 'r' }); for (let i = 0; i < 6; i++) S.loop([0.6, -0.005 - i * 0.002, 1.03 + i * 0.016], [0.013, 0, 0], [0, 0.013, 0], 'r', 8); M.rod([0.6, 0.0, 1.01], [0.6, -0.015, 1.13], 0.007, AC.dsteel, { seg: 5 });

        for (let z = -0.55; z < 0.6; z += 0.275) { M.box([0, 1.6245, z], [1.82, 0.01, 0.015], AC.white, { ink: null }); M.line([-0.91, 1.631, z], [0.91, 1.631, z], 'f'); } for (const s of [-1, 1]) M.box([s * 0.93, 1.5, 0], [0.024, 0.03, 1.42], AC.panel, { ink: 'f' });
        M.rod([-0.5, 1.62, 0.3], [-0.5, 1.65, 0.3], 0.06, AC.steel, { seg: 12, ink: 'f' }); M.tube([[-0.5, 1.65, 0.3], [-0.5, 1.72, 0.3], [-0.5, 1.745, 0.3]], [0.042, 0.04, 0.02], AC.orange, { seg: 12, ink: 'f' }); M.tube([[0.2, 1.67, 0.42], [0.2, 1.67, 0.5], [0.2, 1.67, 0.54]], [0.018, 0.02, 0.045], AC.dsteel, { seg: 10, ink: 'f' }); S.box([0.2, 1.64, 0.44], [0.03, 0.04, 0.04], AC.steel, { ink: 'r' });
        for (const [x, z, d] of [[0.55, 0.56, 1], [-0.62, -0.3, -1]]) { M.rod([x, 1.62, z], [x, 1.72, z], 0.011, AC.steel, { seg: 6 }); M.box([x + 0.02 * d, 1.74, z + 0.02], [0.05, 0.05, 0.13], AC.white, { ink: 'f' }); S.rod([x + 0.02 * d, 1.74, z + 0.085], [x + 0.02 * d, 1.74, z + 0.1], 0.017, AC.black, { seg: 9, ink: 'r' }); }
        S.rod([-0.8, 1.62, 0.1], [-0.8, 1.92, 0.1], 0.005, AC.dsteel, { seg: 4 });

        for (const s of [-1, 1]) M.box([s * 0.3, -0.03, -0.05], [0.08, 0.06, 1.2], AC.white, { ink: 'f' }); M.rod([0.74, -0.02, 0.18], [0.74, -0.14, 0.18], 0.05, AC.panel, { seg: 12, ink: 'f' });
        settle(k, cab, 'cab');
      }

      {
        const k = duo(), { M, S } = k, RCU = 1.2, H = 1.63, DR = Math.PI / 180, F0 = -128.5 * DR, F1 = -165.5 * DR, P = (f, y, r = RCU) => [r * Math.cos(f), y, r * Math.sin(f)], FC = Math.atan2(-0.68, -0.89);
        annulus(M, [0, 0, 0], 0.9, 1.02, -0.085, -0.034, AC.steel, { n: 40, ink: 'f' }); for (let i = 0; i < 90; i++) { const a = i / 90 * 2 * Math.PI; S.line(P(a, -0.08, 1.022), P(a, -0.04, 1.022), 'r'); }

        const pie = (y0, y1, r, col) => { const Q = [P(-112 * DR, y0, 0.86)]; for (let i = 0; i <= 10; i++) Q.push(P(-120 * DR + (F1 + 120 * DR) * i / 10, y0, r)); Q.push(P(F1, y0, 0.9)); prism(M, Q, [0, y1 - y0, 0], col, 's'); };
        pie(-0.032, -0.004, 1.235, AC.white); pie(H, H + 0.05, 1.245, AC.white);

        { const ca = Math.atan2(-0.924, 0.382), c = [-0.79, 0, -0.945]; M.box([c[0], 0.82, c[2]], [0.13, 1.63, 0.2], AC.wall, { ry: -ca }); for (const y of [0.05, 1.6]) M.box([c[0], y, c[2]], [0.15, 0.03, 0.22], AC.white, { ry: -ca, ink: 'f' }); for (const y of [0.3, 0.82, 1.35]) S.box([c[0] - 0.05, y, c[2] + 0.05], [0.09, 0.03, 0.1], AC.panel, { ry: -ca, ink: 'r' }); }
        settle(k, cabF, 'cabFixed');
        const NS = 17, st = 2.2 * DR, sl = AP.Kit(); sl.box([0, H / 2, 0], [0.012, H, RCU * st * 0.96], AC.wall, { ink: 'f' }); const setS = flock(sl, NS, cabF, { name: 'cabCurtain', min: 1.2 });
        const pk = AP.Kit(); pk.box([0, H / 2, 0], [0.03, H, 0.035], AC.white, { ink: 'f' }); const setP = flock(pk, 1, cabF, { name: 'cabCurtainEdge', min: 1.2 });
        const at = (f) => new THREE.Matrix4().makeRotationY(-f).setPosition(...P(f, 0));
        MOV.push((r, swing) => { const f1 = FC - swing - 0.6 * DR, L = []; for (let i = 0; i < NS; i++) { const f = f1 + (i + 0.5) * st; L.push(f < F0 ? at(f) : null); } setS(L); setP([at(f1 - 0.4 * DR)]); });
      }
