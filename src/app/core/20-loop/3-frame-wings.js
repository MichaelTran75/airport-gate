      if (window.__wingMov) {
        const lev = window.__wingCfg ?? FLT.flapT ?? (((isEngineIgnited && !DEP.active && !FLT.phase) || DEP.flaps) ? 1 : 0), fr = FLT.flapRate;
        wingK.kr += Math.max(-dt * fr / 2.2, Math.min(dt * fr / 2.2, (lev > 0 || wingK.flap > 0.02 ? 1 : 0) - wingK.kr));
        wingK.flap += Math.max(-dt * fr / 7, Math.min(dt * fr / 7, (lev > 0 ? Math.min(flapK(lev), wingK.kr * 1.5) : 0) - wingK.flap));
        wingK.f30 += Math.max(-dt / 5, Math.min(dt / 5, FLT.f30 - wingK.f30));
        wingK.sp += Math.max(-dt / 2.5, Math.min(dt / 1.2, FLT.spoil - wingK.sp));
        wingK.spG += Math.max(-dt / 2.5, Math.min(dt / 1.2, FLT.spoilG - wingK.spG));
        const e30 = 0.5 * wingK.f30 * wingK.f30 * (3 - 2 * wingK.f30);
        for (const m of window.__wingMov) {
          if (m.kind === 'ail' || m.kind === 'el' || m.kind === 'ru') { m.v = ctlAngle(m); m.g.quaternion.setFromAxisAngle(m.axis, m.v * Math.PI / 180); continue; }
          const k = m.kind === 'kr' ? wingK.kr : m.kind === 'sp' ? (m.gnd ? wingK.spG : Math.max(wingK.sp, rollSpoil(m))) : wingK.flap, e = k * k * (3 - 2 * k) * (m.kind === 'flap' ? 1 + e30 : 1);
          m.v = e; m.g.position.set(m.H.x + m.dx * e, m.H.y + m.dy * e, m.H.z);
          m.g.quaternion.setFromAxisAngle(m.axis, (m.tab ? m.tab(e) : m.ang * e) * Math.PI / 180);
        }
        plane.userData.link.step();
      }
      plane.userData.wheelFx.step();
      plane.userData.flow.step(dt);

      wingK.rev += Math.max(-dt / 3, Math.min(dt / 2, FLT.rev - wingK.rev));
      { const e = wingK.rev * wingK.rev * (3 - 2 * wingK.rev); for (const r of revSleeves) { r.g.position.x = -REV_STROKE * e; r.c.visible = e > 0.01; } }
      let n1A = 0, litA = 0; for (const s of SPOOL) { n1A += s.n1 / 4; litA += s.lit ? 0.25 : 0; }
      const pw = Math.min(1, n1A / 0.98);
      const targetSpeed = 1.0 + 49.0 * pw;
      const targetGlow = litA > 0 ? 0.7 + 0.28 * litA : 0.7;
      const targetWindOpacity = ENG_MODE.idle ? 0 : 0.92 * pw;
      const targetLightIntensity = litA > 0 ? litA * (1.5 + 3.0 * pw) + Math.sin(t * 24.0) * 0.8 * litA : 0.0;
      if (engAudio) {
        camera.getWorldDirection(_aV).negate();
        plane.getWorldQuaternion(_aQ); _aF.set(1, 0, 0).applyQuaternion(_aQ);
        plane.getWorldPosition(_aP).project(camera);
        engAudio.update({ n1: SPOOL.map(s => s.n1), n2: SPOOL.map(s => s.n2), lit: SPOOL.map(s => s.lit), starter: SPOOL.map(s => s.starter), whumps: SPOOL.map(s => s.whumps), cosA: _aV.dot(_aF), zoom: camera.zoom, pan: _aP.x, vol: FLT.vol });
      }

      engineSpeedMult += (targetSpeed - engineSpeedMult) * dt * 4.0;
      combGlowVal += (targetGlow - combGlowVal) * dt * 4.0;
      windGlowVal += (targetWindOpacity - windGlowVal) * dt * 4.0;

      for (const light of enginePointLights) {
        light.intensity += (targetLightIntensity - light.intensity) * dt * 5.0;
      }
      for (const mat of allCombMats) {
        mat.opacity = combGlowVal;
      }

      if (windFlow) windFlow(dt, windGlowVal);
