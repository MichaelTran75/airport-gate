      (function buildNose() {
        const TAU = Math.PI * 2;
        const L3 = (q) => [gx(q[2]), gy(q[1]) - FY, S747 * q[0]];
        const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
        const crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
        const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
        const unit = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
        const outward = (p, n) => dot(n, [0.4, p[1] - cOffX(p[0]), p[2]]) >= 0;

        const base = (x, phi) => { const r = rOfX(x), d = hullDeform(x, -r * Math.sin(phi), r * Math.cos(phi)), dy = d.y - d.cy; return { cy: d.cy, dy, dz: d.z, r0: Math.hypot(dy, d.z) }; };
        const NT = [];
        { const V = []; for (let k = 0; k < NOSE_V.length; k += 3) V.push(L3([NOSE_V[k], NOSE_V[k + 1], NOSE_V[k + 2]]));
          for (let k = 0; k < NOSE_I.length; k += 3) { const a = V[NOSE_I[k]], b = V[NOSE_I[k + 1]], c = V[NOSE_I[k + 2]]; NT.push({ a, e1: sub(b, a), e2: sub(c, a), x0: Math.min(a[0], b[0], c[0]) - 1e-4, x1: Math.max(a[0], b[0], c[0]) + 1e-4 }); } }
        const NBX = 64, bx0N = Math.min(...NT.map(q => q.x0)), bxS = NBX / (Math.max(...NT.map(q => q.x1)) - bx0N), BKT = Array.from({ length: NBX }, () => []);
        const bin = (x) => Math.min(NBX - 1, Math.max(0, Math.floor((x - bx0N) * bxS)));
        NT.forEach(q => { for (let b = bin(q.x0); b <= bin(q.x1); b++) BKT[b].push(q); });
        const rayGLB = (x, cy, ey, ez, r0) => {
          let hit = -1; const d = [0, ey, ez];
          for (const q of BKT[bin(x)]) {
            if (x < q.x0 || x > q.x1) continue;
            const p = crs(d, q.e2), det = dot(q.e1, p); if (Math.abs(det) < 1e-12) continue;
            const inv = 1 / det, s0 = [x - q.a[0], cy - q.a[1], -q.a[2]], u = dot(s0, p) * inv; if (u < -1e-6 || u > 1 + 1e-6) continue;
            const qq = crs(s0, q.e1), v = dot(d, qq) * inv; if (v < -1e-6 || u + v > 1 + 1e-6) continue;
            const t = dot(q.e2, qq) * inv; if (t > 0 && (hit < 0 || Math.abs(t - r0) < Math.abs(hit - r0))) hit = t;
          }
          return hit;
        };
        const RZ0 = 26.0, RDZ = 0.1, RNR = 99, RNC = 120, dRf = new Float32Array(RNR * RNC), hasR = new Uint8Array(RNR * RNC);
        for (let i = 0; i < RNR; i++) {
          const x = gx(RZ0 + i * RDZ);
          for (let c = 0; c < RNC; c++) {
            const b = base(x, c * TAU / RNC); if (b.r0 < 1e-4 || Math.atan2(b.dy, Math.abs(b.dz)) < 0.33) continue;
            const t = rayGLB(x, b.cy, b.dy / b.r0, b.dz / b.r0, b.r0);
            if (t > 0 && Math.abs(t - b.r0) < 0.4) { dRf[i * RNC + c] = t - b.r0; hasR[i * RNC + c] = 1; }
          }
        }
        const smooth = (passes, both) => {
          for (let p = 0; p < passes; p++) {
            const src = dRf.slice();
            for (let i = 0; i < RNR; i++) for (let c = 0; c < RNC; c++) {
              const k = i * RNC + c; if (!hasR[k]) continue; let s0 = 0, w0 = 0;
              for (let a = both ? -1 : 0; a <= (both ? 1 : 0); a++) for (let b = -1; b <= 1; b++) {
                const i2 = i + b; if (i2 < 0 || i2 >= RNR) continue; const k2 = i2 * RNC + (c + a + RNC) % RNC; if (!hasR[k2]) continue;
                const w = (2 - Math.abs(a)) * (2 - Math.abs(b)); s0 += w * src[k2]; w0 += w;
              }
              dRf[k] = s0 / w0;
            }
          }
        };
        smooth(3, true); smooth(5, false);
        const dRat = (x, phi) => {
          const fi = (zOf(x) - RZ0) / RDZ; if (fi <= 0 || fi >= RNR - 1) return 0;
          const i0 = Math.floor(fi), ti = fi - i0, fc = ((phi / TAU * RNC) % RNC + RNC) % RNC, c0 = Math.floor(fc) % RNC, c1 = (c0 + 1) % RNC, tc = fc - Math.floor(fc);
          const g = (i, c) => dRf[i * RNC + c];
          return (g(i0, c0) * (1 - tc) + g(i0, c1) * tc) * (1 - ti) + (g(i0 + 1, c0) * (1 - tc) + g(i0 + 1, c1) * tc) * ti;
        };
        const NX0 = gx(26.2), NX1 = gx(27.5), NXA = gx(35.55), NXB = gx(35.8);
        const skinAt = (x, phi) => {
          const b = base(x, phi); let r = b.r0;
          if (x > NX0 && b.r0 > 1e-6) { const w = ss(NX0, NX1, x) * ss(0.35, 0.70, Math.atan2(b.dy, Math.abs(b.dz))) * (1 - ss(NXA, NXB, x)); if (w > 0) r += w * dRat(x, phi); }
          const ey = b.r0 > 1e-9 ? b.dy / b.r0 : 0, ez = b.r0 > 1e-9 ? b.dz / b.r0 : 0;
          return { p: [x, b.cy + ey * r, ez * r], cy: b.cy, ey, ez, r };
        };
        const phiOf = (p) => {
          const x = p[0], tg = Math.atan2(p[1] - cOffX(x), p[2]);
          const f = (phi) => { const b = base(x, phi), d = Math.atan2(b.dy, b.dz) - tg; return Math.atan2(Math.sin(d), Math.cos(d)); };
          let lo = -tg - 0.7, hi = -tg + 0.7;
          for (let k = 0; k < 32; k++) { const m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m; }
          return (((lo + hi) / 2) % TAU + TAU) % TAU;
        };
