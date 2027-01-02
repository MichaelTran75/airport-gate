    const paxRides = (M, NV, par, live) => {
      const T = THREE.TSL, C = AP.COL, S = WM, FONT = { T: '111010010010010', A: '010101111101101', X: '101101010101101', I: '111010010010111', U: '101101101101111', B: '110101110101110', E: '111100110100111', R: '110101110101101', S: '011100010001110', 1: '010110010010111' };
      const kit = () => {
        const V = [], K = [], Q = [], L = [], LQ = []; let j = 0, c = 0;
        const B = { part(a, b) { j = a; c = b; return B; },
          quad(a, b, d, e, col) { for (const p of [a, b, d, a, d, e]) { V.push(p[0], p[1], p[2]); K.push(col >> 16 & 255, col >> 8 & 255, col & 255, 255); Q.push(j, c); } },
          fan(P, col) { for (let i = 1; i < P.length - 1; i += 2) B.quad(P[0], P[i], P[i + 1], P[Math.min(i + 2, P.length - 1)], col); },
          line(...P) { for (let i = 0; i < P.length - 1; i++) { L.push(...P[i], ...P[i + 1]); LQ.push(j, c, j, c); } }, loop(P) { B.line(...P, P[0]); },
          face(P, col, ink = true) { B.quad(...P, col); if (ink) B.loop(P); },
          box([x, y, z], [w, h, d], col, ink = true) { const P = (a, b, e) => [x + a * w / 2, y + b * h / 2, z + e * d / 2]; for (const s of [-1, 1]) { B.face([P(s, -1, -1), P(s, 1, -1), P(s, 1, 1), P(s, -1, 1)], col, ink); B.quad(P(-1, s, -1), P(1, s, -1), P(1, s, 1), P(-1, s, 1), col); B.face([P(-1, -1, s), P(1, -1, s), P(1, 1, s), P(-1, 1, s)], col, false); if (ink) for (const t of [-1, 1]) B.line(P(-1, t, s), P(1, t, s)); } },
          wheel(x0, x1, y, z, r, col, n = 14) { const at = (x, i) => [x, y + r * Math.sin(i / n * 6.2832), z + r * Math.cos(i / n * 6.2832)], R = [x0, x1].map(x => Array.from({ length: n }, (_, i) => at(x, i))); for (let i = 0; i < n; i++) B.quad(R[0][i], R[1][i], R[1][(i + 1) % n], R[0][(i + 1) % n], col); for (const P of R) B.fan(P, col); B.loop(R[1]); },
          text(str, o, u, v, px, col) { [...str].forEach((h, k) => { const F = FONT[h]; if (F) for (let i = 0; i < 15; i++) if (F[i] === '1') { const a = k * 4 + i % 3, b = 4 - Math.floor(i / 3), P = (s, t) => [0, 1, 2].map(q => o[q] + u[q] * (a + s) * px + v[q] * (b + t) * px); B.quad(P(0, 0), P(1, 0), P(1, 1), P(0, 1), col); } }); },
          out: () => [V, K, Q, L, LQ] }; return B; };
      const mid = (str, px) => (str.length * 4 - 1) * px / 2;

      const sedan = () => {
        const B = kit(), P = (x, y, z) => [x * S, y * S, z * S], dark = 0x241f1b;
        const R = [[-2.28, 0.74, 0.42, 0.72], [-2.2, 0.82, 0.3, 0.93], [-1.75, 0.89, 0.22, 0.98], [-0.6, 0.91, 0.2, 0.96], [0.9, 0.9, 0.2, 0.92], [1.75, 0.87, 0.22, 0.82], [2.15, 0.8, 0.3, 0.72], [2.3, 0.68, 0.42, 0.62]].map(([s, w, b, t]) => [P(-w * 0.94, b, s), P(-w, b + (t - b) * 0.5, s), P(-w * 0.95, t, s), P(w * 0.95, t, s), P(w, b + (t - b) * 0.5, s), P(w * 0.94, b, s)]);
        B.part(0, 5).quad(P(-1, 0.02, -2.4), P(1, 0.02, -2.4), P(1, 0.02, 2.4), P(-1, 0.02, 2.4), 0x2a2018);
        B.part(0, 1); for (let i = 0; i < R.length - 1; i++) for (let k = 0; k < 6; k++) B.quad(R[i][k], R[i + 1][k], R[i + 1][(k + 1) % 6], R[i][(k + 1) % 6], 0); for (const r of [R[0], R[7]]) { B.fan(r, 0); B.loop(r); } for (const k of [0, 2, 3, 5]) B.line(...R.map(r => r[k])); B.line(R[5][2], R[5][3]);
        const b = [[-1.72, 0.93, 0.84], [0.98, 0.93, 0.84]], t = [[-1.05, 1.45, 0.625], [0.12, 1.45, 0.625]], q = (A, i, s) => P(s * A[i][2], A[i][1], A[i][0]), mixp = (a, d, u) => a.map((v, i) => v + (d[i] - v) * u);
        for (const s of [-1, 1]) { B.face([q(b, 0, s), q(b, 1, s), q(t, 1, s), q(t, 0, s)], 0); } for (const i of [0, 1]) B.quad(q(b, i, -1), q(b, i, 1), q(t, i, 1), q(t, i, -1), 0); B.face([q(t, 0, -1), q(t, 1, -1), q(t, 1, 1), q(t, 0, 1)], 0);
        const pane = (F, n) => { const m = [0, 1, 2].map(i => (F[0][i] + F[1][i] + F[2][i] + F[3][i]) / 4); B.face(F.map(p => p.map((v, i) => v + (m[i] - v) * 0.1 + n[i] * 0.006)), C.glass); };
        B.part(0, 0); for (const s of [-1, 1]) for (const [a, d, e, f] of [[0.1, 0.52, 0.5, 0.02], [0.54, 0.93, 0.97, 0.52]]) pane([mixp(q(b, 0, s), q(b, 1, s), a), mixp(q(b, 0, s), q(b, 1, s), d), mixp(q(t, 0, s), q(t, 1, s), e), mixp(q(t, 0, s), q(t, 1, s), f)], [s, 0.3, 0]);
        for (const i of [0, 1]) pane([q(b, i, -1), q(b, i, 1), q(t, i, 1), q(t, i, -1)], [0, 0.5, i ? 1 : -1]);
        for (const s of [-1, 1]) { B.part(0, 0); B.line(P(s * 0.9, 0.95, 0.2), P(s * 0.912, 0.3, 0.2)); B.line(P(s * 0.9, 0.93, 1.02), P(s * 0.91, 0.3, 1.02)); if (s > 0) { B.line(P(0.9, 0.95, -0.72), P(0.915, 0.3, -0.72)); B.box(P(0.92, 0.8, -0.55), [0.008, 0.012, 0.07], C.steel, false); } B.box(P(s * 0.925, 0.8, 0.37), [0.008, 0.012, 0.07], C.steel, false); B.part(0, 1).box(P(s * 1.0, 1.0, 0.72), [0.09, 0.06, 0.04], 0);
          B.part(0, 0).box(P(s * 0.56, 0.64, 2.235), [0.15, 0.055, 0.05], C.lamp); B.box(P(0, 0.56, 2.285), [0.3, 0.04, 0.02], dark, false); B.part(0, 2).box(P(s * 0.64, 0.8, -2.24), [0.13, 0.06, 0.03], C.red);
          for (const [a, h] of [[1.4, 1], [-1.38, 2]]) { B.part(0, 0); const ar = Array.from({ length: 11 }, (_, i) => { const g = i / 10 * Math.PI; return P(s * 0.915, 0.32 + 0.38 * Math.sin(g), a + 0.38 * Math.cos(g)); }); B.fan(ar.map(p => [p[0] - s * 0.002, p[1], p[2]]), dark); B.line(...ar);
            B.part(h, 0).wheel(s * 0.67 * S, s * 0.925 * S, 0.315 * S, a * S, 0.315 * S, C.rubber); B.wheel(s * 0.9 * S, s * 0.935 * S, 0.315 * S, a * S, 0.2 * S, C.alu, 10); for (let i = 0; i < 5; i++) { const g = i / 5 * 6.2832; B.line(P(s * 0.94, 0.315, a), P(s * 0.94, 0.315 + 0.19 * Math.sin(g), a + 0.19 * Math.cos(g))); } } }
        B.part(0, 0); for (const [z, y] of [[-2.295, 0.56], [2.32, 0.48]]) B.box(P(0, y, z), [0.24, 0.055, 0.008], C.white, false);

        B.quad(P(-0.914, 0.3, -0.72), P(-0.914, 0.3, 0.2), P(-0.89, 0.95, 0.2), P(-0.89, 0.95, -0.72), dark); B.box(P(-0.9, 0.55, -0.3), [0.02, 0.06, 0.34], C.wood, false);
        B.part(3, 1).face([P(-0.935, 0.28, -0.72), P(-0.935, 0.28, 0.2), P(-0.91, 0.95, 0.2), P(-0.91, 0.95, -0.72)], 0); B.part(3, 0).box(P(-0.94, 0.8, -0.55), [0.008, 0.012, 0.07], C.steel, false); B.face([P(-0.905, 0.95, -0.72), P(-0.905, 0.95, 0.2), P(-0.69, 1.4, 0.1), P(-0.69, 1.4, -0.6)], C.glass);
        B.part(0, 0).quad(P(-0.7, 0.985, -1.78), P(0.7, 0.985, -1.78), P(0.7, 0.955, -2.18), P(-0.7, 0.955, -2.18), dark); B.part(4, 1).face([P(-0.76, 1.0, -1.74), P(0.76, 1.0, -1.74), P(0.74, 0.97, -2.2), P(-0.74, 0.97, -2.2)], 0); B.face([P(-0.74, 0.97, -2.2), P(0.74, 0.97, -2.2), P(0.7, 0.84, -2.27), P(-0.7, 0.84, -2.27)], 0);

        B.part(0, 3).box(P(0, 1.55, -0.45), [0.4, 0.13, 0.12], C.lamp); { const p = 0.021, w = mid('TAXI', p); B.text('TAXI', [-w, 1.55 * S - p * 2.5, -0.45 * S + 0.063], [1, 0, 0], [0, 1, 0], p, C.black); B.text('TAXI', [w, 1.55 * S - p * 2.5, -0.45 * S - 0.063], [-1, 0, 0], [0, 1, 0], p, C.black); }
        for (const [slot, str, col, p] of [[3, 'TAXI', C.black, 0.019], [4, 'UBER', C.white, 0.017]]) { B.part(0, slot); const w = mid(str, p); B.text(str, [0.926 * S, 0.56 * S, 0.6 * S + w], [0, 0, -1], [0, 1, 0], p, col); B.text(str, [-0.926 * S, 0.56 * S, 0.6 * S - w], [0, 0, 1], [0, 1, 0], p, col); B.text(str, [w, 0.64 * S, -2.3 * S], [-1, 0, 0], [0, 1, 0], p * 0.7, col); }
        return B.out(); };

      const bus = () => {
        const B = kit(), L = 4.5, w = 0.62, y0 = 0.15, y1 = 1.52, yb = 0.62, yt = 1.26, D = [1.75, 0.05];
        B.part(0, 5).quad([-0.68, 0.01, -2.35], [0.68, 0.01, -2.35], [0.68, 0.01, 2.35], [-0.68, 0.01, 2.35], 0x2a2018);
        B.part(0, 1).box([0, (y0 + yb) / 2, 0], [2 * w, yb - y0, L], 0); B.part(0, 0).box([0, (yb + yt) / 2, 0], [2 * w - 0.03, yt - yb, L - 0.05], C.glass, false); B.part(0, 1).box([0, (yt + y1) / 2, 0], [2 * w, y1 - yt, L], 0); B.part(0, 0).box([0, y1 + 0.05, -0.7], [0.8, 0.1, 1.3], C.panel); B.box([0, y1 + 0.03, 1.2], [0.5, 0.06, 0.5], C.panel);
        B.box([0, 0.5, 0], [2 * w + 0.008, 0.05, L + 0.008], C.blue, false);
        for (const s of [-1, 1]) { B.part(0, 1); for (const e of [-1, 1]) B.box([s * (w - 0.03), (yb + yt) / 2, e * (L / 2 - 0.035)], [0.06, yt - yb, 0.07], 0); for (let i = 1; i < 6; i++) B.box([s * (w - 0.008), (yb + yt) / 2, -L / 2 + i * L / 6], [0.014, yt - yb, 0.045], 0);
          for (const [a, h] of [[1.35, 1], [-1.25, 2]]) { if (s > 0 || h === 2) { B.part(0, 0).fan(Array.from({ length: 11 }, (_, i) => [s * (w + 0.003), 0.235 + 0.28 * Math.sin(i / 10 * Math.PI), a + 0.28 * Math.cos(i / 10 * Math.PI)]), 0x241f1b); } B.part(h, 0).wheel(s * (w - 0.14), s * (w + 0.008), 0.235, a, 0.23, C.rubber, 16); B.wheel(s * (w - 0.02), s * (w + 0.014), 0.235, a, 0.13, C.steel, 12); for (let i = 0; i < 8; i++) { const g = i / 8 * 6.2832; B.line([s * (w + 0.017), 0.235 + 0.05 * Math.sin(g), a + 0.05 * Math.cos(g)], [s * (w + 0.017), 0.235 + 0.12 * Math.sin(g), a + 0.12 * Math.cos(g)]); } }
          B.part(0, 0).box([s * (w + 0.07), 1.1, L / 2 - 0.02], [0.05, 0.2, 0.03], C.dark); B.box([s * (w - 0.16), 0.38, L / 2 + 0.006], [0.18, 0.07, 0.015], C.lamp); B.part(0, 2).box([s * (w - 0.1), 0.42, -L / 2 - 0.006], [0.07, 0.2, 0.015], C.red); }
        for (const z of D) { B.part(0, 0).quad([-w - 0.004, 0.17, z - 0.27], [-w - 0.004, 0.17, z + 0.27], [-w - 0.004, 1.25, z + 0.27], [-w - 0.004, 1.25, z - 0.27], 0x241f1b); B.box([-w - 0.004, 0.16, z], [0.02, 0.02, 0.5], C.orange, false); B.part(5, 0).box([-w - 0.018, 0.71, z], [0.014, 1.06, 0.52], C.glass); B.line([-w - 0.027, 0.2, z], [-w - 0.027, 1.23, z]); }
        const px = 0.028, t = 'BUS A1', m = mid(t, px); B.part(0, 0).box([0, 1.39, L / 2 + 0.003], [0.84, 0.2, 0.012], C.black, false); B.text(t, [-m, 1.39 - px * 2.5, L / 2 + 0.012], [1, 0, 0], [0, 1, 0], px, 0xe9b765); B.box([w + 0.003, 1.39, 0.6], [0.012, 0.2, 0.84], C.black, false); B.text(t, [w + 0.012, 1.39 - px * 2.5, 0.6 + m], [0, 0, -1], [0, 1, 0], px, 0xe9b765);
        return B.out(); };

      const leaves = () => { const B = kit(); for (const [h, za, zb] of [[6, -0.74, -0.004], [7, 0.004, 0.74]]) { const c = (za + zb) / 2, W = zb - za, X = 0.045, yb = 1.27; B.part(h, 0).quad([X, 0.05, za + 0.03], [X, 0.05, zb - 0.03], [X, yb - 0.03, zb - 0.03], [X, yb - 0.03, za + 0.03], C.glass); for (const e of [za + 0.017, zb - 0.017]) B.box([X, yb / 2, e], [0.035, yb - 0.02, 0.034], C.white); for (const [y, t] of [[0.035, 0.05], [yb - 0.02, 0.035]]) B.box([X, y, c], [0.035, t, W - 0.068], C.white); B.box([X + 0.002, 0.52, c], [0.006, 0.03, W - 0.07], C.white, false); B.box([X + 0.04, 0.55, h === 6 ? zb - 0.075 : za + 0.075], [0.016, 0.4, 0.016], C.steel, false); } return B.out(); };

      const mats = ([zf, zr, yw, slide]) => {
        const A = T.attribute('iA', 'vec4'), H = T.attribute('iB', 'vec4'), F = T.attribute('iC', 'vec4'), D = T.attribute('iD', 'vec4'), E = T.attribute('iE', 'vec4'), part = T.attribute('part', 'vec2'), j = part.x, c = part.y, is = (k) => T.step(T.abs(j.sub(k)), 0.5), on = (k) => T.step(T.abs(c.sub(k)), 0.5);
        const pos = T.Fn(() => {
          const p = T.positionGeometry, zw = T.select(j.greaterThan(1.5), T.float(zr), T.float(zf)), wy = p.y.sub(yw), wz = p.z.sub(zw), cw = T.cos(H.z), sw = T.sin(H.z), open = T.smoothstep(0, 1, F.y), lid = T.smoothstep(0, 1, F.z);
          const wheel = T.vec3(p.x, wy.mul(cw).sub(wz.mul(sw)).add(yw), wz.mul(cw).add(wy.mul(sw)).add(zw));
          const a = open.mul(1.15), hx = p.x.add(0.915 * S), hz = p.z.sub(0.2 * S), door = T.vec3(hx.mul(T.cos(a)).add(hz.mul(T.sin(a))).sub(0.915 * S), p.y, hz.mul(T.cos(a)).sub(hx.mul(T.sin(a))).add(0.2 * S));
          const b = lid.mul(1.2), by = p.y.sub(1.0 * S), bz = p.z.add(1.74 * S), boot = T.vec3(p.x, by.mul(T.cos(b)).sub(bz.mul(T.sin(b))).add(1.0 * S), bz.mul(T.cos(b)).add(by.mul(T.sin(b))).sub(1.74 * S));
          const sl = T.vec3(p.x.sub(is(5).mul(T.smoothstep(0, 0.3, F.y)).mul(0.03)), p.y, p.z.add(open.mul(slide).mul(is(5).negate().sub(is(6)).add(is(7)))));
          const q = T.mix(T.mix(T.mix(sl, wheel, is(1).add(is(2))), door, is(3)), boot, is(4)), k = T.float(1).sub(on(3).mul(T.step(0.5, D.w))).sub(on(4).mul(T.step(T.abs(D.w.sub(1)), 0.5).oneMinus())).mul(T.step(0.02, F.x));
          const x = q.x.mul(k), y = q.y.add(q.z.mul(A.w)).mul(k), z = q.z.mul(k); return T.vec3(A.x.add(x.mul(H.y)).add(z.mul(H.x)), A.y.add(y), A.z.sub(x.mul(H.x)).add(z.mul(H.y)));
        })();
        const own = T.attribute('color', 'vec4').xyz, base = T.mix(own.mul(own), E.xyz.mul(E.xyz), on(1)), col = base.mul(T.mix(T.float(1), F.w.mul(1.6).add(0.55), on(2)));
        const solid = new THREE.MeshLambertNodeMaterial({ transparent: true, flatShading: true, side: THREE.DoubleSide, forceSinglePass: true }); solid.positionNode = pos; solid.colorNode = T.varying(col); solid.opacityNode = T.varying(F.x.mul(T.mix(T.float(1), T.float(0.28), on(5))));
        const line = new THREE.LineBasicNodeMaterial({ color: 0x4a3728, transparent: true, depthWrite: false }); line.positionNode = pos; line.opacityNode = T.varying(F.x).mul(T.materialOpacity); return [solid, line]; };

      const G = new THREE.Group(); G.name = 'paxRides'; G.userData.noFade = true; let bytes = 0;
      for (const [from, n, make, axle, lod] of [[0, NV - 1, sedan, [1.4 * S, -1.38 * S, 0.315 * S, 0], AP.LOD.s], [NV - 1, 1, bus, [1.35, -1.25, 0.235, 0.5], AP.LOD.s], [NV, 4, leaves, [0, 0, 0, 0.66], AP.LOD.f]]) {
        const [V, K, Q, L, LQ] = make(), d = new THREE.InstancedInterleavedBuffer(M.v.subarray(from * 24, (from + n) * 24), 24); d.setUsage(THREE.DynamicDrawUsage); live.push(d); bytes += V.length * 4 + K.length + Q.length + L.length * 4 + LQ.length + n * 96;
        const set = (P, q, k) => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('part', new THREE.Float32BufferAttribute(q, 2)); if (k) g.setAttribute('color', new THREE.BufferAttribute(new Uint8Array(k), 4, true)); [['iA', 4, 0], ['iB', 4, 4], ['iC', 4, 8], ['iD', 4, 12], ['iE', 4, 20]].forEach(([a, m, o]) => g.setAttribute(a, new THREE.InterleavedBufferAttribute(d, m, o))); g.instanceCount = n; g.userData.keep = true; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(89, 1, 0), 90); return g; };
        const [solid, line] = mats(axle), m = new THREE.Mesh(set(V, Q, K), solid), e = new THREE.LineSegments(set(L, LQ), line); e.userData.lod = lod; AP.lods.push(e); m.renderOrder = 1; e.renderOrder = 1.01;
        for (const o of [m, e]) { o.frustumCulled = false; o.castShadow = o.receiveShadow = false; o.userData.noFade = true; G.add(o); } }
      par.add(G); return { G, bytes };
    };
