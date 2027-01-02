    const _spC = new THREE.Vector3(0.2, FY, 0);
    function spotCam(P0) {
      const c = toW(_spC, _tw); target.copy(c);
      const dx = P0[0] - c.x, dy = P0[1] - c.y, dz = P0[2] - c.z, l = Math.hypot(dx, dy, dz) || 1;
      theta = tTheta = Math.atan2(dx, dz); phi = tPhi = Math.min(1.42, Math.acos(Math.max(-1, Math.min(1, dy / l))));
    }
    function spotOn(P0, zoom = 1.8) { F.spot = P0; FLT.v0 = { zoom }; FLT.zoomT = 0; camera.zoom = zoom; camera.updateProjectionMatrix(); spotCam(P0); }
    function spotOff() { F.spot = null; delete F.cam; view({ theta: 0.5, phi: 0.95, zoom: 1.05 }); }
    function follow(dt, x, y, z, k) { const a = Math.min(1, dt * k); target.x += (x - target.x) * a; target.y += (y - target.y) * a; target.z += (z - target.z) * a; }
    const _nd = new THREE.Vector3(), PROBE = [NOSE_L, new THREE.Vector3(-18.5 / 1.1 + PIV_L.x, FY, 0), new THREE.Vector3(-8, FY, 15.5), new THREE.Vector3(-8, FY, -15.5)];
    function offscreen() {
      plane.updateMatrixWorld();
      return PROBE.every(p => { _nd.copy(p).applyMatrix4(plane.matrixWorld).project(camera); return Math.abs(_nd.x) > 1.02 || Math.abs(_nd.y) > 1.02; });
    }

    let hudTxt = '', hudAt = 0;
    function cap(text) { FLT.capText = text; FLT.capT = -1; drawCap(); }

    let capEls = null;
    function drawCap() {
      depCap.hidden = false;
      if (!capEls || !depCap.contains(capEls.t)) {
        depCap.innerHTML = '<span><span class="ct"></span> <i class="rate"></i></span><small></small>';
        capEls = { t: depCap.querySelector('.ct'), r: depCap.querySelector('.rate'), h: depCap.querySelector('small') };
      }
      const eff = Math.round((FLT.turn ? Math.min(FLT.rateT, 1.5) : FLT.rateT) * FLT.play * 10) / 10;
      capEls.t.textContent = FLT.capText; capEls.r.style.display = eff === 1 ? 'none' : ''; capEls.r.textContent = (eff > 1 ? '⏩ ' : '') + '×' + String(eff).replace('.', ',');
      capEls.h.style.display = hudTxt ? '' : 'none'; capEls.h.textContent = hudTxt;
    }
    function hud(txt) { const now = performance.now(); if (now - hudAt < 140) return; hudAt = now; if (txt !== hudTxt) { hudTxt = txt; if (capEls && depCap.contains(capEls.h)) { capEls.h.style.display = txt ? '' : 'none'; capEls.h.textContent = txt; } else drawCap(); } }
    const n1Pct = () => Math.round(n1Avg() * 100) + ' %';

    const F = {};

    const PLAY = { gtaxi: 0.8, rtaxi: 0.8, roll: 0.8, climb: 0.8, sky: 0.55, desc: 0.55 };
    function go(name) {
      FLT.phase = name; FLT.t = 0; FLT.turn = false; FLT.play = PLAY[name] || 1; for (const k in F) delete F[k]; hudTxt = ''; hudAt = -1;
      plane.userData.cargoDoor.set(0); for (const R of plane.userData.gear || []) if (R.g.flag) R.g.flag.visible = false;
      labelsHide(true);
      PHASES[name].enter();
      FLT.rate = FLT.rateT; FLT.rv = 0;
    }
    const ramp = (v, tgt, up, dn, dt) => v + Math.max(-dn * dt, Math.min(up * dt, tgt - v));

    const pathProj = (P, M, s0, s1, ds) => { const o = {}; let best = Math.max(0, s0), bd = 1e18; for (let s = Math.max(0, s0); s <= Math.min(P.len, s1); s += ds) { fSample(P, s, o); const d = (o.x - M[0]) ** 2 + (o.z - M[1]) ** 2; if (d < bd) { bd = d; best = s; } } return best; };

    function taxiPlace(P, s) {
      const o = fSample(P, s); F.M = [o.x, o.z]; F.psi = Math.atan2(-o.tz, o.tx); F.delta = 0; F.s = s;
      plane.rotation.set(0, F.psi, 0); plane.position.y = 0; setPlanePose(F.M, F.psi);
    }
    function taxiAlong(P, dt, vMax, sStop) {
      if (!F.M) { F.M = mainOf(); F.psi = plane.rotation.y; F.delta = STEER.nose; F.s = pathProj(P, F.M, 0, P.len, 0.25); }
      const o = {}; let vT = vMax;
      for (let d = 0; d <= 36; d += 1.5) {
        fSample(P, F.s + d, o); const Rm = o.k > 1e-4 ? 1 / o.k / WSC : 1e9;
        vT = Math.min(vT, Math.sqrt(0.6 * Rm + 2 * 0.7 * d / WSC));
      }
      if (sStop !== undefined) { const d = Math.max(0, sStop - F.s) / WSC; vT = Math.min(vT, Math.sqrt(2 * 0.7 * d), 0.03 + 0.6 * d); }
      { const aT = Math.max(-1.2, Math.min(0.6, (vT - F.v) * 1.6)); F.ac = (F.ac ?? 0) + _cl(aT - (F.ac ?? 0), 1.1 * dt); F.v = Math.max(0, F.v + F.ac * dt); }
      if (sStop !== undefined && sStop - F.s < 0.3 && F.v < 0.06) F.v = F.ac = 0;
      const n = Math.max(1, Math.ceil(dt / 0.04)), h = dt / n;
      for (let i = 0; i < n; i++) {
        const v = F.v * WSC, Ld = Math.max(5, Math.min(16, 4 + v * 1.5));
        fSample(P, Math.min(P.len, F.s + Ld), o);
        const dx = o.x - F.M[0], dz = o.z - F.M[1], c = Math.cos(F.psi), sn = Math.sin(F.psi);
        const al = Math.atan2(-dx * sn - dz * c, dx * c - dz * sn);
        const dDes = Math.max(-STEER.MAX, Math.min(STEER.MAX, Math.atan2(2 * LW_W * Math.sin(al), Ld)));
        F.delta += Math.max(-STEER.RATE * h, Math.min(STEER.RATE * h, dDes - F.delta));
        F.M[0] += c * v * h; F.M[1] -= sn * v * h; F.psi += v * Math.tan(F.delta) / LW_W * h;
        F.s = pathProj(P, F.M, F.s - 0.5, F.s + 1 + v * h * 2, 0.05);
      }
      plane.rotation.set(0, F.psi, 0); plane.position.y = 0; setPlanePose(F.M, F.psi);
      STEER.nose = F.delta; STEER.live = true;
      { const b = Math.abs(F.delta) / D2R, on = FLT.turn ? b > 5 : b > 14; if (on !== !!FLT.turn) { FLT.turn = on; drawCap(); } }
      return o;
    }
