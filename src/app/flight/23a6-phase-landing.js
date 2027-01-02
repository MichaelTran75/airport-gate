      rollout: {
        enter() {

          FLT.air = false; FLT.spoil = 1; FLT.spoilG = 1; FLT.rev = 1; ENG_MODE.n2 = null; F.stage = 0; SMOKE.emit = 0.35;
          touchSound('main'); FLEX.v -= 2.0; FLEX.mv -= 2.2; FLEX.av -= 0.5; wobKick(1.2); BD.hv -= 0.75; BD.on = true;
          cap('18 · Chạm bánh chính — spoiler bung hết · kéo cần đảo chiều: ống bọc sau 4 động cơ lùi ~0,7 m lộ lưới cascade (dòng quạt hắt ra trước), mở xong mới tăng ga đảo chiều · phanh tự động · hạ mũi');
        },
        step(dt, dtR) {
          const xRet = RWY.retPath.pts[0][0] + 200;
          if (F.a === undefined) F.a = Math.min(3, Math.max(1.2, (F.V * F.V - 15 * 15) / (2 * Math.max(50, (xRet - F.x) / WSC))));
          F.th = attRate(F, F.th, 'q', -0.25 * D2R, 2 * D2R, 2 * D2R, 0.75, dt); if (F.th <= 0) F.th = 0;
          if (F.th <= 0 && F.stage === 0) { F.stage = 1; F.noseSmoke = true; BD.pv -= 1.1 * D2R; F.q = 0; FLEX.mv -= 0.5; wobKick(0.35); FLT.rateT = 2; touchSound('nose'); cap('19 · Giảm tốc để vào đường lăn thoát nhanh (RET) ở ~30 kt — 60 kt về đảo chiều không tải, ~50 kt thu ống bọc về'); }

          if (!F.rv && wingK.rev > 0.9 && F.V > 60 * KT) { F.rv = 1; ENG_MODE.n2 = n2For(0.70); }
          if (F.rv === 1 && F.V < 60 * KT) { F.rv = 2; ENG_MODE.n2 = null; }
          if (F.V < 50 * KT) FLT.rev = 0;
          F.V = Math.max(15, F.V - F.a * dt); F.x += F.V * dt * WSC;
          F.tS = (F.tS ?? 1) + dt; { const cd = (x, k, w) => { const e = Math.exp(-w * dt), v = F[k] ?? 0, c = v + w * x; F[k] = (c - w * (x + c * dt)) * e; return (x + c * dt) * e; }; F.ro = cd(F.ro ?? 0, 'rr', 8); F.ps = cd(F.ps ?? 0, 'pr', 1.8); }
          F.zz = (F.zz ?? 0) * Math.exp(-dt / 4); planePose(F.x, 0.12 + Math.abs(Math.sin(F.ro)) * TRK, F.zz * WSC, F.ps + 0.06 * D2R * GU.psi * Math.min(1, F.V / 40), F.th, F.ro);
          if (F.V0 === undefined) F.V0 = F.V;
          FLEX.tgt = (F.V / F.V0) ** 2 * (1 - 0.8 * wingK.sp);
          if (SMOKE.emit > 0) { SMOKE.emit -= dt; smokeTouch('main', 1, 5.2, 2.6, 0.8, F.tS < 0.16 ? -1 : 0); }
          if (F.noseSmoke) { F.noseSmoke = false; smokeTouch('nose', 4, 2.6, 1.6, 0.5); }
          touchRoll(F.V);
          if (F.spot && F.stage === 1 && F.spotT === undefined) F.spotT = FLT.t;
          if (F.spot && F.spotT !== undefined && FLT.t > F.spotT + 2.5) spotOff();
          if (F.spot) spotCam(F.spot); else camLock(dtR, F.x + 14, 4);
          hud('GS ' + Math.round(F.V / KT) + ' kt · phanh ' + F.a.toFixed(1) + ' m/s² · N1 ' + n1Pct() + (wingK.rev > 0.9 ? ' · REV' : ''), FLT.t);
          if (F.x >= xRet - 40) { const s = { V: F.V, s: F.x - RWY.retPath.pts[0][0] }; go('exit'); Object.assign(F, s); }
        }
      },

      exit: {
        enter() {
          FLT.spoil = 0; FLT.spoilG = 0; FLT.rev = 0; FLT.f30 = 0; DEP.flaps = false; FLEX.tgt = 0;
          lights({ strobe: false, land: false, turnoff: true, taxi: true });
          cap('20 · Rẽ vào đường lăn thoát nhanh — thu spoiler, thu tà, tắt đèn chớp trắng + đèn đáp, lăn về cổng');
        },
        step(dt, dtR) {
          const P = RWY.retPath; if (F.v === undefined) F.v = F.V ?? 15;
          taxiAlong(P, dt, 12);
          camLock(dtR, F.M[0] + 10, F.M[1], 1 - win(FLT.t, 0.5, 3.5));
          touchRoll(F.v);
          hud('GS ' + Math.round(F.v / KT) + ' kt · N1 ' + n1Pct(), FLT.t);
          if (!F.out && !FLT.busy && (offscreen() || FLT.t > 16)) { F.out = true; touchRoll(0); fadeTo(() => go('arr')); }
        }
      },

      arr: {
        enter() {
          setsShow('gate'); FLT.rateT = 2; FLT.gear = 0; FLT.gearK = 0; FLT.air = false; FLT.tilt = 0; FLT.f30 = 0; FLT.spoil = 0; wingK.f30 = 0; wingK.sp = 0; wingK.flap = 0; wingK.kr = 0;
          Object.assign(FLT, { spoilG: 0, rev: 0, flapT: null, flapRate: 1 }); wingK.spG = 0; wingK.rev = 0; touchRoll(0); flexReset();
          lights({ strobe: false, land: false, turnoff: false, taxi: true });
          DEP.flaps = false; DEP.beacon = true; FLT.beaconOff = false;
          for (const o of [belt, fuel, refuelVehicle, gp]) remember(o);
          vis([APRON_RM, GSE_X.gpuCable, GSE_X.fuelHose, cargo, CREW.h1, CREW.h2, CREW.h3, ...cargoBoxes, ...FUEL_LABEL, ...BRIDGE.pca], false);
          DEP.hideTrain = true; DEP.loader = 1; gseArrive();
          Object.assign(F, { d: 46, v: 4.5, stage: 0 });
          const ox = PPOS.x - PDIR.x * F.d, oz = PPOS.z - PDIR.z * F.d; plane.rotation.set(0, PROT, 0); plane.position.set(ox, 0, oz);
          view({ theta: 0.42, phi: 0.9, zoom: 1.35, target: [PPOS.x - PDIR.x * 8, 0, PPOS.z - PDIR.z * 8] });
          cap('21 · Lăn vào vị trí A1 theo vạch dẫn — màn hình dẫn đỗ (VDGS) báo khoảng cách còn lại');
        },
        step(dt) {
          if (F.stage === 0) {
            F.v = Math.min(F.v, Math.sqrt(Math.max(0, 2 * 0.45 * F.d / WSC)) + 0.05); F.d = Math.max(0, F.d - F.v * WSC * dt);
            plane.position.set(PPOS.x - PDIR.x * F.d, 0, PPOS.z - PDIR.z * F.d);
            if (LIGHTS.taxi && F.d < 25) lights({ taxi: false });
            hud('Còn ' + (F.d / WSC).toFixed(0) + ' m · GS ' + Math.round(F.v / KT) + ' kt', FLT.t);
            if (F.d <= 0.01) { F.stage = 1; F.w = 0; FLT.rateT = 1; setIgnite(false); ENG_MODE.n2 = null; hudTxt = '';
              cap('22 · Dừng đúng vạch — phanh đỗ, tắt 4 máy (cắt nhiên liệu), rô-to quay chậm dần'); }
          } else {
            F.w += dt; const t = F.w;
            if (t > 5 && !FLT.beaconOff) { FLT.beaconOff = true; DEP.beacon = false; FLT.rateT = 2; cap('23 · Đèn chớp tắt ⇒ nhân viên mặt đất tiếp cận: chèn bánh, đặt cọc tiêu, cắm chốt càng · ống lồng tiến vào cửa L1'); }
            if (t > 5) { fadeObj(CREW.h1, win(t, 5.2, 6.6)); for (const h of [CREW.h2, CREW.h3]) fadeObj(h, win(t, 5.8, 7.2)); fadeObj(APRON_RM, win(t, 6.5, 8.5)); gearPins(t > 8.5); }
            if (t > 6 && !F.wide) { F.wide = true; FLT.camTau = 1.6; FLT.zoomT = 0.58; FLT.tgtT = new THREE.Vector3(12, 0, 6); }
            if (t > 6) BRIDGE.set(BRIDGE.R_MAX * (1 - win(t, 6, 13)), 0.35 * (1 - win(t, 6, 10)));
            if (t > 13) vis(BRIDGE.pca, true);

            plane.userData.cargoDoor.set(win(t, 9.5, 12.5));
            if (t > 9.5 && !F.c24) { F.c24 = true; cap('24 · Mở cửa hầm hàng trước (cửa hất lên-ra ngoài) — mở xong mới cho xe nâng hàng vào: dừng thử phanh trước vùng an toàn, bò vào bằng tốc độ đi bộ'); }
            const gpuIn = gseDone(gp);
            if (gpuIn && F.gpuT === undefined) { F.gpuT = t; vis([GSE_X.gpuCable], true); cap('25 · Cắm điện mặt đất (GPU) + điều hoà (PCA), tắt APU'); }
            const beltIn = gseDone(belt);
            if (beltIn && F.beltT === undefined) F.beltT = t;
            const bt = F.beltT ?? 1e9;
            DEP.loader = 1 - win(t, bt + 0.3, bt + 3.3);
            if (t > bt + 3) { fadeObj(cargo, win(t, bt + 3, bt + 6)); fadeObj(bagCart, win(t, bt + 3, bt + 6)); }
            if (t > bt + 0.3 && !F.c26) { F.c26 = true; cap('26 · Xe nâng hàng ghé sát ngưỡng cửa, nâng sàn — dỡ container lên đoàn xe hành lý · xe bồn vào dưới cánh, đầu quay sẵn hướng ra · suất ăn, băng tải, nước sạch, vệ sinh vào quanh thân sau'); }
            const refIn = gseDone(refuelVehicle), fuelIn = gseDone(fuel); if (refIn) RFL.to = 1;
            if (fuelIn && refIn && RFL.k > 0.99 && F.fuelT === undefined) F.fuelT = t;
            vis([GSE_X.fuelHose], t > (F.fuelT ?? 1e9) + 0.8);
            if (t > Math.max(F.fuelT ?? 1e9, bt + 6, F.gpuT ?? 1e9) + 2.5 && svcIn() && !F.done && !FLT.busy) { F.done = true; fadeTo(() => { flightEnd(); cap('✓ Đã về cổng A1 — sẵn sàng quay vòng cho chuyến sau'); FLT.capT = 4; }); }
          }
        }
      },
    };
