    class Nums {
      constructor(n = 96) { this.a = new Float32Array(n); this.length = 0; }
      room(k) { const n = this.length + k; if (n > this.a.length) { const b = new Float32Array(Math.max(n, this.a.length * 2)); b.set(this.a.subarray(0, this.length)); this.a = b; } return this.a; }
      put(p) { const a = this.room(3), i = this.length; a[i] = p[0]; a[i + 1] = p[1]; a[i + 2] = p[2]; this.length = i + 3; }
      put3(x, y, z) { const a = this.room(3), i = this.length; a[i] = x; a[i + 1] = y; a[i + 2] = z; this.length = i + 3; }
      all(A) { const a = this.room(A.length); a.set(A, this.length); this.length += A.length; }
      take() { const b = this.a.slice(0, this.length); this.a = null; this.length = 0; return b; }
    }
    const geoFast = (() => {
      let T = new Int32Array(1 << 12), E = new Int32Array(1 << 12);
      const grow = (A, n) => { let c = 1 << 12; while (c < n * 2) c *= 2; if (A.length < c) return new Int32Array(c); A.fill(0, 0, c); return A; }, cap = (n) => { let c = 1 << 12; while (c < n * 2) c *= 2; return c; };

      const ids = (R, n) => {
        T = grow(T, n); const mask = cap(n) - 1, id = new Int32Array(n), first = new Int32Array(n); let u = 0;
        for (let i = 0; i < n; i++) {
          const x = R[i * 3], y = R[i * 3 + 1], z = R[i * 3 + 2]; let h = Math.imul(x | 0, 73856093) ^ Math.imul(y | 0, 19349663) ^ Math.imul(z | 0, 83492791); h ^= h >>> 15; h = Math.imul(h, 0x9E3779B1); h ^= h >>> 13; let p = h & mask;
          for (;;) { const t = T[p]; if (!t) { T[p] = ++u; first[u - 1] = i; id[i] = u - 1; break; } const f = first[t - 1] * 3; if (R[f] === x && R[f + 1] === y && R[f + 2] === z) { id[i] = t - 1; break; } p = (p + 1) & mask; }
        }
        return [id, u];
      };
      const plain = (a) => a && !a.isInterleavedBufferAttribute && !a.normalized && a.itemSize === 3 && a.array.constructor === Float32Array;
      const sane = (R) => { for (let i = 0; i < R.length; i++) if (!(R[i] > -2e9 && R[i] < 2e9)) return false; return true; };
      function edges(g, deg = 1) {
        const at = g.attributes.position; if (!plain(at)) return new THREE.EdgesGeometry(g, deg); const P = at.array, ix = g.index && g.index.array, cnt = ix ? ix.length : at.count, nv = at.count;
        const R = new Float64Array(nv * 3); for (let i = 0; i < R.length; i++) R[i] = Math.round(P[i] * 1e4); if (!sane(R)) return new THREE.EdgesGeometry(g, deg);
        const [id] = ids(R, nv), lim = Math.cos(THREE.MathUtils.DEG2RAD * deg), nt = Math.ceil(cnt / 3), ne = nt * 3, NM = new Float64Array(nt * 3);

        E = grow(E, ne); const mask = cap(ne) - 1, a0 = new Int32Array(ne), b0 = new Int32Array(ne), va = new Int32Array(ne), vb = new Int32Array(ne), tr = new Int32Array(ne), live = new Uint8Array(ne), out = new Nums(1024); let n = 0;
        const find = (a, b) => { let h = Math.imul(a, 0x9E3779B1) ^ Math.imul(b + 1, 0x85EBCA6B); h ^= h >>> 15; let p = h & mask; for (;;) { const t = E[p]; if (!t) return ~p; if (a0[t - 1] === a && b0[t - 1] === b) return t - 1; p = (p + 1) & mask; } };
        const seg = (i, j) => { const o = out.room(6), q = out.length; i *= 3; j *= 3; o[q] = P[i]; o[q + 1] = P[i + 1]; o[q + 2] = P[i + 2]; o[q + 3] = P[j]; o[q + 4] = P[j + 1]; o[q + 5] = P[j + 2]; out.length = q + 6; };
        for (let f = 0, t = 0; f < cnt; f += 3, t++) {
          const i = ix ? ix[f] : f, j = ix ? ix[f + 1] : f + 1, k = ix ? ix[f + 2] : f + 2, A = i * 3, B = j * 3, C = k * 3;
          const x1 = P[C] - P[B], y1 = P[C + 1] - P[B + 1], z1 = P[C + 2] - P[B + 2], x2 = P[A] - P[B], y2 = P[A + 1] - P[B + 1], z2 = P[A + 2] - P[B + 2]; let nx = y1 * z2 - z1 * y2, ny = z1 * x2 - x1 * z2, nz = x1 * y2 - y1 * x2; const q = nx * nx + ny * ny + nz * nz;
          if (q > 0) { const s = 1 / Math.sqrt(q); nx *= s; ny *= s; nz *= s; } else nx = ny = nz = 0; NM[t * 3] = nx; NM[t * 3 + 1] = ny; NM[t * 3 + 2] = nz;
          const p0 = id[i], p1 = id[j], p2 = id[k]; if (p0 === p1 || p1 === p2 || p2 === p0) continue;
          for (let e = 0; e < 3; e++) {
            const v = e === 0 ? i : e === 1 ? j : k, w = e === 0 ? j : e === 1 ? k : i, a = id[v], b = id[w], r = find(b, a);
            if (r >= 0 && live[r]) { const m = tr[r] * 3; if (nx * NM[m] + ny * NM[m + 1] + nz * NM[m + 2] <= lim) seg(v, w); live[r] = 0; }
            else { const s = find(a, b); if (s < 0) { E[~s] = n + 1; a0[n] = a; b0[n] = b; va[n] = v; vb[n] = w; tr[n] = t; live[n++] = 1; } }
          }
        }
        for (let e = 0; e < n; e++) if (live[e]) seg(va[e], vb[e]);
        const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.BufferAttribute(out.take(), 3)); return o;
      }
      function creased(g0, ang = Math.PI / 3) {
        if (!plain(g0.attributes.position)) return toCreasedNormals(g0, ang); const g = g0.index ? g0.toNonIndexed() : g0, P = g.attributes.position.array, n = g.attributes.position.count, nt = Math.ceil(n / 3), mul = (1 + 1e-10) * 1e2, lim = Math.cos(ang);
        const R = new Int32Array(n * 3); for (let i = 0; i < R.length; i++) R[i] = ~~(P[i] * mul); const [id, u] = ids(R, n), NM = new Float64Array(nt * 3);
        for (let t = 0; t < nt; t++) { const A = t * 9, B = A + 3, C = A + 6, x1 = P[C] - P[B], y1 = P[C + 1] - P[B + 1], z1 = P[C + 2] - P[B + 2], x2 = P[A] - P[B], y2 = P[A + 1] - P[B + 1], z2 = P[A + 2] - P[B + 2], x = y1 * z2 - z1 * y2, y = z1 * x2 - x1 * z2, z = x1 * y2 - y1 * x2, s = 1 / (Math.sqrt(x * x + y * y + z * z) || 1); NM[t * 3] = x * s; NM[t * 3 + 1] = y * s; NM[t * 3 + 2] = z * s; }
        const at = new Int32Array(u + 1), of = new Int32Array(n); for (let i = 0; i < n; i++) at[id[i] + 1]++; for (let i = 0; i < u; i++) at[i + 1] += at[i]; const w = at.slice(0, u); for (let i = 0; i < n; i++) of[w[id[i]]++] = (i / 3 | 0) * 3;
        const N = new Float32Array(n * 3);
        for (let i = 0; i < n; i++) { const t = (i / 3 | 0) * 3, a = NM[t], b = NM[t + 1], c = NM[t + 2]; let x = 0, y = 0, z = 0; for (let k = at[id[i]], e = at[id[i] + 1]; k < e; k++) { const m = of[k]; if (a * NM[m] + b * NM[m + 1] + c * NM[m + 2] > lim) { x += NM[m]; y += NM[m + 1]; z += NM[m + 2]; } } const s = 1 / (Math.sqrt(x * x + y * y + z * z) || 1); N[i * 3] = x * s; N[i * 3 + 1] = y * s; N[i * 3 + 2] = z * s; }
        g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); return g;
      }
      return { edges, creased, free() { T = E = new Int32Array(0); } };
    })(), fastEdges = geoFast.edges, fastCreased = geoFast.creased;
