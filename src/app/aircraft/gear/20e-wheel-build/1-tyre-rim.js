    plane.userData.wheelFx = (() => {
      const TAU = Math.PI * 2, K = S747, { Solid, G0 } = WHK, RB = 0.2794, NB = 18, NK = 9;

      const tyreGeo = (R, W, q) => {
        const H = R - RB, SEG = [40, 80, 160][q], ctl = [[0, 1], [0.2, 0.998], [0.4, 0.99], [0.57, 0.973], [0.69, 0.945], [0.79, 0.895], [0.88, 0.81], [0.95, 0.69], [0.988, 0.57], [1, 0.46], [0.988, 0.35], [0.962, 0.25], [0.935, 0.17], [0.925, 0.1]];
        const cv = new THREE.CatmullRomCurve3(ctl.map(([u, v]) => new THREE.Vector3(u * W, RB + v * H, 0)), false, 'centripetal'), L = cv.getLength(), n = [14, 34, 64][q], pt = (s) => { const p = cv.getPointAt(Math.min(1, s / L)), t = cv.getTangentAt(Math.min(1, s / L)); return [p.y, p.x, t.x, t.y]; };
        let ST = 0; for (let i = 0; i <= 400; i++) if (cv.getPointAt(i / 400).x < 0.83 * W) ST = i / 400 * L;
        const gw = 0.0066, gd = 0.0105, gs = [0.39, 0.57].map(u => { let b = 0; for (let i = 0; i <= 800; i++) if (cv.getPointAt(i / 800).x < u * W) b = i / 800 * L; return b; });
        const half = []; for (let i = 0; i <= n; i++) { const s = i / n * L; if (q && gs.some(g => Math.abs(s - g) < gw * 1.25)) continue; if (Math.abs(s - ST) < L / n * 0.4) continue; half.push([s, 0]); } half.push([ST, 0]); if (q) for (const g of gs) for (const [d, e] of [[-1, 0], [-0.6, 0.93], [-0.35, 1], [0.35, 1], [0.6, 0.93], [1, 0]]) half.push([g + d * gw, e * gd]); half.sort((a, b) => a[0] - b[0]);
        const P = [], N = [], UV = [], Z = [], I = []; const col = (r, a, nr, na, v, z) => { const b = P.length / 3; for (let j = 0; j <= SEG; j++) { const t = j / SEG * TAU, c = Math.cos(t), s = Math.sin(t); P.push(r * c, r * s, a); N.push(nr * c, nr * s, na); UV.push(j / SEG, v); Z.push(z); } return b; };
        for (const sg of [1, -1]) for (let i = 0; i < half.length - 1; i++) {
          const [s0, d0] = half[i], [s1, d1] = half[i + 1], A = pt(s0), B = pt(s1), gr = d0 || d1, zn = gr ? 0.5 : s1 <= ST + 1e-6 ? 1 : 0, nn = (p) => [p[2], -p[3]], at = (p, d) => [p[0] - p[2] * d, p[1] + p[3] * d], a = at(A, d0), b = at(B, d1);
          let na = nn(A), nb = nn(B); if (gr) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; na = nb = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; } const v = (s) => zn ? s : (s - ST) / (L - ST);
          const x = col(a[0], sg * a[1], na[0], sg * na[1], v(s0), zn), y = col(b[0], sg * b[1], nb[0], sg * nb[1], v(s1), zn); for (let j = 0; j < SEG; j++) sg > 0 ? I.push(x + j, x + j + 1, y + j, x + j + 1, y + j + 1, y + j) : I.push(x + j, y + j, x + j + 1, x + j + 1, y + j, y + j + 1); }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); g.setAttribute('tz', new THREE.Float32BufferAttribute(Z, 1)); g.setIndex(P.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(I, 1) : new THREE.Uint16BufferAttribute(I, 1)); g.computeBoundingSphere(); g.userData.S1 = L - ST; return g;
      };

      const wheelGeo = (W, main, q) => {
        const S = Solid(), w = W / 0.2667, SG = [28, 56, 112][q], f = (r) => 0.108 * w + 0.036 * Math.max(0, (0.236 - r) / 0.118) ** 1.7, bo = { lod: q };
        const flange = (s) => [[0.284, 0.2], [0.316, 0.229], [0.3215, 0.236], [0.323, 0.243], [0.3215, 0.249], [0.316, 0.252], [0.297, 0.252], [0.284, 0.248], [0.272, 0.238], [0.264, 0.222]].map(([r, a]) => [r, a * w * s]);
        S.lathe([...flange(1), [0.2575, 0.19 * w], [0.2555, 0.135 * w], [0.251, 0.119 * w], [0.243, 0.1095 * w], [0.236, 0.108 * w]], SG, 'paint');
        S.lathe([[0.236, 0.075 * w], [0.2555, 0.068 * w], [0.2555, -0.19 * w], ...flange(-1).reverse()], SG, main ? 'shield' : 'paint');
        if (q) S.web({ n: 12, r0: 0.118, r1: 0.236, rc: 0.1765, ht: 0.032, hr: 0.0225, f, th: 0.024, m: 'paint', k: q > 1 ? 6 : 3, q: q > 1 ? 40 : 24 });
        else { S.lathe([[0.236, f(0.236)], [0.2, f(0.2)]], SG, 'paint'); S.lathe([[0.2, f(0.2) - 0.004], [0.154, f(0.154) - 0.004]], SG, 'black'); S.lathe([[0.154, f(0.154)], [0.118, f(0.118)]], SG, 'paint'); }

        S.lathe([[0.118, f(0.118)], [0.1115, 0.149 * w], [0.106, 0.158 * w], [0.1035, 0.178 * w], [0.1035, 0.204 * w], [0.1075, 0.208 * w], [0.1075, 0.217 * w], [0.104, 0.2205 * w], [0.092, 0.2205 * w]], SG, 'paint');
        S.lathe([[0.0975, 0.2205 * w], [0.0975, 0.2285 * w], [0.0955, 0.2305 * w], [0.073, 0.2305 * w], [0.069, 0.236 * w], [0.066, 0.258 * w], [0.0605, 0.2705 * w], [0.05, 0.277 * w], [0.03, 0.2795 * w], [0, 0.28 * w]], q > 1 ? 64 : 24, 'alu');
        S.lathe([[0.118, f(0.118) - 0.024], [0.112, 0.06 * w], [0.112, -0.11 * w], [0.1, -0.125 * w], [0.088, -0.125 * w]].reverse(), q > 1 ? 48 : 20, 'paint');
        if (!main) {
          if (q) S.at([0, 0, -0.045 * w], [0, 0, -1], () => S.web({ n: 12, r0: 0.112, r1: 0.2555, rc: 0.182, ht: 0.034, hr: 0.028, f: (r) => 0.02 * Math.max(0, (0.2555 - r) / 0.14), th: 0.02, m: 'paint', k: 3, q: 24 })); else S.lathe([[0.112, -0.06 * w], [0.2555, -0.045 * w]], SG, 'paint');
          S.lathe([[0.075, -0.13 * w], [0.1, -0.13 * w], [0.1, -0.118 * w]], 32, 'black'); }
        if (!q) return S.build();

        S.ring(NB, 0.2175, f(0.2175), (x, y, a) => S.bolt([x, y, a], [0, 0, 1], 0.0098, 'bolt', bo), TAU / NB / 2);
        S.ring(8, 0.0855, 0.2305 * w, (x, y, a) => S.bolt([x, y, a], [0, 0, 1], 0.005, 'steel', { lod: q, stud: false }));
        if (main) {
          S.ring(NK, 0.2475, 0, (x, y, a, t) => { const c = Math.cos(t), s = Math.sin(t); S.at([x, y, -0.085], [c, s, 0], () => { S.box([0, 0, 0], q > 1 ? [0.022, 0.022, 0.014] : [0.02, 0.02, 0.012], 'steel', 0.002); }); S.rod([x, y, -0.206], [x, y, 0.05], 0.0085, 'steel', 8); if (q > 1) S.bolt([0.2475 * c, 0.2475 * s, -0.206], [0, 0, -1], 0.007, 'steel', { lod: 2, stud: false }); });
          for (let i = 0; i < 4; i++) { const a = -0.168 + i * 0.0496; S.lathe([[0.142, a - 0.0115], [0.236, a - 0.0115], [0.239, a - 0.009], [0.239, a + 0.009], [0.236, a + 0.0115], [0.142, a + 0.0115], [0.142, a - 0.0115]], q > 1 ? 72 : 36, 'rotor'); if (q > 1) S.ring(NK * 2, 0.2395, a, (x, y, z, t) => S.at([x, y, z], [Math.cos(t), Math.sin(t), 0], () => S.box([0, 0, 0], [0.024, 0.026, 0.004], 'steel', 0.001))); } }
        if (q < 2) return S.build();

        const fc = (r, t) => [r * Math.cos(t), r * Math.sin(t), f(r)]; const v0 = fc(0.1335, 0.26), v1 = fc(0.1335, 0.26 + Math.PI), v2 = fc(0.1335, 0.26 + Math.PI / 2);
        S.at(v0, [0.1, 0.03, 1], () => { S.lathe([[0.0105, 0], [0.0105, 0.005], [0, 0.005]], 6, 'brass', { flat: true }); S.lathe([[0.0055, 0.005], [0.0055, 0.026], [0.0072, 0.027], [0.0072, 0.04], [0.006, 0.042], [0, 0.042]], 14, 'brass'); });
        S.at(v1, [0, 0, 1], () => { S.lathe([[0.012, 0], [0.012, 0.007], [0, 0.007]], 6, 'steel', { flat: true }); S.lathe([[0.009, 0.007], [0.009, 0.018], [0.0075, 0.02], [0.003, 0.02], [0.003, 0.016], [0, 0.016]], 16, 'red'); });
        S.at(v2, [0, 0, 1], () => { S.lathe([[0.0125, 0], [0.0125, 0.009], [0, 0.009]], 6, 'steel', { flat: true }); S.lathe([[0.0085, 0.009], [0.0085, 0.036], [0.007, 0.038], [0, 0.038]], 16, 'plate'); });
        { const c = Math.cos(0.26 + Math.PI / 2), s = Math.sin(0.26 + Math.PI / 2), g = (r, a) => [r * c, r * s, a]; S.hose([g(0.1335, f(0.1335) + 0.036), g(0.131, f(0.1335) + 0.056), g(0.118, 0.2 * w + 0.012), g(0.104, 0.232 * w), g(0.088, 0.24 * w), g(0.067, 0.246 * w)], 0.0026, 'braid', 7, 5); S.box(g(0.1005, 0.2235 * w), [0.012, 0.012, 0.006], 'steel', 0.001); }
        for (let i = 0; i < 4; i++) { const t = 0.26 + Math.PI / 4 + i * Math.PI / 2, p = fc(0.1335, t); S.at(p, [0, 0, 1], () => { S.lathe([[0.0095, 0], [0.0095, 0.006], [0, 0.006]], 6, 'steel', { flat: true }); S.lathe([[0.0048, 0.0062], [0, 0.0062]], 10, 'red'); }); }
        for (const [t, a, b] of [[1.25, 0.034, 0.013], [4.1, 0.026, 0.01]]) S.at([0.2492 * Math.cos(t), 0.2492 * Math.sin(t), 0.178 * w], [-Math.cos(t), -Math.sin(t), 0], () => S.box([0, 0, -0.0069], [b, a, 0.0015], 'plate', 0.0004));
        S.lathe([[0.0295, 0.2797 * w], [0.0295, 0.283 * w], [0.026, 0.285 * w], [0, 0.285 * w]], 6, 'steel', { flat: true });
        S.lathe([[0.0965, 0.215 * w], [0.0988, 0.218 * w], [0.0965, 0.221 * w]], 64, 'black');
        return S.build();
      };
