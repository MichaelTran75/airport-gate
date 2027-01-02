      if (ENG_MODE.idle) {

        for (const g of fans) {
          const s = SPOOL[g.userData.eng] || SPOOL[0], n1 = s.n1;
          g.rotation.x += dt * 9.5 * (1 - Math.exp(-n1 / 0.22));
          if (g.userData.blur) g.userData.blur.material.opacity = 0.62 * Math.min(1, Math.max(0, (n1 - 0.1) / 0.45));
        }
        for (const g of hpcs) { const s = SPOOL[g.userData.eng] || SPOOL[0]; g.rotation.x -= dt * 13 * (1 - Math.exp(-s.n2 / 0.3)); }
      } else {
        for (let i = 0; i < fans.length; i++) { fans[i].rotation.x += dt * 0.8 * engineSpeedMult; if (fans[i].userData.blur) fans[i].userData.blur.material.opacity = 0; }
        for (let i = 0; i < compressors.length; i++) compressors[i].rotation.x += dt * 0.8 * engineSpeedMult;
        for (let i = 0; i < hpcs.length; i++) hpcs[i].rotation.x -= dt * 1.4 * engineSpeedMult;
      }

      csStep();
      flexSync();
      airframeStep(dt);
      engHoverStep(dt / FLT.play);
      labelStep(dt / FLT.play);
      AP.step(); AP.flow(dt); AP.pax(dt); vxStep(dt); memTrim.step(dt);
      { const cam = cabinStep(dt), _f = farPlane.pre(dt), wm = SKW.warm.left && !CV.on && (!farPlane.st.on || farPlane.st.mode === 'near') && (SKW.warm.begun || (SKW.warm.begun = XR.on || XR.over === 1)); vaporStep(dt * FLT.rate, cam); if (wm) SKW.warm.pre(XR.on || XR.over === 1); worldWalk.step(cam); inkPull.step(cam); drawCache.tick(); if (!started) { easeIn(cam).catch(e => console.error(e)).then(() => { farPlane.post(); if (wm) SKW.warm.post(); started = true; const l = document.getElementById('loading'); idle.touch(); requestAnimationFrame(loop); requestAnimationFrame(() => { if (l) l.style.display = 'none'; }); }); return; } renderer.render(scene, cam); dofStep(dt, cam); if (wm) SKW.warm.post(); farPlane.post(); }

    }
    renderer.init().then(leanTargets).then(() => { geoFast.free(); shareShaders(); flatFace.install(); onePass.install(); inkPull.install(); meshPack.run(); drawCache.install(); coarse.install(); loop(); }).catch(e => { console.error(e); fail('WebGPU init: ' + e.message); });
  }
})();
