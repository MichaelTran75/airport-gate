    function flightStep(dtR) {
      const ce = 1 - Math.exp(-dtR / FLT.camTau);
      if (FLT.zoomT) { camera.zoom += (FLT.zoomT - camera.zoom) * ce; camera.updateProjectionMatrix(); if (Math.abs(FLT.zoomT - camera.zoom) < 1e-3) FLT.zoomT = 0; }
      if (FLT.tgtT) { target.lerp(FLT.tgtT, ce); if (target.distanceToSquared(FLT.tgtT) < 1e-4) FLT.tgtT = null; }
      FLT.gearK = ramp(FLT.gearK, FLT.gear, 1 / 8, 1 / 10, dtR);
      FLT.tilt = ramp(FLT.tilt, FLT.air ? 1 : 0, 1 / 1.4, 1 / 0.3, dtR);
      if (FLT.capT > 0 && (FLT.capT -= dtR) <= 0) { FLT.capT = -1; if (!FLT.phase && !DEP.active) depCap.hidden = true; }
      if (!FLT.phase) return;
      { const w = 3.2, e = Math.exp(-w * dtR), rT = FLT.turn ? Math.min(FLT.rateT, 1.5) : FLT.rateT, d = FLT.rate - rT, c = (FLT.rv || 0) + w * d; FLT.rate = rT + (d + c * dtR) * e; FLT.rv = (c - w * (d + c * dtR)) * e; }
      const dt = dtR * FLT.rate; FLT.t += dt;
      gustStep(dtR); PHASES[FLT.phase].step(dt, dtR); bodyStep(dtR); gearUpdate(FLT.gearK, FLT.tilt, FLT.set === 'rwy' ? plane.rotation.z * (1 - FLT.tilt) : 0); ctlStep(dt, dtR); FLEX.at = _cl(0.008 * CTL.pd, 0.06) + 0.012 * GU.I * GU.m.r[2]; revDust(dt); smokeStep(dt); flexStep(dt);
      plane.updateMatrix(); ENG_LABEL.matrix.multiplyMatrices(plane.matrix, home.inv); ENG_LABEL.matrixWorldNeedsUpdate = true;

      if (FLT.set !== 'gate') { sun.position.set(target.x + LOOK.sunOff.x, target.y + LOOK.sunOff.y, target.z + LOOK.sunOff.z); sun.target.position.copy(target); sun.target.updateMatrixWorld(); }
    }
    function flightBegin() { go('gtaxi'); }

    function flightEnd() {
      FLT.phase = null; setsShow('gate'); depReset();
      Object.assign(FLT, { rate: 1, rateT: 1, zoomT: 0, tgtT: null, camTau: 0.5, play: 1, vol: 1, f30: 0, spoil: 0, spoilG: 0, rev: 0, flapT: null, flapRate: 1, gear: 0, gearK: 0, air: false, tilt: 0, beaconOff: false });
      gearUpdate(0, 0); wingK.f30 = 0; wingK.sp = 0; wingK.spG = 0; wingK.rev = 0; ENG_MODE.n2 = null; if (btnLand) btnLand.hidden = true;
      lights({ strobe: false, land: false, taxi: false, turnoff: false }); touchRoll(0); flexReset(); bodyReset(); Object.assign(CTL, { el: 0, ai: 0, ru: 0, p0: null, pr: 0, qr: 0, yr: 0, pd: 0 });
      plane.rotation.set(0, home.rot, 0); plane.position.copy(home.pos);
      view({ theta: 0.42, phi: 0.9, zoom: 0.58, target: [12, 0, 6] });
    }
    function flightAbort() { fadeTo(flightEnd); }
    if (btnLand) btnLand.addEventListener('click', () => { if (FLT.phase === 'sky' && !FLT.busy) go('desc'); });

    window.__fltJump = (name) => {
      DEP.active = false; DEP.hideTrain = true; DEP.beacon = true; DEP.flaps = name !== 'sky' && name !== 'arr';
      ENG_MODE.idle = true; if (!isEngineIgnited) setIgnite(true); SPOOL.forEach(s => Object.assign(s, { lit: true, n2: 0.68, n1: 0.22, t: 99, dwell: 9 }));
      depBtn.innerHTML = '<i class="ti ti-arrow-back-up"></i>Về cổng';
      if (name === 'roll') { go('rtaxi'); F.stage = 3; F.w = 0; taxiPlace(RWY.taxiPath, F.sLine); }
      else go(name);
    };
