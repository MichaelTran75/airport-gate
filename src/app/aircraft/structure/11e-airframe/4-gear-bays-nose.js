        for (const l of [-2.4, -1.6, -0.8, 0, 0.8, 1.6, 2.4]) K.box(P3((zRS + WELL) / 2, 0.38, l), [(zRS - WELL) * S747, 0.15 * S747, 0.06 * S747], C.beam);
        for (const z of [zFS + 0.35, WELL]) { const yT = 0.45, P = []; for (let i = 0; i <= 30; i++) { const y = lowY(z, 0) + 0.03 + (yT - lowY(z, 0) - 0.03) * i / 30; P.push(P3(z, y, hwS(z, y) - 0.03)); } K.strip(P, P.map(p => [p[0], p[1], -p[2]]), C.web); K.poly(P, 'h'); K.poly(P.map(p => [p[0], p[1], -p[2]]), 'h');
          for (let l = -2.7; l <= 2.71; l += 0.3) { const y0 = lowY(z, Math.abs(l)) + 0.05; if (yT - y0 > 0.2) K.box(P3(z - 0.05, (y0 + yT) / 2, l), [0.1 * S747, (yT - y0) * S747, 0.025 * S747], C.frame); } for (const y of [-0.3, -1.1]) K.box(P3(z - 0.04, y, 0), [0.08 * S747, 0.05 * S747, 2 * (hwS(z, y) - 0.08) * S747], C.beam); }
        for (const sg of [-1, 1]) { const a = WS.PT(sg, WS.yOf(8.2), 0.61, 0), b = P3(0.35, -0.42, sg * 2.95), n = 10; const A = [], B = []; for (let i = 0; i <= n; i++) { const p = mix(a, b, i / n), h = (0.13 + 0.08 * i / n) * S747; A.push(add(p, [0, h, 0])); B.push(add(p, [0, -h, 0])); }
          for (const o of [-0.09, 0.09]) K.strip(A.map(p => add(p, [o * S747, 0, 0])), B.map(p => add(p, [o * S747, 0, 0])), C.steel); for (const Q of [A, B]) { K.strip(Q.map(p => add(p, [-0.1 * S747, 0, 0])), Q.map(p => add(p, [0.1 * S747, 0, 0])), C.beam); K.poly(Q, 'h'); } for (let i = 0; i <= n; i++) K.line(add(A[i], [0.095 * S747, 0, 0]), add(B[i], [0.095 * S747, 0, 0]), 's'); }

        for (const r of GEAR_RIG) if (r.kind === 'wing') {
          const C = GEAR_CFG_P.wing, V = (p) => [p.x, p.y, p.z], go = (p, b) => add(V(p), [b[2] * S747, b[0] * S747, -r.u * (b[1] + b[3]) * S747]), T = r.pin.T, a = V(T), b = go(T, C.beam), d = SX.nrm([b[0] - a[0], 0, b[2] - a[2]]), q = [-d[2], 0, d[0]], lift = [0, 0.14 * S747, 0];
          const rail = (p0, p1, w) => { K.rod(p0, add(p1, d, 0.12 * S747), w, C0.steel, { seg: 6, ink: 's' }); for (const t of [0.06, 0.53, 1]) K.box(mix(p0, p1, t), [0.12 * S747, 0.13 * S747, 0.05 * S747], C0.beam, { ry: Math.atan2(-d[2], d[0]), ink: 'f' }); }, C0 = SX.COL;
          for (const s of [-1, 1]) rail(add(add(a, q, s * 0.26 * S747), lift), add(add(b, q, s * 0.26 * S747), lift), 0.035 * S747);
          K.rod(add(V(r.pin.W), lift), add(go(r.pin.W, C.hang), lift), 0.03 * S747, C0.steel, { seg: 6, ink: 's' });
        }

        for (const s of [-1, 1]) { const A = [], B = []; for (let z = 27.35; z <= 31.55; z += 0.35) { A.push(P3(z, Math.max(lowY(z, 0.72) + 0.02, -1.6), s * 0.76)); B.push(P3(z, 0.42, s * 0.76)); } K.poly(A, 'h'); K.poly(B, 'h'); for (let i = 0; i < A.length; i++) { K.box(mix(A[i], B[i], 0.5), [0.035 * S747, B[i][1] - A[i][1], 0.07 * S747], C.frame); } K.strip(B, B.map(p => add(p, [0, -0.14 * S747, 0])), C.beam); }
        for (let z = 27.35; z <= 31.55; z += 0.7) K.box(P3(z, 0.4, 0), [0.05 * S747, 0.1 * S747, 1.5 * S747], C.beam);

        { const c = P3(34.2, 1.25, 0), U = [-0.1 * S747, 0.42 * S747, 0], V = [0, 0, 0.42 * S747], R = K.loop(c, U, V, 'h', 28), R2 = K.loop(add(c, [-0.05 * S747, -0.01, 0]), U, V, 's', 28); K.fan(R, C.air); K.fan(R2, C.mech); K.strip([...R, R[0]], [...R2, R2[0]], C.steel);
          for (let i = -4; i <= 4; i++) { const w = Math.sqrt(1 - (i / 5) ** 2); K.line(add(add(c, U, i / 5), V, -w), add(add(c, U, i / 5), V, w), 'f'); }
          K.rod(P3(33.05, 1.25, 0), P3(33.75, 1.25, 0), 0.07 * S747, C.mech, { ink: 's' }); K.box(P3(33.85, 1.25, 0), [0.2 * S747, 0.24 * S747, 0.3 * S747], C.lru); K.rod(P3(33.95, 1.25, -0.3), P3(33.95, 1.25, 0.3), 0.035 * S747, C.steel); K.rod(P3(33.95, 1.05, 0.18), P3(34.15, 0.95, 0.18), 0.02 * S747, C.mech);
          for (const y of [0.55, 1.95]) { K.box(P3(33.55, y, 0), [0.05 * S747, 0.07 * S747, 0.7 * S747], C.org); K.rod(P3(33.05, y, 0), P3(33.53, y, 0), 0.02 * S747, C.mech); } }
        K.build(plane, { name: 'airframe' });
        window.__frames = FR.length;
      })();
