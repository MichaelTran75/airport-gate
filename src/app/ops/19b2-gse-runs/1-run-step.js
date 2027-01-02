    const GSE = { on: false, mode: '', t: 0, runs: [], TR: null }, GV = 4, GLAT = 0.75, GX_ = { lane: DP.LANE, out: DP.OUT, in: 41.6, side: DP.XB[5], mid: 17.2, far: 30, west: 9.5 };
    const GBODY = new Map([[fuel, { f: 3.75, b: 3.65, w: 0.76, ax: 2.63 * WSC, bay: 0, pr: 3 }], [refuelVehicle, { f: 1.75, b: 1.95, w: 0.76, ax: -2.3 * WSC, bay: 1, pr: 2 }], [belt, { f: 2.35, b: 3.8, w: 0.8, ax: 0, bay: 4, pr: 4 }],
      [gp, { f: 2.7, b: 0.75, w: 0.5, ax: 0, bay: 2, pr: 5 }], [pushTug, { f: 3.4, b: 0.8, w: 1.08, ax: 0.2 * WSC, bay: 5, pr: 8 }]]);

    const bayZ = (o) => DP.Z1 - 1.0 - GBODY.get(o).f, BAY = (o) => ({ x: DP.XB[GBODY.get(o).bay], z: bayZ(o), ry: (o === belt || o === gp ? Math.PI / 2 : -Math.PI / 2) });
    const TUG0 = { x: DP.XB[5], z: DP.Z1 - 1 - GBODY.get(pushTug).b, ry: Math.PI / 2 }, bayPt = (o) => { const B = BAY(o), s = o === belt || o === gp ? -1 : 1; return [B.x, B.z + s * GBODY.get(o).ax]; };

    const TRL = { g: fuel.userData.trailer, kp: 2.95 * WSC, L: (2.95 + 3.565) * WSC, x: null, z: 0 };
    function trailerSet(a = 0) { TRL.g.rotation.y = a; fuel.userData.coil(a); const y = fuel.rotation.y, kx = fuel.position.x + Math.cos(y) * TRL.kp, kz = fuel.position.z - Math.sin(y) * TRL.kp; TRL.x = kx - Math.cos(y + a) * TRL.L; TRL.z = kz + Math.sin(y + a) * TRL.L; }
    function trailerFollow(k = 1) {
      if (TRL.x === null) trailerSet(); const y = fuel.rotation.y, kx = fuel.position.x + Math.cos(y) * TRL.kp, kz = fuel.position.z - Math.sin(y) * TRL.kp, dx = kx - TRL.x, dz = kz - TRL.z, l = Math.hypot(dx, dz) || 1;
      TRL.x = kx - dx / l * TRL.L; TRL.z = kz - dz / l * TRL.L; const a = Math.atan2(-dz, dx) - y; TRL.g.rotation.y = Math.atan2(Math.sin(a), Math.cos(a)) * k; fuel.userData.coil(TRL.g.rotation.y);
    }

    const _gr = {}, _gq2 = {};

    const pathOf = (pts, R) => { pts = pts.slice(); R = typeof R === 'number' ? new Array(Math.max(0, pts.length - 2)).fill(R) : R.slice(); for (let i = pts.length - 2; i > 0; i--) { const [a, b, c] = [pts[i - 1], pts[i], pts[i + 1]], t = Math.atan2((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]), (b[0] - a[0]) * (c[0] - b[0]) + (b[1] - a[1]) * (c[1] - b[1])); if (Math.abs(t) < 0.02) { pts.splice(i, 1); R.splice(i - 1, 1); } } return fPath(pts, R); };
    const leg = (pts, R, sgn = 1, o = {}) => { const P = Array.isArray(pts) ? pathOf(pts, R) : pts; return Object.assign({ P, sgn, stop: P.len, holds: [], slow: [] }, o); };
    function gseRun(o, legs, o2 = {}) { const b = GBODY.get(o) || o2.body, r = Object.assign({ o, b, legs, i: 0, s: 0, v: 0, t0: 0, pr: b.pr, done: false, wait: 0 }, o2); for (const L of legs) gateDoors(r, L); GSE.runs.push(r); return r; }

    function gateDoors(r, L) {
      const bay = r.b.bay, x = DP.XB[bay]; L.doors = []; if (bay === undefined) return;
      for (const [side, z] of [[0, DP.Z0], [1, DP.Z1]]) for (let i = 1; i < L.P.pts.length; i++) { const p = L.P.pts[i - 1], q = L.P.pts[i]; if ((p[1] - z) * (q[1] - z) <= 0 && p[1] !== q[1] && Math.abs(p[0] - x) < 1 && L.P.cum[i] < L.stop + 0.5) { L.doors.push({ side, s: L.P.cum[i], bay }); break; } }
    }
    const gseOf = (o) => GSE.runs.find((r) => r.o === o), gseDone = (o) => { const r = gseOf(o); return !r || r.done; };
    function runExt(r) { const L = r.legs[r.i], rev = L.sgn !== (r.b.s0 ?? (r.o === belt || r.o === gp ? -1 : 1)); return rev ? [r.b.b, r.b.f] : [r.b.f, r.b.b]; }

    function gseDiscs(o) {
      const D = []; if (GSE.TR && o === GSE.TR.o) { trainPose.forEach((p, i) => { D.push([p.x, p.z, i ? 0.5 : 0.45]); D.push([p.x + Math.cos(p.ang) * (i ? 0.6 : 0.5), p.z - Math.sin(p.ang) * (i ? 0.6 : 0.5), 0.4]); }); return D; }
      const b = GBODY.get(o), y = o.rotation.y, c = Math.cos(y), s = -Math.sin(y), S = o === belt || o === gp ? -1 : 1, put = (u) => D.push([o.position.x + c * u, o.position.z + s * u, b.w]);
      if (o === gp) { for (const u of [-0.55, 0.1, 0.8]) put(u * S); const g = gpTug, a = g.rotation.y; for (const u of [-0.2, 0.3]) D.push([g.position.x + Math.cos(a) * u, g.position.z - Math.sin(a) * u, 0.42]); return D; }
      if (o === fuel) { for (const u of [0.7, 1.8, 3.0]) put(u); const a = y + TRL.g.rotation.y, kx = o.position.x + c * TRL.kp, kz = o.position.z + s * TRL.kp; for (const u of [0.9, 2.0, 3.1, 4.3]) D.push([kx - Math.cos(a) * u, kz + Math.sin(a) * u, 0.76]); return D; }
      for (let u = -b.b + b.w * 0.8; u < b.f; u += b.w * 1.1) put(u * S); return D;
    }
    function runCorr(r, ahead, step = 0.6) { const L = r.legs[r.i], [f] = runExt(r), A = []; for (let d = 0; d <= ahead; d += step) { const s = r.s + f + d; if (s > L.stop + f) break; const q = fSample(L.P, s, _gq2); A.push([q.x, q.z, d]); } return A; }
    function runStep(r, dt) {
      if (r.done) { runDoors(r); return; } const L = r.legs[r.i], P = L.P; if (GSE.t < r.t0 || (r.ready && !r.ready())) { runDoors(r); return; }
      const [f, bk] = runExt(r); let vT = r.vm || GV; const lim = (s, v) => { const d = s - r.s; if (d > -0.02) vT = Math.min(vT, Math.sqrt(v * v + 2 * 1.0 * Math.max(0, d) * 0.92)); };
      for (const [a, b, v] of L.slow) { if (r.s < b && r.s >= a) vT = Math.min(vT, v); else if (r.s < a) lim(a, v); }
      for (let d = 0; d <= 9; d += 0.75) { if (r.s + d > L.stop) break; const k = fSample(P, r.s + d, _gr).k; if (k > 0.02) vT = Math.min(vT, Math.sqrt((r.glat || GLAT) / k + 2 * 1.0 * d)); }
      for (const h of L.holds) if (!h.ok) { if (h.test(r, h, dt)) h.ok = true; else lim(h.s, 0); }
      for (const d of L.doors) if (r.s + f < d.s + 0.05 && DEPOT.k(d.bay, d.side) < 0.96) lim(d.s - f - 0.7, 0);
      lim(L.stop, 0);

      const brake = r.v * r.v / 2 + 1.3, C = runCorr(r, brake + 2.4); let gap = 1e9;
      for (const q of GSE.runs) { if (q === r || !q.o.visible) continue; const D = gseDiscs(q.o); for (const [x, z, d] of C) { if (d >= gap) break; for (const e of D) if (Math.hypot(e[0] - x, e[1] - z) < e[2] + r.b.w + 0.22) { gap = d; break; } }
        if (!q.done && q.pr > r.pr && GSE.t >= q.t0 && q.v > 0.05 && C.length) { const E = runCorr(q, q.v * 3.2 + 1.5, 0.7), me = gseDiscs(r.o); let inside = false; for (const e of E) for (const m of me) if (Math.hypot(e[0] - m[0], e[1] - m[1]) < m[2] + q.b.w + 0.1) inside = true;
          if (!inside) for (const [x, z, d] of C) { if (d >= gap) break; for (const e of E) if (Math.hypot(e[0] - x, e[1] - z) < q.b.w + r.b.w + 0.3) { gap = d; break; } } } }
      if (gap < 1e8) vT = Math.min(vT, Math.sqrt(2 * 1.0 * Math.max(0, gap - 0.9))); r.gap = gap; r.wait = vT < 0.02 ? r.wait + dt : 0;
      r.v += Math.max(-1.25 * dt, Math.min(0.5 * dt, vT - r.v)); if (r.v < 1e-3 && vT < 1e-3) r.v = 0; r.s = Math.min(L.stop, r.s + Math.max(0, r.v) * dt);
      if (L.stop - r.s < 0.004) { r.s = L.stop; r.v = 0; if (r.i < r.legs.length - 1) { r.pause = (r.pause || 0) + dt; if (r.pause > (L.rest ?? 0.8)) { r.i++; r.s = r.legs[r.i].s0 || 0; r.pause = 0; } } else r.done = true; }
      if (r.put) r.put(r, dt); else runPose(r); if (r.done && r.end) r.end(r); runDoors(r);
    }
    function runPose(r) {
      const L = r.legs[r.i], q = fSample(L.P, r.s, _gr), y = Math.atan2(-q.tz, q.tx) + (L.sgn < 0 ? Math.PI : 0), ax = r.b.ax; r.o.position.set(q.x - Math.cos(y) * ax, VY, q.z + Math.sin(y) * ax); r.o.rotation.y = y;
      if (r.o === fuel) trailerFollow(L.ease ? win(L.stop - r.s, 0, L.ease) : 1);
    }
    function runDoors(r) {
      const L = r.legs[r.i], [f, bk] = runExt(r); if (r.b.bay === undefined) return;
      for (const d of L.doors) { const a = d.s - f, b = d.s + bk + 0.4, on = r.s > a - 9 && r.s < b && GSE.t >= r.t0 - 2.5; if (on || r.s >= b) DEPOT.want(d.bay, d.side, on || (d.side === 1 && r.s >= b && L.away !== true && r.done)); }
      if (r.done && L.into) { DEPOT.want(r.b.bay, 1, true); DEPOT.want(r.b.bay, 0, false); }
    }

    function bayPut(o) { const B = o === pushTug ? TUG0 : BAY(o); o.position.set(B.x, VY, B.z); o.rotation.set(0, B.ry, 0); o.visible = true; if (o === fuel) trailerSet(); }
    const bayDoors = (i, on, now) => { (now ? DEPOT.set : DEPOT.want)(i, 1, on ? 1 : 0); (now ? DEPOT.set : DEPOT.want)(i, 0, 0); };
