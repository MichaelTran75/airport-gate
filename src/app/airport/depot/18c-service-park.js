    (function servicePark() {
      const { C } = APX, V = (x, y, z) => [x, y, z], P = AP.Kit(), M = AP.Kit(), F = AP.Kit(), G = DP.G, Y = 0.1405, PNT = 0x8a7355, RED = 0xb5795f, X0 = SP.XB[0] - SP.W / 2, X1 = SP.XB[3] + SP.W / 2, Z0 = SP.NOSE - 0.45, Z1 = SP.Z1;
      const flat = (x0, z0, x1, z1, y, c) => P.quad(V(x0, y, z1), V(x1, y, z1), V(x1, y, z0), V(x0, y, z0), c);
      flat(X0, Z0, X1, Z1, 0.1375, 0xe9e3d2); for (let i = 0; i <= 4; i++) { const x = X0 + i * SP.W; flat(x - 0.04, Z0, x + 0.04, Z1, Y, PNT); } flat(X0, Z1 - 0.04, X1, Z1 + 0.04, Y, PNT); flat(X0, Z0 - 0.06, X1, Z0 + 0.06, Y + 0.003, RED);
      for (const x of SP.XB) {
        for (let z = Z0 + 0.5; z < Z1 - 0.5; z += 0.7) flat(x - 0.02, z, x + 0.02, z + 0.32, Y, 0xc9b489);
        for (const s of [-1, 1]) { M.box(V(x + s * 0.46, G + 0.055, Z1 - 0.32), [0.5, 0.09, 0.12], C.orange, { ink: 's' }); for (const e of [-0.14, 0.14]) F.box(V(x + s * 0.46 + e, G + 0.056, Z1 - 0.32), [0.08, 0.094, 0.124], C.dark, { ink: '' }); }
      }
      for (let i = 0; i <= 4; i++) { const x = X0 + i * SP.W; APX.lathe(M, [[G, 0.05], [G + 0.5, 0.05], [G + 0.53, 0.025]], 12, C.orange, { x, z: Z1 + 0.3, ink: { 1: 'f' } }); for (const y of [0.16, 0.34]) APX.lathe(F, [[G + y, 0.052], [G + y + 0.07, 0.052]], 12, C.white, { x, z: Z1 + 0.3, cap: false }); }
      for (const x of [SP.XB[1] - SP.W / 2 + 0.4, SP.XB[2] + SP.W / 2 + 0.4]) { M.box(V(x, G + 0.38, Z1 + 0.42), [0.24, 0.74, 0.18], C.white, { ink: 's' }); M.box(V(x, G + 0.58, Z1 + 0.326), [0.15, 0.16, 0.008], C.glass, { ink: 'f' }); F.tube([V(x + 0.1, G + 0.3, Z1 + 0.33), V(x + 0.17, G + 0.1, Z1 + 0.28), V(x + 0.17, G + 0.42, Z1 + 0.3)], 0.014, C.black, { seg: 6 }); }
      APX.put(P, scene, { name: 'svc-park', receive: true }); APX.put(M, scene, { name: 'svc-park-m', cast: true, receive: true, min: 1.2 }); APX.put(F, scene, { name: 'svc-park-f', min: 3 });
      SP.NAME.forEach((s, i) => { const m = AP.sign(s, 1.35, 0.3, { bg: AP.BE, fg: '#4a3728', px: 192 }); m.rotation.x = -Math.PI / 2; m.rotation.z = Math.PI; m.position.set(SP.XB[i], Y + 0.004, Z1 - 0.75); m.renderOrder = 1; const g = new THREE.Group(); g.add(m); scene.add(g); });
    })();
