      const wellY = (z, l) => wingMidY(l * S747) + wingHalfT(gx(z), l * S747) - 0.014;
      const WELL_OPEN = [];
      const aftW = (z) => Math.min(2.5, 2.87 * (z < -3.55 ? 1 - 0.5 * (-3.55 - z) / 5.41 : 1) - 0.06);
      { const K = S747, [a, b, w0, w1] = SLOT, Y = (y) => gy(y), roof = (x, l) => wellY(zOf(x), l / K);
        for (const s of [1, -1]) { const n = s > 0 ? 'R' : 'L', add = (id, x0, x1, l0, l1, lim, min) => WELL_OPEN.push({ id: id + n, s, x0: gx(x0), x1: gx(x1), l0: l0 * K, l1: l1 * K, lim, min }), skin = (x, l) => bellyLow(x, l) + 0.05 * K;
          const front = () => Y(0.5), aft = () => Y(-0.1);
          add('bayF', -0.55, 2.45, 0.2, 2.7, front, skin); add('bayB', -5.05, -0.6, 0.2, 2.4, (x, l) => { const w = aftW(zOf(x)) + 0.06, k = (l / K - 0.06) / w; return k < 0.97 ? Math.min(Y(-0.1), Y(-1.096) + 0.55 * w / 2.87 * Math.sqrt(1 - k * k)) : -9; }, skin);
          add('wing0', -0.55, 2.45, 0.34, 2.7, front); add('wing0', a, b, 2.7, w0, roof); add('wing0', a, b, w0, 2.88, (x, l) => wingBotY(x, l) - 0.004);
          add('slot', a, b, 2.7, w1, roof);
          const cl = (q) => (CHAN.c + CHAN.m * (zOf(q[0]) - 0.4)) * K; add('chan', CHAN.z0, 1.1, 4.3, 5.6, (x, l) => wingBotY(x, l) + 0.1 * K); WELL_OPEN[WELL_OPEN.length - 1].f = [(q) => cl(q) + CHAN.w * K - s * q[2], (q) => s * q[2] - cl(q) + CHAN.w * K];
          add('body0', -2.615, -0.6, 0.34, 2.37, aft); add('body1', -4.22, -2.615, 0.34, 1.215, aft); add('body2', -5.05, -2.615, 1.215, 2.37, aft); }
        WELL_OPEN.push({ id: 'bayN', s: 0, x0: gx(27.6), x1: gx(31.6), l0: -1, l1: 0.8 * K, lim: () => Y(0.52), min: (x, l) => NOSE_LOW(x, l) + 0.05 * K }, { id: 'nose0', s: 0, x0: gx(27.6), x1: gx(28.995), l0: -1, l1: 0.74 * K, lim: () => Y(-0.6) }, { id: 'nose1', s: 0, x0: gx(28.995), x1: gx(31.5), l0: -1, l1: 0.74 * K, lim: () => Y(-0.5) }); }
      const LIDS = [];
      function cutSkin(o) {
        const g = o.geometry, P = g.attributes.position; if (!P || !P.count) return; const st = o.isLineSegments ? 2 : o.isMesh ? 3 : 0; if (!st) return;
        o.updateWorldMatrix(true, false); const M = new THREE.Matrix4().copy(plane.matrixWorld).invert().multiply(o.matrixWorld), v = new THREE.Vector3(), N = P.count, Q = new Float32Array(N * 3);
        for (let i = 0; i < N; i++) { v.fromBufferAttribute(P, i).applyMatrix4(M); Q[i * 3] = v.x; Q[i * 3 + 1] = v.y; Q[i * 3 + 2] = v.z; }
        const names = Object.keys(g.attributes), S = names.map(n => g.attributes[n].itemSize), off = []; let W = 3; for (const s of S) { off.push(W); W += s; }
        const vert = (i) => { const r = [Q[i * 3], Q[i * 3 + 1], Q[i * 3 + 2]]; names.forEach((n, k) => { const A = g.attributes[n]; for (let c = 0; c < S[k]; c++) r.push(A.array[i * S[k] + c]); }); return r; };
        const mixV = (a, b, t) => a.map((q, i) => q + (b[i] - q) * t);
        const half = (poly, f) => {
          const I = [], O = [], n = poly.length; if (st === 2) { const [a, b] = poly, fa = f(a), fb = f(b); if (fa >= 0 && fb >= 0) return [poly, null]; if (fa <= 0 && fb <= 0) return [null, poly]; const m = mixV(a, b, fa / (fa - fb)); return fa > 0 ? [[a, m], [m, b]] : [[m, b], [a, m]]; }
          for (let i = 0; i < n; i++) { const a = poly[i], b = poly[(i + 1) % n], fa = f(a), fb = f(b); if (fa >= 0) I.push(a); if (fa <= 0) O.push(a); if ((fa > 0 && fb < 0) || (fa < 0 && fb > 0)) { const m = mixV(a, b, fa / (fa - fb)); I.push(m); O.push(m); } }
          return [I.length > 2 && I.some(q => f(q) > 1e-7) ? I : null, O.length > 2 && O.some(q => f(q) < -1e-7) ? O : null];
        };
        const ix = g.index, cnt = ix ? ix.count : N, keep = [], extra = [], lid = {}; let hit = 0;
        for (let i = 0; i + st <= cnt; i += st) {
          let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let k = 0; k < st; k++) { const q = ix ? ix.array[i + k] : i + k; const x = Q[q * 3], z = Q[q * 3 + 2]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (z < z0) z0 = z; if (z > z1) z1 = z; }
          let R = null; if ((x1 > -2 && x0 < 1.8 && z1 > -2.3 && z0 < 2.3) || (x1 > 13 && x0 < 15)) for (const r of WELL_OPEN) if (x1 > r.x0 && x0 < r.x1 && (r.s ? (r.s > 0 ? z1 > r.l0 && z0 < r.l1 : z0 < -r.l0 && z1 > -r.l1) : z1 > -r.l1 && z0 < r.l1)) (R || (R = [])).push(r);
          if (!R) { for (let k = 0; k < st; k++) keep.push(ix ? ix.array[i + k] : i + k); continue; }
          const id = []; for (let k = 0; k < st; k++) id.push(ix ? ix.array[i + k] : i + k);
          let todo = [id.map(vert)], cut = false;
          for (const r of R) { const next = [];
            for (const poly of todo) { let I = poly; const out = [], s = r.s || 1;
              for (const f of [(q) => q[0] - r.x0, (q) => r.x1 - q[0], (q) => (r.s ? s * q[2] - r.l0 : q[2] + r.l1), (q) => r.l1 - s * q[2], ...(r.f || [])]) { const [a, b] = half(I, f); if (b) out.push(b); I = a; if (!I) break; }
              if (I) { let cx = 0, cy = 0, cz = 0; for (const q of I) { cx += q[0]; cy += q[1]; cz += q[2]; } const n = I.length; if (cy / n < r.lim(cx / n, Math.abs(cz / n)) && !(r.min && cy / n < r.min(cx / n, Math.abs(cz / n)))) { (lid[r.id] || (lid[r.id] = [])).push(I); next.push(...out); cut = true; continue; } }
              next.push(poly); }
            todo = next; }
          if (!cut) { for (const q of id) keep.push(q); continue; }
          hit++; extra.push(...todo);
        }
        if (!hit) return;
        const tri = (polys, out) => { for (const p of polys) for (let k = 1; k < p.length - (st === 3 ? 1 : 0); k++) st === 3 ? out.push(p[0], p[k], p[k + 1]) : out.push(p[0], p[1]); return out; };
        const make = (idx, more, indexed) => {
          const G = new THREE.BufferGeometry(), base = indexed ? N : idx.length; names.forEach((n, k) => { const A = g.attributes[n], s = S[k], B = new Float32Array((base + more.length) * s);
            if (indexed) B.set(A.array.subarray ? A.array.subarray(0, N * s) : A.array); else for (let i = 0; i < idx.length; i++) for (let c = 0; c < s; c++) B[i * s + c] = A.array[idx[i] * s + c];
            more.forEach((q, i) => { let L = 1; if (n === 'normal') L = Math.hypot(q[off[k]], q[off[k] + 1], q[off[k] + 2]) || 1; for (let c = 0; c < s; c++) B[(base + i) * s + c] = q[off[k] + c] / L; }); G.setAttribute(n, new THREE.BufferAttribute(B, s)); });
          if (indexed) G.setIndex(idx.concat(more.map((_, i) => N + i))); return G; };
        const all = [], runs = {}; for (const id in lid) { if (st === 2 || id.startsWith('bay')) continue; const a = all.length; tri(lid[id], all); runs[id] = [a, all.length - a]; }

        const body = tri(extra, []), nb = keep.length + body.length, at0 = ix ? N : keep.length, G = make(keep, body.concat(all), !!ix), I = ix ? G.index.array : null, n = nb + all.length, A = new (at0 + body.length + all.length > 65535 ? Uint32Array : Uint16Array)(n + n % 2);
        for (let i = 0; i < n; i++) A[i] = I ? I[i] : i; G.setIndex(new THREE.BufferAttribute(A, 1)); G.setDrawRange(0, n); o.geometry = G; g.dispose();
        if (all.length) G.index.setUsage(THREE.DynamicDrawUsage), LIDS.push({ m: o, runs, at: nb, v0: at0 + body.length, last: null }); return o;
      }
