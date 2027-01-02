    const arrClear = () => FLT.phase === 'arr' && F.stage === 1 && F.w > 5.2, brakeTest = (r, h, dt) => r.v < 0.03 && h.s - r.s < 0.12 && (h.t = (h.t || 0) + dt) > 1;
    const outLeg = (o, pts, R, sgn, o2 = {}) => { const [x, z] = bayPt(o), L = leg([[x, z], ...pts], R, sgn, o2); L.away = true; L.slow.push([0, 6, 1.4]); return L; };
    function gseArrive() {
      Object.assign(GSE, { on: true, mode: 'arr', t: 0 }); GSE.runs.length = 0; for (const o of [fuel, refuelVehicle, belt, gp, pushTug]) { fadeObj(o, 1); bayPut(o); } for (const o of trainAll) fadeObj(o, 1); trainBay(); RFL.k = RFL.to = 0; for (let i = 0; i < DP.N; i++) bayDoors(i, true, true);
      const D = PDIR, X = GX_, hf = gseHome.get(fuel), hr = gseHome.get(refuelVehicle), hb = gseHome.get(belt), f = axPt(hf.p, hf.ry, GBODY.get(fuel).ax), q = axPt(hr.p, hr.ry, GBODY.get(refuelVehicle).ax), xf = DP.XB[0], xr = DP.XB[1];
      const near = (L, s) => { const n = L.stop - 6; L.holds.push({ s, test: arrClear }, { s: n, test: brakeTest }); L.slow.push([n, L.stop, 0.75], [n - 9, n, 2.1]); return L; };
      gseRun(refuelVehicle, [near(outLeg(refuelVehicle, [[xr, X.out], [X.west, X.out], [q[0] + D.x * 9.5, q[1] + D.z * 9.5], q], [3, 3.4, 3.2], 1), 10)], { t0: 0.5 });
      gseRun(fuel, [near(outLeg(fuel, [[xf, X.out], [X.west, X.out], [f[0] + D.x * 11, f[1] + D.z * 11], f], [3.2, 3.4, 3.4], 1, { ease: 2.5 }), 0.6)], { t0: 5 });

      { const G = gpPath(), dp = fPath([...G.slice(0, 2), [13.1, 12.83 + 10.24 * D.z / D.x], [13.1, 30]], [1.4, 2.8]), m = sNear(dp, 9.6, 12.83 + 6.74 * D.z / D.x), M = fSample(dp, m, {}), xU = 5.7, u = (xU - M.x) / D.x, x = DP.XB[2];
        const a = outLeg(gp, [[x, X.out], [X.side, X.out], [X.side, 21.6], [xU, 21.6], [xU, M.z + u * D.z], [M.x + D.x * 3, M.z + D.z * 3]], [2.6, 3, 3, 2, 1.9], -1); a.stop = a.P.len - 3; a.holds.push({ s: sNear(a.P, 26, 21.6), test: arrClear }); a.rest = 1; a.slow.push([a.stop - 9, a.stop, 1.6]);
        const rp = fPathOf(dp.pts.slice().reverse().filter((p, i, A) => dp.len - 0 >= 0 && true)), b = leg(rp, 0, 1, { s0: rp.len - m, slow: [[0, rp.len - 4, 1.1], [rp.len - 4, rp.len, 0.6]] }); b.lead = dp; gseRun(gp, [a, b], { t0: 0 }); }

      { const B = [-Math.cos(hb.ry), Math.sin(hb.ry)], [x, z] = bayPt(belt), L = leg([[x, z], [x, X.lane], [X.in, X.lane], [X.in, X.far], [hb.p.x + B[0] * 19 + 4.5, X.far], [hb.p.x + B[0] * 19, hb.p.z + B[1] * 19], [hb.p.x, hb.p.z]], [3.2, 3, 3.4, 4, 4], 1, { away: true, slow: [[0, 12, 1.4]] }); const n = L.stop - 6; L.holds.push({ s: L.stop - 24, test: () => arrClear() && F.w > 12.5 }, { s: n, test: brakeTest }); L.slow.push([n, L.stop, 0.75]); gseRun(belt, [L], { t0: 3 }); }

      { const x = DP.XB[3], sJ = sNear(LOOP_P, 28, 23.8), sE = sNear(LOOP_P, -6, 23.8), pts = fPath([[x, trainPose[0].z], [x, X.out], [X.side, X.out], [X.side, 23.8], [28.2, 23.8]], [2.7, 3, 3]).pts.slice(); for (let s = sJ; s < sE; s += 0.3) { const p = fSample(LOOP_P, s, _gr); if (p.x < 28) pts.push([p.x, p.z]); }
        const L = leg(fPathOf(pts), 0, 1, { away: true, slow: [[0, 7, 1.4]] }); L.holds.push({ s: L.stop - 0.4, test: () => gseDone(belt) }); GSE.TR = gseRun(tugUnit, [L], { t0: 9, body: Object.assign({}, TRB, { pr: 1 }), put: trainPut, end: (r) => { cargoS = lpS(sNear(LOOP_P, trainPose[0].x, trainPose[0].z)); cargoState = 3; cargoV = 0.6; loadI = 0; DEP.hideTrain = false; } }); }
      svcArrive();
    }

    const RFL = { k: 1, to: 1, v: 0 };
    function rflStep(dt) { const e = RFL.to - RFL.k; if (Math.abs(e) > 1e-4) { const vT = Math.sign(e) * Math.min(0.26, Math.sqrt(2 * 0.35 * Math.abs(e)) + 0.015); RFL.v += Math.max(-0.7 * dt, Math.min(0.7 * dt, vT - RFL.v)); RFL.k = Math.max(0, Math.min(1, RFL.k + RFL.v * dt)); if (Math.abs(RFL.to - RFL.k) < 0.004) { RFL.k = RFL.to; RFL.v = 0; } } const L = refuelVehicle.userData.lift2; if (L && L.k !== RFL.k) L.set(RFL.k); }
    const gseStep = (dt) => { rflStep(dt); DEPOT.step(dt); svcStep(dt); if (!GSE.on) return; GSE.t += dt; for (const r of GSE.runs.slice().sort((a, b) => b.pr - a.pr)) runStep(r, dt); };

    function gsePark() { if (!GSE.on || GSE.mode !== 'dep') return; for (const r of GSE.runs) { if (r !== GSE.TR && r.b.bay === undefined) continue; if (r === GSE.TR) trainBay(); else bayPut(r.o); r.done = true; bayDoors(r.b.bay, true, true); } svcParkAll(); }
    function gseHomeAll() { GSE.on = false; GSE.runs.length = 0; GSE.TR = null; svcHomeAll(); RFL.k = RFL.to = 1; RFL.v = 0; bayPut(pushTug); trailerSet(); TRL.g.rotation.y = 0; for (let i = 0; i < DP.N; i++) bayDoors(i, i === GBODY.get(pushTug).bay, true); }
    window.__gse = { GSE, GBODY, gseDiscs, runs: () => GSE.runs.map(r => ({ n: [...GBODY.keys()].indexOf(r.o), i: r.i, s: +r.s.toFixed(1), L: +r.legs[r.i].stop.toFixed(1), v: +r.v.toFixed(2), d: r.done, w: +r.wait.toFixed(1), g: +Math.min(99, r.gap || 0).toFixed(1) })), RFL, step: (dt) => gseStep(dt), park: gsePark };
    bayPut(pushTug); bayDoors(GBODY.get(pushTug).bay, true, true);
