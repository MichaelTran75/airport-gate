    const paxPlan = (bits) => {
      const NX = 166, NZ = 412, NC = NX * NZ, X = 56.4, Z = -44, S = 0.498, g = new Uint8Array(NC * 2); for (let i = 0; i < NC * 2; i++) g[i] = bits[i >> 3] >> (i & 7) & 1 ? 0 : 1;
      const id = (x, z) => Math.floor((z - Z) * 5) * NX + Math.floor((x - X) * 5), free = (x, z, l = 1) => g[l * NC + id(x, z)] === 1;
      const open = (l, x0, z0, x1, z1, v = 1) => { for (let z = z0 + 0.1; z < z1; z += 0.2) for (let x = x0 + 0.1; x < x1; x += 0.2) g[l * NC + id(x, z)] = v; };
      open(1, 65.8, -32.0, 66.4, -31.2);
      for (const [a, b] of [[5.2, 18.0], [20.6, 33.2]]) { for (const [x0, x1, v] of [[65.0, 65.4, 3], [66.0, 66.6, 4]]) open(1, x0, a, x1, b, v); }
      for (const z of [-26, -10, 6, 22]) open(0, 85.2, z - 0.6, 86.6, z + 0.6);
      open(0, 89.2, -44, 89.6, 38.4, 0);

      { const seen = new Uint8Array(NC * 2), st = [NC + id(64.5, -5), NC + id(79, -10), id(84, 0)]; for (const k of st) seen[k] = 1; while (st.length) { const k = st.pop(); for (const d of [1, -1, NX, -NX]) { const e = k + d; if (e >= 0 && e < NC * 2 && g[e] && !seen[e] && (k < NC) === (e < NC)) { seen[e] = 1; st.push(e); } } } for (let i = 0; i < NC * 2; i++) if (!seen[i]) g[i] = 0; }
      const scr = [], place = [], group = Array.from({ length: 43 }, () => []), queue = [], pt = []; let rs = 7; const rnd = () => (rs = rs * 48271 % 2147483647) / 2147483647;
      const P = (k, steps, l = 1) => group[k].push([steps, l]), W = 64;

      const seat = (k, x, z, hx, hz, d0, d1, out = 0.4, l = 1) => { const ax = x + hx * out, az = z + hz * out; if (free(ax, az, l)) P(k, [[ax, az, hx, hz, 0, 0.3, W], [x - hx * 0.02, z - hz * 0.02, hx, hz, d0, d1, 1], [ax, az, hx, hz, 0, 0.2, 0]], l); };
      const bench = (k, x, a, b, h, d0, d1) => { const zc = (a + b) / 2, L = (b - a) / S, n = Math.floor(L / 0.58), p = L / n; for (let i = 0; i < n; i++) if (i % 7 !== 3) seat(k, x, zc + (-L / 2 + (i + 0.5) * p) * S, h, 0, d0, d1); };

      const look = (k, x0, z0, x1, z1, gap, d0, d1, l = 1) => { const got = []; for (let z = z0 + 0.1; z < z1; z += 0.2) for (let x = x0 + 0.1; x < x1; x += 0.2) { if (!free(x, z, l)) continue; const c = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([u, v]) => !free(x + u * 0.2, z + v * 0.2, l) && free(x - u * 0.2, z - v * 0.2, l)); if (!c.length || got.some(q => Math.hypot(q[0] - x, q[1] - z) < gap)) continue; const [u, v] = c[Math.floor(rnd() * c.length)]; got.push([x, z]); P(k, [[x - u * 0.03, z - v * 0.03, u, v, d0, d1, W]], l); } };
      const line = (k, pts) => { queue[k] = pts.map(([x, z], i) => { const q = pts[i - 1] || [x * 2 - pts[1][0], z * 2 - pts[1][1]], dx = q[0] - x, dz = q[1] - z, d = Math.hypot(dx, dz) || 1; return [x, z, dx / d, dz / d, 0, 0, 0]; }); }, row = (x, z, dx, dz, n) => Array.from({ length: n }, (_, i) => [x + dx * i, z + dz * i]);

      line(0, row(80.6, -7.5, 0, -0.34, 22)); P(0, [[80.6, -6.75, 0, 1, 1.2, 1.9, 2], [80.6, -2.86, 0, 1, 0, 0, 8], [80.6, -1.55, 0, 1, 0, 0, 0]], 1);

      [8.5, 17, 25.5].forEach((zc, i) => [-1, 1].forEach((s, j) => { const k = 1 + i * 2 + j; line(k, row(83.25, zc + s * 2.92, -0.34, 0, 10)); for (const q of s < 0 ? [0, 2, 5] : [1, 4, 6]) P(k, [[80.6 + s * (-6.3 + 1.8 * q) * S, zc + s * 1.56, 0, -s, 55, 110, W | 16]]); }));

      line(7, [...row(77.95, -4.75, 0.33, 0, 6), [79.95, -4.55], [79.98, -4.2], [79.98, -3.85], [79.95, -3.45], ...row(79.6, -3.25, -0.33, 0, 6)]);
      for (const z of [-5.52, -3.94, -2.53]) P(7, [[77.4, -4.75, -1, 0, 0, 0, 0], [77.35, z, -1, 0, 0, 0, 0], [76.68, z, 0, -1, 6, 13, 0], [75.7, z, -1, 0, 0, 0, 2], [74.8, z, -1, 0, 0, 0, 0]]);
      { const L = []; [-1.95, -1.3, -0.65, 0, 0.65].forEach((z, i) => { const r = row(77.95, z, 0.34, 0, 6); L.push(...(i % 2 ? r.reverse() : r)); if (i < 4) L.push([i % 2 ? 77.85 : 79.85, z + 0.32]); }); line(8, L); }
      for (let i = 0; i < 5; i++) { const z = -1.875 + i * 0.75; P(8, [[77.4, -1.95, -1, 0, 0, 0, 0], [77.38, z, -1, 0, 0, 0, 0], [76.95, z, -1, 0, 1.5, 3, 0], [76.35, z, -1, 0, 1, 2, 2], [74.9, z, -1, 0, 0, 0, 0]]); }

      [-6, -4, -2, 0].forEach((zc, i) => { const z = zc + 0.87; line(9 + i, row(72.3, z, 0.34, 0, 7)); P(9 + i, [[71.5, z - 0.3, 0, -1, 5, 11, 0], [70.75, z, -1, 0, 0.3, 1, 0], [70.1, z, -1, 0, 0.3, 0.6, 2], [69.3, z, -1, 0, 0, 0, 0], [68.75, z - 0.3, 0, -1, 3, 6, 0], [68.5, zc + 1.45, -1, 0, 0, 0, 0], [65.95, zc + 1.45, -1, 0, 0, 0, 0]]); });

      line(13, row(60.25, -14.9, 0.34, 0, 12)); line(14, row(60.25, -13.8, 0.34, 0, 10));
      [[13, -15.12], [13, -14.53], [14, -13.8]].forEach(([k, z]) => P(k, [[59.55, z, -1, 0, 1.5, 3.5, 0], [58.5, z, -1, 0, 0, 0, 2], [57.75, -14, -1, 0, 0, 0, 0], [57.1, -14, -1, 0, 0.8, 1, 4]]));

      for (let k = 0; k < 5; k++) for (const s of [-1, 1]) for (const z of [12.75, 21.25]) P(15, [[79.6 + k * 0.72, z + s * 0.6, 0, -s, 12, 30, W]]);
      for (const z of [-15.8, -12.2]) { bench(16, 81.0, z - 1.3, z + 1.3, -1, 20, 80); bench(16, 81.62, z - 1.3, z + 1.3, 1, 20, 80); }
      for (let i = 0; i < 6; i++) P(16, [[79.4 + i * 0.75, 4.7 + (i % 2) * 0.35, 0, -1, 6, 20, W]]); look(16, 79.0, -41.5, 79.5, -28, 1.6, 8, 25);
      for (const [a, b] of [[-24, -16.5], [-9, -3], [-34.4, -27]]) for (const x of [58.7, 60.1, 61.5]) bench(17, x, a, b, -1, 50, 200);
      for (const [a, b] of [[4.6, 11.6], [15.4, 22], [25.2, 32]]) { for (const x of [58.9, 61.4]) bench(17, x, a, b, -1, 50, 200); bench(17, 60, a, b, 1, 50, 200); } for (const z of [-5.5, -2.5]) bench(17, 65.3, z - 1.1, z + 1.1, 1, 10, 40);
      look(18, 68.7, 9.8, 73, 15.6, 0.75, 8, 30); look(18, 68.7, 16.4, 73, 22.2, 0.75, 8, 30); look(18, 68.7, 23, 73, 27.6, 0.75, 8, 30);
      const chair = (k, x, z, r, n, a) => { for (let q = 0; q < n; q++) { const t = a + q * 2 * Math.PI / n, c = Math.cos(t), s = -Math.sin(t), d = (r + 0.32) * S, e = d + 0.36; const X1 = x + c * d, Z1 = z + s * d; for (const u of [0, 0.5, -0.5, 1, -1]) { const X2 = x + Math.cos(t + u) * e, Z2 = z - Math.sin(t + u) * e; if (free(X2, Z2)) { P(k, [[X2, Z2, -c, -s, 0, 0.3, W], [X1, Z1, -c, -s, 30, 110, 1], [X2, Z2, c, s, 0, 0.2, 0]]); break; } } } };
      for (const [x, z] of [[66.6, -18.2], [68.4, -17.9], [70.2, -18.2], [67.4, -16.4], [69.4, -16.2], [68.0, -10.2], [70.2, -10.4], [69.0, -8.7], [66.9, -8.9], [70.6, -14.4], [70.4, -12.4]]) chair(19, x, z, 0.45, 4, x * 1.3);
      for (const [x, z] of [[69.4, 4.1], [69.4, 5.6], [69.4, 7.1], [69.4, 8.5], [70.4, 4.8], [70.4, 7.8]]) chair(19, x, z, 0.36, 2, x > 70 ? 0.6 : 1.2);
      for (const zm of [31.6, -24.4]) for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const z = zm + s * 0.65; P(20, [[67.95, z + (i - 1.5) * 0.12, 1, 0, 0, 0, W], [68.2, z, 1, 0, 0, 0, 0], [68.95, z, 1, 0, 15, 40, 4], [67.95, z, -1, 0, 0, 0, 0]]); }
      for (let z = -43; z < 37; z += 0.85) if (free(57.5, z) && free(57.7, z) && (z < -16.6 || z > -11.5)) P(21, [[57.62, z, -1, 0, 15, 60, W]]);
      for (let i = 0; i < 3; i++) for (let k = 0; k < 4; k++) { const x = 67.3 + i * 2.1, z = -40.9 + k * 2.5; if (i === 2 && k === 3) continue; seat(22, x, z, -1, 0, 60, 200, 0.5); seat(22, x + 0.98, z, 1, 0, 60, 200, 0.5); }
      look(23, 80.2, 25.6, 83.6, 34.6, 0.55, 15, 60, 0); for (const q of group[23]) { const p = q[0][0], dz = Math.max(-2.9, Math.min(2.9, p[1] - 30)), u = 81.9 - p[0], v = 30 + dz - p[1], d = Math.hypot(u, v); p[2] = u / d; p[3] = v / d; p[6] |= 32; }

      const spots = (k, l, x0, z0, x1, z1, gap, d0, d1, face) => { for (let z = z0; z <= z1; z += gap) for (let x = x0; x <= x1; x += gap) { const u = x + (rnd() - 0.5) * gap * 0.5, v = z + (rnd() - 0.5) * gap * 0.5; if (![[0, 0], [0.4, 0], [-0.4, 0], [0, 0.4], [0, -0.4]].every(([p, q]) => free(u + p, v + q, l))) continue; const t = face === undefined ? rnd() * 6.283 : face + (rnd() - 0.5) * 0.8; P(k, [[u, v, Math.cos(t), Math.sin(t), d0, d1, W]], l); } };
      spots(24, 0, 81.9, -25, 84.6, -9, 1.3, 6, 22); spots(24, 0, 82.5, 0.5, 84.6, 11, 1.3, 6, 22);
      for (const z of [-43.2, 37.6]) for (const x of [87.2, 87.6, 88]) { P(27, [[x, z, 0, Math.sign(z), 0, 0, W], [x, z + Math.sign(z) * 0.5, 0, Math.sign(z), 0.8, 1, 4]], 0); P(29, [[x, z, 0, -Math.sign(z), 0, 0, 0]], 0); }

      const SLOT = [[-32.9, 1], [-15.9, 0], [-9.1, 0], [-2.3, 0], [11.3, 1], [18.1, 1], [25, 2]], ride = [];
      SLOT.forEach(([z, kind], c) => {
        const at = group[42].length, add = (q) => { P(42, q, 0); return group[42].length - 1; }, off = (d) => [[89.32, d, -1, 0, 0.1, 0.3, 0], [88.98, d, -1, 0, 0, 0, 0]], on = (d) => [[89.05, d, 1, 0, 0, 0.1, W], [89.32, d, 1, 0, 0.1, 0.3, 0], [kind > 1 ? 89.72 : 89.86, d, 1, 0, 0.6, 0.8, 4]];
        if (kind > 1) for (let i = 0; i < 12; i++) { const x = 88.25 - Math.floor(i / 6) * 0.5, q = z - 2.1 + (i % 6) * 0.55; if (free(x, q, 0)) P(30 + c, [[x, q, 1, 0, 25, 70, W]], 0); } else for (let i = 0; i < 4; i++) { const x = 88.2 - (i >> 1) * 0.45, q = z - 0.55 + (i & 1) * 0.7; if (free(x, q, 0)) P(30 + c, [[x, q, 1, 0, 25, 70, W]], 0); }
        if (kind > 1) { const d = [z + 1.75, z + 0.05]; ride.push([30 + c, add(off(d[0])), add(off(d[1])), add(on(d[0])), add(on(d[1]))]); return; }
        const d = z - 0.13, b = z - 1.4; ride.push([30 + c, add(off(d)), add([[89.34, d, -1, 0, 0, 0.1, 0], [89.36, b, 1, 0, 0, 0, 0], [89.72, b, 0, 1, 1.4, 2.4, 32], [89.36, b, -1, 0, 0, 0, 0], [88.98, b, -1, 0, 0, 0, 0]]), add(on(d)), add([[89.05, b, 1, 0, 0, 0.1, W], [89.72, b, 0, 1, 1.4, 2.4, 16], [89.36, b, 0, 1, 0, 0, 0], ...on(d).slice(1)])]);
      });

      const staff = [], post = (role, x, z, hx, hz, o = {}) => { const c = Math.cos(0.5), s2 = Math.sin(0.5), L = (q) => [hx * c - hz * s2 * q, hz * c + hx * s2 * q], f = o.sit ? 1 : 0, mv = o.sit ? 0 : 0.06; staff.push([role, 20, group[41].length]); P(41, [[x, z, hx, hz, 5, 16, f, o.y || 0], [x + hz * mv, z + hx * mv, ...L(1), 1.5, 5, f, o.y || 0], [x, z, hx, hz, 4, 12, f, o.y || 0], [x - hz * mv, z - hx * mv, ...L(-1), 1.5, 5, f, o.y || 0]], o.l ?? 1); };
      for (const zc of [8.5, 17, 25.5]) for (const q of [-1, 1]) for (const k of q < 0 ? [0, 2, 5] : [1, 4, 6]) post(0, 80.6 + q * (-6.72 + 1.8 * k) * S, zc + q * 0.69, 0, q, { sit: 1 });
      for (const z of [-6.35, -4.75, -3.15]) post(1, 76.67, z - 0.08, 0, 1, { sit: 1, y: 0.145 }); post(1, 74.3, 1.3, 1, 0);
      for (const zc of [-6, -4, -2, 0]) { post(2, 69.82, zc - 0.68, 0, 1); post(2, 68.32, zc + 0.78, 1, 0); }
      for (const e of [-0.473, 0.473]) post(0, 57.96, -10.4 + e, 1, 0, { sit: 1, y: 0.06 }); post(0, 58.2, -13.2, 0.8, -0.6);
      post(3, 69.6, 15.38, 0, -1); post(3, 72, 27.68, 0, -1); for (const z of [5.3, 7.3]) post(4, 72.5, z, -1, 0); for (const z of [-17.2, -16.1, -13.8, -11.5, -10.4]) post(4, 72.88, z, -1, 0); post(0, 67.4, -30.38, 0, -1); for (const e of [-0.8, 0.8]) post(0, 83.4 + e, 31.58, 0, 1, { sit: 1 });
      for (const z of [-7.6, 9.8, 21]) post(6, 88.05, z, 1, 0, { l: 0 });
      spots(37, 1, 63.2, -40, 64.6, 34, 4.4, 4, 14); spots(38, 1, 79, -28, 85, 34, 3.7, 4, 14); spots(39, 0, 79, -28, 85, 24, 3.4, 4, 14); spots(40, 0, 87.4, -36, 88.1, 28, 4.2, 4, 12);
      for (const [role, k] of [[2, 37], [2, 38], [2, 39], [5, 37], [5, 38], [5, 39], [0, 38], [6, 40]]) staff.push([role, 21, k]);
      for (let i = 0; i < 6; i++) P(25, [[79.2 + i * 0.5, 36.3, 0, -1, 0, 0, 0]], 0);
      for (let i = 0; i < 8; i++) P(28, [[58.6 + (i % 4) * 0.45, 36.4, 0, 1, 0, 0, W], [59.3, 37.35, 0, 1, 0.8, 1, 4]]);
      look(26, 71.5, -18.2, 72.05, -9.6, 0.5, 15, 35); look(26, 71, 3.9, 71.5, 8.3, 0.6, 10, 25);

      for (const L of group) { L.at = place.length; for (const [steps, l] of L) { place.push([scr.length, steps.length, l, 0]); for (const s of steps) scr.push(s.length > 7 ? s : [...s, 0]); } }
      const Q = queue.map((L, k) => { const a = scr.length; for (const s of L) scr.push([...s, 0]); return [a, L.length, k, 0, 0]; });
      const P0 = (k) => group[k].at; for (const m of staff) if (m[1] === 20) m[2] += P0(41); for (const q of ride) for (let i = 1; i < 5; i++) q[i] += P0(42);

      const NV = SLOT.length, car = new Float32Array((NV + 4) * 24); SLOT.forEach(([z, k], c) => { car[c * 24 + 14] = z; car[c * 24 + 15] = k; car[c * 24 + 23] = c; }); [-26, -10, 6, 22].forEach((z, i) => { const a = (NV + i) * 24; car[a] = 86.03; car[a + 1] = 0.14; car[a + 2] = z; car[a + 5] = 1; car[a + 8] = 1; car[a + 15] = 3; });

      const words = 16 + place.length * 4 + group.length * 2 + queue.length * 5 + ride.length * 5;
      const fill = (M, N, arr, seed) => { const w = M.w; M.t.set(t); M.g.set(g); M.v.set(car); w[0] = seed; w[1] = N + staff.length; w[10] = arr; w[11] = NV; w[12] = N; w[14] = 4; w[3] = 16; w[4] = 16 + place.length * 4; w[5] = w[4] + group.length * 2; w[13] = w[5] + queue.length * 5; w.set(place.flat(), w[3]); w.set(group.map(L => [L.at, L.length]).flat(), w[4]); w.set(Q.flat(), w[5]); w.set(ride.flat(), w[13]);
        staff.forEach(([role, job, k], i) => { const e = (N + i) * 16; M.n[e + 1] = job; M.n[e + 14] = k; M.n[e + 10] = 4 | (role === 2 || role === 4 ? 8 : 0); }); };
      const t = new Float32Array(scr.flat());

      const size = (N, LO) => { const A = N + staff.length; return { f: [Float32Array, A * 20], n: [Int32Array, A * 16], w: [Int32Array, words], t: [Float32Array, t.length], g: [Uint8Array, g.length], p: [Float32Array, A * 48], h: [Int32Array, 8904 + A], s: [Uint32Array, NC + 32768], v: [Float32Array, car.length], o: [Float32Array, (A + LO) * 12], oc: [Uint32Array, (A + LO) * 4], c: [Uint32Array, A * 4] }; };
      return { g, t, staff, NV, size, fill, ride, place, group: group.map(L => [L.at, L.length]), queue: Q, free, NC };
    };
