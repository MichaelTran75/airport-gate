        for (const [z, col] of [[-20.75, C.water], [-22.05, C.comp]]) for (const l of [-1.05, -0.36, 0.36, 1.05]) { const y = lowY(z - 0.5, Math.abs(l) + 0.2) + 0.5; tank(z, y, l, 1.05, 0.31, col); T([v(z, y + 0.28, l), v(z, 0.3, l * 0.8), v(z + 1.5, 0.36, l * 0.8)], 0.025, col, { seg: 5 }); }
        for (const l of [-1.35, 1.35]) T(rng(-19.2, 12, 1.2).map(z => v(z, 0.4, l)), 0.022, l < 0 ? C.water : C.comp, { seg: 5, clamp: 1.2 });
        for (const l of [-0.3, 0.3]) B(-25.6, 3.4, l, 0.5, 0.2, 0.2, C.org, { ink: 'h' });

        { const y = 3.35, zf = -33.95, P = []; for (let i = 0; i < 40; i++) P.push(skP(zf, i / 40 * 2 * Math.PI, 0.05)); K.fan(P, C.comp); K.poly(P, 'h', true); for (const l of [-0.6, -0.2, 0.2, 0.6]) B(zf + 0.05, (lowY(zf, Math.abs(l)) + topYl(zf, Math.abs(l))) / 2, l, 0.08, topYl(zf, Math.abs(l)) - lowY(zf, Math.abs(l)) - 0.15, 0.03, C.frame, { ink: 'f' });
          B(-34.35, y - 0.05, 0, 0.36, 0.5, 0.56, C.mech, { ink: 'h' }); for (const s of [-1, 1]) R(v(-34.15, y + 0.06, s * 0.2), v(-33.98 - 0.2, y + 0.06, s * 0.5), 0.12, C.lru, { seg: 10, ink: 's' });
          T([v(-34.55, y, 0), v(-34.62, y, 0), v(-34.85, y, 0), v(-34.95, y, 0), v(-35.15, y, 0), v(-35.25, y, 0), v(-35.6, y, 0), v(-35.72, y, 0), v(-36.0, y + 0.03, 0)], [0.2, 0.32, 0.34, 0.24, 0.24, 0.33, 0.33, 0.24, 0.2]  , C.steel, { seg: 16, ink: 's' });
          for (const [z, r] of [[-34.62, 0.33], [-34.85, 0.35], [-35.25, 0.34], [-35.43, 0.34], [-35.6, 0.34]]) K.loop(v(z, y, 0), [0, r * m, 0], [0, 0, r * m], 's', 20); for (let i = 0; i < 10; i++) { const a = i / 10 * 2 * Math.PI; R(v(-35.3, y + 0.36 * Math.sin(a), 0.36 * Math.cos(a)), v(-35.2, y + 0.42 * Math.sin(a), 0.42 * Math.cos(a)), 0.018, C.fuel, { seg: 5 }); }
          T([v(-36.0, y + 0.03, 0), v(-36.5, 3.5, 0), v(-37.2, 3.62, 0), v(-37.7, 3.68, 0)], [0.22, 0.25, 0.25, 0.2], C.hot, { seg: 14, clamp: 0.2 });
          T([v(-34.75, y + 0.2, 0.2), v(-34.7, y + 0.65, 0.42), skS(-34.5, y + 0.85, 1, 0.25)], [0.2, 0.2, 0.22], C.air, { seg: 10, ink: 's' });
          T(flow('apu', [v(-34.7, y - 0.3, -0.25), v(-33.9, 2.55, -0.45), v(-31, 1.9, -0.8), v(-28.2, 0.9, -1.0), ...rng(-26.7, 3.4, 1.4).map(z => v(z, 0.28, -1.12)), v(4.1, -1.45, -1.5), v(5.7, -1.6, -1.42)], 0.07 * m), 0.07, C.hot, { seg: 8, clamp: 1.0 });
          for (const s of [-1, 1]) for (const z of [-34.5, -35.5]) R(v(z, y + 0.15, s * 0.25), skS(z, y + 0.6, s, 0.05), 0.022, C.steel, { seg: 5 }); }

        for (const s of [-1, 1]) { B(-7.55, -0.55, s * 1.4, 0.4, 0.3, 0.55, C.lru, { ink: 's' }); B(2.6, -0.65, s * 1.7, 0.3, 0.26, 0.6, C.mech, { ink: 's' }); for (const l of [0.9, 1.25, 1.6]) K.poly([v(2.45, -0.6, s * l), v(1.9, -0.3, s * l), v(1.9, 0.25, s * l), v(-7.5, 0.25, s * l), v(-7.5, -0.4, s * l)], 's'); }
        K.build(plane, { name: 'systems' });

        const tanks = [], cell = (part, S, at) => { const U = rng(U_FS + 0.02, U_RS - 0.025, 0.06), g = (h) => S.map(s => U.map(u => at(s, u, h))); tanks.push({ part, B: g(-0.84), T: g(0.8) }); };
        for (const sg of [1, -1]) for (const [part, a, b] of [['m', 3.5, 11.6], ['m', 11.9, 23.8], ['r', 24.1, 30.2]]) cell(part, rng(a, b, 0.9), (s, u, h) => { const y = yOf(s); return PT(sg, y, u, h * hT(y, u)); });
        cell('c', rng(-3.1, 3.1, 0.6), (l, u, h) => { const y = yOf(3.3), p = PT(1, y, u, h * hT(y, u)); return [p[0], p[1], l * m]; });
        plane.userData.flow = { paths: FP, tanks };
      })();
