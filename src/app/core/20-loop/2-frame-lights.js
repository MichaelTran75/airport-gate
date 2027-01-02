    const _lV = new THREE.Vector3(), _lA = new THREE.Vector3(), _lQ = new THREE.Quaternion();
    let started = false, rafLast = 0, nextAt = 0; const __drawn = window.__drawn = { n: 0 };
    function loop(now) {
      if (started) { if (idle.step(now)) return; requestAnimationFrame(loop); }
      if (started && FPS && now !== undefined) { if (now < nextAt - 1) return; nextAt = Math.max(nextAt + 1000 / FPS, now - 4); } __drawn.n++;

      const dc = clock.getDelta(), dr = now !== undefined && rafLast ? (now - rafLast) / 1000 : dc; if (now !== undefined) rafLast = now;
      const dt = Math.min(dr > 0 ? dr : dc, 0.05) * FLT.play, t = clock.elapsedTime;
      if (autoRotate) tTheta += dt * 0.12;
      theta += (tTheta - theta) * 0.08; phi += (tPhi - phi) * 0.08;
      const pan = 34 * dt / camera.zoom;
      if (FLT.set !== 'sky') {
        if (keys.w) { target.x -= Math.sin(theta) * pan; target.z -= Math.cos(theta) * pan; }
        if (keys.s) { target.x += Math.sin(theta) * pan; target.z += Math.cos(theta) * pan; }
        if (keys.a) { target.x -= Math.cos(theta) * pan; target.z += Math.sin(theta) * pan; }
        if (keys.d) { target.x += Math.cos(theta) * pan; target.z -= Math.sin(theta) * pan; }
      }

      if (!DEP.hideTrain) updateCargoTrain(dt);
      departureStep(dt * FLT.rate);
      if (FLT.set === 'gate') gseStep(dt * FLT.rate);
      flightStep(dt); if (!FLT.phase && (DEP.active || BD.on)) bodyStep(dt);
      wheelSpin(dt);

      camera.position.set(target.x + radius * Math.sin(phi) * Math.sin(theta), target.y + radius * Math.cos(phi), target.z + radius * Math.sin(phi) * Math.cos(theta));
      camera.lookAt(target);

      if (FLT.set === 'gate') { loaderStep(dt, dockReady, boxTransfer); gpTugStep(dt); gseMotion(dt); }

      spoolStep(dt);
      if (plane.userData.lights) {
        let n2m = 0; for (const s of SPOOL) n2m = Math.max(n2m, s.n2);
        const bOn = (isEngineIgnited || n2m > 0.06 || DEP.beacon) && !FLT.beaconOff;
        plane.userData.lights.beacons.forEach((b, i) => { const ph = (t * 0.85 + i * 0.5) % 1, f = bOn && ph < 0.13 ? 1 : 0; b.sp.material.opacity = f; b.m.material.color.copy(b.col).multiplyScalar(f ? 1 : 0.3); });

        const fl = LIGHTS.strobe && (t * 0.9) % 1 < 0.065;
        for (const s of plane.userData.lights.strobes) { s.sp.material.opacity = fl ? 1 : 0; s.m.material.color.copy(s.col).multiplyScalar(fl ? 1 : 0.3); }

        camera.getWorldDirection(_lV).negate();
        for (const f of plane.userData.lights.beams) {
          f.k += ((LIGHTS[f.sw] ? 1 : 0) - f.k) * Math.min(1, dt * 7);
          f.m.getWorldQuaternion(_lQ); const d = Math.max(0, _lA.copy(f.dir).applyQuaternion(_lQ).dot(_lV)), w = Math.pow(d, 0.7);
          f.sp.material.opacity = f.k * (d > 0 ? 0.15 + 0.85 * w : 0); f.sp.scale.setScalar(f.g * (0.6 + 0.6 * w));
          f.m.material.color.copy(f.col).multiplyScalar(0.3 + 0.7 * f.k);
        }
      }
