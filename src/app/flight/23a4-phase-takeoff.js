    const PHASES = {

      gtaxi: {

        enter() {
          FLT.rateT = 2; const M0 = mainOf(), p = { x: M0[0], z: M0[1] }, h = plane.rotation.y, d = [Math.cos(h), -Math.sin(h)];
          const L0 = [PPOS.x + PDIR.x * PIV_L.x * 1.1, PPOS.z + PDIR.z * PIV_L.x * 1.1], PD = [PDIR.x, PDIR.z];
          const det = d[0] * -PD[1] + d[1] * PD[0], rx = L0[0] - p.x, rz = L0[1] - p.z, tt = (rx * -PD[1] + rz * PD[0]) / det;
          const C = [p.x + d[0] * tt, p.z + d[1] * tt], turn = Math.acos(Math.max(-1, Math.min(1, -(d[0] * PD[0] + d[1] * PD[1]))));
          const R = Math.max(6, Math.min(12, (tt - 0.4) / Math.tan(turn / 2)));
          F.P = fPath([[p.x, p.z], C, [C[0] - PD[0] * 140, C[1] - PD[1] * 140]], [R]); F.s = 0; F.v = 0;
          ENG_MODE.n2 = n2For(0.32); lights({ taxi: true, turnoff: true });
          cap('7 · Lăn ra — bật đèn lăn, đẩy ga nhẹ cho máy chuyển bánh, rẽ trái vào tim vạch A1 rồi theo vạch ra đường lăn');
        },
        step(dt) {
          if (FLT.t > 3) ENG_MODE.n2 = null;
          taxiAlong(F.P, dt, 7);
          hud('GS ' + Math.round(F.v / KT) + ' kt · N1 ' + n1Pct(), FLT.t);
          const n = toW(NOSE_L);
          if (!F.out && !FLT.busy && ((GSE.runs.every((r) => r.done) && offscreen()) || n.z < -44 || n.x < -58)) {
            F.out = true; fadeTo(() => go('rtaxi')); }
        }
      },

      rtaxi: {
        enter() {
          setsShow('rwy'); FLT.rateT = 3; FLT.air = false; lights({ taxi: true, turnoff: true });
          earthPreload();
          const P = RWY.taxiPath; F.s = 0; F.v = 9; F.stop = 0;
          let sHold = 0, sLine = P.len; const o = {};
          const NOSE_M = NOSE_OFF - (MX_W - PIV_L.x * 1.1);
          for (let s = 0; s < P.len; s += 0.4) { fSample(P, s, o); if (!sHold && Math.abs(o.x - RWY.cx) < 0.6 && o.z <= RWY.hold + 2 + NOSE_M) sHold = s; if (o.z < 0.05 && o.x >= RWY.cx + 18 - 0.3) { sLine = s; break; } }
          sLine = Math.min(P.len, sLine + 14);
          Object.assign(F, { sHold, sLine });
          taxiPlace(P, 0);
          view({ theta: 0.42, phi: 0.92, zoom: 0.95, target: [RWY.cx - 20, 0, 52] });
          cap('8 · Đường lăn A → điểm chờ A1 — thẳng ≤ 20 kt, vào cua ~10 kt');
        },
        step(dt, dtR) {
          const P = RWY.taxiPath;
          if (F.stage === undefined) F.stage = 0;
          if (F.stage === 0) { taxiAlong(P, dt, 10, F.sHold); if (F.s >= F.sHold - 0.3 && F.v < 0.05) { F.stage = 1; F.w = 0; FLT.rateT = 1; cap('9 · Dừng trước vạch chờ — kiểm tra bánh lái: lái độ cao lên / xuống, cánh liệng trái / phải, lái hướng · chờ lệnh đài'); } }
          else if (F.stage === 1) { F.w += dt; STEER.nose = F.delta; STEER.live = true; if (F.w > 7) { F.stage = 2; FLT.rateT = 3; lights({ strobe: true }); cap('10 · "Lên đường băng 09 và chờ" — bật đèn chớp trắng (strobe) khi lăn qua vạch chờ, rẽ vào tim đường băng, thẳng hàng'); } }
          else if (F.stage === 2) { taxiAlong(P, dt, 7, F.sLine); if (F.s >= F.sLine - 0.3 && F.v < 0.05) { F.stage = 3; F.w = 0; FLT.rateT = 1; } }
          else { F.w += dt; STEER.nose = F.delta; STEER.live = true; if (F.w > 1.5) go('roll'); }
          const p = toW(PIV_L, _tw); follow(dtR, p.x + 6, 0, p.z - 10, 0.9);
          hud('GS ' + Math.round(F.v / KT) + ' kt · N1 ' + n1Pct(), FLT.t);
        }
      },

      roll: {
        enter() {
          const p = toW(PIV_L); Object.assign(F, { x: p.x, xs: p.x, z0: p.z, h0: Math.atan2(Math.sin(plane.rotation.y), Math.cos(plane.rotation.y)), V: 0, th: 0, stage: 0, m: AC.mTO });
          ENG_MODE.n2 = n2For(0.40); FLT.rateT = 1; FLT.air = false;
          lights({ strobe: true, land: true });
          cap('11 · "Được phép cất cánh 09" — bật đèn đáp, đẩy ga ~40 % chờ 4 máy ổn định, rồi TO/GA (N1 ≈ 98 %)');
          view({ theta: 0.5, phi: 0.95, zoom: 1.05 }, true);
        },
        step(dt, dtR) {
          if (F.stage === 0 && FLT.t > 2.5) { F.stage = 1; ENG_MODE.n2 = n2For(0.98); FLT.rateT = 3; cap('11 · Cất cánh — lực đẩy cất cánh, giữ tim đường băng · 80 kt kiểm tra đồng hồ'); }
          const W = F.m * G0, n = Math.max(1, Math.ceil(dt / 0.02)), h = dt / n;
          for (let i = 0; i < n; i++) {
            const q = 0.5 * AC.rho * F.V * F.V, CL = 0.55 + 0.105 * F.th / D2R, L = q * AC.S * CL, D = q * AC.S * (0.07 + 0.045 * CL * CL);
            const a = (thrustN(F.V) * Math.cos(F.th) - D - 0.016 * Math.max(0, W - L)) / F.m;
            F.V = Math.max(0, F.V + a * h); F.x += F.V * h * WSC;
            if (F.V >= 160 * KT) F.th = attRate(F, F.th, 'q', 14 * D2R, 2.6 * D2R, 2.4 * D2R, 0.7, h);
            if (L >= W && F.th > 5 * D2R) { F.lift = true; break; }
          }
          { const q = 0.5 * AC.rho * F.V * F.V; FLEX.tgt = Math.min(1.15, q * AC.S * (0.55 + 0.105 * F.th / D2R) / W); }
          if (F.stage === 1 && F.V >= 150 * KT) { F.stage = 2; FLT.rateT = 1; spotOn([F.x + 330, 1.5, -52]); cap('"V1" 150 kt — từ đây không còn huỷ cất cánh · 📷 góc người chụp ở mép đường băng, ngay sau điểm rời đất'); }
          if (F.stage === 2 && F.V >= 160 * KT) { F.stage = 3; FLT.rateT = 1; cap('"Rotate" — VR 160 kt: nâng mũi đều 2,5°/s, càng thân là điểm tựa'); }
          const ez = Math.exp(-(F.x - F.xs) / 25);
          planePose(F.x, 0.12, F.z0 * ez, F.h0 * ez + 0.1 * D2R * GU.psi * Math.min(1, F.V / 40), F.th);
          if (F.spot) spotCam(F.spot); else camLock(dtR, F.x + 26, -4);
          hud('GS ' + Math.round(F.V / KT) + ' kt · N1 ' + n1Pct() + ' · θ ' + (F.th / D2R).toFixed(1) + '°', FLT.t);
          if (F.lift) { const s = { x: F.x, V: F.V, th: F.th, q: F.q, m: F.m, cam: F.cam, spot: F.spot, h1: plane.rotation.y }; go('climb'); Object.assign(F, s); }
        }
      },

      climb: {
        enter() { FLT.air = true; Object.assign(F, { g: 0, hm: 0, z: 0, hd: 0, bk: 0 }); cap('12 · Rời đất ~170 kt — "Positive rate, gear up": thu càng (~8 s), giữ V2 + 10'); },
        step(dt, dtR) {
          const W = F.m * G0, n = Math.max(1, Math.ceil(dt / 0.02)), h = dt / n;
          for (let i = 0; i < n; i++) {
            F.th = attRate(F, F.th, 'q', 14 * D2R, 2 * D2R, 2.4 * D2R, 0.7, h); F.bk = attRate(F, F.bk, 'bq', FLT.t > 7 ? 15 * D2R : 0, 4 * D2R, 3 * D2R, 0.8, h);
            F.hd -= G0 * Math.tan(F.bk) / F.V * h;
            const al = F.th - F.g, q = 0.5 * AC.rho * F.V * F.V, CL = 0.55 + 0.105 * al / D2R;
            const L = q * AC.S * CL, D = q * AC.S * (0.07 + 0.045 * CL * CL - 0.015 * FLT.gearK), T = thrustN(F.V);
            F.V += (T * Math.cos(al) - D - W * Math.sin(F.g)) / F.m * h;
            F.g += (L + T * Math.sin(al) - W * Math.cos(F.g)) / (F.m * F.V) * h;
            F.g = Math.max(0, F.g); F.hm += F.V * Math.sin(F.g) * h; F.x += F.V * Math.cos(F.g) * Math.cos(F.hd) * h * WSC; F.z -= F.V * Math.cos(F.g) * Math.sin(F.hd) * h * WSC;
          }
          { const al = F.th - F.g, q = 0.5 * AC.rho * F.V * F.V; FLEX.tgt = Math.min(1.25, q * AC.S * (0.55 + 0.105 * al / D2R) / W); }
          if (FLT.t > 2.5) { FLT.gear = 1; if (LIGHTS.taxi) lights({ taxi: false, turnoff: false }); }
          { const k = win(FLT.t, 0.6, 4); planePose(F.x, 0.12 + F.hm * WSC + 0.12 * GU.z * k, F.z, F.hd + (2.6 * k + 0.35 * GU.psi) * D2R + (F.h1 || 0) * (1 - k), F.th + 0.2 * GU.th * D2R, F.bk + 0.9 * GU.phi * D2R); }
          if (F.spot) spotCam(F.spot);
          else camLock(dtR, F.x + 26, -4, 1 - win(FLT.t, 7.5, 10));
          hud('IAS ' + Math.round(F.V / KT) + ' kt · ALT ' + Math.round(F.hm / FT) + ' ft · V/S ' + Math.round(F.V * Math.sin(F.g) / FT * 60 / 50) * 50 + ' ft/ph', FLT.t);
          if (!F.out && !FLT.busy && (F.spot ? FLT.t > 13.5 : offscreen() || FLT.t > 18)) { F.out = true; fadeTo(() => go('sky'), '#d9e4eb'); }
        }
      },
