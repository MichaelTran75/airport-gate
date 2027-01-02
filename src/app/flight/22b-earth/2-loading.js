    function earthPump() {
      for (const Tl of EARTH.tiles.values()) {
        if (EARTH.loading >= 6) return;
        if (Tl.st !== 0) continue;
        Tl.st = 1; EARTH.loading++;
        _texL.load(EARTH.url(Tl.z, Tl.ty, Tl.tx), (tex) => {
          EARTH.loading--;
          if (Tl.dead) tex.dispose();
          else { tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 2; tex.generateMipmaps = false; tex.minFilter = THREE.LinearFilter; Tl.m.material.map = tex; Tl.m.material.color.setHex(lookP().tint); Tl.m.material.needsUpdate = true; Tl.m.visible = true; Tl.st = 2; }
          earthPump();
        }, undefined, () => { EARTH.loading--; Tl.st = 3; earthPump(); });
      }
    }

    const SKY_VIEW = { theta: SKY_CAM.theta, phi: SKY_CAM.phi, zoom: 1.3, target: { x: 0, y: 0, z: 0 } };
    function earthPreload() {
      buildSky(); earthReset(); earthPlace();
      earthTiles(SKY_VIEW);
    }

    function earthRelease() {
      for (const Tl of EARTH.tiles.values()) earthDrop(Tl);
      EARTH.tiles.clear();
    }

    function earthPlaceClouds() {
      const [cx, cz] = EARTH.fc || [0, 0], [W, H] = EARTH.box;
      for (const C of EARTH.clouds) {
        while (C.x - cx > W / 2) C.x -= W; while (C.x - cx < -W / 2) C.x += W;
        while (C.z - cz > H / 2) C.z -= H; while (C.z - cz < -H / 2) C.z += H;
        C.sp.position.set(C.x, C.h, C.z); C.sh.position.set(C.x + C.off[0], 0.05, C.z + C.off[1]);
      }
    }

    function earthStep(dt) {
      const b = EARTH.brg * Math.PI / 180 + EARTH.psi, s = EARTH.gs * dt;
      EARTH.d += s; EARTH.e += s * Math.sin(b); EARTH.n += s * Math.cos(b);
      earthPlace(); earthTiles(); earthPlaceClouds();
    }
    function earthPlace() {
      const a = EARTH.brg * Math.PI / 180 + EARTH.psi - Math.PI / 2, lx = EARTH.e / EARTH.mpw, lz = -EARTH.n / EARTH.mpw, E = EARTH.group;
      E.rotation.y = a;
      E.position.set(EARTH.off[0] - (lx * Math.cos(a) + lz * Math.sin(a)), EARTH.y, EARTH.off[1] - (-lx * Math.sin(a) + lz * Math.cos(a)));
    }
    const earthReset = () => { EARTH.d = EARTH.e = EARTH.n = EARTH.psi = 0; };

    function skyApplyBake() {
      const B = SKY.baked; if (!B || SKY.applied || !EARTH.group) return; SKY.applied = true;
      const texs = B.clouds.map((c) => {
        const src = new Uint8Array(c.data.buffer), px = new Uint8Array(src.length), row = c.W * 4;
        for (let j = 0; j < c.H; j++) px.set(src.subarray(j * row, (j + 1) * row), (c.H - 1 - j) * row);
        const t = new THREE.DataTexture(px, c.W, c.H, THREE.RGBAFormat); t.colorSpace = THREE.SRGBColorSpace;
        t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
      });
      const sc = document.createElement('canvas'); sc.width = sc.height = 64; const g = sc.getContext('2d'), rg = g.createRadialGradient(32, 32, 4, 32, 32, 31);
      rg.addColorStop(0, 'rgba(0,0,0,1)'); rg.addColorStop(0.6, 'rgba(0,0,0,0.75)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = rg; g.fillRect(0, 0, 64, 64);
      const stex = new THREE.CanvasTexture(sc), sgeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);

      const th = EARTH.group.rotation.y, sx = -SKY_SUN[0] / SKY_SUN[1], sz = -SKY_SUN[2] / SKY_SUN[1];
      const offL = [sx * Math.cos(th) - sz * Math.sin(th), sx * Math.sin(th) + sz * Math.cos(th)];
      let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
      for (let i = 0; i < 40; i++) {

        const c = B.clouds[i % B.clouds.length], w = 3.5 + Math.pow(rnd(), 1.6) * 7, k = w / c.w, h = 6 + rnd() * 1.5;
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: texs[(i * 7) % texs.length], color: lookP().tint, transparent: true, opacity: 0.86, depthWrite: false, fog: true }));
        sp.scale.set(c.w * k, c.h * k * 0.72, 1); sp.renderOrder = 2;
        const sh = new THREE.Mesh(sgeo, new THREE.MeshBasicMaterial({ map: stex, color: 0x000000, transparent: true, opacity: 0.42, depthWrite: false, fog: true }));
        sh.scale.set(w * 0.95, 1, w * 0.62); sh.renderOrder = 1;
        const C = { sp, sh, x: (rnd() - 0.5) * EARTH.box[0], z: (rnd() - 0.5) * EARTH.box[1], h: h + c.h * k * 0.42, off: [offL[0] * h, offL[1] * h] };
        EARTH.group.add(sp, sh); EARTH.clouds.push(C);
      }
      earthPlaceClouds(true);
    }
    function buildSky() {
      if (SKY.set) return SKY.set;
      const G = new THREE.Group(); G.visible = false;
      earthBuild(G);

      const tc = document.createElement('canvas'); tc.width = 256; tc.height = 32; const tg = tc.getContext('2d');
      const lg = tg.createLinearGradient(0, 0, 256, 0);
      lg.addColorStop(0, 'rgba(255,255,255,0)'); lg.addColorStop(0.05, 'rgba(255,255,255,0.85)'); lg.addColorStop(0.45, 'rgba(255,255,255,0.6)'); lg.addColorStop(1, 'rgba(255,255,255,0)');
      tg.fillStyle = lg; tg.fillRect(0, 0, 256, 32);
      const vg = tg.createLinearGradient(0, 0, 0, 32); vg.addColorStop(0, 'rgba(0,0,0,1)'); vg.addColorStop(0.5, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,1)');
      tg.globalCompositeOperation = 'destination-out'; tg.fillStyle = vg; tg.fillRect(0, 0, 256, 32);
      const ttex = new THREE.CanvasTexture(tc); ttex.colorSpace = THREE.SRGBColorSpace;
      const trailMat = new THREE.MeshBasicMaterial({ map: ttex, color: lookP().tint, transparent: true, depthWrite: false, opacity: 0, side: THREE.DoubleSide });
      const trails = new THREE.Group(); trails.visible = false;
      for (const s of ENG_SPANS) for (const sg of [-1, 1]) {
        const x0 = engX(s) - 6, L = 260, w0 = 0.5, w1 = 7;
        const geo = new THREE.BufferGeometry(), y = engY(s) - 0.2, z = sg * s;
        geo.setAttribute('position', new THREE.Float32BufferAttribute([x0, y, z - w0, x0, y, z + w0, x0 - L, y, z - w1, x0 - L, y, z + w1], 3));
        geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 0, 1, 1, 0, 1, 1], 2)); geo.setIndex([0, 2, 1, 1, 2, 3]);
        const m = new THREE.Mesh(geo, trailMat); m.renderOrder = 4; m.userData.noFade = true; m.userData.fx = x0; m.userData.fz = z; trails.add(m);
      }
      trails.userData.noFlex = true; plane.add(trails); SKY.trails = trails; SKY.trailMat = trailMat;
      scene.add(G); SKY.set = G;
      if (SKY.baked) skyApplyBake(); else skyBakeStart();
      return G;
    }

    function skyScroll(dt) { if (SKY.set) earthStep(dt); }
