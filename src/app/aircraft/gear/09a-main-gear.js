      const PYLS = [];
      const CASC_TEX = (() => {
        const c = document.createElement('canvas'); c.width = 32; c.height = 64; const g = c.getContext('2d');
        g.fillStyle = '#23262a'; g.fillRect(0, 0, 32, 64);
        g.fillStyle = '#8d949c'; for (let i = 0; i < 8; i++) g.fillRect(0, i * 8 + 1, 32, 3);
        g.fillStyle = '#b9bfc6'; g.fillRect(0, 0, 3, 64);
        const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(40, 1); t.colorSpace = THREE.SRGBColorSpace; return t;
      })();
      for (const sgn of [1, -1]) {

        const mainGear = (cx, cz, opt) => {
          const u = Math.sign(cz), K = S747, LIFT = 0.109, X = _gX, Z = _gZ;
          const rig = gearRig(opt.kind, u, opt.kind === 'wing' ? 'x' : 'z'); rig.doors = [];
          const P = (x, y, z) => new THREE.Vector3(cx + x * K, LIFT + y * K, cz + u * z * K);
          const rod = (a, c, r0, r1, col, seg, o) => gRod(lgb, a, c, r0 * K, r1 * K, col, seg, o);
          const lugBox = (p, w, h, d, col = GEAR_C.paint) => lgb.P(w * K, h * K, d * K, p.x, p.y, p.z, col, {});
          const TOP0 = (opt.top - LIFT) / K, TOPm = TOP0 + (opt.lift || 0);
          const R = 0.66, W = 0.2667, RB = 0.2794, YA = R - 0.04, AX = 0.735, WZ = 0.56;
          const YG = YA + 0.8, YB = YG + 0.4 * (TOP0 - YG);
          rig.pin.T = P(0, TOPm - 0.14, 0); rig.pin.TP = P(0, YA, 0);

          gearPart(rig, 'truck');
          for (const ax of [-AX, AX]) for (const wz of [-WZ, WZ]) {
            const c = P(ax, YA, wz), lug = gearWheel(c, W * K, RB * K, Math.sign(u * wz), { brake: true, spin: wheelPart(rig, c) });
            gRod(lgb, lug, new THREE.Vector3(cx + Math.sign(ax) * 0.17 * K, lug.y, lug.z), 0.024 * K, 0.024 * K, GEAR_C.paint, 6);
            gPin(lgb, lug, Z, 0.036 * K, 0.09 * K, SILVER, 8, { noEdge: true });
          }
          for (const ax of [-AX, AX]) rod(P(ax, YA, -0.76), P(ax, YA, 0.76), 0.085, 0.085, GEAR_C.paint, 10);

          rod(P(-1.0, YA, 0), P(-0.3, YA, 0), 0.1, 0.13, WHITE, 14);
          rod(P(0.3, YA, 0), P(1.0, YA, 0), 0.13, 0.1, WHITE, 14);
          rod(P(-0.32, YA, 0), P(0.32, YA, 0), 0.15, 0.15, WHITE, 16);
          for (const ax of [-AX, AX]) gPin(lgb, P(ax, YA, 0), Z, 0.13 * K, 0.38 * K, WHITE, 14);
          for (const s of [-1, 1]) rod(P(s * 1.0, YA, 0), P(s * 1.07, YA, 0), 0.1, 0.06, WHITE, 14);

          gearPart(rig, 'strut');
          gPin(lgb, P(0, YA, 0), Z, 0.07 * K, 0.52 * K, SILVER, 12);
          for (const s of [-1, 1]) lugBox(P(0, YA + 0.01, s * 0.215), 0.34, 0.62, 0.05);
          rod(P(0, YA + 0.3, 0), P(0, YA + 0.44, 0), 0.24, 0.16, GEAR_C.paint, 18);
          for (const s of [-1, 1]) lugBox(P(s * 0.17, YA - 0.265, 0), 0.1, 0.09, 0.56);

          rod(P(0, YA + 0.44, 0), P(0, YG + 0.3, 0), 0.13, 0.13, SILVER, 18);
          rod(P(0, YG, 0), P(0, YG + 0.08, 0), 0.235, 0.235, GEAR_C.paint, 20);
          rod(P(0, YG + 0.08, 0), P(0, TOPm, 0), 0.21, 0.2, GEAR_C.paint, 20);
          for (const y of [YG + 0.42, YB + 0.3, TOPm - 0.55]) rod(P(0, y - 0.015, 0), P(0, y + 0.015, 0), 0.228, 0.228, WHITE, 20);
          gPin(lgb, P(0, TOPm - 0.14, 0), opt.kind === 'wing' ? X : Z, 0.11 * K, 0.95 * K, GEAR_C.paint, 14);

          const TU = P(-0.19, YG + 0.2, 0), TL = P(-0.19, YA + 0.38, 0), TA = P(-0.56, (YG + 0.2 + YA + 0.38) / 2, 0);

          for (const q of [TU, TL]) { gPin(lgb, q, Z, 0.045 * K, 0.22 * K, SILVER, 8); lugBox(new THREE.Vector3(q.x + 0.07 * K, q.y, q.z), 0.17, 0.11, 0.2); }
          gPin(lgb, TA, Z, 0.055 * K, 0.13 * K, SILVER, 8);

          const PT0 = P(0.21, YA + 0.4, 0), PT1 = P(0.62, YA + 0.15, 0), PTm = PT0.clone().lerp(PT1, 0.55);
          lugBox(P(0.17, YA + 0.4, 0), 0.12, 0.09, 0.12);
          gearPart(rig, 'truck');
          gRod(lgb, PT0, PTm, 0.05 * K, 0.05 * K, GEAR_C.paint, 10); gRod(lgb, PTm, PT1, 0.028 * K, 0.028 * K, SILVER, 8);
          for (const q of [PT0, PT1]) gPin(lgb, q, Z, 0.04 * K, 0.15 * K, SILVER, 8);
          lugBox(P(0.62, YA + 0.11, 0), 0.12, 0.08, 0.12, WHITE);
          gearPart(rig, 'strut');

          const flag = (p) => gBar(lgb, p.clone().add(new THREE.Vector3(0.02 * K, -0.04 * K, 0)), p.clone().add(new THREE.Vector3(0.06 * K, -0.5 * K, 0.03 * K)), 0.07 * K, 0.006 * K, GEAR_C.flag, _gXZ, { noEdge: true });

          const brace = (B0, QA, QB, L2, n) => {
            const KN = B0.clone().lerp(QA.clone().lerp(QB, 0.5), 0.5).add(new THREE.Vector3(0, -0.05 * K, 0));
            const J = KN.clone().lerp(L2, 0.5).add(new THREE.Vector3(0, -0.06 * K, 0));
            Object.assign(rig.pin, { W: QA.clone().lerp(QB, 0.5), S: B0.clone(), K: KN.clone(), J: J.clone(), L: L2.clone() });
            gearPart(rig, 'lo');
            gRod(lgb, B0, KN, 0.075 * K, 0.07 * K, GEAR_C.paint, 12); gPin(lgb, B0, n, 0.06 * K, 0.24 * K, SILVER, 8);
            gearPart(rig, 'up');
            for (const q of [QA, QB]) { gRod(lgb, KN, q, 0.06 * K, 0.055 * K, GEAR_C.paint, 10); gPin(lgb, q, n, 0.05 * K, 0.18 * K, SILVER, 8); }
            gPin(lgb, KN, n, 0.07 * K, 0.3 * K, SILVER, 10);
            gearPart(rig, 'flag'); flag(KN);
            gearPart(rig, 'k1'); gBar(lgb, KN, J, 0.07 * K, 0.04 * K, WHITE, n); gPin(lgb, J, n, 0.035 * K, 0.1 * K, SILVER, 8);
            gearPart(rig, 'k2'); gBar(lgb, J, L2, 0.07 * K, 0.04 * K, WHITE, n); gPin(lgb, L2, n, 0.04 * K, 0.16 * K, SILVER, 8);
            gearPart(rig, 'strut');
          };
          if (opt.kind === 'wing') {
            const zq = -1.1, yq = (wingBotY(cx, Math.abs(cz) + zq * K) - LIFT) / K + 0.05;
            lugBox(P(0, YB, -0.24), 0.24, 0.16, 0.1); lugBox(P(0, TOPm - 0.33, -0.22), 0.16, 0.12, 0.08);
            brace(P(0, YB, -0.26), P(-0.42, yq, zq), P(0.42, yq, zq), P(0, TOPm - 0.33, -0.24), X);

            const V = (x, y, z) => new THREE.Vector3(x * K, y * K, z * K), box = (x, y, z, w, h, d) => lgb.P(w * K, h * K, d * K, x * K, y * K, z * K, GEAR_C.paint, {});
            gearPart(rig, 'yT'); for (const s of [-1, 1]) { box(s * 0.31, BEAM.tie / 2, 0, 0.13, 0.17, 0.17); gPin(lgb, V(s * 0.31, BEAM.tie, 0), X, 0.05 * K, 0.17 * K, SILVER, 10); }
            box(BEAM.front - 0.02, BEAM.up / 2, 0, 0.1, 0.2, 0.17); gPin(lgb, V(BEAM.front, BEAM.up, 0), Z, 0.045 * K, 0.22 * K, SILVER, 10);
            gearPart(rig, 'yW'); gRod(lgb, V(-0.42, 0.02, 0), V(0.42, 0.02, 0), 0.04 * K, 0.04 * K, SILVER, 12); for (const s of [-1, 1]) { box(s * 0.31, 0.03, 0, 0.13, 0.1, 0.12); }
            gearPart(rig, 'yR'); for (const s of [-1, 1]) gRod(lgb, V(0, 0, s * 0.31), V(1, 0, s * 0.31), 0.052 * K, 0.052 * K, GEAR_C.paint, 14);
            gearPart(rig, 'a2'); gRod(lgb, V(0, 0, 0), V(1, 0, 0), 0.095 * K, 0.095 * K, GEAR_C.paint, 18);
            gearPart(rig, 'a3'); gRod(lgb, V(0, 0, 0), V(1, 0, 0), 0.068 * K, 0.068 * K, SILVER, 16);
            gearPart(rig, 'a5'); for (const s of [-1, 1]) box(0.5, 0, s * 0.075, 1, 0.1, 0.03); gearPart(rig, 'a4'); gRod(lgb, V(-0.09, 0, 0), V(0, 0, 0), 0.112 * K, 0.112 * K, GEAR_C.paint, 18);
            gearPart(rig, 'strut');
          } else {
            const yq = TOPm - 0.08;
            lugBox(P(0.24, YB, 0), 0.1, 0.16, 0.24); lugBox(P(0.22, TOPm - 0.18, 0), 0.08, 0.12, 0.16);
            brace(P(0.26, YB, 0), P(1.35, yq, -0.38), P(1.35, yq, 0.38), P(0.24, TOPm - 0.18, 0), Z);
          }

          const TUy = YG + 0.2, TLy = YA + 0.38, TAx = -0.56, TAy = (TUy + TLy) / 2;
          for (const s of [1, -1]) {
            const ex = -s * 0.6, pts = [P(-0.175, TOPm - 0.4, s * 0.135), P(-0.175, YG + 0.4, s * 0.135), P(-0.2, TUy + 0.04, s * 0.125),
            P(TAx + 0.06, TAy + 0.02, s * 0.08), P(-0.22, TLy + 0.02, s * 0.125)];
            if (s > 0) pts.push(P(-0.32, YA + 0.24, 0.08), P(ex, YA + 0.16, 0));
            else pts.push(P(-0.12, YA + 0.34, -0.27), P(0.14, YA + 0.34, -0.27), P(0.32, YA + 0.21, -0.07), P(ex, YA + 0.16, 0));
            gHose(lgb, pts, 0.014 * K);
            gearPart(rig, 'truck');
            for (const wz of [-1, 1]) gHose(lgb, [P(ex, YA + 0.16, 0), P(-s * 0.66, YA + 0.17, wz * 0.12), P(-s * 0.7, YA + 0.16, wz * 0.24)], 0.012 * K);
            gearPart(rig, 'strut');
          }

          if (opt.kind === 'wing') {
            const C = GEAR_CFG_P.wing, T = rig.pin.T, Tn = T.clone().add(new THREE.Vector3(C.beam[2], C.beam[0], -u * C.beam[1]).multiplyScalar(K)), q2 = new THREE.Quaternion().setFromAxisAngle(X, u * C.swing).invert();
            const back = (c, sd, lift) => { const w = new THREE.Vector3(c * K, 0, -u * sd * K).add(Tn); w.y = wingBotY(w.x, Math.abs(w.z)) - lift; return w.sub(Tn).applyQuaternion(q2).add(T); };

            const [za, zb, w0, w1] = SLOT, zT = (Tn.x - 0.606) / K, lT = Math.abs(Tn.z) / K, P0 = []; for (let i = 0; i <= 6; i++) { const R0 = []; for (let j = 0; j <= 9; j++) R0.push(back(za - zT + (zb - za) * i / 6, lT - w1 + (w1 - w0) * j / 9, 0.0095)); P0.push(R0); } if (u > 0) P0.reverse();
            lgb.add(patchGeo(P0, new THREE.Vector3(0, 0, -u * 0.006)), WHITE, { thresh: 30, soft: true, tag: 'skin' });
            for (const sd of [0.3, 0.95, 1.6]) { const q = back(0, sd, -0.004); gBar(lgb, new THREE.Vector3(T.x, q.y, T.z + u * 0.19 * K), new THREE.Vector3(T.x, q.y, q.z), 0.08 * K, 0.05 * K, GEAR_C.paint, X); }
          }
        };
        mainGear(WG_X, sgn * WG_Z, { kind: 'wing', top: wingBotY(WG_X, WG_Z) + 0.06 });

        mainGear(BG_X, sgn * BG_Z, { kind: 'body', top: gy(-2.084) + 0.08, lift: GEAR_LIFT.body });
