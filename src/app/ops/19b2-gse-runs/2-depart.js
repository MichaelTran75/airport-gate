    const axPt = (p, ry, ax) => [p.x + Math.cos(ry) * ax, p.z - Math.sin(ry) * ax];
    const inBay = (o, r = 3.2) => { const [x, z] = bayPt(o); return { pts: [[x, DP.LANE], [x, z + 3.5]], stop: 3.5, r }; };
    const depotLeg = (o, pts, R, sgn, o2 = {}) => { const e = inBay(o), all = [...pts, ...e.pts], L = leg(all, R, sgn, o2); L.stop = L.P.len - e.stop; L.into = true; L.slow.push([L.stop - 9.5, L.stop, 1.4]); return L; };
    function gpPath() { const h = gseHome.get(gp); return [[h.p.x, h.p.z], [2.86, 12.83], [2.86 + (GX_.mid - 12.83) * PDIR.x / PDIR.z, GX_.mid], [GX_.in, GX_.mid], [GX_.in, GX_.lane]]; }
    function gseDepart() {
      Object.assign(GSE, { on: true, mode: 'dep', t: 0 }); GSE.runs.length = 0; for (let i = 0; i < DP.N; i++) bayDoors(i, i === GBODY.get(pushTug).bay, true);
      const A = [-PDIR.x, -PDIR.z], hf = gseHome.get(fuel), hr = gseHome.get(refuelVehicle), hb = gseHome.get(belt), f = axPt(hf.p, hf.ry, GBODY.get(fuel).ax), q = axPt(hr.p, hr.ry, GBODY.get(refuelVehicle).ax), B = [-Math.cos(hb.ry), Math.sin(hb.ry)], X = GX_;
      gseRun(fuel, [depotLeg(fuel, [f, [f[0] + A[0] * 8.5, f[1] + A[1] * 8.5], [f[0] - 1.5, -30], [3, X.lane]], [3, 3.4, 4, 3.8], 1, { slow: [[0, 5, 0.9]] })], { t0: 2.4 });
      gseRun(refuelVehicle, [depotLeg(refuelVehicle, [q, [q[0] + A[0] * 10.5, q[1] + A[1] * 10.5], [q[0] + 1, -30], [1, X.lane]], [3, 3.4, 4, 3.4], 1, { slow: [[0, 5, 0.9]] })], { t0: 3.8, ready: () => RFL.k < 0.01 });
      gseRun(belt, [depotLeg(belt, [[hb.p.x, hb.p.z], [hb.p.x + B[0] * 19, hb.p.z + B[1] * 19], [hb.p.x + B[0] * 19 + 4.5, X.far], [X.in, X.far], [X.in, X.lane]], [4, 4, 3.4, 3, 3.2], -1, { slow: [[0, 5, 0.8]] })], { t0: 6.4 });
      { const G = gpPath(); gseRun(gp, [depotLeg(gp, G, [1.4, 2.8, 2.8, 2.8, 2.8], -1, { slow: [[0, 3, 0.8]] })], { t0: 1.4 }); }

      { const N = noseOf(), [cx, cz] = fwd(home.rot), ax = GBODY.get(pushTug).ax, x = TUG0.x, z = TUG0.z - ax, xc = 7.1, k = (xc - N[0]) / cx; const L = leg([[x, z], [x, 10], [18, 21.6], [xc, 21.6], [xc, N[1] + cz * k], [N[0] + cx * ax, N[1] + cz * ax]], [5, 5, 5, 4], -1,
        { slow: [[0, 5.5, 1.8]] }); L.slow.push([L.stop - 2.6, L.stop, 0.7]); L.away = true; gseRun(pushTug, [L], { t0: 0.3, vm: 4.2 }); }
      trainDepart(); svcDepart();
    }

    const tugClear = () => { const r = gseOf(pushTug); return !r || r.done || (r.i === r.legs.length - 1 && r.s > r.legs[r.i].stop - 26); };
    function pushTugHome() {
      const i = GSE.runs.findIndex(r => r.o === pushTug); if (i >= 0) GSE.runs.splice(i, 1); const N = noseOf(), [cx, cz] = fwd(plane.rotation.y), ax = GBODY.get(pushTug).ax, P0 = [N[0] + cx * ax, N[1] + cz * ax];
      const L = depotLeg(pushTug, [P0, [N[0] + cx * 6.5, N[1] + cz * 6.5], [4, GX_.lane]], [4, 5, 3.2], 1, { slow: [[0, 3, 0.9]] }); { let s = 0; while (s < L.stop && fSample(L.P, s, _gr).z > -33) s += 0.4; L.holds.push({ s, test: svcIdle }); }
      gseRun(pushTug, [L], { vm: 5.6, glat: 1.15 }); DEPOT.want(GBODY.get(pushTug).bay, 1, false);
    }

    const TRB = { f: 0.75, b: 6.1, w: 0.48, bay: 3, pr: 7, s0: 1, ax: 0 };
    function trainPut(r, dt) { const q = fSample(r.legs[r.i].P, r.s, _gr), T = trainPose[0]; T.x = q.x; T.z = q.z; T.ang = Math.atan2(-q.tz, q.tx); trainFollow(); trainShow(dt); }
    function trainDepart() {
      const x = DP.XB[3], end = DP.Z1 - 1 - TRB.f, S = (p) => lpS(sNear(LOOP_P, p[0], p[1]) - cargoS), J = GX_.in, EX = [[[J - 4, 19.4], [J, 19.4]], [[J + 4, 23.8], [J, 23.8]], ...[29, 14.5].map((u) => [[u + 4, 23.8], [u, 23.8], [u, 14.2], [J, 14.2]])].sort((a, b) => S(a[0]) - S(b[0]))[0], c = EX[0], d = S(c), pts = [];
      for (let s = 0; s < d; s += 0.3) { const q = fSample(LOOP_P, lpS(cargoS + s), _gr); pts.push([q.x, q.z]); } const br = pathOf([...EX, [J, DP.LANE], [x, DP.LANE], [x, end + 1.5]], 2.7); for (const p of br.pts) if (!pts.length || Math.hypot(p[0] - pts[pts.length - 1][0], p[1] - pts[pts.length - 1][1]) > 0.12) pts.push(p);
      const P = fPathOf(pts), L = leg(P, 0, 1, { into: true }); L.stop = P.len - 1.5; L.slow.push([L.stop - 9.5, L.stop, 1.4]);
      const near = trainPose.some(p => Math.hypot(p.x - DOCK.x, p.z - DOCK.z) < 9 && p.x < 1);
      if (near) L.slow.push([0, 9, 1.6]); else { const h = S([-9, 23.8]); if (h < d) L.holds.push({ s: h, test: () => { const b = gseOf(belt); return b.s > 21 || b.done; } }); }
      GSE.TR = gseRun(tugUnit, [L], { t0: 1.8, body: Object.assign({}, TRB, { pr: near ? 7 : 1 }), put: trainPut });
      if (near) gseOf(belt).ready = () => trainPose.every(p => Math.hypot(p.x - DOCK.x, p.z - DOCK.z) > 5.2);
    }
    function trainBay() { const x = DP.XB[3]; let z = DP.Z1 - 1 - TRB.f; trainPose.forEach((p, i) => { z -= i ? (i === 1 ? GAP : 1.32 * CL_S + EYE_F) : 0; Object.assign(p, { x, z, ang: -Math.PI / 2, px: undefined, db: undefined }); }); trainInit = true; boxOn.fill(false); for (const o of trainAll) o.visible = true; for (const b of cargoBoxes) b.visible = false; trainFollow(); trainShow(0); }
