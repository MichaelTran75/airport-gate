        const WS_TOP = [[0, 4.872, 30.826], [0.144, 4.872, 30.812], [0.326, 4.872, 30.762], [0.538, 4.872, 30.613], [0.744, 4.872, 30.306], [0.823, 4.872, 30.090], [0.998, 4.873, 29.552]];
        const WS_BOT = [[0, 4.274, 31.551], [0.205, 4.257, 31.529], [0.423, 4.223, 31.495], [0.727, 4.295, 31.220], [0.976, 4.316, 30.787], [1.262, 4.231, 30.081], [1.483, 4.155, 29.552]];
        const band = (u, v) => {
          const s = u < 0 ? -1 : 1, a = Math.min(6, Math.abs(u)), i = Math.min(5, Math.floor(a)), f = a - i, q = [];
          for (let k = 0; k < 3; k++) { const b = WS_BOT[i][k] + (WS_BOT[i + 1][k] - WS_BOT[i][k]) * f, t = WS_TOP[i][k] + (WS_TOP[i + 1][k] - WS_TOP[i][k]) * f; q.push(b + (t - b) * v); }
          q[0] *= s; return L3(q);
        };
        const lenUV = (u, v, du, dv) => { const e = 1e-4, p = band(u, v), q = band(u + du * e, v + dv * e); return Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) / e; };
        const bandN = (u, v) => { const e = 1e-4, p = band(u, v), n = unit(crs(sub(band(u + e, v), p), sub(band(u, v + e), p))); return outward(p, n) ? n : n.map(t => -t); };

        const paneLoop = (ub0, ut0, ub1, ut1, vb, vt, rc) => {
          const C = [[ub0, vb], [ub1, vb], [ut1, vt], [ut0, vt]], out = [];
          for (let k = 0; k < 4; k++) {
            const P0 = C[(k + 3) % 4], P1 = C[k], P2 = C[(k + 1) % 4];
            const [A, B] = [P0, P2].map(Q => { const d = [Q[0] - P1[0], Q[1] - P1[1]], l = Math.hypot(d[0], d[1]); d[0] /= l; d[1] /= l; const s = rc / lenUV(P1[0], P1[1], d[0], d[1]); return [P1[0] + d[0] * s, P1[1] + d[1] * s]; });
            for (const t of [0, 1 / 3, 2 / 3, 1]) { const a = (1 - t) * (1 - t), b = 2 * t * (1 - t), c = t * t; out.push([a * A[0] + b * P1[0] + c * B[0], a * A[1] + b * P1[1] + c * B[1]]); }
          }
          return out;
        };
        const PANES = [paneLoop(0.29, 0.39, 3.82, 3.77, 0.09, 0.91, 0.022),
                       paneLoop(4.12, 4.15, 4.86, 4.81, 0.105, 0.89, 0.018),
                       paneLoop(5.095, 5.095, 5.897, 5.897, 0.10, 0.908, 0.018)];

        { const all = []; PANES.forEach((pl, a) => pl.forEach((q, b) => all.push({ u: q[0], a, b }))); all.sort((p, q) => p.u - q.u);
          let g = []; const flush = () => { if (g.length) { const m = g.reduce((s, e) => s + e.u, 0) / g.length; g.forEach(e => { PANES[e.a][e.b][0] = m; }); } g = []; };
          for (const e of all) { if (g.length && e.u - g[0].u > 0.004) flush(); g.push(e); } flush(); }

        const brk = [0, 1, 2, 3, 4, 5, 6]; PANES.forEach(pl => pl.forEach(q => brk.push(q[0]))); brk.sort((a, b) => a - b);
        const US = []; for (const u of brk) if (!US.length || u - US[US.length - 1] > 1e-5) US.push(u);
        const paneSpan = (uL, uR) => {
          const um = (uL + uR) / 2;
          for (const pl of PANES) {
            let lo = null, hi = null;
            for (let k = 0; k < pl.length; k++) {
              const a = pl[k], b = pl[(k + 1) % pl.length]; if ((a[0] - um) * (b[0] - um) >= 0) continue;
              const f = (u) => a[1] + (b[1] - a[1]) * (u - a[0]) / (b[0] - a[0]), vm = f(um);
              if (!lo || vm < lo.vm) lo = { vm, f }; if (!hi || vm > hi.vm) hi = { vm, f };
            }
            if (lo && hi && hi.vm > lo.vm + 1e-6) return [[lo.f(uL), lo.f(uR)], [hi.f(uL), hi.f(uR)]];
          }
          return null;
        };
        const SLABS = [];
        for (let k = 0; k < US.length - 1; k++) {
          const uL = US[k], uR = US[k + 1], sp = paneSpan(uL, uR), bd = sp ? [[0, 0], sp[0], sp[1], [1, 1]] : [[0, 0], [1, 1]];
          SLABS.push({ uL, uR, bd, glass: sp ? 1 : -1 });
          SLABS.push({ uL: -uR, uR: -uL, bd: bd.map(([a, b]) => [b, a]), glass: sp ? 1 : -1 });
        }

        const UB = [...US.slice(1).map(u => -u).reverse(), ...US], BR = [];
        UB.forEach(u => BR.push([u, 0])); UB.slice().reverse().forEach(u => BR.push([u, 1]));
        const BD = [];
        for (let k = 0; k < BR.length; k++) {
          const a = BR[k], b = BR[(k + 1) % BR.length], n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]) / 0.02, Math.abs(b[1] - a[1]) / 0.025)));
          for (let j = 0; j < n; j++) { const t = j / n, u = a[0] + (b[0] - a[0]) * t, v = a[1] + (b[1] - a[1]) * t, p = band(u, v); BD.push({ u, v, p, x: p[0], phi: phiOf(p), real: j === 0 }); }
        }
        const NB = BD.length;
