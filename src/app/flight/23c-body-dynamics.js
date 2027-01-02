    const BD = { p: 0, pv: 0, r: 0, rv: 0, h: 0, hv: 0, v: null, psi: 0, a: 0, al: 0, s: 0, px: null, pz: 0, on: false, legs: null };
    const _cl = (v, m) => Math.max(-m, Math.min(m, v)), _gs = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.2832 * Math.random());

    function attRate(o, x, kv, xT, rMax, aMax, k, dt) { const v = o[kv] ?? 0, vT = _cl((xT - x) * k, rMax); o[kv] = v + _cl(vT - v, aMax * dt); return x + o[kv] * dt; }

    function gustStep(dtR) {
      const ph = FLT.phase, G = GU, t = FLT.t; G.t += dtR;
      const patch = win(Math.sin(G.t * 0.13 + 0.6), 0.45, 0.95);
      const I = ph === 'climb' ? win(t, 0.3, 3) : ph === 'sky' ? 0.35 + 0.95 * patch : ph === 'desc' ? 0.6 : ph === 'appr' ? (F.stage ? 0.4 * Math.min(1, F.hm / 5) : 1) : 0;
      G.I = (G.I ?? 0) + (I - (G.I ?? 0)) * (1 - Math.exp(-dtR / (FLT.air ? 0.8 : 0.25))); G.patch = patch;
      if (!G.m) G.m = { r: [0, 0, 0], y: [0, 0, 0], p: [0, 0, 0], z: [0, 0, 0] };
      const n = Math.max(1, Math.ceil(dtR / 0.01)), h = dtR / n, md = (m, w, z, tc, extra) => { m[2] += -m[2] * h / tc + Math.sqrt(2 * h / tc) * _gs(); m[1] += (w * w * (1.5 * m[2] - m[0]) - 2 * z * w * m[1] + extra) * h; m[0] += m[1] * h; };
      for (let i = 0; i < n; i++) { const M = G.m; md(M.r, 1.25, 0.6, 0.7, 0); md(M.y, 1.15, 0.16, 0.9, -0.55 * M.r[1]); md(M.p, 2.1, 0.55, 0.5, 0); md(M.z, 1.5, 0.5, 0.6, 0); }
      G.phi = G.m.r[0] * G.I; G.psi = G.m.y[0] * 0.8 * G.I; G.th = G.m.p[0] * G.I; G.z = G.m.z[0] * G.I;
    }
    const gustKick = (p, r = 0) => { if (GU.m) { GU.m.p[1] += p; GU.m.r[1] += r; } };

    function legOleo(fn) {
      for (const R of plane.userData.gear || []) {
        const grp = R.kind === 'nose' ? R.g.steer : R.g.truck; if (!grp) continue; if (grp.userData.oleo0 === undefined) grp.userData.oleo0 = grp.position.y;
        grp.position.y = grp.userData.oleo0 + Math.max(0, fn(R.pin.T.x, R.pin.T.z, R.kind === 'nose'));
      }
    }
    function bodyReset() { Object.assign(BD, { p: 0, pv: 0, r: 0, rv: 0, h: 0, hv: 0, v: null, a: 0, al: 0, px: null, on: false }); legOleo(() => 0); }

    function bodyStep(dtR) {
      const ph = FLT.phase, B = BD, dt = dtR * FLT.rate; if (dtR <= 0) return;
      if (B.on && B.ap && plane.position.y === B.ap[3] && plane.rotation.x === B.ap[4] && plane.rotation.z === B.ap[5]) { plane.position.y -= B.ap[0]; plane.rotation.x -= B.ap[1]; plane.rotation.z -= B.ap[2]; }
      const y0 = plane.position.y, x0 = plane.rotation.x, z0 = plane.rotation.z;
      if (FLT.air || FLT.set === 'sky') {
        B.v = null; if (!B.on) return; const e = Math.exp(-dtR / 0.15); B.p = 0; B.r *= e; B.h *= e; B.pv = B.rv = B.hv = 0;
        if (FLT.set === 'sky' || Math.abs(B.r) + Math.abs(B.h) < 1e-5) { B.r = B.h = 0; B.on = false; legOleo(() => 0); return; }
        let top = -1e9; for (const [, z] of B.legs) top = Math.max(top, -B.r * z);
        plane.rotation.x += B.r; plane.position.y += (B.h - top) * 1.1; legOleo((x, z, q) => q ? 0 : top + B.r * z - B.h); return;
      }
      const fast = ph === 'roll' || ph === 'rollout', th = fast ? F.th || 0 : 0; let v;
      if (fast) v = F.V; else if (ph === 'arr') v = F.stage ? 0 : F.v; else if (ph) v = F.v || 0;
      else { const c = Math.cos(plane.rotation.y), s = Math.sin(plane.rotation.y), dx = plane.position.x - (B.px ?? plane.position.x), dz = plane.position.z - B.pz; v = Math.hypot(dx, dz) > 3 ? 0 : (dx * c - dz * s) / WSC / dt; }
      B.px = plane.position.x; B.pz = plane.position.z;
      if (B.v === null) { B.v = v; B.psi = plane.rotation.y; }
      const dpsi = Math.atan2(Math.sin(plane.rotation.y - B.psi), Math.cos(plane.rotation.y - B.psi)), e = Math.min(1, dtR / 0.05);
      B.a += (_cl((v - B.v) / dt, 3.2) - B.a) * e; B.al += (_cl(v * dpsi / dt, 1.6) - B.al) * e; B.v = v; B.psi = plane.rotation.y;
      const w0 = 1 - win(th / D2R, 0, 1.2);
      const pT = _cl((fast ? 0.13 : 0.34) * B.a, 0.55) * D2R * w0, rT = _cl(0.85 * B.al, 1) * D2R;

      const s1 = B.s + Math.abs(v) * dt, hit = (o) => Math.floor((s1 + o) / 7.5) !== Math.floor((B.s + o) / 7.5), k = Math.abs(v) < 0.4 ? 0 : (Math.abs(v) > 15 ? 0.4 : Math.min(1, 0.35 + Math.abs(v) / 9)) / Math.sqrt(Math.max(1, FLT.rate));
      if (k && hit(0)) B.pv += 0.55 * k * D2R * w0 * (fast ? Math.sign(Math.random() - 0.5) : 1);
      if (k && hit(2.3)) { B.hv -= 0.045 * k; B.pv -= 0.35 * k * D2R * w0; B.rv += (Math.random() - 0.5) * 0.9 * k * D2R; FLEX.v -= 0.10 * k; FLEX.mv -= 0.25 * k; } B.s = s1 % 7500;
      const T = dtR * Math.min(1.5, Math.max(1, FLT.rate)), n = Math.max(1, Math.ceil(T / 0.008)), h = T / n, sp = (x, xv, xT, f, z) => { const w = 6.2832 * f; B[xv] += (w * w * (xT - B[x]) - 2 * z * w * B[xv]) * h; B[x] += B[xv] * h; };
      for (let i = 0; i < n; i++) { sp('p', 'pv', pT, 0.72, 0.2); sp('r', 'rv', rT, 0.62, 0.22); sp('h', 'hv', 0, 1.6, 0.42); if (B.h > 0) { B.h = 0; if (B.hv > 0) B.hv = 0; } }
      if (!v && Math.abs(B.p) + Math.abs(B.r) + Math.abs(B.h) + Math.abs(B.pv) + Math.abs(B.rv) + Math.abs(B.hv) < 2e-5) { if (B.on) { B.on = false; if (!fast) { plane.rotation.x = plane.rotation.z = 0; plane.position.y = home.pos.y; } legOleo(() => 0); } return; }
      B.on = true; if (!B.legs) B.legs = (plane.userData.gear || []).map(R => [R.pin.T.x, R.pin.T.z, R.kind === 'nose']);
      const tilt = fast ? Math.min(1, Math.abs(F.ro || 0) / 0.02) : 0, p = B.p * w0, r = B.r * (1 - tilt), H = B.h * (1 - 0.6 * tilt), lift = (x, z) => p * x - r * z;
      let top = -1e9; for (const [x, z, q] of B.legs) top = Math.max(top, lift(x, z));
      if (fast) { plane.rotation.z += p; plane.rotation.x += r; plane.position.y += (H - top) * 1.1; } else { plane.rotation.z = p; plane.rotation.x = r; plane.position.y = home.pos.y + (H - top) * 1.1; }
      B.ap = fast ? [plane.position.y - y0, plane.rotation.x - x0, plane.rotation.z - z0, plane.position.y, plane.rotation.x, plane.rotation.z] : [0, 0, 0].concat([plane.position.y, plane.rotation.x, plane.rotation.z]);
      if (!fast) { B.ap[0] = plane.position.y - home.pos.y; B.ap[1] = r; B.ap[2] = p; }
      const side = F.ro || 0; legOleo((x, z, q) => q && w0 < 1 ? 0 : (top - lift(x, z) - H) * (fast && side * z > 0 ? 1 - tilt : 1));
    }
