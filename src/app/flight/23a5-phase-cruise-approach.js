      sky: {
        enter() {
          setsShow('sky'); earthReset(); FLT.bank = 0; FLT.rateT = 1; FLT.vol = 0.45; FLT.gear = 1; FLT.gearK = 1; FLT.air = true; DEP.flaps = false;
          FLT.flapT = 1; FLT.flapRate = 1.6; wingK.kr = 1; wingK.flap = 1; FLT.spoil = 0; FLT.spoilG = 0;
          lights({ strobe: true, land: true, taxi: false, turnoff: false });
          ENG_MODE.n2 = n2For(0.92); SKY.trailMat.opacity = 0;
          view({ theta: SKY_VIEW.theta, phi: SKY_VIEW.phi, zoom: SKY_VIEW.zoom, target: [0, 0, 0] });
          cap('13 · Lên độ cao — thu tà theo nấc 20 → 10 → 5 → 1 → 0 khi tốc độ tăng, Krueger mép trước thu sau cùng · qua 10 000 ft tắt đèn đáp · lực đẩy leo (N1 ≈ 92 %)');
        },
        step(dt) {
          const t = FLT.t, k = win(t, 0, 9);

          const DET = [1, 0.5, 0.25, 0.05, 0];
          if (F.det === undefined) { F.det = 0; F.dw = 0; }
          if (F.det < 4 && Math.abs(wingK.flap - flapK(DET[F.det])) < 0.01 && (F.dw += dt) > 0.4) { F.det++; F.dw = 0; }
          FLT.flapT = DET[F.det];
          if (LIGHTS.land && 4000 + 31000 * k > 10000) lights({ land: false });

          const TB = 13, TURN = [[25, 6.2], [-18, 7], [14, 6], [-22, 6.5]];
          if (F.bk === undefined) { F.bk = 0; F.tk = 0; F.tn = TB; F.td = 0; }
          if (F.cruise && t > F.tn && !F.td) { F.td = t + TURN[F.tk % 4][1] + 2; } if (F.td && t > F.td) { F.td = 0; F.tk++; F.tn = t + 17; }
          F.bk = attRate(F, F.bk, 'bq', F.td ? TURN[F.tk % 4][0] * D2R : 0, 5.5 * D2R, 4 * D2R, 0.8, dt);
          const bank = F.bk, nz = 1 / Math.cos(bank);
          EARTH.psi += G0 * Math.tan(bank) / EARTH.gs * dt; FLT.bank = bank;
          if (F.td && !F.turn) { F.turn = 1; cap('14 · Qua điểm chuyển hướng — nghiêng cánh 25°, rẽ phải ~8°, tải 1,1g (cánh uốn thêm) · bấm "Hạ cánh" để về'); }
          if (F.turn === 1 && F.tk > 0 && Math.abs(bank) < 0.02) { F.turn = 2; cap('14 · Bay bằng FL350 trên Grand Canyon (Arizona) — mặt đất là ảnh vệ tinh thật, trôi đúng tốc độ bay · vệt ngưng tụ sau 4 động cơ — bấm "Hạ cánh" để về'); }
          FLEX.tgt = (1 + 0.07 * GU.th + 0.03 * GU.m.z[2] * GU.I) * nz;
          const x = -130 * (1 - k), y = -55 * (1 - k) + 0.35 * Math.sin(t * 0.31) + 0.42 * GU.z - 1.1 * (nz - 1), z = 0.25 * GU.psi;
          const th = (9 * (1 - k) + 2.5 * k + 0.12 * Math.cos(t * 0.31) + 0.3 * GU.th + 0.4 * (nz - 1) / 0.1034) * D2R, ro = 1.1 * GU.phi * D2R + bank;
          planePose(x, y, z, (0.45 * GU.psi) * D2R + 0.05 * (F.bq || 0), th, ro);
          skyScroll(dt, SKY.speed, 0);
          SKY.trailMat.opacity = 0.75 * win(t, 7, 13);
          if (t > 9 && !F.cruise) { F.cruise = true; FLT.phase = 'sky'; ENG_MODE.n2 = n2For(0.86); cap('14 · Bay bằng FL350 trên Grand Canyon (Arizona) — mặt đất là ảnh vệ tinh thật, trôi đúng tốc độ bay · vệt ngưng tụ sau 4 động cơ — bấm "Hạ cánh" để về'); if (btnLand) btnLand.hidden = false; }
          const [la, lo] = earthLatLon(), pos = la.toFixed(3) + '°N ' + (-lo).toFixed(3) + '°W';
          hud(F.cruise ? 'FL350 · M 0.855 · GS 490 kt · hướng ' + Math.round(EARTH.brg + EARTH.psi / D2R) + '°' + (Math.abs(bank) > 0.02 ? ' · nghiêng ' + Math.round(bank / D2R) + '°' : '') + ' · ' + pos : 'ALT ' + Math.round(4000 + 31000 * k) + ' ft · IAS ' + Math.round(250 + 60 * k) + ' kt · ' + pos, t);
        }
      },

      desc: {
        enter() { if (btnLand) btnLand.hidden = true; ENG_MODE.n2 = null; FLT.spoil = 0.4; FLT.spoilG = 0; F.x = 0; F.y = 0; F.z = 0; F.h = 0; F.bk = FLT.bank || 0; F.p0 = [plane.position.clone(), plane.rotation.clone()]; F.th = plane.rotation.z;
          cap('15 · Bắt đầu hạ độ cao (top of descent) — cần ga về không tải, mở phanh khí (4 tấm spoiler ngoài mỗi cánh) một phần, chúc mũi rời độ cao bay bằng'); },
        step(dt) {
          const t = FLT.t, v = 6 + 30 * win(t, 0, 3.5);
          F.x += v * dt; F.y -= (1.2 + 3.5 * win(t, 0.5, 3)) * dt;
          F.bk = attRate(F, F.bk, 'bq', 0, 6 * D2R, 6 * D2R, 1, dt); F.th = attRate(F, F.th, 'q', -1 * D2R, 1.6 * D2R, 1.4 * D2R, 1, dt);
          planePose(F.x, F.y + 0.3 * GU.z, 0, 0.4 * GU.psi * D2R, F.th + 0.25 * GU.th * D2R, F.bk + GU.phi * D2R);
          FLEX.tgt = 1 - 0.08 * win(t, 0, 1.5) * (1 - win(t, 2.5, 5));
          skyScroll(dt, SKY.speed, 0);
          SKY.trailMat.opacity = 0.75 * (1 - win(t, 0, 3));
          hud('ALT ' + Math.round(35000 - 900 * t) + ' ft · V/S −2 500 ft/ph · N1 ' + n1Pct(), t);
          if (!F.out && !FLT.busy && (offscreen() || t > 8)) { F.out = true; FLT.spoil = 0; fadeTo(() => go('appr')); }
        }
      },

      appr: {
        enter() {
          setsShow('rwy'); FLT.rateT = 1; FLT.vol = 1; FLT.gear = 1; FLT.gearK = 1; FLT.air = true; FLT.tilt = 1; FLT.spoil = 0; FLT.f30 = 0;
          DEP.flaps = true; wingK.kr = 1; wingK.flap = 1; wingK.f30 = 0; wingK.sp = 0;
          Object.assign(FLT, { spoilG: 0, rev: 0, flapT: null, flapRate: 1 }); wingK.spG = 0; wingK.rev = 0;
          lights({ strobe: true, land: true, taxi: false, turnoff: true });
          ENG_MODE.n2 = n2For(0.60); FLEX.tgt = FLEX.k = 1; FLEX.v = 0;
          const xg = RWY.td; Object.assign(F, { xg, x: xg - 7500 * WSC, V: 165 * KT, th: 2.0 * D2R, Vy: 0, stage: 0, cs: 0, csT: 0 });
          F.hm = (F.xg - F.x) / WSC * Math.tan(3 * D2R); F.Vy = -F.V * Math.tan(3 * D2R);
          planePose(F.x, 0.12 + F.hm * WSC, 0, 0, F.th);
          view({ theta: 0.55, phi: 1.62, zoom: 2.9, target: [F.x + 3, 2.92 + F.hm * WSC, 0] });
          cap('16 · Tiếp cận ILS 09 — bắt dốc 3° ở ~1 300 ft · tà 20°, 165 kt · "Gear down": cửa càng mũi mở, 5 càng thả (~10 s)');
        },
        step(dt, dtR) {

          if (F.cs === 0 && FLT.t > 1) { F.cs = 1; FLT.gear = 0; gustKick(-1.2, 0.5); }
          else if (F.cs === 1 && FLT.gearK < 0.005) { F.cs = 2; F.csT = FLT.t; FLT.f30 = 0.5; wobKick(0.3); gustKick(2.2); FLEX.mv -= 0.3; lights({ taxi: true }); cap('16 · Càng đã thả và khoá (3 đèn xanh) — "Flaps 25", giảm tốc'); }
          else if (F.cs === 2 && wingK.f30 > 0.495 && FLT.t > F.csT + 1.5) { F.cs = 3; FLT.f30 = 1; gustKick(1.8); cap('16 · "Flaps 30" — giảm về Vref30 + 5 ≈ 150 kt · danh sách hạ cánh'); }
          else if (F.cs === 3 && wingK.f30 > 0.995 && F.V <= 150.5 * KT) { F.cs = 4; F.camT = 0; FLT.rateT = 6; FLT.camTau = 1.2; FLT.zoomT = 1.05; FLT.v0 = { theta: 0.5, phi: 0.95, zoom: 1.05 }; cap('16 · Tiếp cận ổn định trước 1 000 ft — càng thả, tà 30°, 150 kt, dốc 3° (PAPI: 2 trắng 2 đỏ)'); }
          else if (F.cs === 4 && F.x >= F.xg - 520) { F.cs = 5; FLT.rateT = 1; spotOn([F.xg + 45, 1.5, -52]); cap('16 · Tiếp cận chót đường băng 09 — càng thả, tà 30°, Vref + 5 ≈ 150 kt, dốc 3° · 📷 góc người chụp cạnh vùng chạm bánh'); }
          if (F.stage === 0) { F.V = Math.max(150 * KT, F.V - 0.6 * dt); F.th = (2.0 + 0.5 * wingK.f30) * D2R; }
          else FLEX.tgt = 1.05 + 0.05 * GU.th;
          const n = Math.max(1, Math.ceil(dt / 0.02)), h = dt / n;
          for (let i = 0; i < n; i++) {
            if (F.stage === 0) { F.hm = Math.max(0, ((F.xg - F.x) / WSC - F.V * h) * Math.tan(3 * D2R));
              if (F.hm <= 30 * FT) { F.stage = 1; cap('17 · 30 ft: nâng mũi (flare) lên ~5° · 20 ft: "Retard" — cần ga về không tải'); } }
            else {
              F.Vy += (-(0.5 + 3.5 * F.hm / (30 * FT)) - F.Vy) * Math.min(1, h * 2.5);
              F.hm += F.Vy * h; F.th = attRate(F, F.th, 'q', 5.6 * D2R, 1.4 * D2R, 1.6 * D2R, 0.9, h); F.V -= 0.7 * h;
              if (F.hm < 20 * FT) ENG_MODE.n2 = null;
            }
            F.x += F.V * h * WSC;
            if (F.hm <= 0) { F.hm = 0; F.td = true; break; }
          }

          if (F.ps === undefined) { F.ps = CRAB; F.ro = 0; }
          { if (F.stage) { F.ps = attRate(F, F.ps, 'pr', 0.7 * D2R, 2.2 * D2R, 2.6 * D2R, 1.4, dt); F.ro = attRate(F, F.ro, 'rr', WLOW, 1 * D2R, 1.2 * D2R, 1.4, dt); } F.rl = F.ro + 0.9 * GU.phi * D2R;

            F.zv = (F.zv ?? 0) + (G0 * Math.sin(0.9 * GU.phi * D2R) - 0.6 * (F.zv ?? 0) - 0.12 * (F.zz ?? 0)) * dtR; F.zz = (F.zz ?? 0) + F.zv * dtR;
            planePose(F.x, 0.12 + F.hm * WSC + Math.abs(Math.sin(F.rl)) * TRK + 0.12 * GU.z * Math.min(1, F.hm / 12), F.zz * WSC, F.ps + 0.35 * GU.psi * D2R, F.th + 0.22 * GU.th * D2R, F.rl); }

          const yP = 0.12 + F.hm * WSC;
          if (F.cs < 4) target.set(F.x + 3, yP + 2.8, 0);
          else if (F.cs === 4) {
            F.camT += dtR; const s = win(F.camT, 0, 3);
            tTheta = 0.55 - 0.05 * s; tPhi = 1.62 - 0.67 * s;
            target.set(F.x + 3 + 15 * s, (yP + 2.8) * (1 - s) + Math.max(0, yP - 27) * s, -4 * s);
          } else if (F.spot) spotCam(F.spot);
          else camLock(dtR, F.x + 18, -4);
          const gearTxt = FLT.gearK > 0.995 ? 'càng thu' : FLT.gearK > 0.005 ? 'càng đang thả' : 'càng thả ▼▼▼';
          hud('IAS ' + Math.round(F.V / KT) + ' kt · RA ' + Math.round(F.hm / FT) + ' ft · V/S ' + Math.round((F.stage ? F.Vy : -F.V * Math.tan(3 * D2R)) / FT * 60 / 10) * 10 + ' ft/ph · ' + gearTxt + ' · tà ' + (20 + Math.round(10 * FLT.f30)) + '°', FLT.t);
          if (F.td) { const s = { x: F.x, V: F.V, th: plane.rotation.z, q: F.q, zz: F.zz, spot: F.spot, ps: plane.rotation.y, ro: F.rl, pr: F.pr, tS: 0 }; go('rollout'); Object.assign(F, s); }
        }
      },
