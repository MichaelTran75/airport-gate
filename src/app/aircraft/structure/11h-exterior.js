      (function exterior() {
        const C = SX.COL, { add, mix, nrm, crs, sub } = SX, { yOf, LEx, TEx, hT, PT, U_FS, U_RS } = WS, m = S747, K = SX.Kit(), LF = -0.016, TAU = Math.PI * 2;

        const rivets = (P, p = 0.085) => { let acc = 0; for (let i = 0; i < P.length - 1; i++) { const d = SX.len(sub(P[i + 1], P[i])) / m; for (; acc < d; acc += p) { const a = mix(P[i], P[i + 1], acc / d), b = mix(P[i], P[i + 1], Math.min(1, (acc + 0.022) / d)); K.line(a, b, 'r'); } acc -= d; } };
        const split = (P, ok) => { const R = []; let r = []; for (const q of P) { if (ok(q)) r.push(q.p); else { if (r.length > 1) R.push(r); r = []; } } if (r.length > 1) R.push(r); return R; };
        const free = (z, th, sd) => !cutout(z, th, sd, 0.06) || (z < zFS + 0.2 && z > WELL - 0.1 && yMof(skRaw(z, th)) > -1.6 && !DOORZ.some(d => Math.abs(z - d) < 0.64 && yMof(skRaw(z, th)) > 0.66));

        for (const sd of [1, -1]) for (const deg of [-62, -38, -17, 24, 47, 71]) { const th = deg * Math.PI / 180, Q = (o) => { const L = []; for (let z = -36.6; z <= 32.8; z += 0.5) { const p = skP(z, th + o, LF); L.push({ z, p: [p[0], p[1], sd * p[2]] }); } return split(L, q => free(q.z, th, sd)); };
          for (const r of Q(0)) K.poly(r, 's'); for (const o of [-0.011, 0.011]) for (const r of Q(o)) rivets(r); }
        for (const z of [26.45, 18.95, 11.35, 3.35, -8.45, -15.45, -21.95, -27.45, -33.95]) for (const [dz, riv] of [[0, 0], [-0.045, 1], [0.045, 1]]) { const L = []; for (let i = 0; i <= 120; i++) { const t = -Math.PI / 2 + i / 120 * TAU, c = Math.cos(t) < 0; L.push({ t: c ? Math.PI - t : t, sd: c ? -1 : 1, p: skP(z + dz, t, LF) }); } for (const r of split(L, q => free(z, q.t, q.sd))) riv ? rivets(r) : K.poly(r, 's'); }

        const plate = (z, y, sd, w, h, k = 'h', lat = 2, col) => { const P = []; for (let i = 0; i < 28; i++) { const t = i / 28 * TAU, c = Math.cos(t), s = Math.sin(t); P.push(skS(z + Math.sign(c) * Math.pow(Math.abs(c), 0.4) * w / 2, y + Math.sign(s) * Math.pow(Math.abs(s), 0.4) * h / 2, sd, LF)); } K.poly(P, k, true); if (col) K.fan(P, col); for (let i = 0; i < lat; i++) { const q = z + w * ((i + 0.5) / lat - 0.5); K.line(skS(q - 0.03, y - h * 0.38, sd, LF - 0.004), skS(q + 0.03, y - h * 0.38, sd, LF - 0.004), 'f'); } };
        const bplate = (z, l, w, d, k = 'h') => { const P = []; for (let i = 0; i < 28; i++) { const t = i / 28 * TAU, c = Math.cos(t), s = Math.sin(t), ll = l + Math.sign(s) * Math.pow(Math.abs(s), 0.4) * d / 2, zz = z + Math.sign(c) * Math.pow(Math.abs(c), 0.4) * w / 2; P.push(P3(zz, lowY(zz, Math.abs(ll)) - 0.018, ll)); } K.poly(P, k, true); return P; };
        plate(24.6, -0.95, 1, 0.55, 0.5); plate(31.9, 0.35, 1, 0.42, 0.34); plate(31.9, 0.35, -1, 0.42, 0.34); plate(-20.7, -0.2, 1, 0.5, 0.42); plate(-22.0, 0.05, 1, 0.6, 0.45); plate(-34.6, 3.9, 1, 0.75, 0.6, 'h', 3); plate(-35.4, 2.7, 1, 1.3, 0.85, 'h', 4); plate(-35.4, 2.7, -1, 1.3, 0.85, 'h', 4); plate(-29.5, 2.7, -1, 0.7, 0.55);
        for (const y of [-0.55, 0.15]) plate(-9.6, y, -1, 0.34, 0.34, 'h', 0);
        bplate(22.9, 0, 0.75, 0.6); bplate(26.2, 0, 0.6, 0.5); for (const l of [-0.45, 0.45]) { const P = bplate(-23.4, l, 0.62, 0.42); K.poly([P[7], P[21]], 'h'); }
        for (const s of [-1, 1]) for (const z of [31.2, 29.6, 28.0]) K.poly([P3(z - 0.7, lowY(z - 0.7, 0.02) - 0.02, 0), P3(z + 0.7, lowY(z + 0.7, 0.02) - 0.02, 0)], 's');

        for (const z of DOORZ) for (const sd of [-1, 1]) { if (sd > 0 && z < -24) continue; const o = LF - 0.085, ow = LF - 0.15; K.poly([skS(z - 0.2, 1.62, sd, o), skS(z + 0.2, 1.62, sd, o), skS(z + 0.2, 1.52, sd, o), skS(z - 0.2, 1.52, sd, o)], 'h', true); K.line(skS(z - 0.16, 1.57, sd, o), skS(z + 0.16, 1.57, sd, o), 'h'); const W = []; for (let i = 0; i < 16; i++) { const t = i / 16 * TAU; W.push(skS(z + Math.cos(t) * 0.1, 2.02 + Math.sin(t) * 0.14, sd, ow)); } K.fan(W, C.elec); K.poly(W, 'h', true); K.poly([skS(z - 0.44, 0.98, sd, o), skS(z + 0.44, 0.98, sd, o)], 's'); }
        for (const [z, y0, y1, h] of [[-13.0, -1.05, 0.28, 1.1], [-19.5, -0.8, 0.1, 0.4]]) { for (const y of [y0, y1]) K.line(skS(z - h, y, 1, LF - 0.085), skS(z + h, y, 1, LF - 0.085), 's'); for (let i = 0; i <= 5; i++) K.line(skS(z - h + 2 * h * i / 5, y0, 1, LF - 0.085), skS(z - h + 2 * h * i / 5, y0 - 0.08, 1, LF - 0.085), 'h'); }

        const blade = (z, th, h, c, col = C.air) => { const p = skP(z, th, -0.004), n = skN(z, th), u = [1, 0, 0], w = nrm(crs(n, u)), Q = (a, b, t) => add(add(add(p, u, a * m), n, b * m), w, t * m), b0 = [Q(c / 2, 0, 0), Q(0, 0, 0.035), Q(-c / 2, 0, 0), Q(0, 0, -0.035)], t0 = [Q(c * 0.05, h, 0), Q(-c * 0.22, h, 0.015), Q(-c * 0.5, h, 0), Q(-c * 0.22, h, -0.015)]; for (let i = 0; i < 4; i++) K.quad(b0[i], b0[(i + 1) % 4], t0[(i + 1) % 4], t0[i], col); K.fan(t0, col); K.poly(b0, 'h', true); K.poly(t0, 'h', true); K.line(b0[0], t0[0], 'h'); K.line(b0[2], t0[2], 'h');
          const F = []; for (let i = 0; i < 14; i++) { const t = i / 14 * TAU; F.push(Q(Math.cos(t) * c * 0.62, 0.004, Math.sin(t) * 0.09)); } K.poly(F, 'f', true); };
        const U = Math.PI / 2; blade(10.8, U, 0.42, 0.52); blade(23.4, U, 0.2, 0.26); blade(24.9, U, 0.12, 0.2); blade(-19.0, U, 0.34, 0.45); blade(-24.0, U, 0.16, 0.24);
        blade(20.6, -U, 0.4, 0.5); blade(24.4, -U, 0.14, 0.2); blade(19.4, -U, 0.14, 0.2); blade(-10.6, -U, 0.36, 0.46); blade(-12.3, -U, 0.13, 0.2); blade(-11.5, -U, 0.13, 0.2);
        for (const z of [-13.4, -14.0, -14.6, -15.2]) { const P = bplate(z, 0.16, 0.2, 0.2, 'h'); K.fan(P, C.mech); }
        for (const z of [22.0, 21.2]) K.loop(add(skP(z, U), [0, 0.012, 0]), [0.09 * m, 0, 0], [0, 0, 0.09 * m], 'h', 14);
        { const z0 = -4.6, a = 1.55, b = 0.62, h = 0.34, y0 = topYl(z0, 0.01), R = []; for (let k = 0; k <= 5; k++) { const e = k / 5 * U, ring = []; for (let i = 0; i < 24; i++) { const t = i / 24 * TAU, l = b * Math.cos(e) * Math.sin(t); ring.push(P3(z0 + a * Math.cos(e) * Math.cos(t) - 0.15 * k / 5, topYl(z0, Math.abs(l)) + h * Math.sin(e) + 0.01, l)); } R.push(ring); }
          for (let k = 0; k < 5; k++) for (let i = 0; i < 24; i++) K.quad(R[k][i], R[k][(i + 1) % 24], R[k + 1][(i + 1) % 24], R[k + 1][i], C.air); K.poly(R[0], 'h', true); K.poly(R[2], 's', true); rivets([...R[0], R[0][0]], 0.12); }

        const probe = (z, y, sd, kind) => { const p = skS(z, y, sd, -0.004), n = [0, skN(z, thY(z, y))[1], sd * skN(z, thY(z, y))[2]], up = nrm(crs(n, [1, 0, 0])), Q = (a, b, c) => add(add(add(p, [1, 0, 0], a * m), n, b * m), up, c * m), F = []; for (let i = 0; i < 14; i++) { const t = i / 14 * TAU; F.push(Q(Math.cos(t) * 0.12, 0.003, Math.sin(t) * 0.075)); } K.fan(F, C.mech); K.poly(F, 'h', true);
          if (kind === 'pitot') { K.tube([Q(-0.03, 0, 0), Q(0.02, 0.15, 0)], [0.034 * m, 0.02 * m], C.steel, { seg: 7 }); K.tube([Q(-0.06, 0.16, 0), Q(0.2, 0.16, 0), Q(0.3, 0.16, 0)], [0.02 * m, 0.022 * m, 0.012 * m], C.steel, { seg: 8, ink: 'h' }); }
          if (kind === 'aoa') { K.quad(Q(0.04, 0.01, 0), Q(-0.02, 0.17, -0.01), Q(-0.12, 0.17, -0.02), Q(-0.08, 0.01, -0.01), C.steel); K.poly([Q(0.04, 0.01, 0), Q(-0.02, 0.17, -0.01), Q(-0.12, 0.17, -0.02), Q(-0.08, 0.01, -0.01)], 'h', true); }
          if (kind === 'tat') { K.tube([Q(0, 0, 0), Q(0, 0.11, 0)], 0.03 * m, C.steel, { seg: 7 }); K.box(Q(0.03, 0.13, 0), [0.14 * m, 0.07 * m, 0.06 * m], C.steel, { ink: 'h' }); }
          if (kind === 'ice') K.rod(Q(0, 0, 0), Q(0, 0.12, 0), 0.014 * m, C.steel, { seg: 7, ink: 'f' }); };
        for (const sd of [-1, 1]) { probe(31.35, 1.85, sd, 'pitot'); probe(31.0, 1.45, sd, 'pitot'); probe(31.75, 1.1, sd, 'aoa'); probe(30.6, 0.95, sd, 'tat'); probe(30.1, 0.7, sd, 'ice'); for (const dz of [0, 0.09, 0.18]) { const S = []; for (let i = 0; i < 8; i++) { const t = i / 8 * TAU; S.push(skS(24.9 + dz + Math.cos(t) * 0.022, 0.42 + Math.sin(t) * 0.022, sd, LF)); } K.fan(S, C.cable); } plate(24.99, 0.42, sd, 0.5, 0.3, 's', 0); }

        for (let i = 0; i < 8; i++) { const P = []; for (let z = 33.05; z < 35.75; z += 0.18) P.push(skP(z, i / 8 * TAU + 0.39, -0.012)); K.poly(P, 'h'); }

        for (const [z, l, k] of [[14.6, 0.35, m], [-17.6, -0.3, m * 0.45]]) { const a = P3(z, lowY(z, Math.abs(l)), l); K.tube([a, add(a, [-0.12 * k, -0.24 * k, 0]), add(a, [-0.24 * k, -0.28 * k, 0])], [0.05 * m, 0.035 * m, 0.03 * m], C.steel, { seg: 7, ink: 'h' }); }

        { const A = 1.3, BH = 0.55, yc = gy(-2.31) + BH, kz = (z) => z > 9.68 ? 1 - 0.45 * (z - 9.68) / 5.41 : z < -3.55 ? 1 - 0.5 * (-3.55 - z) / 5.41 : 1, F = (z, l) => { const k = kz(z), s = Math.min(0.98 * k, Math.abs(l) * m / A); return [gx(z), yc - BH * Math.sqrt(k * k - s * s) - 0.006, l * m]; };
          for (const [z, l] of [[10.9, -1.02], [10.9, 1.02], [7.55, -1.02]]) { const P = [F(z, l - 0.09), F(z - 0.75, l - 0.24), F(z - 0.75, l + 0.24), F(z, l + 0.09)]; K.fan(P.map(p => add(p, [0, 0.002, 0])), C.elec); K.poly(P, 'h', true); K.poly([F(z - 0.75, l - 0.24), F(z - 0.82, l - 0.24), F(z - 0.82, l + 0.24), F(z - 0.75, l + 0.24)], 'h', true); }
          for (const [z, l] of [[8.3, -1.02], [8.3, 1.02], [4.95, -1.02]]) for (let i = 0; i < 7; i++) { const q = z - i * 0.09; K.quad(F(q, l - 0.28), F(q, l + 0.28), add(F(q - 0.06, l + 0.28), [0, -0.012, 0]), add(F(q - 0.06, l - 0.28), [0, -0.012, 0]), C.mech); K.line(F(q, l - 0.28), F(q, l + 0.28), 's'); }
          const pan = (z0, z1, l0, l1, k = 's', G = F) => { const P = [], n = 6; for (let i = 0; i <= n; i++) P.push(G(z0, l0 + (l1 - l0) * i / n)); if (G !== F) for (let i = 1; i < n; i++) P.push(G(z0 + (z1 - z0) * i / n, l1)); for (let i = n; i >= 0; i--) P.push(G(z1, l0 + (l1 - l0) * i / n)); if (G !== F) for (let i = n - 1; i > 0; i--) P.push(G(z0 + (z1 - z0) * i / n, l0)); K.poly(P, k, true); rivets([...P, P[0]], 0.12); };
          for (const l of [-1, 1]) { pan(10.6, 8.1, l * 0.36, l * 1.75, 'h'); pan(7.9, 6.0, l * 0.36, l * 1.75, 'h'); pan(5.8, 3.4, l * 0.36, l * 1.75, 'h'); pan(10.6, 3.4, l * 1.85, l * 2.35); pan(-6.2, -4.9, l * 0.3, l * 1.2, 's', (z, q) => [gx(z), bellyLow(gx(z), Math.abs(q) * m) - 0.006, q * m]); } pan(10.6, -6.0, -0.3, 0.3);
          for (const l of [-0.16, 0.16]) K.loop(F(2.9, l), [0.1 * m, 0, 0], [0, 0, 0.1 * m], 'h', 16); }

        for (const sg of [1, -1]) {
          const w = (s, u, h) => { const y = yOf(s); return add(PT(sg, y, u, h * hT(y, u)), [0, h * 0.005, 0]); }, line = (u, s0, s1, h) => { const P = []; for (let s = s0; s <= s1 + 1e-6; s += 0.55) P.push(w(s, u, h)); return P; };
          for (const h of [1, -1]) { for (const u of [U_FS, U_RS]) for (const e of [-0.004, 0.004]) rivets(line(u - 0.006 + e, 3.5, 32.5, h), 0.1); for (const u of [0.27, 0.39, 0.5]) { K.poly(line(u, 3.5, 30, h), 's'); rivets(line(u + 0.004, 3.5, 30, h), 0.1); }
            for (let s = 4.1; s < 32.6; s += 0.68) { const P = []; for (let k = 0; k <= 8; k++) P.push(w(s + 0.0, U_FS + (U_RS - U_FS) * k / 8, h)); rivets(P, 0.1); } K.poly(line(U_FS - 0.006, 3.5, 33, h), 's'); }
          for (let s = 4.6; s < 31; s += 0.68) for (const u of s < 21 ? [0.27, 0.48] : [0.38]) { const c = w(s, u, -1), a = 0.13 * m, b = 0.23 * m, sl = (LEx(yOf(s + 0.3)) - LEx(yOf(s - 0.3))) / (0.6 * m), n = Math.hypot(1, sl), t = [sl / n, 0, sg / n], q = [sg * t[2], 0, -sg * t[0]]; const pr = (p) => { const y = Math.abs(p[2]) - WROOT, uu = (LEx(y) - p[0]) / (LEx(y) - TEx(y)); return add(PT(sg, y, uu, -hT(y, uu)), [0, -0.006, 0]); }; for (const f of [1, 0.78]) { const P = []; for (let i = 0; i < 18; i++) { const g = i / 18 * TAU; P.push(pr(add(add(c, t, Math.cos(g) * b * f), q, Math.sin(g) * a * f))); } K.poly(P, f === 1 ? 's' : 'f', true); } }
          { const P = [w(31.6, 0.3, -1), w(31.75, 0.36, -1), w(31.45, 0.36, -1)]; K.fan(P, C.elec); K.poly(P, 'h', true); }

          for (let s = 30.2; s < 34.1; s += 0.62) { const y = yOf(s), p = [TEx(y), wingMidY(WROOT + y), sg * (WROOT + y)]; K.rod(add(p, [0.02, 0, 0]), add(p, [-0.2 * m, 0, 0]), 0.008 * m, C.cable, { seg: 5 }); }
        }
        K.build(plane, { name: 'exterior', ro: 4 });

        for (const T of TAILS) {
          const at = (P, y) => { for (let i = 0; i < P.length - 1; i++) if (y <= P[i + 1][1]) return P[i][0] + (P[i + 1][0] - P[i][0]) * Math.max(0, (y - P[i][1]) / (P[i + 1][1] - P[i][1])); return P[P.length - 1][0]; };
          const pt = (y, u, h) => { const l = at(T.le, y), t = at(T.te, y), H = T.D(y, l - t) / 2 * tChord(u); return [l + (t - l) * u, y, h * (H + 0.005)]; }, pre = (g) => { if (T.flip !== null) g.rotateX(T.flip ? -Math.PI / 2 : Math.PI / 2); }, uR = T.uH - 0.05, y1 = T.yMax * 0.97;
          for (const h of [1, -1]) { for (const u of [0.14, uR]) { const P = []; for (let y = 0.15; y < y1; y += 0.25) P.push(pt(y, u, h)); K.poly(P, 's'); for (const e of [-0.006, 0.006]) rivets(P.map(p => add(p, [e, 0, 0])), 0.1); } for (let y = 0.3; y < y1; y += 0.246) { const P = []; for (let k = 0; k <= 8; k++) P.push(pt(y, 0.14 + (uR - 0.14) * k / 8, h)); rivets(P, 0.1); } for (const f of [0.33, 0.66]) { const P = []; for (let k = 0; k <= 10; k++) P.push(pt(y1 * f, 0.02 + (uR - 0.02) * k / 10, h)); K.poly(P, 's'); } }
          K.build(T.root, { pre, name: 'tailskin', ro: 4 });
          for (const M of T.mov) { for (let y = M.a + 0.15; y < M.b; y += 0.4) { const p = [at(T.te, y), y, 0]; K.rod(add(p, [0.02, 0, 0]), add(p, [-0.2 * m, 0, 0]), 0.008 * m, C.cable, { seg: 5 }); } K.build(M.g, { pre, origin: M.H, name: 'wick', ro: 4 }); }
        }
        plane.userData.af = SX;
      })();
