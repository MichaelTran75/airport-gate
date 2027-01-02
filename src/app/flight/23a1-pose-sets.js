    const KT = 0.5144, FT = 0.3048, G0 = 9.81;

    const FLT = { phase: null, t: 0, rate: 1, rateT: 1, zoomT: 0, tgtT: null, camTau: 0.5, play: 1, vol: 1, f30: 0, spoil: 0, spoilG: 0, rev: 0, flapT: null, flapRate: 1, bank: 0, gear: 0, gearK: 0, air: false, tilt: 0, beaconOff: false, busy: false, set: 'gate', capT: -1 };
    const lights = (o) => Object.assign(LIGHTS, o);
    window.__flt = FLT;
    plane.rotation.order = 'YZX';
    const PIV_L = new THREE.Vector3(BG_X, 0.109, 0);
    const NOSE_L = new THREE.Vector3(gx(35.91), FY, 0);
    const AC = { S: 554, rho: 1.225, T0: 4 * 296e3, mTO: 410e3, mLD: 300e3 };
    const D2R = Math.PI / 180;
    const btnLand = document.getElementById('btnLand'), wrapEl = document.getElementById('wrap');
    const veil = document.createElement('div'); veil.id = 'veil'; wrapEl.insertBefore(veil, wrapEl.querySelector('.ui-container'));

    const _pv = new THREE.Vector3();
    function planePose(px, py, pz, hdg, pitch = 0, roll = 0) {
      plane.rotation.set(roll, hdg, pitch);
      _pv.copy(PIV_L).multiplyScalar(1.1).applyEuler(plane.rotation);
      plane.position.set(px - _pv.x, py - _pv.y, pz - _pv.z);
    }
    const _tw = new THREE.Vector3();
    const toW = (v, out) => { plane.updateMatrixWorld(); return (out || new THREE.Vector3()).copy(v).applyMatrix4(plane.matrixWorld); };
    const NOSE_OFF = (NOSE_L.x - PIV_L.x) * 1.1;

    const n1Avg = () => SPOOL.reduce((a, s) => a + s.n1, 0) / 4;
    const thrustN = (V) => AC.T0 * (0.05 + 0.95 * Math.pow(Math.min(1, Math.max(0, (n1Avg() - 0.22) / 0.76)), 1.6)) * Math.max(0.5, 1 - 0.0024 * V);

    let GATE_OBJS = null;
    function setsShow(name) {
      if (name !== 'gate' && FLT.set === 'gate') gsePark();
      if (name !== 'sky' && (FLT.set === 'sky' || name === 'gate')) earthRelease();
      if (!GATE_OBJS) GATE_OBJS = scene.children.filter(o => o !== plane && !o.isLight && o !== labelGroup && o !== RWY.set && o !== SKY.set && o !== CS.group && o !== cvSky.g && o !== VAP.mesh && o !== backdrop.mesh);
      sun.shadow.bias = name === 'rwy' ? -0.0012 : -0.0003; sun.shadow.normalBias = name === 'rwy' ? 0.08 : 0.02;
      const others = labelGroup.children.filter(o => o !== ENG_LABEL);
      if (name !== 'gate' && FLT.set === 'gate') for (const o of [...GATE_OBJS, ...others]) { o.userData._gv = o.visible; o.visible = false; }
      if (name === 'gate' && FLT.set !== 'gate') for (const o of [...GATE_OBJS, ...others]) o.visible = o.userData._gv ?? true;
      if (name === 'rwy') buildRunway();
      if (name === 'sky') buildSky();
      if (RWY.set) RWY.set.visible = name === 'rwy';
      if (SKY.set) { SKY.set.visible = name === 'sky'; SKY.trails.visible = name === 'sky'; }
      FLT.set = name;
      wrapEl.style.background = lookBg(name); backdrop.set(name);

      scene.fog.color.set(lookFog(name)); scene.fog.near = name === 'sky' ? 430 : 300; scene.fog.far = name === 'sky' ? 2000 : 1000;
      if (EARTH.credit) EARTH.credit.hidden = name !== 'sky';
      if (name === 'gate') { sun.position.copy(LOOK.sunOff); sun.target.position.set(0, 0, 0); sun.target.updateMatrixWorld(); }
    }

    function fadeTo(fn, col = '#E2D6C0') {
      if (FLT.busy) return; FLT.busy = true;
      veil.style.background = col; veil.classList.add('on');
      setTimeout(() => { try { fn(); } catch (e) { console.error(e); } setTimeout(() => { veil.classList.remove('on'); FLT.busy = false; }, 150); }, 720);
    }

    function view(o, soft = false) {
      FLT.camTau = 0.5; FLT.tgtT = null; if (o.zoom && FLT.phase) FLT.v0 = { theta: o.theta, phi: o.phi, zoom: o.zoom, target: FLT.set === 'sky' ? o.target : undefined };
      if (o.theta !== undefined) { tTheta = o.theta; if (!soft) theta = o.theta; } if (o.phi !== undefined) { tPhi = o.phi; if (!soft) phi = o.phi; }
      if (o.zoom) { if (soft) FLT.zoomT = o.zoom; else { FLT.zoomT = 0; camera.zoom = o.zoom; camera.updateProjectionMatrix(); } }
      if (o.target) target.set(o.target[0], o.target[1], o.target[2]);
      autoRotate = false; syncBtn();
    }

    function camLock(dtR, x, z, w = 1) {
      if (!F.cam) F.cam = { ox: target.x - x, oz: target.z - z, ax: x, az: z, px: x, pz: z };
      const c = F.cam, e = Math.exp(-dtR / 0.45);
      c.ox *= e; c.oz *= e; c.ax += (x - c.px) * w; c.az += (z - c.pz) * w; c.px = x; c.pz = z;
      target.x = c.ax + c.ox; target.z = c.az + c.oz; target.y *= e;
    }
