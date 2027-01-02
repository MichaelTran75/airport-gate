      {
        const I = INT, { CA, SX0, SZ0, HL, SR, SY, BY, per, pitch, nT, pos } = I.line;

        { const F = I.flow, W = [0, 4, 1, 4, 2, 4, 3, 4, 0, 4, 2, 4], CX = [62.9, 65.25, 67.0, 68.8], N = W.length, D = 3 * pitch, y = 0.005, taken = new Set(), R = [];
          const spiral = (zc) => { const P = []; for (let k = 0; k <= 30; k++) { const a = Math.PI / 2 - (1 - k / 30) * 2.5 * Math.PI; P.push([CKX - 0.27 * Math.cos(a), 2.32 - 1.52 * k / 30 + 0.02, zc - 0.27 * Math.sin(a)]); } return [...P, [77.0, 0.57, zc - 0.27], [77.2, BY + y, zc - 0.5], [77.2, BY + y, 7.0]]; };
          const pre = CKZ.map(spiral), C = Math.max(...pre.map(F.size)), scan = [0, 1].map(s => [[77.2, BY + y, 7.0], ...(s ? [[75.35, BY + y, 7.0], [75.35, BY + y, 2.3]] : [[77.2, BY + y, 2.3], [77.2, 0.55, 2.16]]), [75.35, 0.6 + y, 2.16], [74.98, 0.6 + y, 2.16]]), SL = Math.max(...scan.map(F.size));
          const feed = [[74.98, 0.6 + y, 2.16], [70.5, SY, 2.16], [70.2, SY + 0.03, 2.18], [69.2, SY + 0.03, 2.78], [68.9, SY + 0.015, 2.9]], l0 = 2 * HL + Math.PI * SR + HL - (68.9 - SX0), up = (v, m, r) => r + Math.ceil((v - r) / m - 1e-6) * m;
          const q1 = up(C + SL + F.size(feed), pitch, l0), ring = (l) => { const [x, z] = pos((((l % per) + per) % per) / per); return [SX0 + x, SY + 0.015, SZ0 + z]; };
          W.forEach((e, c) => {
            const lx = per + (e < 4 ? CX[e] - SX0 + HL : 2 * HL + SR * 0.88), on = Array.from({ length: Math.ceil((lx - l0) / 0.1) + 1 }, (_, i, a) => ring(Math.min(lx, l0 + i * 0.1))), q2 = q1 + lx - l0, A = CA[e < 4 ? 0 : 1], end = on[on.length - 1]; let out, l1, q3;
            if (e < 4) { const x = CX[e], dx = x - 64.5; out = [end, [x, SY + 0.01, 9.24], [x, 0.785, 10.25], [x, 0.725, 12.62]]; l1 = dx < A.hl ? dx + A.hl : 2 * A.hl + A.r * Math.asin((dx - A.hl) / A.r); out.push(A.at(l1)); q3 = up(q2 + F.size(out), D, l1); while (taken.has((((c - Math.round((q3 - l1) / D)) % N) + N) % N)) q3 += D; taken.add((((c - Math.round((q3 - l1) / D)) % N) + N) % N); }
            else { out = [end, [71.9, SY + 0.025, 8.05], [72.62, 1.265, 8.75], [72.62, 1.465, 10.6], [72.62, 1.465, 28.12], [68.68, 1.445, 28.12], [68.68, 0.745, 29.62]]; l1 = 2 * A.hl + A.r * Math.asin((68.68 - 65 - A.hl) / A.r); out.push(A.at(l1)); q3 = q2 + F.size(out); }
            const l2 = e < 4 ? 2 * A.hl + Math.PI * A.r + 2 * A.hl + 1.6 : l1 + A.L - 1.2, last = Array.from({ length: Math.ceil((l2 - l1) / 0.15) + 1 }, (_, i) => A.at(Math.min(l2, l1 + i * 0.15)));
            const own = pre[c % 3], p = F.path([[own, 0], [scan[c % 2], SL], [feed, q1 - C - SL], [on, lx - l0], [out, q3 - q2], [last, l2 - l1]], { soft: 0.12 }); p.off = C - F.size(own); p.lx = e < 4 ? q2 - p.off : 1e9; R.push(p); });
          const n = Math.ceil(Math.max(...R.map(p => p.off + p.L)) / D / N) * N;

          const tip = new Float32Array(nT), wrap = (a, m) => ((a % m) + m) % m;
          F.run({ n, gap: D, pathOf: R, parts: () => F.bag(), fade: 0.45, pre: () => tip.fill(0), seen: (k, s, U) => { const p = R[k % N], d = s - p.lx; if (d < -0.35 || d > 0.7) return; const l = lx4(W[k % N]) + d, e = d < 0 ? 1 + d / 0.35 : 1 - d / 0.7; tip[wrap(Math.round((l - U) / pitch), nT)] = 0.5 * e * e * (3 - 2 * e); } });
          const lx4 = (e) => per + CX[Math.min(3, e)] - SX0 + HL, TP = F.path(F.arc((l) => l, 0, per - 0.05, (l) => { const p = ring(l); p[1] = SY - 0.02; return p; }), { closed: true }); TP.ds *= per / TP.L; TP.L = per;
          F.run({ path: TP, n: nT, gap: TP.L / nT, roll: (k) => tip[k], parts: (k) => [{ k: 'box', s: [0.34, 0.03, 0.44], at: [0, 0, 0], c: k % 9 ? I.C.dsteel : I.C.paint, ink: 1 }] }); }
      }
