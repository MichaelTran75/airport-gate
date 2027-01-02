    const DEP = { active: false, t: 0, beacon: false, flaps: false, loader: null, hideTrain: false, step: -1 };
    const depBtn = document.getElementById('btnDepart'), depCap = document.getElementById('depCap');
    const WSC = S747 * 1.1;
    const NGX_W = NG_X * 1.1, MX_W = (WG_X + BG_X) / 2 * 1.1, LW_W = NGX_W - MX_W;
    const fwd = (psi) => [Math.cos(psi), -Math.sin(psi)];
    const ease = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
    const win = (t, a, b) => ease((t - a) / (b - a));
    const vis = (arr, on) => { for (const o of arr) if (o) o.visible = on; };

    const pushTug = (() => {
      const b = Bag(); pushTugBody(b);
      const g = b.build(); g.userData.brake = [[-1.55, 0.82, -1.42], [-1.55, 0.82, 1.42]]; g.userData.turn = [[6.6, 0.82, 1.54]]; g.scale.setScalar(WSC); scene.add(g); return g;
    })();

    const gpTug = tug(); gpTug.scale.setScalar(0.364); scene.add(gpTug); const GP_LEAD = 2.08 * 0.576 + 1.92 * 0.364, _gt = {};
    function gpTugStep(dt) {
      const r = GSE.on ? gseOf(gp) : null, L = r && r.legs[r.i], GP = L && (L.lead || L.P), c = Math.cos(gp.rotation.y), s = Math.sin(gp.rotation.y); gpTug.visible = gp.visible;
      let a = gp.rotation.y + Math.PI; const ex = gp.position.x - c * 2.08 * 0.576, ez = gp.position.z + s * 2.08 * 0.576;
      const U = gpTug.userData; U.d = U.d ?? 0; if (L) { const s1 = (L.lead ? L.lead.len - r.s : r.s) + GP_LEAD * 1.35; let d = 0; if (s1 < GP.len) { fSample(GP, s1, _gt); d = Math.atan2(-(_gt.z - ez), _gt.x - ex) - a; d = Math.atan2(Math.sin(d), Math.cos(d)); } U.d += Math.max(-1.2 * dt, Math.min(1.2 * dt, (d - U.d) * Math.min(1, dt * 7))); a += U.d; } else U.d = 0;
      gpTug.position.set(ex + Math.cos(a) * 1.92 * 0.364, VY, ez - Math.sin(a) * 1.92 * 0.364); gpTug.rotation.y = a;
    }
    const home = { pos: plane.position.clone(), rot: plane.rotation.y, inv: new THREE.Matrix4().compose(plane.position, plane.quaternion, plane.scale).invert() };
    const LEFT0 = [-Math.sin(home.rot), -Math.cos(home.rot)], RIGHT0 = [Math.sin(home.rot), Math.cos(home.rot)];
    const gseHome = new Map();
    const remember = (o) => { if (o && !gseHome.has(o)) gseHome.set(o, { p: o.position.clone(), v: o.visible, ry: o.rotation.y }); };
    const move = (o, dir, d) => { const h = gseHome.get(o); if (h) o.position.set(h.p.x + dir[0] * d, h.p.y, h.p.z + dir[1] * d); };
    const mainOf = () => { const [cx, cz] = fwd(plane.rotation.y); return [plane.position.x + MX_W * cx, plane.position.z + MX_W * cz]; };
    const noseOf = () => { const [cx, cz] = fwd(plane.rotation.y); return [plane.position.x + NGX_W * cx, plane.position.z + NGX_W * cz]; };
    function setPlanePose(M, psi) { const [cx, cz] = fwd(psi); plane.position.x = M[0] - MX_W * cx; plane.position.z = M[1] - MX_W * cz; plane.rotation.y = psi; }

    const PUSH = { d1: 4, d3: 2, dMax: -60 * Math.PI / 180, vMax: 1.25 };
    const push = { phase: 0, s: 0, s3: 0, turned: 0, delta: 0, v: 0, t: 0, stopT: -1 };
    function pushStep(dt) {
      const P = push; P.t += dt;
      if (P.phase === 1 && P.s >= PUSH.d1) P.phase = 2;
      if (P.phase === 2 && Math.abs(P.turned) >= Math.PI / 2 - 0.02) { P.phase = 3; P.s3 = 0; }
      P.delta += Math.max(-0.44 * dt, Math.min(0.44 * dt, (P.phase === 2 ? PUSH.dMax : 0) - P.delta));
      let vT = PUSH.vMax * Math.min(1, P.t / 2);
      if (P.phase === 3) { const left = PUSH.d3 - P.s3; vT = left > 0 ? Math.min(vT, Math.max(0.15, left * 0.6)) : 0; if (left <= 0 && Math.abs(P.delta) < 0.02) P.phase = 4; }
      P.v += (vT - P.v) * Math.min(1, dt * 2.5);
      let psi = plane.rotation.y, M = mainOf();
      const v = -P.v, [cx, cz] = fwd(psi);
      M = [M[0] + v * cx * dt, M[1] + v * cz * dt];
      const dpsi = (v / LW_W) * Math.tan(P.delta) * dt; psi += dpsi; P.turned += dpsi;
      P.s += P.v * dt; if (P.phase === 3) P.s3 += P.v * dt;
      setPlanePose(M, psi); STEER.nose = P.delta; STEER.live = true;
      const N = noseOf(); pushTug.position.set(N[0], VY, N[1]); pushTug.rotation.y = psi + P.delta;
    }

    const SF = (a, b) => [PPOS.x + PDIR.x * a + PPERP.x * b, PPOS.z + PDIR.z * a + PPERP.z * b];

    let lblSaved = null;
    function labelsHide(on) {
      if (on && lblSaved === null) { lblSaved = labelGroup.visible; labelGroup.visible = false; }
      else if (!on && lblSaved !== null) { labelGroup.visible = lblSaved; lblSaved = null; }
      if (bL) bL.innerHTML = '<i class="ti ti-' + (labelGroup.visible ? 'tag' : 'tag-off') + '"></i>Nhãn';
    }

    const FADES = new Map();
    function fadeObj(o, k, setVis = true) {
      if (!o) return;
      let f = FADES.get(o);
      if (k >= 0.999) { if (f) { for (const [m, orig] of f) m.material = orig; FADES.delete(o); } if (setVis) o.visible = true; return; }
      if (!f) {
        f = []; o.traverse((m) => { if (m.material && !Array.isArray(m.material)) { const c = m.material.clone(); c.transparent = true; c.userData.op = m.material.opacity; f.push([m, m.material, c]); m.material = c; } });
        FADES.set(o, f);
      }
      for (const [, , c] of f) c.opacity = c.userData.op * k;
      if (setVis) o.visible = k > 0.003;
    }
    const gearPins = (on) => { for (const R of plane.userData.gear || []) if (R.g.flag) R.g.flag.visible = on; };

    function setIgnite(on) {
      isEngineIgnited = on; window.isEngineIgnited = on;
      for (const mat of allCombMats) mat.color.setHex(on ? 0xff3300 : 0x757676);
      for (const mat of allFuelRingMats) mat.color.setHex(on ? 0xff1100 : 0x606060);
    }

    const STEPS = [
      [0, '1 · Đóng cửa khách — rút ống lồng, tháo ống gió (PCA), cáp điện (GPU) · rút chốt khoá càng'],
      [3, '2 · Xe phục vụ rời máy bay — xe nâng, xe bồn về nhà chứa · suất ăn, băng tải, nước sạch, vệ sinh về bãi · đóng cửa hầm hàng'],
      [9, '3 · Xe đẩy lùi từ nhà chứa ra, lùi vào ôm càng mũi — gỡ chèn bánh và cọc tiêu'],
      [20, '4 · Bật đèn chớp đỏ chống va chạm — mọi người tránh xa động cơ · bắt đầu đẩy lùi'],
      [25, '5 · Nổ máy trong lúc đẩy lùi — lần lượt 4 máy lên không tải (N1 ≈ 22 %)'],
      [null, '6 · Xe đẩy lùi tách khỏi càng mũi, về nhà chứa — đặt cánh tà cất cánh'],
      [null, '✓ Sẵn sàng lăn bánh — tháo chốt lái (bypass pin) giơ cho tổ lái thấy, người ra hiệu chào']];

    function departureStep(dt) {
      if (!DEP.active) return;
      const t = (DEP.t += dt), p0x = plane.position.x, p0z = plane.position.z;

      BRIDGE.set(BRIDGE.R_MAX * win(t, 0.3, 7), 0.35 * win(t, 4, 8.5));
      vis(BRIDGE.pca, t < 0.8); vis([GSE_X.gpuCable], t < 1.2);
      for (const h of [CREW.h2, CREW.h3]) fadeObj(h, 1 - win(t, 0.4, 2.0));

      vis([GSE_X.fuelHose], t < 1.2); if (t > 0.9) RFL.to = 0;

      { const k = 1 - win(t, 0.2, 1.7); for (const o of [...cargoBoxes, belt.userData.lift.uld]) fadeObj(o, k, false); if (k <= 0.01) belt.userData.lift.uld.visible = false; }
      fadeObj(bagCart, 1 - win(t, 0.9, 2.6));
      if (t > 1.7 && !DEP.empty) { DEP.empty = true; boxOn.fill(false); } if (DEP.empty) vis(cargoBoxes, false);
      DEP.loader = win(t, 2.5, 6);
      vis(FUEL_LABEL, t < 4);

      plane.userData.cargoDoor.set(1 - win(t, 8.5, 12));
      gearPins(t < 3);

      const dock = push.phase > 0 || gseDone(pushTug); if (dock && !DEP.dockT) DEP.dockT = t;
      vis([APRON_RM], !DEP.dockT || t < DEP.dockT + 0.8);

      DEP.beacon = push.phase > 0 || (t >= 20 && svcClear());
      if (DEP.beacon && !DEP.beaconT) DEP.beaconT = t;
      if (dock && DEP.beacon && t > DEP.beaconT + 1.5 && t > DEP.dockT + 1.5 && push.phase === 0) { push.phase = 1; DEP.pushT = t; labelsHide(true); }

      if (DEP.pushT) { const p = t - DEP.pushT; fadeObj(cargo, 1 - win(p, 0, 3.5)); fadeObj(CREW.h1, 1 - win(p, 0.5, 3)); }
      if (push.phase >= 1 && push.phase < 4) pushStep(dt);

      if (DEP.pushT && t >= DEP.pushT + 3.5 && !isEngineIgnited) setIgnite(true);

      if (push.phase === 4) {
        if (push.stopT < 0) push.stopT = t;
        if (t > push.stopT + 0.8 && !DEP.flaps) { DEP.flaps = true; pushTugHome(); }
        if (t > push.stopT + 9.5 && tugClear()) { DEP.active = false; flightBegin(); return; }
      }
      target.x += plane.position.x - p0x; target.z += plane.position.z - p0z;
      plane.updateMatrix(); ENG_LABEL.matrix.multiplyMatrices(plane.matrix, home.inv); ENG_LABEL.matrixWorldNeedsUpdate = true;
      let st = 0; for (let i = 0; i < 5; i++) if (i === 4 ? isEngineIgnited : i === 3 ? DEP.beacon : t >= STEPS[i][0]) st = i;
      if (push.phase === 4) st = t < push.stopT + 6.5 ? 5 : 6;
      if (st !== DEP.step) { DEP.step = st; depCap.textContent = STEPS[st][1]; }
    }

    function depStart() {
      ensureAudio();
      if (isEngineIgnited) toggleEngineIgnition();
      for (const o of [belt, fuel, refuelVehicle, gp]) remember(o);
      Object.assign(DEP, { active: true, t: 0, beacon: false, flaps: false, loader: 0, hideTrain: true, step: -1, empty: false, dockT: 0, pushT: 0, beaconT: 0 });
      gseDepart();
      Object.assign(push, { phase: 0, s: 0, s3: 0, turned: 0, delta: 0, v: 0, t: 0, stopT: -1 });
      ENG_MODE.idle = true;
      SPOOL.forEach((s, e) => { s.delay = [0, 5, 10, 15][e]; });
      if (engineButton) engineButton.disabled = true;
      depBtn.innerHTML = '<i class="ti ti-arrow-back-up"></i>Về cổng'; depCap.hidden = false;
    }
    function depReset() {
      target.x += home.pos.x - plane.position.x; target.z += home.pos.z - plane.position.z;
      plane.position.copy(home.pos); plane.rotation.y = home.rot;
      Object.assign(DEP, { active: false, beacon: false, flaps: false, loader: null, hideTrain: false, step: -1 });
      setIgnite(false); ENG_MODE.idle = false;
      SPOOL.forEach((s, e) => Object.assign(s, { n1: 0, n2: 0, lit: false, starter: false, t: 0, dwell: 0, delay: e * 0.45 }));
      wingK.kr = 0; wingK.flap = 0;
      BRIDGE.set(0, 0); vis(BRIDGE.pca, true);
      gseHomeAll();
      for (const [o, h] of gseHome) { o.position.copy(h.p); o.visible = h.v; o.rotation.y = h.ry; } trailerSet();
      for (const o of [cargo, CREW.h1, CREW.h2, CREW.h3, tugUnit, ...dollyCarts, gp, belt, fuel, refuelVehicle, APRON_RM]) fadeObj(o, 1); for (const o of [...cargoBoxes, belt.userData.lift.uld]) fadeObj(o, 1, false); trainReset();
      vis([GSE_X.gpuCable, GSE_X.fuelHose, APRON_RM, CREW.h1, CREW.h2, CREW.h3, tugUnit, ...dollyCarts, ...FUEL_LABEL], true);
      ENG_LABEL.matrix.identity(); ENG_LABEL.matrixWorldNeedsUpdate = true;
      plane.userData.cargoDoor.set(1); gearPins(true); labelsHide(false);
      if (engineButton) engineButton.disabled = false;
      depBtn.innerHTML = '<i class="ti ti-plane-departure"></i>Khởi hành'; depCap.hidden = true;
    }
    if (depBtn) depBtn.addEventListener('click', () => { if (FLT.busy) return; (DEP.active || FLT.phase) ? flightAbort() : depStart(); });
