    const CAB = plane.userData.cab;
    const CV = { on: false, stop: null, x: 0, y: 0, z: 0, yaw: 0, pitch: 0, tx: 0, tyaw: 0, tpitch: 0, keys: {}, lodX: 1e9, hid: null, mats: null, ifeT: 9, eisT: 9, sh: 0, n: 0, px: 0, pz: 0, spd: 0, mood: null };
    const cabinCam = new THREE.PerspectiveCamera(62, 1.6, 0.05, 3200); cabinCam.layers.enable(1);
    const CV_STOPS = (() => { const M = CAB.MD, U = CAB.UD; return [
      { id: 'first', n: 'Hạng nhất', x: 27.35, y: M + 1.62, z: 1.12, yaw: 0.16, pitch: -0.2, r: [27.3, 30.2] },
      { id: 'biz', n: 'Thương gia', x: 16.9, y: M + 1.62, z: -0.94, yaw: -0.07, pitch: -0.13, r: [16.4, 25.4] },
      { id: 'prem', n: 'Phổ thông đặc biệt', x: 7.95, y: M + 1.62, z: 1.25, yaw: 0.1, pitch: -0.14, r: [7.9, 12.3] },
      { id: 'eco', n: 'Phổ thông', x: -8.3, y: M + 1.62, z: -1.16, yaw: -0.03, pitch: -0.12, r: [-8.5, 6.7] },
      { id: 'win', n: 'Cửa sổ sau cánh', x: -7.42, y: M + 1.13, z: -2.83, yaw: 1.2, pitch: -0.17, r: [-7.6, -7.2] },
      { id: 'eng', n: 'Cửa sổ trước cánh', x: 10.38, y: M + 1.13, z: -2.83, yaw: 1.98, pitch: -0.2, r: [10.3, 10.6] },
      { id: 'up', n: 'Tầng trên', x: 14.3, y: U + 1.58, z: 0, yaw: -0.04, pitch: -0.12, r: [14.2, 26.3] },
      { id: 'deck', n: 'Buồng lái', x: 28.75, y: U + 1.27, z: 0, yaw: 0, pitch: -0.16, r: [27.9, 29.5] }]; })();

    function cabinReady() {
      if (!CAB.build) return; CAB.build(); CAB.root.updateMatrixWorld(true);

      { const nose = plane.children.find(o => o.isMesh && o.geometry && !o.userData.noFade && (o.geometry.boundingBox || (o.geometry.computeBoundingBox(), o.geometry.boundingBox)).min.x > 12 && o.geometry.boundingBox.max.x > 16.8);
        if (nose) { const m = new THREE.MeshStandardNodeMaterial(), s = CAB.mat('ckL'); m.color.copy(s.color); m.roughness = 0.85; m.side = THREE.BackSide; m.lightsNode = CAB.LN; m.envMap = CAB.env; m.envMapIntensity = 0.5; m.fog = false; const g = new THREE.Mesh(nose.geometry, m); g.position.copy(nose.position); g.userData.noFade = g.userData.noFlex = true; if (!nose.geometry.boundingSphere) nose.geometry.computeBoundingSphere(); g.frustumCulled = false; CV.nose = g; g.visible = false; plane.add(g); } }
      meshPack.run(CAB.root);
    }

    const cvSky = (() => {
      const T = THREE.TSL, g = new THREE.Group(); g.visible = false; scene.add(g);
      const U = { zen: T.uniform(new THREE.Color(0x5d93c9)), hor: T.uniform(new THREE.Color(0xdbe6ea)), gnd: T.uniform(new THREE.Color(0xb9b7a4)) };
      const m = new THREE.MeshBasicNodeMaterial(); m.side = THREE.BackSide; m.depthWrite = false; m.fog = false;
      const h = T.normalize(T.positionLocal).y; m.colorNode = T.vec4(T.mix(U.hor, U.zen, T.pow(T.clamp(h.mul(1.25), 0, 1), 0.55)), 1);
      const dome = new THREE.Mesh(new THREE.SphereGeometry(2600, 40, 24), m); dome.renderOrder = -50; dome.frustumCulled = false;

      Object.assign(U, { k: T.uniform(0), off: T.uniform(0), gnd2: T.uniform(new THREE.Color(0xa3a78c)) });
      const gm = new THREE.MeshBasicNodeMaterial(); gm.fog = false; gm.depthWrite = false; const lp = T.positionLocal.xz, d = T.length(lp), wp = lp.add(T.vec2(U.off, 0));
      const nz = (s, o) => T.mx_fractal_noise_float(T.vec3(wp.mul(s), o), 5, 2.1, 0.52);
      const land = T.mix(U.gnd, U.gnd2, T.clamp(nz(0.012, 1.7).mul(0.9).add(0.5), 0, 1)), cl0 = nz(0.0085, 4.2).add(nz(0.0021, 9.1).mul(0.8)), cl = T.smoothstep(0.05, 0.55, cl0).mul(U.k);
      const lit = T.mix(T.vec3(0.78, 0.83, 0.9), T.vec3(1, 1, 1), T.smoothstep(0.1, 0.75, cl0.sub(nz(0.03, 2.2).mul(0.25))));
      gm.colorNode = T.vec4(T.mix(T.mix(land, lit, cl.mul(0.94)), U.hor, T.smoothstep(T.mix(120, 500, U.k), T.mix(1500, 2350, U.k), d)), 1);
      const dg = new THREE.RingGeometry(0.5, 2500, 64, 24); dg.rotateX(-Math.PI / 2); const disc = new THREE.Mesh(dg, gm); disc.position.y = -0.35; disc.renderOrder = -49; disc.frustumCulled = false; g.add(dome, disc);
      return { g, dome, disc, U };
    })();

    function cvSkin() {
      if (CV.hid) return CV.hid; CV.hid = []; const b = new THREE.Box3(), q = new THREE.Box3(), inv = plane.matrixWorld.clone().invert(), m4 = new THREE.Matrix4();
      for (const c of plane.children) {
        if (c === CAB.root || c === CV.nose || c.isSprite || c.userData.isWing || c.name === 'gearWell' || c === plane.userData.cargoDoor.hole) continue;
        if (['airframe', 'wing', 'systems', 'exterior'].includes(c.name)) { CV.hid.push(c); continue; }
        b.makeEmpty(); c.traverse(o => { if (o.geometry && !o.isSprite && o.geometry.attributes.position && o.geometry.attributes.position.count) { if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); b.union(q.copy(o.geometry.boundingBox).applyMatrix4(m4.copy(inv).multiply(o.matrixWorld))); } });
        if (b.isEmpty() || b.max.z > 1.62 || b.min.z < -1.62 || b.max.y < gy(0.4)) continue;
        const frame = b.min.x > 13.5 && b.max.x < 15.2 && b.min.y > gy(3.9), glass = frame && c.material && c.material.transparent && c.material.opacity > 0.9;
        if (frame && !glass) continue; CV.hid.push(c);
      }
      return CV.hid;
    }

    function cvSolid(on) {
      if (!CV.mats) { CV.mats = new Map(); plane.traverse(o => { if (!o.material || o.isSprite || o.isLine || CV.hid.includes(o)) return; for (const m of [].concat(o.material)) if (m.transparent && !m.userData.xr && m.opacity < 0.95 && /Lambert/.test(m.type) && !allCombMats.includes(m)) CV.mats.set(m, [m.opacity, m.depthWrite]); }); for (const [k, v] of [...CV.mats]) if (CAB.root.getObjectByProperty && CAB.mats && CAB.mats.has(k)) CV.mats.delete(k); }
      for (const [m, [o, dw]] of CV.mats) { m.opacity = on ? 1 : o; m.depthWrite = on ? true : dw; m.needsUpdate = true; }
    }
