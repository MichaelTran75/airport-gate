      (function wingStructure() {
        const C = SX.COL, { add, mix, sub, len } = SX, { yOf, LEx, TEx, hT, PT, U_FS, U_RS } = WS, m = S747;
        const uAt = (x, y) => (LEx(y) - x) / (LEx(y) - TEx(y)), YR0 = yOf(1.11), YR1 = yOf(33.4);
        const K = SX.Kit();
        for (const sg of [1, -1]) {
          const pt = (y, u, h) => PT(sg, y, u, h * hT(y, u)), YS = []; for (let s = 1.11; s < 33.41; s += 0.62) YS.push(yOf(s));

          const spar = (u, s1, web) => { const Y = YS.filter(y => y <= yOf(s1)), A = Y.map(y => pt(y, u, -0.93)), B = Y.map(y => pt(y, u, 0.93)); if (web) K.strip(A, B, C.beam);
            for (const P of [A, B]) { K.strip(P.map(p => add(p, [-0.05 * m, 0, 0])), P.map(p => add(p, [0.05 * m, 0, 0])), C.steel); K.poly(P, 'h'); }
            for (let s = 1.3; s < s1; s += 0.31) { const y = yOf(s); K.quad(pt(y, u, -0.9), pt(y, u, 0.9), add(pt(y, u, 0.9), [-0.05 * m, 0, 0]), add(pt(y, u, -0.9), [-0.05 * m, 0, 0]), C.frame); K.line(add(pt(y, u, -0.9), [-0.05 * m, 0, 0]), add(pt(y, u, 0.9), [-0.05 * m, 0, 0]), 'f'); } };
          spar(U_FS, 33, false); spar(U_RS, 32.2, false); spar(0.375, 21.6, true);

          const ribs = [];
          for (let s = 3.4; s < 33; s += 0.68) {
            const y0 = yOf(s), X = (y) => LEx(y) + (TEx(y) - LEx(y)) * U_RS, e = 0.4, dx = (X(y0 + e) - X(y0 - e)) / (2 * e), L = Math.hypot(1, dx), n = s < 4.2 ? [1, 0] : [1 / L, -dx / L], x0 = X(y0);
            const P = [], q = (t) => { const x = x0 + n[0] * t, y = y0 + n[1] * t; return [y, uAt(x, y)]; }; let lo = 0, hi = 14 * m; for (let k = 0; k < 26; k++) { const t = (lo + hi) / 2, [y, u] = q(t); if (y > YR1 || u < U_FS) hi = t; else lo = t; }
            if (lo < 0.25 * m) continue; for (let k = 0; k <= 10; k++) P.push(q(lo * k / 10)); ribs.push(P);
            const seal = [12.24, 21.76, 30.6].some(v => Math.abs(s - v) < 0.35), A = P.map(([y, u]) => pt(y, u, -0.9)), B = P.map(([y, u]) => pt(y, u, 0.9)); K.strip(A, B, seal ? C.comp : C.web); K.poly(A, 's'); K.poly(B, 's'); K.line(A[0], B[0], 's'); K.line(A[10], B[10], 's');
            const nH = Math.max(3, Math.round(lo / (0.62 * m))), dir = [n[0], 0, sg * n[1]];
            for (let k = 0; k < nH; k++) { const [y, u] = q(lo * (k + 0.5) / nH), h = hT(y, u); if (!seal) for (const o of [-1, 1]) K.loop(add(pt(y, u, 0), [o * 0.003 * -n[1], 0, o * 0.003 * n[0]]), dir.map(v => v * Math.min(0.2 * m, h * 0.55)), [0, h * 0.45, 0], 'f', 12); const [yb, ub] = q(lo * k / nH); K.line(pt(yb, ub, -0.88), pt(yb, ub, 0.88), 'f'); }
          }

          for (let d = 0.4; d < 7.6; d += 0.42) for (const h of [-1, 1]) { const A = [], B = []; for (const y of YS) { const u = U_RS - d * m / (LEx(y) - TEx(y)); if (u < U_FS + 0.012 || y < yOf(1.7)) break; A.push(pt(y, u, h * 0.955)); B.push(add(pt(y, u, h * 0.955), [0, -h * Math.min(0.055 * m, hT(y, u) * 0.25), 0])); } if (A.length > 1) { K.strip(A, B, C.frame); K.poly(B, 'f'); } }

          for (let s = 3.9; s < 33.2; s += 0.42) { const y = yOf(s), A = [], B = []; for (let k = 0; k <= 5; k++) { const u = 0.012 + (U_FS - 0.014) * k / 5; A.push(pt(y, u, -0.86)); B.push(pt(y, u, 0.86)); } K.strip(A, B, C.web); K.poly(B, 'f'); K.poly(A, 'f'); K.line(A[5], B[5], 'f'); }
          for (let s = 3.7; s < 29.6; s += 0.9) { const y = yOf(s), A = [], B = []; for (let k = 0; k <= 4; k++) { const u = U_RS + 0.003 + 0.135 * k / 4; A.push(pt(y, u, -0.8)); B.push(pt(y, u, 0.8 - 0.7 * k / 4)); } K.strip(A, B, C.web); K.poly(A, 'f'); K.poly(B, 's'); }
        }
        K.build(plane, { name: 'wing' });

        for (const M of WS.mov) {
          const pt = (y, u, h) => PT(M.sg, y, u, h * hT(y, u)), a = yOf(M.a + 0.05), b = yOf(M.b - 0.05), U = (y, f) => { const q = typeof M.u0 === 'function' ? M.u0(y) : M.u0; return q + (M.u1 - q) * f; }, n = Math.max(3, Math.round((b - a) / (0.45 * m)));
          for (const f of [0.22, 0.62]) { const A = [], B = []; for (let k = 0; k <= n; k++) { const y = a + (b - a) * k / n, u = U(y, f); A.push(pt(y, u, -0.78)); B.push(pt(y, u, 0.78)); } K.strip(A, B, C.beam); K.poly(A, 's'); K.poly(B, 's'); }
          for (let k = 0; k <= n; k++) { const y = a + (b - a) * k / n, A = [], B = []; for (let j = 0; j <= 5; j++) { const f = 0.08 + 0.88 * j / 5, h = 0.8 * Math.min(1, 0.55 + f * 2); A.push(pt(y, U(y, f), -h)); B.push(pt(y, U(y, f), h)); } K.strip(A, B, C.web); K.poly(A, 'f'); K.poly(B, 'f'); }
          K.build(M.g, { origin: M.H, name: 'mov' });
        }

        for (const T of TAILS) {
          const at = (P, y) => { for (let i = 0; i < P.length - 1; i++) if (y <= P[i + 1][1]) return P[i][0] + (P[i + 1][0] - P[i][0]) * Math.max(0, (y - P[i][1]) / (P[i + 1][1] - P[i][1])); return P[P.length - 1][0]; };
          const pt = (y, u, h) => { const l = at(T.le, y), t = at(T.te, y); return [l + (t - l) * u, y, h * T.D(y, l - t) / 2 * tChord(u)]; }, pre = (g) => { if (T.flip !== null) g.rotateX(T.flip ? -Math.PI / 2 : Math.PI / 2); };
          const y1 = T.yMax * 0.975, uF = 0.14, uR = T.uH - 0.05, st = 0.34 * m * 1.6, fin = T.flip === null;
          for (const u of fin ? [uF, 0.38, uR] : [uF, uR]) { const A = [], B = [], n = 18; for (let k = 0; k <= n; k++) { const y = 0.02 + (y1 - 0.02) * k / n; A.push(pt(y, u, -0.92)); B.push(pt(y, u, 0.92)); } K.strip(A, B, C.beam); K.poly(A, 'h'); K.poly(B, 'h'); for (let y = 0.1; y < y1; y += 0.32 * m) K.line(pt(y, u, -0.9), pt(y, u, 0.9), 'f'); }
          for (let y = 0.06; y < y1; y += st) { const A = [], B = []; for (let k = 0; k <= 10; k++) { const u = 0.015 + (uR - 0.015) * k / 10; A.push(pt(y, u, -0.9)); B.push(pt(y, u, 0.9)); } K.strip(A, B, C.web); K.poly(A, 's'); K.poly(B, 's'); for (let k = 0; k < 5; k++) { const u = uF + (uR - uF) * (k + 0.5) / 5, h = T.D(y, at(T.le, y) - at(T.te, y)) / 2; K.loop(add(pt(y, u, 0), [0, 0.003, 0]), [0.11 * m, 0, 0], [0, 0, h * 0.42], 'f', 10); } }
          for (let k = 1; k < 9; k++) for (const h of [-1, 1]) { const u = uF + (uR - uF) * k / 9, P = [], n = 14; for (let j = 0; j <= n; j++) P.push(pt(0.02 + (y1 - 0.02) * j / n, u, h * 0.95)); K.strip(P, P.map(p => add(p, [0, 0, -h * 0.045 * m])), C.frame); K.poly(P, 'f'); }
          K.build(T.root, { pre, name: 'tail' });
          for (const M of T.mov) { const n = Math.max(4, Math.round((M.b - M.a) / (0.42 * m))), a = M.a + 0.03, b = M.b - 0.03; for (const f of [0.12, 0.45]) { const u = T.uH + (1 - T.uH) * f, A = [], B = []; for (let k = 0; k <= n; k++) { const y = a + (b - a) * k / n; A.push(pt(y, u, -0.8)); B.push(pt(y, u, 0.8)); } K.strip(A, B, C.beam); K.poly(A, 's'); K.poly(B, 's'); }
            for (let k = 0; k <= n; k++) { const y = a + (b - a) * k / n, A = [], B = []; for (let j = 0; j <= 4; j++) { const u = T.uH + (1 - T.uH) * (0.06 + 0.9 * j / 4), h = j ? 0.82 : 0.5; A.push(pt(y, u, -h)); B.push(pt(y, u, h)); } K.strip(A, B, C.web); K.poly(A, 'f'); K.poly(B, 'f'); }
            K.build(M.g, { pre, origin: M.H, name: 'mov' }); }
        }

        const polyY = (P, x) => { let r = null; for (let i = 0; i < P.length - 1; i++) { const [a, b] = [P[i], P[i + 1]]; if ((x - a[0]) * (x - b[0]) <= 0 && a[0] !== b[0]) { const v = a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); r = r === null ? v : Math.max(r, v); } } return r; };
        for (const Y of PYLS) {
          const xF = Y.lower[0][0], tip = Y.lower[Y.lower.length - 1][0], up = Y.upper.concat([Y.lower[0]]), lo = (x) => polyY(Y.lower, x), hi = (x) => polyY(up, x), x0 = xF - 0.5, x1 = tip + 0.75; Y.lo = lo; Y.hi = hi; Y.x0 = x0; Y.x1 = x1;
          const S = [], n = Math.round((x0 - x1) / 0.17); for (let k = 0; k <= n; k++) { const x = x0 + (x1 - x0) * k / n, a = lo(x), b = hi(x); if (a === null || b === null || b - a < 0.07) continue; S.push([x, a + 0.03, b - 0.03]); }
          Y.S = S; const wz = 0.1; for (const s of [-1, 1]) { const A = S.map(([x, a]) => [x, a, Y.ez + s * wz]), B = S.map(([x, , b]) => [x, b, Y.ez + s * wz]); K.tube(A, 0.014, C.steel, { seg: 5 }); K.tube(B, 0.014, C.steel, { seg: 5 }); K.poly(A, 's'); K.poly(B, 's'); for (let i = 0; i < S.length - 1; i++) K.line(i % 2 ? A[i] : B[i], i % 2 ? B[i + 1] : A[i + 1], 'f'); }
          S.forEach(([x, a, b], i) => { const e = 0.03, z = Y.ez, main = i % 4 === 0; for (const s of [-1, 1]) K.quad([x, a, z + s * wz], [x, b, z + s * wz], [x, b, z + s * (wz - e)], [x, a, z + s * (wz - e)], C.beam); for (const [y, q] of [[a, 1], [b, -1]]) K.quad([x, y, z - wz], [x, y, z + wz], [x, y + q * e, z + wz], [x, y + q * e, z - wz], C.beam); K.poly([[x, a, z - wz], [x, b, z - wz], [x, b, z + wz], [x, a, z + wz]], main ? 'h' : 's', true); });
          for (const f of [0.06, 0.62]) { const [x, a] = S[Math.floor(f * (S.length - 1))]; K.box([x, a - 0.015, Y.ez], [0.09, 0.05, 0.26], C.lru, { ink: 'h' }); for (const s of [-1, 1]) K.rod([x, a - 0.02, Y.ez + s * 0.08], [x - 0.02, a - 0.1, Y.ez + s * 0.12], 0.012, C.steel, { seg: 6 }); }
        }
        K.build(plane, { name: 'wing' });
      })();
