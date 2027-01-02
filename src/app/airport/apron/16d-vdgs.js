    (function vdgs() {
      const { C } = APX, PI = Math.PI, t = 31.8, G = new THREE.Group();
      G.position.set(PPOS.x + PDIR.x * t, VY, PPOS.z + PDIR.z * t); G.rotation.y = Math.atan2(PDIR.z, -PDIR.x); scene.add(G);
      const HZ = 0.525;
      {
        const K = AP.Kit();
        APX.lathe(K, [[0, 0.42], [0.17, 0.42], [0.2, 0.39]], 16, C.wall, { ink: { 0: 'h', 1: 'h', 2: 's' } });
        APX.lathe(K, [[0.225, 0.13], [4.92, 0.13]], 14, C.white, { cap: false, ink: { 0: 's', 1: 's' } });
        K.box([0, 5.6, 0], [0.46, 1.3, 2 * HZ], C.wall, { ink: 'h' }); K.box([0.12, 6.28, 0], [0.7, 0.06, 1.15], C.white, { ink: 's' });
        K.box([0.232, 5.77, 0], [0.02, 0.74, 0.86], C.glass, { ink: 's' });
        K.box([0.232, 5.16, 0], [0.02, 0.26, 0.62], C.glass, { ink: 's' });
        K.box([0.246, 5.575, 0], [0.01, 0.27, 0.035], C.orange, { ink: false });
        for (let i = 0; i < 3; i++) for (const s of [-1, 1]) K.box([0.246, 5.475 + i * 0.09, s * (0.085 + i * 0.022)], [0.01, 0.04, 0.09 + i * 0.044], C.orange, { ink: false });
        APX.put(K, G, { name: 'vdgs', cast: true });
      }
      {
        const K = AP.Kit(), F = AP.Kit();
        K.box([0, 0.2125, 0], [0.5, 0.025, 0.5], C.white, { ink: 'f' }); APX.lathe(K, [[0.225, 0.16], [0.24, 0.16], [0.24, 0.131]], 14, C.white, { cap: false, ink: { 1: 'f' } });
        for (let i = 0; i < 4; i++) { APX.gusset(K, i * PI / 2, 0.225, 0.125, 0.24, 0.26, 0.014, C.white, 'f'); const a = PI / 4 + i * PI / 2, x = 0.27 * Math.cos(a), z = 0.27 * Math.sin(a); APX.nut(K, x, 0.225, z, 0.022, 0.008, C.steel, 10); APX.nut(K, x, 0.233, z, 0.017, 0.018, C.dsteel); APX.nut(K, x, 0.251, z, 0.008, 0.024, C.steel); }

        K.box([0.124, 0.95, 0], [0.02, 0.42, 0.1], C.panel, { ink: 'f' }); for (const y of [0.78, 1.12]) K.rod([0.13, y, 0], [0.139, y, 0], 0.01, C.dsteel, { seg: 6 });
        for (const z of [-0.05, 0.05]) K.tube([[-0.16, 0.2, z], [-0.155, 0.32, z], [-0.155, 4.95, z]], 0.018, C.steel, { seg: 6, cap: false }); for (let y = 0.7; y < 4.8; y += 0.8) K.box([-0.145, y, 0], [0.05, 0.03, 0.17], C.dsteel, { ink: 'r' });
        K.box([0.137, 2.7, 0], [0.024, 0.34, 0.46], C.white, { ink: 'f' });

        K.box([0, 4.935, 0], [0.42, 0.03, 0.72], C.white, { ink: 'f' }); for (const s of [-1, 1]) { K.rod([0, 4.5, s * 0.12], [0, 4.93, s * 0.33], 0.022, C.white, { seg: 6 }); K.line([0.02, 4.5, s * 0.12], [0.02, 4.92, s * 0.33], 'f'); }

        for (const [y, h] of [[6.19, 0.09], [5.345, 0.08], [4.99, 0.07]]) K.box([0.245, y, 0], [0.034, h, 1.03], C.white, { ink: 'f' });
        for (const s of [-1, 1]) {
          K.box([0.245, 5.765, s * 0.475], [0.034, 0.76, 0.08], C.white, { ink: 'f' }); K.box([0.245, 5.165, s * 0.4125], [0.034, 0.28, 0.205], C.white, { ink: 'f' });
          K.tri([0.46, 6.25, s * 0.565], [0.2, 6.25, s * 0.565], [0.2, 5.7, s * 0.565], C.white); K.poly([[0.46, 6.25, s * 0.565], [0.2, 5.7, s * 0.565], [0.2, 6.25, s * 0.565]], 'f'); K.box([0.19, 5.98, s * 0.545], [0.05, 0.54, 0.04], C.white, { ink: false });
          for (const y of [5.2, 6.02]) K.rod([0.266, y, s * 0.505], [0.266, y + 0.07, s * 0.505], 0.012, C.steel, { seg: 6 });
          for (let i = 0; i < 8; i++) K.box([0, 5.16 + i * 0.04, s * (HZ + 0.004)], [0.28, 0.014, 0.014], C.steel, { ink: false });
          K.poly([[-0.232, 5.02, s * 0.01], [-0.232, 5.02, s * 0.49], [-0.232, 6.18, s * 0.49], [-0.232, 6.18, s * 0.01]], 'f', true);
          for (const y of [5.15, 5.6, 6.05]) K.rod([-0.24, y, s * 0.495], [-0.24, y + 0.08, s * 0.495], 0.012, C.steel, { seg: 6 });
          K.tube([[-0.1, 6.31, s * 0.38], [-0.1, 6.36, s * 0.36], [-0.1, 6.36, s * 0.32], [-0.1, 6.31, s * 0.3]], 0.01, C.steel, { seg: 5 });
        }
        K.box([0.31, 5.32, 0], [0.12, 0.014, 0.64], C.white, { ink: 'f' });
        K.box([-0.245, 5.58, 0.05], [0.03, 0.14, 0.025], C.dsteel, { ink: 'r' }); K.box([-0.02, 6.32, 0], [0.22, 0.02, 0.5], C.panel, { ink: 'f' });
        APX.put(K, G, { name: 'vdgs2', min: 1.6, cast: true });

        F.box([0.2425, 5.16, 0], [0.004, 0.09, 0.3], C.black, { ink: 'r' }); for (const s of [-1, 1]) { F.fan(F.loop([0.2445, 5.16, s * 0.225], [0, 0.045, 0], [0, 0, 0.045], 'r', 14), C.black); F.loop([0.2455, 5.16, s * 0.225], [0, 0.028, 0], [0, 0, 0.028], 'r', 12); }

        const FONT = { 7: '1f010204080808', 4: '02060a121f0202', 8: '0e11110e11110e', '-': '0000001f000000', S: '0f10100e01011e', T: '1f040404040404', O: '0e11111111110e', P: '1e11111e101010' };
        const PT = 0.0205, NY = 17, NZ = 40, on = new Set(), D = 0.0062, y0 = 6.1;
        const put = (s, r0) => { let c0 = Math.round((NZ - s.length * 6 + 1) / 2); for (const ch of s) { const b = FONT[ch]; for (let r = 0; r < 7; r++) { const v = parseInt(b.slice(r * 2, r * 2 + 2), 16); for (let c = 0; c < 5; c++) if (v >> (4 - c) & 1) on.add((r0 + r) + ',' + (c0 + c)); } c0 += 6; } };
        put('747-8', 1); put('STOP', 9);
        for (let r = 0; r < NY; r++) for (let c = 0; c < NZ; c++) { const lit = on.has(r + ',' + c), y = y0 - r * PT, z = ((NZ - 1) / 2 - c) * PT, x = 0.2445, d = lit ? D * 1.35 : D * 0.7; F.quad([x, y - d, z - d], [x, y - d, z + d], [x, y + d, z + d], [x, y + d, z - d], lit ? C.orange : C.fabric); }
        APX.put(F, G, { name: 'vdgs3', min: 4 });
      }
      {
        const w = new THREE.Group(), s = AP.sign('A1', 0.42, 0.3, { bg: AP.BE, fg: '#4a3728', px: 128 }); s.rotation.y = PI / 2; s.position.set(0.153, 2.7, 0); w.add(s); G.add(w);
        AP.tiers.push([w, 2.5]);
      }
    })();
