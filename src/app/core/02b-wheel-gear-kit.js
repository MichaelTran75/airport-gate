    function stdWheel(b, x, z, R, side) {
      if (b.spin) { b.spin.push([x, z, R, side || (z >= 0 ? 1 : -1)]); return; }
      const sgn = side || (z >= 0 ? 1 : -1), k = R / 0.535, t = 0.2 * k, cy = R;
      const seg = R < 0.34 ? 12 : 18;
      const prof = [[0.17, -0.20], [0.31, -0.215], [0.43, -0.185], [0.505, -0.115],
      [0.535, 0], [0.505, 0.115], [0.43, 0.185], [0.31, 0.215], [0.17, 0.20]]
        .map(([r, h]) => new THREE.Vector2(r * k, h * k));
      const tire = new THREE.LatheGeometry(prof, seg);
      tire.rotateX(Math.PI / 2); tire.translate(x, cy, z);
      b.add(tire, DARK, { thresh: 24 });
      for (const f of [-1, 1]) {
        b.C(0.32 * k, 0.05, x, cy, z + f * t * 0.875, MID, { axis: 'z', seg });
        b.C(0.27 * k, 0.04, x, cy, z + f * t * 1.025, CREAM, { axis: 'z', seg });
      }
      for (let i = 0; i < 10; i++) {
        const a = i / 10 * Math.PI * 2;
        b.P(0.13 * k, 0.05, 0.09, x + 0.075 * k * Math.cos(a), cy + 0.075 * k * Math.sin(a), z + sgn * t * 1.075, DARK, { rz: a });
      }
      b.C(0.055 * k, 0.1, x, cy, z + sgn * t * 1.2, MID, { axis: 'z', seg: 10 });
    }

    const GEAR_C = { tire: 0x2b2b2b, rim: 0xe7e7e7, paint: 0xd0d0d0, hose: 0x2b201e, carbon: 0x2a2a29, flag: 0xed4a42 };
    const _gUp = new THREE.Vector3(0, 1, 0), _gX = new THREE.Vector3(1, 0, 0), _gZ = new THREE.Vector3(0, 0, 1), _gXZ = new THREE.Vector3(1, 0, 1).normalize();

    function gRod(b, a, c, r0, r1, col, seg = 10, opt = {}) {
      const d = new THREE.Vector3().subVectors(c, a), L = d.length();
      const g = new THREE.CylinderGeometry(r1, r0, L, seg * 2);
      g.translate(0, L / 2, 0);
      g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(_gUp, d.normalize()));
      g.translate(a.x, a.y, a.z);
      b.add(g, col, Object.assign({ thresh: 30 }, opt));
    }

    function gBar(b, a, c, w, d, col, n = _gZ, opt = {}) {
      const yv = new THREE.Vector3().subVectors(c, a), L = yv.length(); yv.normalize();
      const zv = n.clone().addScaledVector(yv, -n.dot(yv)).normalize(), xv = new THREE.Vector3().crossVectors(yv, zv);
      const g = new THREE.BoxGeometry(w, L, d); g.translate(0, L / 2, 0);
      g.applyMatrix4(new THREE.Matrix4().makeBasis(xv, yv, zv).setPosition(a));
      b.add(g, col, opt);
    }

    function gPin(b, p, n, r, len, col, seg = 10, opt = {}) {
      const h = n.clone().normalize().multiplyScalar(len / 2);
      gRod(b, p.clone().sub(h), p.clone().add(h), r, r, col, seg, opt);
    }

    function gHose(b, pts, r, col = GEAR_C.hose) {
      const cv = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
      b.add(new THREE.TubeGeometry(cv, pts.length * 7, r, 5, false), col, { noEdge: true });
    }

    function gearWheel(c, W, rb, o, opt) {
      opt.spin.o = o;
      return opt.brake ? new THREE.Vector3(c.x, c.y - 0.95 * rb, c.z - o * 1.14 * W) : null;
    }
