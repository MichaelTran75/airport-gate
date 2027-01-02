    const meshPack = (() => {
      const st = { on: !/[?&]pack=off/.test(location.search), ms: 0, n: 0, from: 0, to: 0, weld: 0 }, seen = new WeakSet(), conv = new WeakMap(), own = new WeakSet();
      const live = (a) => !a || a.isInterleavedBufferAttribute || a.isInstancedBufferAttribute || a.usage === THREE.DynamicDrawUsage;
      const to4 = (a, C, k) => {
        let r = conv.get(a); if (r && r.array.constructor === C) return r; const s = a.array, n = a.count, d = new C(n * 4), w = C === Uint8Array ? 255 : 0;
        for (let i = 0, j = 0, q = 0; i < n; i++, j += 3, q += 4) { d[q] = Math.round(s[j] * k); d[q + 1] = Math.round(s[j + 1] * k); d[q + 2] = Math.round(s[j + 2] * k); d[q + 3] = w; }
        r = new THREE.BufferAttribute(d, 4, true); conv.set(a, r); return r;
      };
      const unit = (a) => { const s = a.array; for (let i = 0; i < s.length; i++) if (!(s[i] >= 0 && s[i] <= 1)) return false; return true; };
      let T = new Int32Array(0);
      const unroll = (g) => { const I = g.index.array, n = I.length; for (const k in g.attributes) { const a = g.attributes[k], s = a.array, z = a.itemSize, d = new s.constructor(n * z); for (let i = 0; i < n; i++) for (let j = 0, f = I[i] * z; j < z; j++) d[i * z + j] = s[f + j]; g.setAttribute(k, new THREE.BufferAttribute(d, z, a.normalized)); } g.setIndex(null); };
      const weld = (g) => {
        const at = Object.values(g.attributes), n = g.attributes.position.count; if (n < 12 || !at.every(a => a.count === n && (a.itemSize * a.array.BYTES_PER_ELEMENT) % 4 === 0)) return;
        const V = at.map(a => ({ a, w: a.itemSize * a.array.BYTES_PER_ELEMENT / 4, u: new Uint32Array(a.array.buffer, a.array.byteOffset, n * a.itemSize * a.array.BYTES_PER_ELEMENT / 4) })); let cap = 16; while (cap < n * 1.6) cap *= 2; if (T.length < cap) T = new Int32Array(cap); else T.fill(0, 0, cap);
        const ix = new Uint32Array(n), first = new Uint32Array(n), mask = cap - 1, m = V.length; let u = 0;
        for (let i = 0; i < n; i++) {
          let h = 0; for (let k = 0; k < m; k++) { const { w, u: s } = V[k]; for (let j = i * w, e = j + w; j < e; j++) { h = Math.imul(h ^ s[j], 0x9E3779B1); h ^= h >>> 15; } }
          let p = h & mask; for (;;) {
            const t = T[p]; if (!t) { T[p] = ++u; first[u - 1] = i; ix[i] = u - 1; break; } const f = first[t - 1]; let eq = true;
            for (let k = 0; k < m && eq; k++) { const { w, u: s } = V[k]; for (let j = 0; j < w; j++) if (s[f * w + j] !== s[i * w + j]) { eq = false; break; } } if (eq) { ix[i] = t - 1; break; } p = (p + 1) & mask;
          }
        }
        let bv = 0; for (const v of V) bv += v.w * 4; if (u * bv + n * (u < 65536 ? 2 : 4) > n * bv * 0.9) return;
        for (const name in g.attributes) { const a = g.attributes[name], s = a.array, z = a.itemSize, d = new s.constructor(u * z); for (let i = 0; i < u; i++) { const f = first[i] * z; for (let j = 0; j < z; j++) d[i * z + j] = s[f + j]; } const b = new THREE.BufferAttribute(d, z, a.normalized); b.name = a.name; g.setAttribute(name, b); }
        g.setIndex(u < 65536 ? new THREE.BufferAttribute(new Uint16Array(ix), 1, true) : new THREE.BufferAttribute(ix, 1)); st.weld++;
      };
      const noMap = (o) => o.isMesh && [].concat(o.material).every(m => { if (m.isNodeMaterial || m.isShaderMaterial) return false; for (const k in m) if (/[mM]ap$/.test(k) && m[k] && m[k].isTexture) return false; return true; });
      const size = (g) => { let b = g.index ? g.index.array.byteLength : 0; for (const k in g.attributes) b += g.attributes[k].array.byteLength; return b; };
      const pack = (o, share, G) => {
        let g = o.geometry; if (g.userData.keep || o.isSprite || o.isSkinnedMesh || Object.keys(g.morphAttributes).length || !g.attributes.position || (G && G.has(g) && G.get(g).initialized)) return; const A = g.attributes; for (const k in A) if (live(A[k])) return; const solo = share.get(A.position) === 1, fix = g.index && live(g.index);
        let flat = false; if (!g.boundingSphere) g.computeBoundingSphere(); if (!g.boundingBox) g.computeBoundingBox(); meshCodec.snap(g); const b0 = size(g), F = Float32Array, gloss = [].concat(o.material).some(m => m && /Phong|Standard|Physical/.test(m.type || m.constructor.type || ''));
        if (A.uv && noMap(o)) g.deleteAttribute('uv');
        if (A.normal && A.normal.itemSize === 3 && A.normal.array.constructor === F) g.setAttribute('normal', gloss ? to4(A.normal, Int16Array, 32767) : to4(A.normal, Int8Array, 127));
        if (!fix && !gloss && !o.userData.smooth && A.normal && A.normal.array.constructor === Int8Array && share.get(A.position) === 1 && flatFace.ok(o)) { if (own.has(A.normal)) g.setAttribute('normal', A.normal.clone()); own.add(g.attributes.normal); flatFace.mark(g, g.attributes.normal); flat = true; g.userData.flat = flatFace.st.allFlat; }
        if (A.color && A.color.itemSize === 3 && A.color.array.constructor === F && unit(A.color)) g.setAttribute('color', to4(A.color, Uint8Array, 255));
        if (flat && g.index) g = o.geometry, unroll(g);
        if (fix) { if (g.index.array.constructor === Uint16Array) g.index.normalized = true; } else if (g.index) { if (g.index.array.constructor === Uint16Array) g.index.normalized = true; else if (A.position.count < 65536 && g.index.array.constructor === Uint32Array) g.setIndex(new THREE.BufferAttribute(new Uint16Array(g.index.array), 1, true)); }
        else if ((o.isMesh || o.isLineSegments) && solo) weld(g);
        for (const k in g.attributes) { const a = g.attributes[k]; if (a.version > 0 && share.get(a) === 1) g.setAttribute(k, new THREE.BufferAttribute(a.array, a.itemSize, a.normalized)); }
        coarse.add(o, g);
        st.n++; st.from += b0 / 1048576; st.to += size(g) / 1048576;
      };
      return { st, run(root = scene) {
        if (!st.on || !renderer.backend.isWebGPUBackend) return; const t0 = performance.now(), share = new Map(), L = [], G = renderer._geometries;
        root.traverse(o => { const g = o.geometry; if (!g || seen.has(g)) return; seen.add(g); L.push(o); for (const k in g.attributes) share.set(g.attributes[k], (share.get(g.attributes[k]) || 0) + 1); });
        for (const o of L) pack(o, share, G); T = new Int32Array(0); coarse.free(); st.ms += performance.now() - t0;
      } };
    })();
    window.__mp = meshPack.st;
