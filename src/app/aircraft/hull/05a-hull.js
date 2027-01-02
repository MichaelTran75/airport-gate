    yield* (function* makePlane() {
      const pb = Bag();
      const eb = Bag();

      let lgb = Bag(); const GEAR_RIG = [];
      const gearRig = (kind, u, axis) => { const r = { kind, u, axis, part: {}, pin: {}, wheels: [] }; GEAR_RIG.push(r); gearPart(r, 'strut'); return r; };
      const gearPart = (r, name) => { lgb = r.part[name] || (r.part[name] = Bag()); };

      const wheelPart = (r, c) => { const name = 'w' + r.wheels.length; r.wheels.push({ name, c: c.clone() }); return (r.part[name] = Bag()); };

      const GEAR_LIFT = { body: 0.85, nose: 1.0 };

      const GEAR_CFG_P = plane.userData.gearCfg = {
        wing: { swing: 1.563, tilt: 0.24, lead: 0.6, beam: [-0.08, 0.883, 2.57, 0], dip: [0.26, 0.21], hang: [0.285, 0.996, 2.57, -0.052], dipW: [0.16, 0.276], side: -1 },
        body: { swing: 1.55, tilt: 0.14, yaw: 0.33, side: 1 }, nose: { swing: 1.7, side: -1 } };

      const SLOT = [0.4, 1.46, 2.787, 4.79];

      const BEAM = GEAR_CFG_P.wing.arm = { root: [2.2, -0.55, 4.0], front: 0.47, up: 0.045, tie: 0.09, tube: 0.85, lip: [1.46, -0.66] }, CHAN = { z0: -0.38, c: 4.845, m: -0.358, w: 0.175, h: 0.36 };
      const seg = 2 * Math.PI / 120;

      const patchGeo = (P, t) => {
        const ni = P.length, nj = P[0].length, V = [], q = (a, b, c, d) => V.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z, a.x, a.y, a.z, c.x, c.y, c.z, d.x, d.y, d.z), Q = t ? P.map(r => r.map(v => v.clone().add(t))) : null;
        for (let i = 0; i < ni - 1; i++) for (let j = 0; j < nj - 1; j++) { q(P[i][j], P[i + 1][j], P[i + 1][j + 1], P[i][j + 1]); if (Q) q(Q[i][j], Q[i][j + 1], Q[i + 1][j + 1], Q[i + 1][j]); }
        if (Q) { for (let i = 0; i < ni - 1; i++) for (const j of [0, nj - 1]) j ? q(P[i][j], P[i + 1][j], Q[i + 1][j], Q[i][j]) : q(P[i][j], Q[i][j], Q[i + 1][j], P[i + 1][j]); for (let j = 0; j < nj - 1; j++) for (const i of [0, ni - 1]) i ? q(P[i][j], P[i][j + 1], Q[i][j + 1], Q[i][j]) : q(P[i][j], Q[i][j], Q[i][j + 1], P[i][j + 1]); }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); g.computeVertexNormals(); return g;
      };
      const DOOR_IN = 0xb3a488;

      const gearDoor = (r, o) => {
        const { x0, x1, h, e, s, low } = o, grid = (a, b, n, brk = []) => [...Array(n + 1).keys()].map(i => a + (b - a) * i / n).concat(brk.filter(q => q > Math.min(a, b) + 0.004 && q < Math.max(a, b) - 0.004)).sort((p, q) => (p - q) * Math.sign(b - a)).filter((v, i, A) => !i || Math.abs(v - A[i - 1]) > 0.004),
          LFT = 0.0055, TH = 0.004, y0 = low(x0, h), y1 = low(x1, h), al = Math.atan2(y1 - y0, x1 - x0), H = new THREE.Vector3(x0, y0, s * h);
        const LS = grid(h, e, o.nl || 5, o.ls), at = (lift, m = 0) => { const P = grid(x0 + m, x1 - m, Math.max(3, Math.round((x1 - x0) / 0.2)), o.xs).map(x => LS.map(l => new THREE.Vector3(x, low(x, l) - lift, s * l))); return s * (e - h) < 0 ? P.reverse() : P; };
        const b = Bag(), put = (g, c, q) => { g.translate(-H.x, -H.y, -H.z); g.rotateZ(-al); b.add(g, c, q); };
        put(patchGeo(at(LFT + TH), new THREE.Vector3(0, TH, 0)), WHITE, { thresh: 30 }); put(patchGeo(at(LFT - 0.008, 0.02).reverse()), DOOR_IN, { thresh: 40, soft: true }); for (const [g, c] of o.add || []) put(g, c, { thresh: 30 });
        r.doors.push({ bag: b, H, al, open: -s * Math.sign(h - e) * o.open, stay: !!o.stay, id: o.id });
      };

      const ss = (a, b, t) => { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t * t * (3 - 2 * t); };

      const monoTab = (tab) => {
        const n = tab.length, X = tab.map(p => p[0]), Y = tab.map(p => p[1]), d = [], m = [];
        for (let i = 0; i < n - 1; i++) d.push((Y[i + 1] - Y[i]) / (X[i + 1] - X[i]));
        m.push(d[0]);
        for (let i = 1; i < n - 1; i++) m.push(d[i - 1] * d[i] <= 0 ? 0 : 3 * (X[i + 1] - X[i - 1]) / ((2 * X[i + 1] - X[i] - X[i - 1]) / d[i - 1] + (X[i + 1] + X[i] - 2 * X[i - 1]) / d[i]));
        m.push(d[n - 2]);
        return (x) => {
          if (x <= X[0]) return Y[0];
          if (x >= X[n - 1]) return Y[n - 1];
          let i = 0; while (x > X[i + 1]) i++;
          const h = X[i + 1] - X[i], t = (x - X[i]) / h, t2 = t * t, t3 = t2 * t;
          return (2 * t3 - 3 * t2 + 1) * Y[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * Y[i + 1] + (t3 - t2) * h * m[i + 1];
        };
      };

      const FUS_M = [
        [-37.5, 0.463, 4.715, 2.660], [-37.0, 0.565, 4.876, 2.399], [-36.5, 0.651, 4.900, 2.253], [-36.0, 0.733, 4.885, 2.144],
        [-35.0, 0.896, 4.856, 1.926], [-34.0, 1.059, 4.827, 1.708], [-33.0, 1.223, 4.798, 1.490], [-32.0, 1.386, 4.769, 1.272],
        [-31.0, 1.550, 4.740, 1.054], [-30.0, 1.721, 4.716, 0.838], [-29.0, 1.925, 4.713, 0.632], [-28.0, 2.128, 4.710, 0.427],
        [-27.0, 2.316, 4.708, 0.219], [-26.0, 2.451, 4.708, 0.007], [-25.0, 2.587, 4.708, -0.205], [-24.0, 2.723, 4.708, -0.417],
        [-23.0, 2.859, 4.708, -0.630], [-22.0, 2.969, 4.708, -0.836], [-21.0, 3.032, 4.708, -1.031], [-20.0, 3.095, 4.708, -1.227],
        [-19.0, 3.158, 4.708, -1.422], [-18.0, 3.202, 4.708, -1.594], [-17.0, 3.211, 4.708, -1.723], [-16.0, 3.219, 4.708, -1.852],
        [-15.0, 3.225, 4.708, -1.957], [-14.0, 3.225, 4.708, -2.006], [-13.0, 3.225, 4.708, -2.055], [-12.0, 3.224, 4.708, -2.084],
        [-6.0, 3.21, 4.708, -2.084], [0.0, 3.20, 4.708, -2.084], [1.5, 3.20, 4.71, -2.084], [3.0, 3.20, 4.87, -2.084],
        [4.5, 3.20, 5.07, -2.084], [6.0, 3.20, 5.24, -2.084], [7.5, 3.20, 5.41, -2.084], [9.0, 3.20, 5.53, -2.084],
        [10.5, 3.21, 5.63, -2.084], [12.0, 3.21, 5.69, -2.084], [13.5, 3.21, 5.75, -2.084], [16.5, 3.22, 5.75, -2.084],
        [20.0, 3.225, 5.747, -2.084], [20.75, 3.209, 5.747, -2.070], [21.5, 3.181, 5.747, -2.045], [22.25, 3.154, 5.747, -2.021],
        [23.0, 3.126, 5.747, -1.996], [23.75, 3.098, 5.747, -1.971], [24.5, 3.046, 5.741, -1.929], [25.25, 2.985, 5.733, -1.881],
        [26.0, 2.924, 5.724, -1.833], [26.75, 2.863, 5.716, -1.784], [27.5, 2.800, 5.705, -1.733], [28.25, 2.695, 5.653, -1.627],
        [29.0, 2.590, 5.563, -1.521], [29.75, 2.475, 5.409, -1.404], [30.5, 2.334, 5.092, -1.240], [31.25, 2.193, 4.523, -1.076],
        [32.0, 2.007, 3.988, -0.908], [32.75, 1.815, 3.609, -0.651], [33.5, 1.584, 3.222, -0.355], [34.25, 1.323, 2.828, -0.028],
        [35.0, 0.959, 2.361, 0.379], [35.5, 0.671, 1.995, 0.694], [35.75, 0.392, 1.709, 0.947], [35.85, 0.188, 1.506, 1.137],
        [35.91, 0.0, 1.32, 1.32]];
      const Wm = monoTab(FUS_M.map(r => [r[0], r[1]])), Tm = monoTab(FUS_M.map(r => [r[0], r[2]])), Bm = monoTab(FUS_M.map(r => [r[0], r[3]]));
      const CM = 1.32;
      const zOf = (x) => (x - 0.606) / S747;
      const cM = (z) => z < -12 ? (Tm(z) + Bm(z)) / 2 : CM;
      const hM = (z) => cM(z) - Bm(z);
      const rOfX = (x) => S747 * Wm(zOf(x));
      const kyX = (x) => { const z = zOf(x), w = Wm(z); return w > 1e-4 ? hM(z) / w : 1; };
      const cOffX = (x) => S747 * (cM(zOf(x)) - CM);
      const humpX = (x) => { const z = zOf(x); return z < -12 ? 0 : Math.max(0, S747 * (Tm(z) - CM - hM(z))); };

      const lobe = (phi, x) => { const w = ss(14.7, 15.8, x); return ss(0.663, 1.082, phi) * (1 - w) + Math.sin(phi) ** 2 * w; };
      const droop = (x) => cOffX(x);
      const topY = (x) => cOffX(x) + kyX(x) * rOfX(x) + humpX(x);

      const hullDeform = (x, y, z) => {
        const cy = cOffX(x);
        let yy = cy + kyX(x) * y;
        if (y > 0) { const h = humpX(x); if (h > 0) yy += h * lobe(Math.atan2(y, Math.abs(z)), x); }
        return { y: yy, z, cy };
      };

      const Z_SEAM = 26.0;
      const zSt = new Set(FUS_M.map(r => r[0]).filter(z => z <= Z_SEAM));
      for (let z = -10; z <= 0; z += 2) zSt.add(z);
      for (let z = 1.5; z <= 13.5; z += 0.75) zSt.add(+z.toFixed(2));
      const prof = [...zSt].sort((a, b) => a - b).map(z => [S747 * Wm(z), gx(z)]);
      const fusGeo = new THREE.LatheGeometry(prof.map(([r, s]) => new THREE.Vector2(r, s)), 120);
      fusGeo.rotateZ(-Math.PI / 2);
      const NPT = prof.length, fPos = fusGeo.attributes.position;
      for (let i = 0; i < fPos.count; i++) { const d = hullDeform(fPos.getX(i), fPos.getY(i), fPos.getZ(i)); fPos.setY(i, d.y); fPos.setZ(i, d.z); }
      fusGeo.computeVertexNormals();
      const X_SEAM = gx(Z_SEAM), fus = edged(fusGeo, WHITE, { thresh: 2, soft: false, keep: (a, b) => a[0] < X_SEAM - 1e-4 || b[0] < X_SEAM - 1e-4 });
      fus.children[0].name = 'fusMer'; fus.position.y = FY; plane.add(fus);
