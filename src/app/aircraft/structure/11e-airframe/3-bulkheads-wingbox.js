        const chord = (z, y) => hwS(z, y) - 0.03;
        { const z = 32.95, P = []; for (let i = 0; i < N; i++) P.push(skP(z, i / N * TAU, 0.03)); const c = P3(z, 1.3, 0); for (let i = 0; i < N; i++) K.tri(c, P[i], P[(i + 1) % N], C.web); K.poly(P, 'h', true);
          for (let l = -1.5; l <= 1.51; l += 0.3) { const y0 = lowY(z, Math.abs(l)) + 0.05, y1 = topYl(z, Math.abs(l)) - 0.05; if (y1 - y0 > 0.4) K.box(P3(z + 0.07, (y0 + y1) / 2, l), [0.13 * S747, (y1 - y0) * S747, 0.03 * S747], C.beam); }
          for (const y of [-0.05, 0.6, 1.3, 2.0, 2.7]) { const w = chord(z, y); if (w > 0.3) K.box(P3(z + 0.05, y, 0), [0.09 * S747, 0.05 * S747, 2 * w * S747], C.frame); } }

        { const z0 = -26.75, RZ = []; for (let i = 0; i < N; i++) RZ.push(skP(z0, i / N * TAU, 0.04)); const c = P3(z0, cM(z0), 0), at = (i, t) => { const p = mix(c, RZ[i % N], t); return [p[0] - 1.25 * S747 * (1 - t * t), p[1], p[2]]; }, NT = 6;
          for (let k = 0; k < NT; k++) for (let i = 0; i < N; i++) K.quad(at(i, k / NT), at(i + 1, k / NT), at(i + 1, (k + 1) / NT), at(i, (k + 1) / NT), C.web);
          for (let i = 0; i < N; i += 3) { const P = []; for (let k = 1; k <= NT; k++) P.push(add(at(i, k / NT), [-0.02 * S747, 0, 0])); K.tube(P, 0.022 * S747, C.beam, { seg: 5, cap: false }); K.poly(P, 's'); }
          for (const t of [0.25, 0.5, 0.75, 1]) { const P = []; for (let i = 0; i < N; i++) P.push(add(at(i, t), [-0.03 * S747, 0, 0])); K.poly(P, t === 1 ? 'h' : 's', true); } }

        const xLE = WING_LE[0][0], cR = WING_LE[0][0] - WING_TE[0][0], XU = (u) => xLE - cR * u, box = (u, l, h) => [XU(u), wingMidY(S747 * Math.abs(l)) + h * (WS.hT(0, u) - 0.022), S747 * l];
        for (const [u, w, main] of [[WS.U_FS, 1.13, 1], [0.24, 3.25, 0], [0.33, 3.25, 0], [0.42, 3.25, 1], [0.51, 3.25, 0], [WS.U_RS, 1.13, 1]]) {
          K.quad(box(u, -w, -1), box(u, w, -1), box(u, w, 1), box(u, -w, 1), main ? C.beam : C.web);
          for (const h of [-1, 1]) { const a = box(u, -w, h), b = box(u, w, h), e = (main ? 0.09 : 0.05) * S747; K.quad(add(a, [-e, 0, 0]), add(b, [-e, 0, 0]), add(b, [e, 0, 0]), add(a, [e, 0, 0]), C.steel); K.line(a, b, 'h'); }
          for (let l = -w + 0.15; l < w; l += 0.3) { const a = box(u, l, -0.96), b = box(u, l, 0.96), e = 0.05 * S747; K.quad(a, b, add(b, [e, 0, 0]), add(a, [e, 0, 0]), C.frame); K.line(add(a, [e, 0, 0]), add(b, [e, 0, 0]), 's'); }
          if (!main) for (const l of [-1.65, 1.65, 0]) K.loop(add(box(u, l, 0), [0.004, 0, 0]), [0, 0.3 * S747, 0], [0, 0, 0.2 * S747], 's', 16);
        }
        for (const h of [-1, 1]) for (let l = -3.15; l <= 3.16; l += 0.21) { const P = []; for (let k = 0; k <= 6; k++) P.push(box(WS.U_FS + (WS.U_RS - WS.U_FS) * k / 6, l, h * 0.99)); K.poly(P, 'f'); }
        for (const l of [-2.6, 0, 2.6]) { const A = [], B = []; for (let k = 0; k <= 8; k++) { const u = WS.U_FS + (WS.U_RS - WS.U_FS) * k / 8; A.push(box(u, l, -1)); B.push(box(u, l, l ? 1 : -0.45)); } K.strip(A, B, C.web); K.poly(A, 'h'); K.poly(B, 'h'); }

        const yK1 = (z) => z > zRS ? -1.53 : -1.25; for (const l of [-0.3, 0.3]) { const A = [], B = []; for (let z = zFS + 0.4; z >= WELL; z -= 0.8) { A.push(P3(z, -2.02, l)); B.push(P3(z, yK1(z), l)); } K.strip(A, B, C.web); K.tube(A, 0.045 * S747, C.steel, { seg: 6 }); K.tube(B, 0.04 * S747, C.steel, { seg: 6 }); K.poly(B, 'h');
          for (let i = 0; i < A.length - 1; i++) { K.line(A[i], B[i], 's'); K.line(i % 2 ? A[i] : B[i], i % 2 ? B[i + 1] : A[i + 1], 'f'); K.loop(add(mix(A[i], B[i + 1], 0.5), [0, 0, 0.004 * Math.sign(l)]), [0.12 * S747, 0, 0], [0, 0.11 * S747, 0], 'f', 10); } }
        for (let z = zFS + 0.4; z >= WELL; z -= 0.8) { K.rod(P3(z, -2.02, -0.3), P3(z, -2.02, 0.3), 0.022 * S747, C.frame, { seg: 5 }); K.rod(P3(z, yK1(z), -0.3), P3(z, yK1(z), 0.3), 0.022 * S747, C.frame, { seg: 5 }); }
