    let bagCart = null;
    const bulkLoader = (() => {
      const { C, V } = GD, PI = Math.PI, door = svcPt(plane.userData.svcAt.bulk.sill), H = door.m, o = new THREE.Group(), PX = -2.2, PY = 1.0, ZB = 0.3, LF = 6.2, LR = -1.8, th1 = Math.asin((H + 0.06 - PY) / LF), th0 = 0.026;
      { const b = Bag(); b.spin = []; for (const px of [1.55, -1.55]) for (const s of [-1, 1]) stdWheel(b, px, s * 0.86, 0.38, s); b.spin.forEach(w => { w[4] = w[0] > 0; }); o.add(b.build()); }
      { const Q = GD.kits(), [K, M, F] = Q;

        K.box(V(0, 0.52, 0), [1.9, 0.3, 1.96], C.white, { ink: 'h' }); K.box(V(0, 0.62, 0), [5.0, 0.22, 1.24], C.white, { ink: 's' }); for (const px of [1.55, -1.55]) { for (const s of [-1, 1]) { K.box(V(px, 0.83, s * 0.84), [1.2, 0.05, 0.36], C.white, { ink: 's' }); for (const e of [-1, 1]) K.box(V(px + e * 0.6, 0.68, s * 0.84), [0.05, 0.32, 0.36], C.white, { ink: 'f' }); } K.rod(V(px, 0.38, -0.8), V(px, 0.38, 0.8), 0.05, C.dsteel, { seg: 10 }); }
        for (const e of [-1, 1]) { K.box(V(e * 2.46, 0.6, 0), [0.14, 0.26, 2.04], C.black, { ink: 's' }); for (const s of [-1, 1]) GD.lamp(M, F, V(e * 2.54, 0.76, s * 0.86), 0.16, 0.08, e > 0 ? C.lamp : C.red, e); }
        K.box(V(-1.55, 1.0, -0.72), [1.5, 0.34, 0.5], C.white, { ink: 's' }); GD.louver(M, F, V(-1.55, 0.99, -0.972), 0.9, 0.22, 6, -1); K.rod(V(-2.2, 1.17, -0.86), V(-2.2, 1.62, -0.86), 0.03, C.copper, { seg: 8 }); for (const x of [-2.0, -1.1]) GD.latch(F, x, 1.1, -0.975, -1);
        K.box(V(0.2, 0.7, -0.74), [1.7, 0.05, 0.5], C.panel, { ink: 's' }); K.box(V(-0.28, 0.86, -0.74), [0.46, 0.26, 0.46], C.black, { ink: 's' }); K.box(V(-0.5, 1.18, -0.74), [0.1, 0.44, 0.44], C.black, { ink: 's' }); K.box(V(0.86, 1.0, -0.74), [0.26, 0.56, 0.5], C.white, { ink: 's' }); GD.gauge(M, F, 'x', V(0.725, 1.2, -0.66), 0.045, -1); GS_helm(K, M); M.box(V(0.78, 1.32, -0.88), [0.12, 0.08, 0.16], C.dark, { ink: 'f' }); for (let i = 0; i < 3; i++) F.rod(V(0.76, 1.36, -0.93 + i * 0.05), V(0.74, 1.44, -0.93 + i * 0.05), 0.01, C.black, { seg: 5 });
        for (const s of [-1, 1]) { GD.tape(F, -0.9, 0.9, 0.4, s * 0.986, 0.05, 10); for (const x of [PX - 0.0, 0.05]) K.box(V(x, 0.84, ZB + s * 0.46), [0.16, 0.36, 0.06], C.dsteel, { ink: 's' }); } K.rod(V(PX, PY, ZB - 0.5), V(PX, PY, ZB + 0.5), 0.045, C.steel, { seg: 12, ink: 'f' });
        GD.ext(K, M, F, 1.2, 0.86, -0.86, 0.4, 0.065); GD.put(o, Q, 'bulk-body'); GD.sign(o, 'BĂNG TẢI 03', 1.0, 0.17, 0, 0.53, 0.985, 0, { bg: AP.BE, fg: '#4a3728' }); GD.sign(o, 'BĂNG TẢI 03', 1.0, 0.17, 0, 0.53, -0.985, PI, { bg: AP.BE, fg: '#4a3728' }); }
      function GS_helm(K, M) { const c = V(0.6, 1.24, -0.74), P = []; for (let i = 0; i <= 18; i++) { const t = i / 18 * 2 * PI; P.push(V(c[0] + 0.1 * Math.cos(t), c[1] + 0.14 * Math.cos(t), c[2] + 0.17 * Math.sin(t))); } K.tube(P, 0.014, C.black, { seg: 6, cap: false }); M.rod(c, V(0.76, 1.14, -0.74), 0.02, C.dsteel); }

      const boom = new THREE.Group(); boom.position.set(PX, PY, ZB); o.add(boom); { const Q = GD.kits(), [K, M, F] = Q, xm = (LF + LR) / 2, W = LF - LR;
        for (const s of [-1, 1]) { K.box(V(xm, 0.02, s * 0.4), [W, 0.22, 0.05], C.white, { ink: 'h' }); K.box(V(xm, 0.135, s * 0.4), [W, 0.02, 0.08], C.alu, { ink: 'f' }); for (let i = 1; i < 16; i++) F.rod(V(LR + i * W / 16, 0.02, s * 0.426), V(LR + i * W / 16, 0.02, s * 0.44), 0.02, C.steel, { seg: 7 }); }
        K.box(V(xm, 0.075, 0), [W - 0.2, 0.02, 0.7], C.belt, { ink: 's' }); K.box(V(xm, -0.06, 0), [W - 0.2, 0.014, 0.7], C.belt, { ink: 'f' }); for (const x of [LR + 0.1, LF - 0.1]) GD.rev(K, 'z', V(x, 0.008, 0), [[-0.36, 0.076], [0.36, 0.076]], C.belt, 14, 's'); for (let i = 1; i < 12; i++) M.rod(V(LR + i * W / 12, -0.0, -0.37), V(LR + i * W / 12, 0, 0.37), 0.035, C.steel, { seg: 9 });
        GD.rev(K, 'z', V(LF + 0.03, -0.02, 0), [[-0.46, 0.07], [0.46, 0.07]], C.black, 12, 's'); for (const y of [0.55, 0.95]) K.rod(V(LR + 1.2, y, -0.43), V(LF - 0.4, y, -0.43), 0.018, C.orange, { seg: 7 }); for (let i = 0; i < 6; i++) K.rod(V(LR + 1.2 + i * 1.28, 0.1, -0.43), V(LR + 1.2 + i * 1.28, 0.95, -0.43), 0.018, C.orange, { seg: 7 });
        GD.rev(M, 'z', V(LF - 0.5, -0.1, 0.44), [[0, 0.1], [0.22, 0.1], [0.24, 0.05]], C.blue, 14, 'f'); K.box(V(2.75, -0.14, 0), [0.5, 0.1, 0.86], C.dsteel, { ink: 's' }); GD.put(boom, Q, 'bulk-boom'); }

      const ribs = new THREE.Group(); boom.add(ribs); { const K = AP.Kit(); for (let x = LR + 0.25; x < LF - 0.6; x += 0.4) K.box(V(x, 0.088, 0), [0.03, 0.01, 0.66], C.dsteel, { ink: '' }); APX.put(K, ribs, { name: 'bulk-ribs' }); }
      const BAG = [[0.7, 0.28, 0.46, 0x5f7f98], [0.62, 0.24, 0.42, 0xa33a2a], [0.74, 0.3, 0.48, 0x4a3728], [0.58, 0.26, 0.4, 0x7f9a72]], bagKit = (K, c, [w, h, d, col]) => { K.box(c, [w, h, d], col, { ink: 's' }); for (const e of [-0.28, 0.28]) K.box(V(c[0] + e * w, c[1], c[2]), [0.03, h + 0.008, d + 0.008], C.black, { ink: '' }); K.tube([V(c[0] - w / 2, c[1], c[2] - 0.08), V(c[0] - w / 2 - 0.05, c[1], c[2] - 0.08), V(c[0] - w / 2 - 0.05, c[1], c[2] + 0.08), V(c[0] - w / 2, c[1], c[2] + 0.08)], 0.012, C.black, { seg: 5 }); };
      const bags = BAG.map((b, i) => { const g = new THREE.Group(), K = AP.Kit(); bagKit(K, V(0, b[1] / 2, 0), b); APX.put(K, g, { name: 'bulk-bag', cast: true }); g.rotation.y = [0.08, -0.1, 0.05, -0.06][i]; o.add(g); return g; });
      const cyl = [-0.3, 0.3].map(z => svcCyl(o, ZB + z, 0.68, 0.8, 0.06)); let th = th1;
      const set = (k) => { th = th0 + (th1 - th0) * svcWin(k, 0, 1); boom.rotation.z = th; const c = Math.cos(th), s = Math.sin(th), d = 2.75; for (const q of cyl) q(0.05, 0.66, PX + d * c + 0.14 * s, PY + d * s - 0.14 * c); };

      const CX = PX - 1.05, CZ = ZB + 1.68, V0 = 0.42; let T = 0, run = 0;
      const step = (dt, on) => {
        run += ((on ? 1 : 0) - run) * Math.min(1, dt * 1.6); T += dt * run; ribs.position.x = -((T * V0) % 0.4) + 0.3; const Lb = LF - LR - 0.9, Ts = Lb / V0, Tc = 24, c = Math.cos(th), s = Math.sin(th);
        bags.forEach((g, i) => { const t = (T + i * Tc / 4) % Tc, a = Math.min(1, t / Ts), u = Math.max(0, Math.min(1, (t - Ts) / 1.6)), x = LF - 0.1 - a * Lb; g.visible = on && t < Ts + 1.7; if (!g.visible) return; const bx = PX + x * c - 0.09 * s, by = PY + x * s + 0.09 * c, e = u * u * (3 - 2 * u); g.position.set(bx + (CX - bx) * e, by + (0.78 - by) * e + 0.35 * Math.sin(PI * u), ZB + (CZ - ZB) * e); g.rotation.z = th * (1 - e); });
      };
      set(1); step(0, true); o.scale.setScalar(WSV); o.userData.brake = [[-2.56, 0.76, -0.86], [-2.56, 0.76, 0.86]]; o.userData.beacon = [[-2.2, 1.7, -0.86]];
      svcSet(o, door.a - ZB * WSV, door.b + (PX + (LF + 0.1) * Math.cos(th1) + 0.02) * WSV, Math.atan2(PPERP.z, -PPERP.x));
      SVC.list.push({ o, k: 1, to: 1, v: 0, rate: 0.28, link: true, set, step, name: 'bulk' }); o.userData.parts = { boom, bags };
      {
        const g = new THREE.Group(), b = Bag(); for (const x of [-0.95, 0.95]) for (const s of [-1, 1]) stdWheel(b, x, s * 0.58, 0.2, s); g.add(b.build()); const Q = GD.kits(), [K, M, F] = Q; K.box(V(0, 0.45, 0), [2.7, 0.1, 1.44], C.dsteel, { ink: 's' }); K.box(V(0, 1.98, 0), [2.76, 0.05, 1.5], C.white, { ink: 's' });
        for (const x of [-1.31, 1.31]) { for (const s of [-1, 1]) K.box(V(x, 1.22, s * 0.68), [0.06, 1.5, 0.06], C.alu, { ink: 'f' }); K.box(V(x, 1.05, 0), [0.03, 1.1, 1.32], C.panel, { ink: 's' }); } K.box(V(0, 1.22, 0.7), [2.6, 1.46, 0.02], C.fabric, { ink: 's' }); for (let i = 1; i < 8; i++) F.line(V(-1.3 + i * 0.325, 0.5, 0.712), V(-1.3 + i * 0.325, 1.94, 0.712), 'f'); K.rod(V(-1.35, 0.42, 0), V(-2.1, 0.36, 0), 0.03, C.dsteel, { seg: 8 }); GD.ring(M, 'y', V(-2.16, 0.36, 0), 0.06, 0.018, C.steel, 12, 6);
        for (let i = 0; i < 9; i++) bagKit(K, V(-0.86 + (i % 3) * 0.84, 0.52 + 0.31 * ((i / 3) | 0) + 0.14, 0.3 - ((i / 3) | 0) * 0.02), BAG[(i * 3 + ((i / 3) | 0)) % 4]); GD.put(g, Q, 'bag-cart'); g.scale.setScalar(WSV); g.rotation.y = o.rotation.y; g.position.copy(o.localToWorld(new THREE.Vector3(CX, 0, CZ + 0.3))).setY(VY); scene.add(g); bagCart = g; }
      return o;
    })();

    const svcOf = (n) => SVC.list.find(v => v.name === n);
    yield;
