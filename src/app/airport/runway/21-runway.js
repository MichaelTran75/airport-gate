    const RWY = {
      x0: -122, x1: 1250, th: -101, hw: 15,
      twz: 95, tww: 12.5, cx: -113, hold: 54,
      td: -101 + 200,
      set: null,
    };

    RWY.taxiRoute = [[-172, RWY.twz], [RWY.cx, RWY.twz], [RWY.cx, 0], [RWY.cx + 60, 0]];
    RWY.taxiR = [18, 18];
    RWY.retRoute = [[600, 0], [840, 0], [840 + 95 / Math.tan(Math.PI / 6), RWY.twz], [1250, RWY.twz]];
    RWY.retR = [137, 50];

    function fPath(pts, R, step = 0.3) {
      const out = [], V = (a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz); return [dx / l, dz / l, l]; };
      let cur = pts[0];
      const line = (a, b) => { const [ux, uz, l] = V(a, b), n = Math.max(1, Math.ceil(l / step)); for (let i = (out.length ? 1 : 0); i <= n; i++) out.push([a[0] + ux * l * i / n, a[1] + uz * l * i / n]); };
      for (let i = 1; i < pts.length - 1; i++) {
        const [ax, az] = V(pts[i - 1], pts[i]), [bx, bz] = V(pts[i], pts[i + 1]);
        const turn = Math.atan2(ax * bz - az * bx, ax * bx + az * bz), r = R[i - 1], tl = r * Math.tan(Math.abs(turn) / 2);
        const p0 = [pts[i][0] - ax * tl, pts[i][1] - az * tl];
        line(cur, p0);
        const sg = Math.sign(turn), cx = p0[0] - az * r * sg, cz = p0[1] + ax * r * sg;
        const a0 = Math.atan2(p0[1] - cz, p0[0] - cx), n = Math.max(2, Math.ceil(r * Math.abs(turn) / step));
        for (let k = 1; k <= n; k++) { const a = a0 + turn * k / n; out.push([cx + r * Math.cos(a), cz + r * Math.sin(a)]); }
        cur = out[out.length - 1];
      }
      line(cur, pts[pts.length - 1]);
      return fPathOf(out);
    }

    function fPathOf(out) {
      const cum = [0]; for (let i = 1; i < out.length; i++) cum.push(cum[i - 1] + Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1]));
      const ang = [];
      for (let i = 0; i < out.length; i++) {
        const a = out[Math.max(0, i - 1)], b = out[Math.min(out.length - 1, i + 1)];
        let g = Math.atan2(b[1] - a[1], b[0] - a[0]); if (i) g -= Math.round((g - ang[i - 1]) / (2 * Math.PI)) * 2 * Math.PI;
        ang.push(g);
      }
      return { pts: out, cum, ang, len: cum[cum.length - 1] };
    }

    function offPath(P, s0, s1, d) {
      const pts = [], o = {}, n = Math.max(2, Math.ceil((s1 - s0) / 0.3));
      for (let i = 0; i <= n; i++) { const s = s0 + (s1 - s0) * i / n, e = d(s); fSample(P, s, o); pts.push([o.x - o.tz * e, o.z + o.tx * e]); }
      return fPathOf(pts);
    }
    const sNear = (P, x, z) => { let b = 0, bd = 1e9; P.pts.forEach((p, i) => { const d = Math.hypot(p[0] - x, p[1] - z); if (d < bd) { bd = d; b = i; } }); return P.cum[b]; };

    function fSample(P, s, o = {}) {
      s = Math.max(0, Math.min(P.len, s));
      let lo = 0, hi = P.cum.length - 1;
      while (lo < hi - 1) { const m = (lo + hi) >> 1; if (P.cum[m] <= s) lo = m; else hi = m; }
      const a = P.pts[lo], b = P.pts[hi], L = (P.cum[hi] - P.cum[lo]) || 1, u = (s - P.cum[lo]) / L;
      o.x = a[0] + (b[0] - a[0]) * u; o.z = a[1] + (b[1] - a[1]) * u;
      const g = P.ang[lo] + (P.ang[hi] - P.ang[lo]) * u; o.tx = Math.cos(g); o.tz = Math.sin(g);
      const i0 = Math.max(0, lo - 4), i1 = Math.min(P.pts.length - 1, hi + 4);
      o.k = Math.abs(P.ang[i1] - P.ang[i0]) / ((P.cum[i1] - P.cum[i0]) || 1);
      return o;
    }

    function ribbonGeo(P, w, y, s0 = 0, s1 = P.len) {
      const v = [], h = w / 2, o = {}, n = Math.max(2, Math.ceil((s1 - s0) / 0.8));
      let prev = null;
      for (let i = 0; i <= n; i++) {
        fSample(P, s0 + (s1 - s0) * i / n, o);
        const L = [o.x - o.tz * h, o.z + o.tx * h], Rr = [o.x + o.tz * h, o.z - o.tx * h];
        if (prev) {
          const [pl, pr] = prev;
          v.push(pl[0], y, pl[1], L[0], y, L[1], Rr[0], y, Rr[1], pl[0], y, pl[1], Rr[0], y, Rr[1], pr[0], y, pr[1]);
        }
        prev = [L, Rr];
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals();
      return g;
    }

    function buildRunway() {
      if (RWY.set) return RWY.set;
      const G = new THREE.Group(); G.visible = false;
      const { x0, x1, th, hw, twz, tww, cx, hold } = RWY;
      const RW_C = 0xC9C0AF, TW_C = 0xDDD5C4, LIGHT = 0xfff3cf, GREEN = 0x3fae62, RED = 0xd8473a, BLUE = 0x4a72c8;

      const SX0 = -292, SX1 = 1266, SZ0 = -58, SZ1 = 120, scx = (SX0 + SX1) / 2, scz = (SZ0 + SZ1) / 2;
      const base = Bag();
      base.P(SX1 - SX0, 4.106, SZ1 - SZ0, scx, -2.313, scz, 0x8a7355);
      base.P(SX1 - SX0 + 0.2, 0.5, SZ1 - SZ0 + 0.2, scx, -0.25, scz, 0xfbf9f1, { soft: true });
      G.add(base.build({ receive: true }));

      const pv = Bag();
      pv.P(x1 - x0, 0.12, hw * 2, (x0 + x1) / 2, 0.06, 0, RW_C, { soft: true });
      pv.P(SX1 - SX0 - 2, 0.118, tww, scx, 0.059, twz, TW_C, { soft: true });
      pv.P(tww, 0.118, twz - hw - tww / 2 + 0.5, cx, 0.059, (hw + twz - tww / 2) / 2, TW_C, { soft: true });
      const taxi = fPath(RWY.taxiRoute, RWY.taxiR), ret = fPath(RWY.retRoute, RWY.retR);
      RWY.taxiPath = taxi; RWY.retPath = ret;
      pv.add(ribbonGeo(taxi, tww + 4, 0.117), TW_C, { noEdge: true });
      pv.add(ribbonGeo(ret, tww, 0.117, 150), TW_C, { noEdge: true });
      G.add(pv.build({ cast: false, receive: true }));

      const pw = Bag(), Y = 0.122;
      const W = (w, d, x, z, c = WHITE) => pw.P(w, 0.002, d, x, Y, z, c, { noEdge: true });
      for (let i = 0; i < 8; i++) for (const s of [-1, 1]) W(15, 0.9, th + 1.5 + 7.5, s * (1.35 + i * 1.8));
      W(0.9, hw * 2 - 1, th, 0);
      for (let x = th + 40; x < x1 - 20; x += 25) W(15, 0.45, x + 7.5, 0);
      for (const s of [-1, 1]) W(x1 - x0 - 4, 0.45, (x0 + x1) / 2, s * (hw - 0.6));
      for (const [d, n] of [[75, 3], [150, 3], [225, 2], [300, 2], [375, 1], [450, 1]])
        for (let j = 0; j < n; j++) for (const s of [-1, 1]) W(11.25, 0.9, th + d + 5.6, s * (5 + j * 1.8));
      for (const s of [-1, 1]) W(30, 5, th + 200 + 15, s * 7.2);

      for (let k = 0; k < 3; k++) for (const s of [-1, 1]) pw.P(9, 0.002, 0.7, x0 + 4 + k * 6, Y, s * 3.4, PAINT, { noEdge: true, ry: -s * 0.9 });

      const LEAD = 0.225 + 0.45 + 0.175, sm = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
      const rx = RWY.retRoute[1][0], tl = RWY.retR[0] * Math.tan(Math.PI / 12), sT = sNear(ret, rx - tl, 0), sE = sNear(ret, rx + tl * Math.cos(Math.PI / 6), tl * Math.sin(Math.PI / 6));
      pw.add(ribbonGeo(taxi, 0.35, Y + 0.005, 0, sNear(taxi, th + 16, 0)), PAINT, { noEdge: true });
      pw.add(ribbonGeo(offPath(ret, 172, ret.len, s => LEAD * (1 - sm((s - sT) / (sE - sT)))), 0.35, Y + 0.005), PAINT, { noEdge: true });
      W(SX1 - SX0 - 4, 0.35, scx, twz, PAINT);
      for (const dz of [0.9, 1.6]) W(tww, 0.25, cx, hold + dz, PAINT);
      for (const dz of [-0.4, -1.1]) for (let k = -2; k <= 2; k++) W(1.6, 0.25, cx + k * 2.5, hold + dz, PAINT);
      for (const s of [-1, 1]) W(0.25, twz - hw - tww, cx + s * (tww / 2 - 0.3), (hw + twz - tww / 2) / 2, PAINT);
      G.add(pw.build({ cast: false, receive: true }));

      const num = paintText('09', th + 30, 0, 6, [1, 0], { color: WHITE, y: Y + 0.001 }); G.add(num);
      const twy = paintText('A', cx - 4.5, twz + 4.5, 2.4, [0, -1], { y: Y + 0.001 }); G.add(twy);

      runwayDetail(G, { x0, x1, th, hw, twz, tww, cx, hold, taxi, ret, SX0, SX1, LIGHT, GREEN, RED, BLUE });
      scene.add(G); RWY.set = G; return G;
    }
