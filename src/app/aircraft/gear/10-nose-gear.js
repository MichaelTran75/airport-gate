      let NOSE_LOW = null;
      {
        const K = S747, LIFT = 0.109, X = _gX, Z = _gZ;
        const rig = gearRig('nose', 0, 'z'); rig.doors = [];
        const P = (x, y, z) => new THREE.Vector3(NG_X + x * K, LIFT + y * K, z * K);
        const rod = (a, c, r0, r1, col, seg, o) => gRod(lgb, a, c, r0 * K, r1 * K, col, seg, o);
        const lugBox = (p, w, h, d, col = GEAR_C.paint) => lgb.P(w * K, h * K, d * K, p.x, p.y, p.z, col, {});

        const NTOP = gy(-1.66) + 0.1 + GEAR_LIFT.nose * K, TOPm = (NTOP - LIFT) / K, BELLY = (gy(-1.66) - LIFT) / K;
        const R = 0.635, W = 0.254, RB = 0.2794, YA = R - 0.035, WZ = 0.4435, YG = YA + 0.5;
        rig.pin.T = P(0, TOPm - 0.16, 0);

        gearPart(rig, 'steer'); rig.pin.SG = P(0, YA, 0);

        for (const s of [-1, 1]) { const c = P(0, YA, s * WZ); gearWheel(c, W * K, RB * K, s, { spin: wheelPart(rig, c) }); }
        gPin(lgb, P(0, YA, 0), Z, 0.065 * K, 0.98 * K, GEAR_C.paint, 10);
        gPin(lgb, P(0, YA, 0), Z, 0.11 * K, 0.4 * K, GEAR_C.paint, 16);
        rod(P(0, YA + 0.04, 0), P(0, YA + 0.2, 0), 0.13, 0.1, GEAR_C.paint, 14);
        lugBox(P(0.17, YA - 0.03, 0), 0.16, 0.07, 0.12); gPin(lgb, P(0.22, YA - 0.03, 0), Z, 0.025 * K, 0.16 * K, SILVER, 8);

        rod(P(0, YA + 0.2, 0), P(0, YG + 0.3, 0), 0.085, 0.085, SILVER, 14);
        gearPart(rig, 'strut'); rod(P(0, YG, 0), P(0, YG + 0.05, 0), 0.16, 0.16, GEAR_C.paint, 16);
        gearPart(rig, 'steer'); rod(P(0, YG + 0.05, 0), P(0, YG + 0.25, 0), 0.175, 0.175, GEAR_C.paint, 18);
        gearPart(rig, 'strut'); rod(P(0, YG + 0.25, 0), P(0, TOPm, 0), 0.14, 0.135, GEAR_C.paint, 16);
        rod(P(0, YG + 0.68, 0), P(0, YG + 0.78, 0), 0.165, 0.165, GEAR_C.paint, 16);
        for (const y of [YG + 1.2, TOPm - 0.55]) rod(P(0, y - 0.012, 0), P(0, y + 0.012, 0), 0.152, 0.152, WHITE, 16);

        for (const s of [-1, 1]) {
          const a = P(-0.03, YG + 0.17, s * 0.2), c = P(-0.2, YG + 0.73, s * 0.17), m = a.clone().lerp(c, 0.45);
          gRod(lgb, a, m, 0.026 * K, 0.026 * K, SILVER, 8); gRod(lgb, m, c, 0.045 * K, 0.045 * K, GEAR_C.paint, 10);
          for (const q of [a, c]) { gPin(lgb, q, Z, 0.035 * K, 0.08 * K, SILVER, 8); lugBox(q.clone().add(new THREE.Vector3(0.04 * K, 0, -s * 0.03 * K)), 0.12, 0.08, 0.08); }
        }

        gearPart(rig, 'steer');
        const TU = P(-0.18, YG + 0.13, 0), TL = P(-0.13, YA + 0.13, 0), TA = P(-0.42, (YG + 0.13 + YA + 0.13) / 2, 0);

        for (const q of [TU, TL]) { gPin(lgb, q, Z, 0.035 * K, 0.17 * K, SILVER, 8); lugBox(new THREE.Vector3(q.x + 0.05 * K, q.y, q.z), 0.12, 0.08, 0.15); }
        gPin(lgb, TA, Z, 0.045 * K, 0.11 * K, SILVER, 8);
        gearPart(rig, 'strut');

        const B0 = P(0.18, YG + 0.75, 0), QA = P(1.1, TOPm - 0.12, -0.3), QB = P(1.1, TOPm - 0.12, 0.3), L2 = P(0.17, TOPm - 0.16, 0);
        const KN = B0.clone().lerp(QA.clone().lerp(QB, 0.5), 0.5).add(new THREE.Vector3(0, -0.04 * K, 0));
        lugBox(P(0.15, YG + 0.75, 0), 0.08, 0.14, 0.2); lugBox(P(0.15, TOPm - 0.16, 0), 0.07, 0.1, 0.14);
        const J = KN.clone().lerp(L2, 0.5).add(new THREE.Vector3(0, -0.05 * K, 0));
        Object.assign(rig.pin, { W: QA.clone().lerp(QB, 0.5), S: B0.clone(), K: KN.clone(), J: J.clone(), L: L2.clone() });
        gearPart(rig, 'lo'); gRod(lgb, B0, KN, 0.06 * K, 0.055 * K, GEAR_C.paint, 12); gPin(lgb, B0, Z, 0.05 * K, 0.2 * K, SILVER, 8);
        gearPart(rig, 'up');
        for (const q of [QA, QB]) { gRod(lgb, KN, q, 0.05 * K, 0.045 * K, GEAR_C.paint, 10); gPin(lgb, q, Z, 0.04 * K, 0.14 * K, SILVER, 8); }
        gPin(lgb, KN, Z, 0.055 * K, 0.24 * K, SILVER, 10);
        gearPart(rig, 'flag');
        gBar(lgb, KN.clone().add(new THREE.Vector3(0.02 * K, -0.04 * K, 0)), KN.clone().add(new THREE.Vector3(0.05 * K, -0.48 * K, 0.04 * K)), 0.07 * K, 0.006 * K, GEAR_C.flag, _gXZ, { noEdge: true });
        gearPart(rig, 'k1'); gBar(lgb, KN, J, 0.06 * K, 0.035 * K, WHITE); gPin(lgb, J, Z, 0.03 * K, 0.09 * K, SILVER, 8);
        gearPart(rig, 'k2'); gBar(lgb, J, L2, 0.06 * K, 0.035 * K, WHITE);
        gearPart(rig, 'strut');

        gPin(lgb, P(0, TOPm - 0.16, 0), Z, 0.075 * K, 0.96 * K, GEAR_C.paint, 12);
        for (const s of [-1, 1]) {
          rod(P(0, TOPm - 0.16, s * 0.44), P(0, TOPm - 0.85, s * 0.13), 0.055, 0.05, GEAR_C.paint, 10);
          gPin(lgb, P(0, TOPm - 0.16, s * 0.5), Z, 0.09 * K, 0.08 * K, SILVER, 12);
        }

        lugBox(P(0.15, 2.2, 0), 0.1, 0.09, 0.36);
        for (const s of [-1, 1]) {
          gPin(lgb, P(0.24, 2.2, s * 0.115), X, 0.065 * K, 0.13 * K, GEAR_C.paint, 12);
          gPin(lgb, P(0.305, 2.2, s * 0.115), X, 0.055 * K, 0.012 * K, GLASS, 12, { noEdge: true });
        }

        for (const s of [-1, 1]) gHose(lgb, [P(0.06, TOPm - 0.4, s * 0.135), P(0.06, YG + 1.1, s * 0.135), P(-0.04, YG + 0.86, s * 0.17), P(-0.16, YG + 0.78, s * 0.2)], 0.012 * K);

        const low = NOSE_LOW = (x, l) => { let a = 0, b = Math.PI / 2; for (let k = 0; k < 24; k++) { const m = (a + b) / 2; if (NOSE_SKIN(x, m)[2] > l) a = m; else b = m; } return FY + NOSE_SKIN(x, (a + b) / 2)[1]; };
        for (const s of [-1, 1]) { const d = { h: 0.74 * K, e: 0.006, s, low }; gearDoor(rig, { ...d, x0: gx(27.6), x1: gx(28.98), open: 1.98, stay: true, id: 'nose0' }); gearDoor(rig, { ...d, x0: gx(29.01), x1: gx(31.5), open: 1.8, id: 'nose1' }); }
      }
