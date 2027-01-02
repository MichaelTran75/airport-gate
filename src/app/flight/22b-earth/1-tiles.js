    const EARTH = { lat0: 36.04, lon0: -111.82, brg: 280, mpw: 260, gs: 252, y: -160, d: 0, e: 0, n: 0, psi: 0, z: 13, tiles: new Map(), loading: 0, group: null,
      clouds: [], box: [220, 300], url: (z, y, x) => 'https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/' + z + '/' + y + '/' + x };
    const MERC_R = 6378137, MERC_MAX = Math.PI * MERC_R;
    const mercOf = (lat, lon) => [MERC_R * lon * Math.PI / 180, MERC_R * Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360))];
    const EO = mercOf(EARTH.lat0, EARTH.lon0), EK = Math.cos(EARTH.lat0 * Math.PI / 180) / EARTH.mpw;
    function earthLatLon() {
      const X = EO[0] + EARTH.e / Math.cos(EARTH.lat0 * Math.PI / 180), Y = EO[1] + EARTH.n / Math.cos(EARTH.lat0 * Math.PI / 180);
      return [(2 * Math.atan(Math.exp(Y / MERC_R)) - Math.PI / 2) * 180 / Math.PI, X / MERC_R * 180 / Math.PI];
    }
    const _ev = new THREE.Vector3(), _ed = new THREE.Vector3(), _texL = new THREE.TextureLoader(); _texL.setCrossOrigin('anonymous');
    function earthBuild(G) {
      const E = new THREE.Group(); E.rotation.y = EARTH.brg * Math.PI / 180 - Math.PI / 2; E.position.y = EARTH.y; G.add(E); EARTH.group = E;

      { const t = -EARTH.y / Math.cos(SKY_CAM.phi), h = t * Math.sin(SKY_CAM.phi); EARTH.off = [-h * Math.sin(SKY_CAM.theta), -h * Math.cos(SKY_CAM.theta)]; }
      const base = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xb59c80, fog: true, toneMapped: false }));
      base.scale.set(2400, 1, 2400); base.position.y = -0.05; E.add(base); EARTH.base = base;
      EARTH.tileGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
      const cr = document.createElement('div'); cr.id = 'earthCredit'; cr.hidden = true;
      cr.innerHTML = 'Ảnh vệ tinh: <a href="https://www.usgs.gov/programs/national-geospatial-program/national-map" target="_blank" rel="noopener">USGS The National Map</a> · Grand Canyon, Arizona';
      wrapEl.appendChild(cr); EARTH.credit = cr;
    }

    const _fpCam = new THREE.OrthographicCamera();
    function earthFootprint(pose) {
      const c = _fpCam, th = pose ? pose.theta : theta, ph = pose ? pose.phi : phi, tg = pose ? pose.target : target;
      for (const k of ['left', 'right', 'top', 'bottom', 'near', 'far']) c[k] = camera[k];
      c.zoom = pose ? pose.zoom : camera.zoom; c.updateProjectionMatrix();
      c.position.set(tg.x + radius * Math.sin(ph) * Math.sin(th), tg.y + radius * Math.cos(ph), tg.z + radius * Math.sin(ph) * Math.cos(th));
      c.lookAt(tg.x, tg.y, tg.z); c.updateMatrixWorld(); c.getWorldDirection(_ed);
      const E = EARTH.group; E.updateMatrixWorld();
      const pts = [];
      for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        _ev.set(x, y, -1).unproject(c); const t = (EARTH.y - _ev.y) / (_ed.y || -1e-6);
        _ev.addScaledVector(_ed, Math.max(0, t)); E.worldToLocal(_ev); pts.push([_ev.x, _ev.z]);
      }
      return pts;
    }
    const segD2 = (x, z, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1))); return (a[0] + dx * t - x) ** 2 + (a[1] + dz * t - z) ** 2; };
    const inPoly = (P, x, z) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, zi] = P[i], [xj, zj] = P[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; };
    function earthTiles(pose) {
      const P = earthFootprint(pose), cx = P.reduce((a, p) => a + p[0], 0) / 4, cz = P.reduce((a, p) => a + p[1], 0) / 4;
      EARTH.fc = [cx, cz]; EARTH.base.position.x = cx; EARTH.base.position.z = cz;
      const xs = P.map(p => EO[0] + p[0] / EK), ys = P.map(p => EO[1] - p[1] / EK);

      let z = 12, T, tx0, tx1, ty0, ty1;
      for (; z >= 8; z--) {
        T = 2 * MERC_MAX / 2 ** z;
        tx0 = Math.floor((Math.min(...xs) + MERC_MAX) / T) - 1; tx1 = Math.floor((Math.max(...xs) + MERC_MAX) / T) + 1;
        ty0 = Math.floor((MERC_MAX - Math.max(...ys)) / T) - 1; ty1 = Math.floor((MERC_MAX - Math.min(...ys)) / T) + 1;
        if ((tx1 - tx0 + 1) * (ty1 - ty0 + 1) <= 160) break;
      }
      const sz = T * EK, half = sz * 0.75, need = [], edge2 = (sz * 0.75) ** 2;
      const Pg = P.map(([x, zz]) => { const dx = x - cx, dz = zz - cz, l = Math.hypot(dx, dz) || 1; return [x + dx / l * half * 1.5, zz + dz / l * half * 1.5]; });

      for (let ty = ty0; ty <= ty1; ty++) for (let tx = tx0; tx <= tx1; tx++) {
        const lx = (-MERC_MAX + (tx + 0.5) * T - EO[0]) * EK, lz = -((MERC_MAX - (ty + 0.5) * T) - EO[1]) * EK;
        if (inPoly(Pg, lx, lz) || P.some((p, i) => segD2(lx, lz, p, P[(i + 1) % 4]) < edge2)) need.push([tx, ty, lx, lz, (lx - cx) ** 2 + (lz - cz) ** 2]);
      }
      need.sort((a, b) => a[4] - b[4]);
      const now = performance.now(), keep = new Set();
      for (const [tx, ty, lx, lz] of need) {
        const key = z + '/' + ty + '/' + tx; keep.add(key);
        let Tl = EARTH.tiles.get(key);
        if (!Tl) {
          const m = new THREE.Mesh(EARTH.tileGeo, new THREE.MeshBasicMaterial({ fog: true, toneMapped: false }));
          m.scale.set(sz * 1.002, 1, sz * 1.002); m.position.set(lx, 0, lz); m.visible = false; EARTH.group.add(m);
          Tl = { m, z, tx, ty, key, st: 0, seen: now }; EARTH.tiles.set(key, Tl);
        }
        Tl.seen = now;
      }

      for (const [key, Tl] of EARTH.tiles) {
        Tl.m.position.y = Tl.z === z ? 0 : -0.02;
        if (!keep.has(key) && now - Tl.seen > (Tl.z === z ? 400 : 2000)) { earthDrop(Tl); EARTH.tiles.delete(key); }
      }
      earthPump();
    }
    const earthDrop = (Tl) => { Tl.dead = true; EARTH.group.remove(Tl.m); if (Tl.m.material.map) Tl.m.material.map.dispose(); Tl.m.material.map = null; Tl.m.material.dispose(); };
