    (function terminal() {
      const X0 = 56.3, XW = 57.0, X1 = 86, Z0 = -44, Z1 = 38, ZM = (Z0 + Z1) / 2, LZ = Z1 - Z0;
      const H0 = 0.14, FB = 2.0, FL = 2.3;
      const RX0 = 51.2, RX1 = 88.6, RT = 0.42, ROV = 1.6;
      const yR = (x) => 7.7 + 2.9 * Math.sin(Math.PI * Math.pow(Math.min(1, Math.max(0, (x - RX0) / (RX1 - RX0))), 0.85));
      const yU = (x) => yR(x) - RT;
      const tb = Bag(), fb = Bag(), rf = Bag(), glG = [];
      const glass = (geo) => glG.push(stripUV(geo.index ? geo.toNonIndexed() : geo));
      const glassBox = (w, h, d, x, y, z) => glass(new THREE.BoxGeometry(w, h, d).translate(x, y, z));

      const sb = Bag(), pb = Bag(), STEEL = 0xb9c0c7;
      const ZG = Array.from({ length: 10 }, (_, k) => Z0 + k * LZ / 9), XB = 64, XC = 74;
      const sm = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
      const tD = (x) => 0.3 + 0.95 * sm((x - RX0) / (X0 + 1.5 - RX0)) * sm((RX1 - x) / (RX1 - (X1 - 1.5)));
      const yBC = (x) => yU(x) - tD(x);
      const NPAN = 23, xT = (i) => RX0 + 0.25 + (RX1 - RX0 - 0.5) * i / NPAN;
      const EB = 0.3;

      const kitAdd = (K, go, o = {}) => {
        const r = K.build(scene, Object.assign({ ro: go ? 1 : -1 }, o)), g = o.min ? r.children[0] : r; g.renderOrder = go;
        if (o.xr) for (const m of g.children) if (m.isMesh) { m.material = m.material.clone(); Object.assign(m.material, { transparent: true, opacity: 1, depthWrite: true }); }
        for (const m of g.children) if (m.isMesh && m.material.transparent) { m.material = m.material.clone(); m.material.forceSinglePass = true; }
        return r;
      };

      const nmF = (P) => { let n = [0, 0, 0]; for (let i = 0; i < P.length; i++) n = AP.add(n, AP.crs(AP.sub(P[i], P[0]), AP.sub(P[(i + 1) % P.length], P[0]))); return n; }, dot = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
      const faceF = (fan, P, col, h) => fan(dot(nmF(P), h) < 0 ? P.slice().reverse() : P, col);
      const faceQ = (quad, P, col, h) => dot(nmF(P), h) < 0 ? quad(P[3], P[2], P[1], P[0], col) : quad(P[0], P[1], P[2], P[3], col);
      const tKit = () => {
        const K = AP.Kit(), { quad, fan, tube } = K, mid = (P) => P.reduce((s, p) => AP.add(s, p, 1 / P.length), [0, 0, 0]);
        K.tube = (P, r, col, o) => {
          let e = 0; K.quad = (...q) => { const p = q.slice(0, 4), c = mid(p); let h = null, best = 1e9; for (let i = 0; i < P.length - 1; i++) { const d = AP.sub(P[i + 1], P[i]), t = Math.min(1, Math.max(0, dot(AP.sub(c, P[i]), d) / dot(d, d))), v = AP.sub(c, AP.mix(P[i], P[i + 1], t)), l = AP.len(v); if (l < best) { best = l; h = v; } } faceQ(quad, p, q[4], h); };
          K.fan = (R, c) => { const n = P.length; faceF(fan, R, c, e++ ? AP.sub(P[n - 1], P[n - 2]) : AP.sub(P[0], P[1])); }; tube(P, r, col, o); K.quad = quad; K.fan = fan;
        };
        return K;
      };

      const prism = (K, P, at, w0, w1, col, ink = 'f', cap = true) => {
        let A = P.map(p => at(p, w0)), B = P.map(p => at(p, w1)); const n = P.length, d = AP.sub(B[0], A[0]); if (dot(nmF(A), d) < 0) { A.reverse(); B.reverse(); }
        for (let i = 0; i < n; i++) K.quad(A[i], A[(i + 1) % n], B[(i + 1) % n], B[i], col);
        if (cap) { faceF(K.fan, A, col, AP.sub(A[0], B[0])); faceF(K.fan, B, col, d); }
        if (ink) { K.poly(A, ink, true); K.poly(B, ink, true); for (let i = 0; i < n; i++) K.line(A[i], B[i], ink); }
      };

      const bolt = (K, c, u, v, nr, r = 0.014, col = AP.COL.dsteel) => { const q = AP.add(c, nr, r * 0.7), P = []; for (let i = 0; i < 6; i++) { const t = i * Math.PI / 3; P.push(AP.add(AP.add(q, u, Math.cos(t) * r), v, Math.sin(t) * r)); } faceF(K.fan, P, col, nr); K.poly(P, 'r', true); };
