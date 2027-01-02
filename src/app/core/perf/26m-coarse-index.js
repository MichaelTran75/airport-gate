    const coarse = (() => {
      const CELL = [0.03, 0.13], SHADE = 0.12, K = 0.95, THIN = 4.8, st = { on: !/[?&]ci=off/.test(location.search), n: 0, full: 0, at: [0, 0, 0], kb: 0, ms: 0, lv: 0, down: 0 }, _N = new THREE.Matrix3(); window.__ci = st;
      let H = new Int32Array(0), D = new Int32Array(0); const h3 = (a, b, c) => { let h = Math.imul(a, 73856093) ^ Math.imul(b, 19349663) ^ Math.imul(c, 83492791); h ^= h >>> 15; h = Math.imul(h, 0x85EBCA6B); return h ^ h >>> 13; };

      let pool = {}; const tmp = (k, C, n, v = 0) => { let a = pool[k]; if (!a || a.length < n) a = pool[k] = new C(Math.ceil(n * 1.3)); return a.fill(v, 0, n); };
      const room = (T, n) => { let c = 64; while (c < n * 2) c *= 2; if (T.length < c) return [new Int32Array(c), c - 1]; T.fill(0, 0, c); return [T, c - 1]; };

      const level = (g, I, n, cell, smooth, bare, W, drop, id) => {
        const A = g.attributes, P = A.position.array, nv = A.position.count, N = smooth && A.normal ? A.normal.array : null, z = N && A.normal.itemSize, big = N && N.constructor === Float32Array ? 2 : N && N.constructor === Int16Array ? 1 / 16384 : 1 / 64, C = [], rep = tmp('rep', Int32Array, nv, -1), q = tmp('q', Int32Array, nv * 3), e = tmp('e', Int32Array, nv); let m;
        if (!bare) for (const s in A) if (s !== 'position' && s !== 'normal' && s !== 'xr') { const a = A[s], w = a.itemSize * a.array.BYTES_PER_ELEMENT / 4; if (w % 1) return [null, null]; C.push([new Int32Array(a.array.buffer, a.array.byteOffset, nv * w), w]); }
        const V = smooth || bare ? W.B : W; [H, m] = room(H, nv);
        for (let i = 0; i < nv; i++) {
          const r = V.root[i]; thin = !bare && W.cnt[W.root[i]] <= 12 && W.len[W.root[i]] > 1.5 * cell ? 2 : V.per[r] < THIN * cell && V.len[r] > 0.6 * cell ? 1 : 0, k = thin > 1 ? 50 / cell : thin ? THIN / Math.max(V.per[r], cell * 0.02) : 1 / cell;
          const a = q[i * 3] = Math.floor(P[i * 3] * k), b = q[i * 3 + 1] = Math.floor(P[i * 3 + 1] * k), c = q[i * 3 + 2] = Math.floor(P[i * 3 + 2] * k); let x = thin ? r + 1 : 0; if (N) x = Math.floor(N[i * z] * big) * 25 + Math.floor(N[i * z + 1] * big) * 5 + Math.floor(N[i * z + 2] * big); for (const [s, w] of C) for (let j = 0; j < w; j++) x = Math.imul(x ^ s[i * w + j], 0x9E3779B1); e[i] = x;
          let p = (h3(a, b, c) ^ x) & m; for (;;) { const t = H[p] - 1; if (t < 0) { H[p] = i + 1; rep[i] = i; break; } if (e[t] === x && q[t * 3] === a && q[t * 3 + 1] === b && q[t * 3 + 2] === c) { rep[i] = t; break; } p = p + 1 & m; }
        }
        const O = tmp('O' + id, Uint32Array, n); let o = 0; [D, m] = room(D, n / 3);
        for (let i = 0; i < n; i += 3) {
          if (drop && W.down[i / 3]) continue; let a = rep[I[i]], b = rep[I[i + 1]], c = rep[I[i + 2]]; if (a === b || b === c || a === c) continue; if (b < a && b < c) { const t = a; a = b; b = c; c = t; } else if (c < a && c < b) { const t = c; c = b; b = a; a = t; }
          let p = h3(a, b, c) & m; for (;;) { const t = D[p] - 1; if (t < 0) { D[p] = o + 1; O[o++] = a; O[o++] = b; O[o++] = c; break; } if (O[t] === a && O[t + 1] === b && O[t + 2] === c) break; p = p + 1 & m; }
        }
        return [rep, o && o < n * 0.8 ? O.subarray(0, o) : null];
      };

      const parts = (g, I, n, M) => {
        const P = g.attributes.position.array, nv = g.attributes.position.count, root = tmp('root', Int32Array, nv), body = tmp('body', Int32Array, nv), B = tmp('B', Float32Array, nv * 6), S = tmp('S', Float64Array, nv * 4), per = tmp('per', Float32Array, nv), all = tmp('all', Float32Array, nv), cnt = tmp('cnt', Int32Array, nv), lenB = tmp('lenB', Float32Array, nv), len = tmp('len', Float32Array, nv); for (let i = 0; i < nv; i++) { root[i] = body[i] = i; B[i * 6] = B[i * 6 + 1] = B[i * 6 + 2] = 1e9; B[i * 6 + 3] = B[i * 6 + 4] = B[i * 6 + 5] = -1e9; }
        { const F = new Int32Array(P.buffer, P.byteOffset, nv * 3); let m; [H, m] = room(H, nv); for (let i = 0; i < nv; i++) { const a = F[i * 3], b = F[i * 3 + 1], c = F[i * 3 + 2]; let p = h3(a, b, c) & m; for (;;) { const t = H[p] - 1; if (t < 0) { H[p] = i + 1; break; } if (F[t * 3] === a && F[t * 3 + 1] === b && F[t * 3 + 2] === c) { body[i] = t; break; } p = p + 1 & m; } } }
        const top = (R, i) => { while (R[i] !== i) i = R[i] = R[R[i]]; return i; }; for (const R of [root, body]) for (let i = 0; i < n; i += 3) { const a = top(R, I[i]), b = top(R, I[i + 1]), c = top(R, I[i + 2]), m = Math.min(a, b, c); R[a] = R[b] = R[c] = m; }
        for (let i = 0; i < nv; i++) { const r = root[i] = top(root, i); body[i] = top(body, i); for (let j = 0; j < 3; j++) { const v = P[i * 3 + j]; if (v < B[r * 6 + j]) B[r * 6 + j] = v; if (v > B[r * 6 + 3 + j]) B[r * 6 + 3 + j] = v; } }
        for (let i = 0; i < n; i += 3) { const r = body[I[i]], a = I[i] * 3, b = I[i + 1] * 3, c = I[i + 2] * 3, x = P[b] - P[a], y = P[b + 1] - P[a + 1], z = P[b + 2] - P[a + 2], u = P[c] - P[a], v = P[c + 1] - P[a + 1], w = P[c + 2] - P[a + 2], X = y * w - z * v, Y = z * u - x * w, Z = x * v - y * u; q = Math.hypot(X, Y, Z); per[root[I[i]]] += q / 2; cnt[root[I[i]]]++; all[r] += q; S[r * 4] += X; S[r * 4 + 1] += Y; S[r * 4 + 2] += Z; S[r * 4 + 3] += X * (P[a] - P[r * 3]) + Y * (P[a + 1] - P[r * 3 + 1]) + Z * (P[a + 2] - P[r * 3 + 2]); }

        const down = tmp('down', Uint8Array, n / 3); if (M) { const E = M.elements; for (let i = 0; i < n; i += 3) { const r = body[I[i]], V = S[r * 4 + 3]; if (!(Math.hypot(S[r * 4], S[r * 4 + 1], S[r * 4 + 2]) < 0.002 * all[r]) || Math.abs(V) < 1e-9 * all[r]) continue; const a = I[i] * 3, b = I[i + 1] * 3, c = I[i + 2] * 3, x = P[b] - P[a], y = P[b + 1] - P[a + 1], z = P[b + 2] - P[a + 2], u = P[c] - P[a], v = P[c + 1] - P[a + 1], w = P[c + 2] - P[a + 2], X = y * w - z * v, Y = z * u - x * w, Z = x * v - y * u, ny = E[1] * X + E[4] * Y + E[7] * Z; if ((V > 0 ? ny : -ny) < -0.995 * Math.hypot(E[0] * X + E[3] * Y + E[6] * Z, ny, E[2] * X + E[5] * Y + E[8] * Z)) { down[i / 3] = 1; st.down++; } } }
        for (let i = 0; i < nv; i++) if (root[i] === i) { len[i] = Math.hypot(B[i * 6 + 3] - B[i * 6], B[i * 6 + 4] - B[i * 6 + 1], B[i * 6 + 5] - B[i * 6 + 2]); per[i] /= len[i] || 1; }
        for (let i = 0; i < nv; i++) { const r = body[i]; lenB[r] = Math.max(lenB[r], Math.hypot(P[i * 3] - P[r * 3], P[i * 3 + 1] - P[r * 3 + 1], P[i * 3 + 2] - P[r * 3 + 2])); }
        for (let i = 0; i < nv; i++) if (body[i] === i) all[i] /= 2 * (lenB[i] || 1);
        return { root, per, len, down, cnt, B: { root: body, per: all, len: lenB } };
      };
      const unit = (o) => { const u = o.userData; if (u.unit === undefined) { const A = o.instanceMatrix, a = A.array; let k = 0; if (A.usage !== THREE.DynamicDrawUsage && a) for (let i = 0; i < a.length; i += 16) k = Math.max(k, Math.hypot(a[i], a[i + 1], a[i + 2]), Math.hypot(a[i + 4], a[i + 5], a[i + 6]), Math.hypot(a[i + 8], a[i + 9], a[i + 10])); u.unit = k; } return u.unit; };
      const add = (o, g) => {
        const ix = g.index; if (!st.on || !o.isMesh || g.__ci || o.isInstancedMesh && !unit(o) || Array.isArray(o.material) || !ix || ix.count < 600 || g.groups.length || g.drawRange.count !== Infinity || g.isInstancedBufferGeometry || ix.usage === THREE.DynamicDrawUsage) return;
        const t0 = performance.now(); o.updateWorldMatrix(true, false); const s = (Math.cbrt(Math.abs(o.matrixWorld.determinant())) || 1) * (o.isInstancedMesh ? unit(o) : 1), n = ix.count, I = ix.array, mt = o.material, W = parts(g, I, n, o.isInstancedMesh || mt.transparent || mt.side === THREE.BackSide ? null : _N.getNormalMatrix(o.matrixWorld)), sm = !g.userData.flat, [, l0] = level(g, I, n, CELL[0] / s, sm, false, W, true, 0), [, l1] = level(g, I, n, CELL[1] / s, sm, false, W, true, 1), two = mt.side === THREE.DoubleSide, L = [l0, l1, o.castShadow ? level(g, I, n, SHADE / s, false, true, W, two, 2)[1] : null], near = l1 || l0; if (l0 && l1 && l1.length > 0.8 * l0.length) L[1] = null; if (two && near && L[2] && L[2].length > 0.6 * near.length) L[2] = null;
        const r = [n], T = L.filter(Boolean), A = new I.constructor(n + T.reduce((x, l) => x + l.length, 0)); A.set(I); let at = n; for (const l of L) if (l) { A.set(l, at); r.push([at, l.length]); at += l.length; } else r.push(r.length > 1 ? r[r.length - 1] : [0, n]);
        g.setIndex(new THREE.BufferAttribute(A, 1, ix.normalized)); g.__ci = r; g.setDrawRange(0, n); st.n++; st.full += n / 3; st.at[0] += r[1][1] / 3; st.at[1] += r[2][1] / 3; st.at[2] += r[3][1] / 3; st.kb += (at - n) * I.BYTES_PER_ELEMENT / 1024; st.ms += performance.now() - t0;
      };
      const pick = (list, lv) => { for (let i = 0; i < list.length; i++) { const g = list[i].geometry, r = g.__ci; if (!r) continue; const d = g.drawRange; if (lv) { d.start = r[lv][0]; d.count = r[lv][1]; } else { d.start = 0; d.count = r[0]; } } };
      const main = (cam) => { if (!cam.isOrthographicCamera) return 0; const px = (cam.right - cam.left) / cam.zoom / renderer.domElement.width; return CELL[1] < px * K ? 2 : CELL[0] < px * K ? 1 : 0; };
      return { st, add, free() { H = D = new Int32Array(0); pool = {}; }, install() {
        if (!st.on) return; const R = renderer, go = R._renderObjects; let base = 0;

        R._renderObjects = function (list, cam, scn, ...x) { const sh = !!scn.overrideMaterial; if (!sh) st.lv = base = main(cam); pick(list, sh ? 3 : base); try { return go.call(this, list, cam, scn, ...x); } finally { pick(list, sh ? base : 0); } };
      } };
    })();
