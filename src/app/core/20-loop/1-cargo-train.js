    function cargoBox() { const b = Bag(); ld3(b, 0, DOLLY_TOP, 0, 0, LD3_K); return b.build(); }

    const tugUnit = tug(); tugUnit.scale.set(0.364, 0.364, 0.364); tugDetail(tugUnit, 'KÉO 05'); scene.add(tugUnit);
    const dollyCarts = [dollyCart(), dollyCart(), dollyCart()];
    const cargoBoxes = [cargoBox(), cargoBox(), cargoBox()];
    dollyCarts.forEach(c => { c.scale.set(CL_S, CL_S, CL_S); scene.add(c); });
    cargoBoxes.forEach(b => { b.scale.set(CL_S, CL_S, CL_S); scene.add(b); });

    const DOCK = belt.localToWorld(new THREE.Vector3(LC.DOCK, 0, 0)), DOCK_H = [PDIR.x, PDIR.z];
    const LOOP_P = (() => { const t = (x) => DOCK.z + (x - DOCK.x) * DOCK_H[1] / DOCK_H[0]; return fPath([[20, 19.4], [70.2, 19.4], [70.2, 23.8], [-16, 23.8], [-16, t(-16)], [-1.3, t(-1.3)], [-1.3, 19.4], [20, 19.4]], [2.19, 2.19, 3, 2.5, 2.5, 2.2], 0.15); })();
    const LOOP_LEN = LOOP_P.len, lpS = (s) => ((s % LOOP_LEN) + LOOP_LEN) % LOOP_LEN;
    function sampleLoop(s, out) { fSample(LOOP_P, lpS(s), out); out.ang = Math.atan2(-out.tz, out.tx); return out; }

    const CARGO_VMAX = 3.4, CARGO_ACC = 0.5, CARGO_DEC = 1.0;
    const HITCH_R = 1.92 * 0.364, EYE_F = TW.EYE * CL_S, DB_L = (TW.EYE - TW.PIV) * CL_S, AX_L = 1.7 * CL_S, AX_R = 0.85 * CL_S;
    const TRAIN_Y = 0.13;
    const trainAll = [tugUnit, ...dollyCarts];
    const _lk = {}, loopK = (s) => fSample(LOOP_P, lpS(s), _lk).k;

    const GAP = HITCH_R + EYE_F, S_DOCK = sNear(LOOP_P, DOCK.x, DOCK.z) + GAP, S_UNLOAD = 43.2, T_UNLOAD = 7.5;
    let cargoS = S_DOCK, cargoState = 0, stTimer = 0, cargoV = 0, loadI = 0, settle = 0;
    const cargoSample = {}, trainPose = trainAll.map(() => ({ x: 0, z: 0, ang: 0 })), boxOn = [false, false, false]; let trainInit = false;
    const dockLeft = (i) => (DOCK.x - trainPose[i + 1].x) * DOCK_H[0] + (DOCK.z - trainPose[i + 1].z) * DOCK_H[1];
    const dockReady = () => cargoState === 0 && loadI < 3 && Math.abs(dockLeft(loadI)) < 0.03 && cargoV < 0.02 && !DEP.hideTrain ? loadI : -1;
    const _bw = new THREE.Vector3(), boxPos = (b, x, y, z, a) => { b.position.set(x, y, z); b.rotation.y = a; };

    function boxTransfer(e, L, done) {
      const b = cargoBoxes[loadI], d = trainPose[loadI + 1]; if (!b) return; b.visible = true; belt.localToWorld(_bw.set(LC.x, L.deckM.position.y + LD_G.top, 0));
      const k = win(e, 0.45, 1), a0 = belt.rotation.y - Math.PI / 2, y1 = TRAIN_Y; let da = d.ang - a0; da = Math.atan2(Math.sin(da), Math.cos(da));
      boxPos(b, _bw.x + (d.x - _bw.x) * k * k, (_bw.y - DOLLY_TOP * CL_S) * (1 - k) + y1 * k, _bw.z + (d.z - _bw.z) * k * k, a0 + da * k);
      if (done) { boxOn[loadI] = true; loadI++; settle = 0; }
    }
    function trainFollow() { for (let i = 1; i < trainAll.length; i++) {
        const P = trainPose[i - 1], C = trainPose[i], R = i === 1 ? HITCH_R : 1.32 * CL_S;
        const hx = P.x - Math.cos(P.ang) * R, hz = P.z + Math.sin(P.ang) * R;
        if (C.px === undefined) { C.px = C.x + Math.cos(C.ang) * AX_R; C.pz = C.z - Math.sin(C.ang) * AX_R; } const rx = C.x - Math.cos(C.ang) * AX_R, rz = C.z + Math.sin(C.ang) * AX_R;
        let dx = hx - C.px, dz = hz - C.pz, L = Math.hypot(dx, dz) || 1; C.px = hx - dx / L * DB_L; C.pz = hz - dz / L * DB_L; C.db = Math.atan2(-dz, dx);
        dx = C.px - rx; dz = C.pz - rz; L = Math.hypot(dx, dz) || 1; C.ang = Math.atan2(-dz, dx); C.x = C.px - dx / L * AX_R; C.z = C.pz - dz / L * AX_R; } }

    function trainShow(dt) {
      for (let i = 0; i < trainAll.length; i++) { const q = trainPose[i]; trainAll[i].position.set(q.x, TRAIN_Y, q.z); trainAll[i].rotation.y = q.ang; if (!i) continue; const dd = (q.db ?? q.ang) - q.ang; trainAll[i].userData.dolly.tt.rotation.y = Math.atan2(Math.sin(dd), Math.cos(dd)); dollyStep(trainAll[i], dt, null, 0); }
    }
    function trainReset() { cargoS = S_DOCK; cargoState = 0; stTimer = 0; cargoV = 0; loadI = 0; settle = 0; trainInit = false; boxOn.fill(false); loaderReset(); for (const b of cargoBoxes) { b.visible = false; b.scale.setScalar(CL_S); } }
    function updateCargoTrain(dt) {
      stTimer += dt; let left = 0;
      if (cargoState === 0) {
        settle += dt; if (loadI >= 3) { if (settle > 1) { cargoState = 1; stTimer = 0; left = 1; } } else if (settle > 0.8 || !boxOn[0]) left = trainInit ? dockLeft(loadI) : 0;
        if (Math.abs(left) < 0.012) left = 0;
      } else if (cargoState === 2) { if (stTimer >= T_UNLOAD) { cargoState = 3; stTimer = 0; left = 1; boxOn.fill(false); } }
      else { left = lpS((cargoState === 1 ? S_UNLOAD : S_DOCK) - cargoS); if (cargoState === 3 && left > LOOP_LEN - 1) left = 0; if (cargoState === 3 && left < 2.5) left = Math.max(0, dockLeft(0)); }
      {
        const nearAc = cargoState === 0 || Math.hypot(trainPose[0].x - DOCK.x, trainPose[0].z - DOCK.z) < 11;
        let vT = Math.min(nearAc ? 1.4 : CARGO_VMAX, cargoState === 0 ? 0.45 : 9, Math.sqrt(2 * 0.7 * CARGO_DEC * Math.max(0, left)));
        if (left > 0) for (let d = 0; d <= 4; d += 0.5) { const k = loopK(cargoS + d); if (k > 0.05) vT = Math.min(vT, Math.sqrt(0.5 / k + 2 * CARGO_DEC * d)); }
        cargoV += Math.max(-CARGO_DEC * dt, Math.min(CARGO_ACC * dt, vT - cargoV)); if (left <= 0) cargoV = 0;
        const go = Math.min(left, cargoV * dt); cargoS = lpS(cargoS + go);
        if ((cargoState === 1 || cargoState === 3) && left < 0.02) { cargoV = 0; cargoState = (cargoState + 1) % 4; stTimer = 0; loadI = 0; settle = 0; }
      }

      const sm = sampleLoop(cargoS, cargoSample), T0 = trainPose[0]; T0.x = sm.x; T0.z = sm.z; T0.ang = sm.ang;
      if (!trainInit) {
        trainInit = true; for (let i = 1; i < trainAll.length; i++) { const q = sampleLoop(cargoS - 6 - i * GAP, {}); Object.assign(trainPose[i], { x: q.x, z: q.z, ang: q.ang, px: undefined }); }
        for (let d = 6; d >= 0; d -= 0.05) { const q = sampleLoop(cargoS - d, cargoSample); T0.x = q.x; T0.z = q.z; T0.ang = q.ang; trainFollow(); }
      }
      trainFollow(); const bSide = Math.sign((belt.position.x - DOCK.x) * Math.sin(trainPose[1].ang) + (belt.position.z - DOCK.z) * Math.cos(trainPose[1].ang)) || 1;
      for (let i = 0; i < trainAll.length; i++) {
        const q = trainPose[i]; trainAll[i].position.set(q.x, TRAIN_Y, q.z); trainAll[i].rotation.y = q.ang; if (!i) continue;
        const b = cargoBoxes[i - 1], cart = trainAll[i], tt = cart.userData.dolly.tt, sn = Math.sin(q.ang), cs = Math.cos(q.ang), dd = (q.db ?? q.ang) - q.ang; tt.rotation.y = Math.atan2(Math.sin(dd), Math.cos(dd));
        if (LC.st === 'off' && loadI === i - 1 && !boxOn[i - 1]) { dollyStep(cart, dt, (b.position.x - q.x) * sn + (b.position.z - q.z) * cs, bSide); continue; }
        let side = 0, op = 1; if (cargoState === 2) { const u = trap((stTimer - 0.6 - (3 - i) * 1.9) / 2.8); side = -2.2 * u; op = 1 - win(u, 0.55, 1); }
        b.visible = boxOn[i - 1] && op > 0.01; if (cargoState >= 2 || b.userData.op) { fadeObj(b, op, false); b.userData.op = op < 0.999; }
        boxPos(b, q.x + side * sn, TRAIN_Y, q.z + side * cs, q.ang);
        dollyStep(cart, dt, b.visible ? side : null, cargoState === 0 && loadI === i - 1 && LC.st === 'wait' && dockReady() === i - 1 ? bSide : cargoState === 2 && stTimer > 0.1 + (3 - i) * 1.9 && stTimer < 3.6 + (3 - i) * 1.9 ? -1 : 0);
      }
    }
    window.__train = () => ({ s: +cargoS.toFixed(2), st: cargoState, i: loadI, left: [0, 1, 2].map(i => +dockLeft(i).toFixed(2)), lc: LC.st, x: trainPose.map(q => [+q.x.toFixed(1), +q.z.toFixed(1), +q.ang.toFixed(2)]), on: boxOn.join() });
    trainReset();
    LC.rig = gseRig(belt, [[4.0, 0.2, 2.36]], 0.35); gseRig(tugUnit, [[-0.75, 2.78, 0]]); for (const d of dollyCarts) gseRig(d, [], 0);
    gseRig(fuel, [[6.88, 2.95, -0.78], [6.88, 2.95, 0.78]], 0.7); gseRig(refuelVehicle, [], 0.7); gseRig(gp, [[0.7, 1.98, 0.42]], 0.5); gseRig(pushTug, [[5.3, 2.8, -0.9]], 0.5); gseRig(gpTug, [[-0.75, 2.78, 0]]); for (const v of SVC.list) gseRig(v.o, v.o.userData.beacon, 0.5);
    { const s = LC.rig.sp[0].s; belt.remove(s); belt.userData.lift.deckF.add(s); s.position.set(4.0, 2.47, 2.36); }

    yield;
