    function drawIFE() {
      const g = CAB.ife.getContext('2d'), w = 512, h = 288, sky = FLT.set === 'sky', a = g.createLinearGradient(0, 0, 0, h); a.addColorStop(0, '#0d2c4d'); a.addColorStop(1, '#174a72'); g.fillStyle = a; g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(255,255,255,0.09)'; g.lineWidth = 1; for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
      g.fillStyle = '#3f7a5a'; for (const P of [[[0, 60], [60, 40], [120, 70], [150, 130], [110, 180], [60, 230], [0, 240]], [[300, 288], [330, 220], [390, 190], [450, 205], [512, 180], [512, 288]], [[230, 0], [300, 30], [390, 18], [430, 0]]]) { g.beginPath(); P.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); }
      const k = { gate: 0, rwy: FLT.phase === 'appr' || FLT.phase === 'rollout' || FLT.phase === 'exit' ? 1 : 0.02, sky: 0.5 + 0.2 * Math.min(1, FLT.t / 60) }[FLT.set] ?? 0, B = (t) => [(1 - t) ** 2 * 86 + 2 * t * (1 - t) * 260 + t * t * 408, (1 - t) ** 2 * 128 + 2 * t * (1 - t) * 20 + t * t * 226];
      g.setLineDash([7, 6]); g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 3; g.beginPath(); for (let t = 0; t <= 1.001; t += 0.05) g.lineTo(...B(t)); g.stroke(); g.setLineDash([]); g.strokeStyle = '#ffb648'; g.lineWidth = 4; g.beginPath(); for (let t = 0; t <= k + 1e-3; t += 0.02) g.lineTo(...B(t)); g.stroke();
      for (const t of [0, 1]) { g.fillStyle = '#fff'; g.beginPath(); g.arc(...B(t), 6, 0, 7); g.fill(); }
      const p = B(k), q = B(Math.min(1.02, k + 0.02)); g.save(); g.translate(...p); g.rotate(Math.atan2(q[1] - p[1], q[0] - p[0])); g.fillStyle = '#fff'; g.beginPath(); for (const [x, y] of [[24, 0], [16, -4], [5, -4], [-8, -22], [-14, -22], [-6, -4], [-17, -3], [-22, -10], [-26, -10], [-23, 0], [-26, 10], [-22, 10], [-17, 3], [-6, 4], [-14, 22], [-8, 22], [5, 4], [16, 4]]) g.lineTo(x, y); g.closePath(); g.fill(); g.restore();
      g.fillStyle = 'rgba(6,18,32,0.78)'; g.fillRect(0, 236, w, 52); g.font = '600 15px Helvetica, Arial'; g.fillStyle = '#9fc4e6'; g.textAlign = 'left'; g.fillText('Tốc độ', 18, 256); g.fillText('Độ cao', 190, 256); g.fillText('Chuyến', 372, 256); g.fillStyle = '#fff'; g.font = '700 19px Helvetica, Arial';
      g.fillText(Math.round((sky ? 907 : CV.spd * 3.6)).toLocaleString('vi-VN') + ' km/h', 18, 278); g.fillText(Math.round(sky ? 10668 : (F.hm || 0)).toLocaleString('vi-VN') + ' m', 190, 278); g.fillText('Boeing 747-8', 372, 278); CAB.ifeT.needsUpdate = true;
    }

    const CV_MOOD = { bright: [1, 0xfff0d8, 0xffe9cc], dim: [0.5, 0xffc48a, 0xffb27a], cruise: [0.72, 0xa9c4ff, 0xbccfff] }, _mc = new THREE.Color();
    function cvMood(dt, cut) {
      const ph = FLT.phase, M = CV_MOOD[ph === 'sky' || ph === 'desc' ? 'cruise' : ['roll', 'climb', 'appr', 'rollout'].includes(ph) ? 'dim' : 'bright'], a = cut ? 1 : Math.min(1, dt * 0.7), L = CAB.lights;
      if (!CV.mood) CV.mood = { k: M[0] }; CV.mood.k += (M[0] - CV.mood.k) * a; const k = CV.mood.k;
      L.hemi.intensity = 1.0 * k; L.down.intensity = 1.15 * k; L.dl.intensity = 0.9 * (0.45 + 0.55 * k); L.dr.intensity = 0.55 * (0.45 + 0.55 * k);
      CAB.mat('cove').color.lerp(_mc.set(M[1]), a); const c = CAB.mat('ceil'); c.emissive.lerp(_mc.set(M[2]), a); c.emissiveIntensity = 0.8 * k; L.down.color.lerp(_mc.set(M[1]).lerp(_mc.clone().set(0xfff0dc), 0.6), a);
    }

    function cvWorld(dt) {
      const sky = FLT.set === 'sky', U = cvSky.U; cvSky.disc.position.y = sky ? cabinCam.position.y - 170 : -0.35; U.k.value = sky ? 1 : 0; if (sky) U.off.value += dt * 4.0;
      scene.fog.near = 700; scene.fog.far = 4200; scene.fog.color.copy(U.hor.value); if (EARTH.group) EARTH.group.visible = !sky; if (EARTH.credit) EARTH.credit.hidden = true;
      if (SKY.trails && sky) SKY.trails.visible = false;
    }
    function cvWorldOff() { const sky = FLT.set === 'sky'; scene.fog.color.set(lookFog(FLT.set)); scene.fog.near = sky ? 430 : 300; scene.fog.far = sky ? 2000 : 1000; if (EARTH.group) EARTH.group.visible = true; if (EARTH.credit) EARTH.credit.hidden = !sky; if (SKY.trails) SKY.trails.visible = sky; }
    const _cp = new THREE.Vector3(), _cq = new THREE.Quaternion(), _ce = new THREE.Euler(0, 0, 0, 'YXZ'), _cz = new THREE.Quaternion();

    function cabinStep(dt) {
      { const p = plane.position, d = Math.hypot(p.x - CV.px, p.z - CV.pz); if (d < 15 && dt > 0) CV.spd += ((d / WSC / dt / Math.max(0.2, FLT.rate)) - CV.spd) * Math.min(1, dt * 6); CV.px = p.x; CV.pz = p.z; if (F.V && ['roll', 'climb', 'appr', 'rollout'].includes(FLT.phase)) CV.spd = F.V; }
      if (!CV.on) return camera;
      const K = CV.keys, fw = (K.w || K.arrowup ? 1 : 0) - (K.s || K.arrowdown ? 1 : 0), rt = (K.d || K.arrowright ? 1 : 0) - (K.a || K.arrowleft ? 1 : 0), dr = Math.min(0.05, dt / FLT.play); if (fw) cvWalk(fw * 1.35 * dr); if (rt) CV.tyaw -= rt * 1.4 * dr;
      const e = 1 - Math.exp(-dr / 0.11), e2 = 1 - Math.exp(-dr / 0.16); CV.yaw += (CV.tyaw - CV.yaw) * e; CV.pitch += (CV.tpitch - CV.pitch) * e; const ox = CV.x; CV.x += (CV.tx - CV.x) * e2;
      if (Math.abs(CV.x - CV.lodX) > 0.9 && CV.stop.id !== 'deck') { CV.lodX = CV.x; CAB.lod({ x: CV.x, y: CV.y - 1.5 }); }

      CV.n += Math.abs(CV.x - ox); const V = CV.spd, g = !FLT.air, A = g ? Math.min(0.0045, V * 0.00006) : 0.0009, t = performance.now() / 1000, bob = 0.012 * Math.sin(CV.n * 4.4) * Math.min(1, Math.abs(CV.tx - CV.x) * 3);
      const sy = A * (Math.sin(t * 47) * 0.5 + Math.sin(t * 71 + 1.3) * 0.35 + Math.sin(t * 23 + 0.4) * 0.6) + (WOB.value.x + WOB.value.z) * 0.05, sz = A * 0.6 * Math.sin(t * 31 + 2);
      plane.updateMatrixWorld(true); cabinCam.position.copy(CAB.root.localToWorld(_cp.set(CV.x, CV.y + bob + sy, CV.z + sz)));
      plane.getWorldQuaternion(_cq); cabinCam.quaternion.copy(_cq).multiply(_cz.setFromEuler(_ce.set(CV.pitch, CV.yaw - Math.PI / 2, sz * 1.5)));
      const asp = W() / Math.max(1, Hv()), fov = asp < 1 ? 78 : CV.stop.id === 'deck' ? 66 : 62; if (Math.abs(cabinCam.aspect - asp) > 1e-3 || cabinCam.fov !== fov) { cabinCam.aspect = asp; cabinCam.fov = fov; cabinCam.updateProjectionMatrix(); }
      cabinCam.updateMatrixWorld(); cvSky.g.position.set(cabinCam.position.x, 0, cabinCam.position.z); cvSky.dome.position.y = cabinCam.position.y; cvWorld(dt);
      { const gold = LOOK.golden || LOOK.on; cvSky.U.zen.value.set(FLT.set === 'sky' ? 0x2f6fb4 : gold ? 0x7f9cc0 : 0x5d93c9); cvSky.U.hor.value.set(gold ? 0xf6d3a0 : 0xdbe6ea); const sk = FLT.set === 'sky'; cvSky.U.gnd.value.set(sk ? 0xb98d68 : gold ? 0xc7a679 : 0xb9b7a4); cvSky.U.gnd2.value.set(sk ? 0x7e5a44 : gold ? 0xa98f5e : 0xa3a78c); }
      cvMood(dr); CV.ifeT += dr; if (CV.ifeT > 1 && CV.stop.id !== 'deck') { CV.ifeT = 0; drawIFE(); }
      CV.eisT += dr; if (CV.eisT > 0.1 && CV.stop.id === 'deck') { CV.eisT = 0; const sky = FLT.set === 'sky', r = plane.rotation, vs = F.V && F.g ? F.V * Math.sin(F.g) / FT * 60 : F.Vy ? F.Vy / FT * 60 : FLT.phase === 'appr' ? -F.V * Math.tan(3 * D2R) / FT * 60 : 0;
        CAB.drawEIS({ v: sky ? 290 : V / KT, alt: sky ? 35000 : (F.hm || 0) / FT + 13, vs, hdg: 90 - r.y / D2R, pitch: r.z / D2R, bank: r.x / D2R, n1: SPOOL.map(s => s.n1), n2: SPOOL.map(s => s.n2), flap: Math.round(20 * wingK.flap + 10 * wingK.f30), gear: FLT.gearK < 0.01, mode: FLT.phase === 'sky' ? 'VNAV PTH' : FLT.phase === 'appr' ? 'G/S  LOC' : FLT.phase === 'climb' || FLT.phase === 'roll' ? 'TO/GA' : '' });
        CAB.thr.children.forEach(o => { o.rotation.z = 0.35 - 0.95 * Math.max(0, Math.min(1, (n1Avg() - 0.22) / 0.76)); }); }
      return cabinCam;
    }
    window.__cabin = { go: (id) => cabinGo(id, true), exit: () => cabinShow(false), CV };
