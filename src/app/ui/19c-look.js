    const LOOK = {
      golden: false, sunOff: new THREE.Vector3(90, 140, 55),
      day: { sun: [0xffeed8, 0.9], hemi: [0xdfe8f2, 0xc8b694, 0.78], amb: [0xffffff, 0.3], fogGate: 0xE2D6C0, fogSky: 0xc3d3e2, tint: 0xffffff, sunOff: [90, 140, 55],
        bgGate: '', bgSky: 'linear-gradient(180deg, #b7cddd 0%, #d9e4eb 55%, #eaeee9 100%)' },
      gold: { sun: [0xffb46f, 1.35], hemi: [0xffd9b4, 0x8e7a62, 0.55], amb: [0xffe2c4, 0.2], fogGate: 0xebc9a2, fogSky: 0xefcfaa, tint: 0xffd6ad, sunOff: [150, 50, 120],
        bgGate: 'linear-gradient(180deg, #f1c391 0%, #f5d8b4 55%, #efe1cd 100%)', bgSky: 'linear-gradient(180deg, #eeb383 0%, #f5d0aa 55%, #f0e0ca 100%)' },
    };
    const lookP = () => LOOK.golden ? LOOK.gold : LOOK.day;
    const lookFog = (set) => set === 'sky' ? lookP().fogSky : lookP().fogGate;
    const lookBg = (set) => set === 'sky' ? lookP().bgSky : lookP().bgGate;

    function lookSkyTint() {
      const c = lookP().tint;
      if (EARTH.group) for (const Tl of EARTH.tiles.values()) Tl.m.material.color.setHex(c);
      for (const C of EARTH.clouds) C.sp.material.color.setHex(c);
      if (SKY.trailMat) SKY.trailMat.color.setHex(c);
    }
    function lookApply() {
      const P = lookP();
      sun.color.setHex(P.sun[0]); sun.intensity = P.sun[1];
      hemi.color.setHex(P.hemi[0]); hemi.groundColor.setHex(P.hemi[1]); hemi.intensity = P.hemi[2];
      amb.color.setHex(P.amb[0]); amb.intensity = P.amb[1];
      LOOK.sunOff.fromArray(P.sunOff);
      scene.fog.color.setHex(lookFog(FLT.set)); document.getElementById('wrap').style.background = lookBg(FLT.set); backdrop.set(FLT.set);
      if (FLT.set === 'gate') { sun.position.copy(LOOK.sunOff); sun.target.position.set(0, 0, 0); sun.target.updateMatrixWorld(); }
      lookSkyTint();
    }
    {
      const bar = document.querySelector('.ui.btnbar'), b = document.createElement('button'), snd = document.getElementById('btnSound');
      b.id = 'btnGolden'; b.setAttribute('aria-pressed', 'false'); b.title = 'Ánh sáng giờ vàng: nắng thấp, cam ấm, bóng dài';
      b.innerHTML = '<i class="ti ti-sunset"></i>Giờ vàng';
      if (bar) bar.insertBefore(b, snd ? snd.nextSibling : null);
      b.addEventListener('click', () => { LOOK.golden = !LOOK.golden; b.setAttribute('aria-pressed', String(LOOK.golden)); lookApply(); });
    }

    const CS = { group: new THREE.Group(), gear: [], body: null, wing: null, gse: [], lazy: true };
    CS.group.userData.noFade = true; scene.add(CS.group);
    const CS_TEX = (() => {
      const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), rg = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(0.35, 'rgba(255,255,255,0.72)'); rg.addColorStop(0.7, 'rgba(255,255,255,0.22)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = rg; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
    })();
    const CS_GEO = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    const csMesh = (op) => {
      const m = new THREE.Mesh(CS_GEO, new THREE.MeshBasicMaterial({ color: 0x24190f, map: CS_TEX, transparent: true, opacity: op, depthWrite: false, toneMapped: false }));
      m.renderOrder = -2; m.userData.op = op; CS.group.add(m); return m;
    };

    for (const R of plane.userData.gear || []) {
      const nose = R.kind === 'nose', m = csMesh(nose ? 0.42 : 0.5);
      m.scale.set(nose ? 1.3 : 2.1, 1, nose ? 1.0 : 1.6);
      const pads = R.g.wheels.map(() => { const p = csMesh(0.8); p.scale.set(nose ? 0.6 : 0.64, 1, 0.44); return p; });
      CS.gear.push({ R, m, pads, r: (nose ? NTIRE_R : TIRE_R) * 1.1 });
    }
    CS.body = csMesh(0.24); CS.body.scale.set(36, 1, 6.5);
    CS.wing = csMesh(0.1); CS.wing.scale.set(12, 1, 36);

    function csAddGse(o, op = 0.3) {
      if (!o) return;
      const p = o.position.clone(), ry = o.rotation.y; o.position.set(0, 0, 0); o.rotation.y = 0; o.updateMatrixWorld(true);
      const bb = new THREE.Box3().setFromObject(o), sz = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3());
      o.position.copy(p); o.rotation.y = ry; o.updateMatrixWorld(true);
      const m = csMesh(op); m.scale.set(sz.x * 1.2 + 0.4, 1, sz.z * 1.2 + 0.4);
      CS.gse.push({ o, m, cx: c.x, cz: c.z });
    }
    for (const o of [belt, fuel, refuelVehicle, gp, gpTug, pushTug, ...SVC.list.map(v => v.o)]) csAddGse(o);
    const _csW = new THREE.Vector3(), _csC = new THREE.Vector3();

    function csStep() {
      if (CS.lazy) { CS.lazy = false; for (const o of [tugUnit, ...dollyCarts]) csAddGse(o, 0.26); }
      const sky = FLT.set === 'sky', gy0 = FLT.set === 'rwy' ? 0.124 : 0.127, hdg = plane.rotation.y;
      CS.group.visible = !sky; if (sky) return;
      plane.updateMatrixWorld();
      for (const g of CS.gear) {
        _csC.set(0, 0, 0); for (const w of g.R.g.wheels) _csC.add(w.getWorldPosition(_csW)); _csC.multiplyScalar(1 / g.R.g.wheels.length);
        const clear = Math.max(0, _csC.y - g.r - gy0), k = Math.max(0, 1 - clear / 0.6) * (1 - FLT.gearK);
        g.m.visible = k > 0.01; g.m.material.opacity = g.m.userData.op * k;
        g.m.position.set(_csC.x, gy0, _csC.z); g.m.rotation.y = hdg;
        g.pads.forEach((p, i) => { p.visible = k > 0.01 && camera.zoom > 2; if (!p.visible) return; p.material.opacity = p.userData.op * k; g.R.g.wheels[i].getWorldPosition(_csW); p.position.set(_csW.x, gy0 + 0.0006, _csW.z); p.rotation.y = hdg; });
      }
      const h = Math.max(0, plane.position.y), kb = Math.exp(-h / 12), sb = 1 + h / 25;
      _csC.set(0.2, 0, 0).applyMatrix4(plane.matrixWorld); CS.body.position.set(_csC.x, gy0, _csC.z); CS.body.rotation.y = hdg;
      CS.body.scale.set(36 * sb, 1, 6.5 * sb); CS.body.material.opacity = CS.body.userData.op * kb; CS.body.visible = kb > 0.02;
      _csC.set(-2.2, 0, 0).applyMatrix4(plane.matrixWorld); CS.wing.position.set(_csC.x, gy0, _csC.z); CS.wing.rotation.y = hdg;
      CS.wing.scale.set(12 * sb, 1, 36 * sb); CS.wing.material.opacity = CS.wing.userData.op * kb; CS.wing.visible = kb > 0.02;
      for (const s of CS.gse) {
        const o = s.o, on = o.visible && o.parent && o.parent.visible !== false;
        s.m.visible = on; if (!on) continue;
        const c = Math.cos(o.rotation.y), sn = Math.sin(o.rotation.y);
        s.m.position.set(o.position.x + s.cx * c + s.cz * sn, gy0, o.position.z - s.cx * sn + s.cz * c); s.m.rotation.y = o.rotation.y;
      }
    }
