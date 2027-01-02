    const farPlane = (() => {
      const CELLS = [0.06, 0.09, 0.12], Z_IN = 1.2, Z_OUT = 1.05, HOLD = 6, st = { on: !/[?&]far=off/.test(location.search), mode: 'near', objs: 0, tri: 0, line: 0, from: 0, ms: 0, left: 0, swaps: 0, back: 0, stay: 0, freed: 0 }, box = new THREE.Group(), spin = [], keep = new Set(); let undo = [], calm = 0, made = false, queue = null, batch = [];
      box.name = 'farPlane';
      const want = () => CV.on || XR.on || XR.k > 0 || XR.over > 0 || XR.w > 0 || DEP.active || !!FLT.phase || FLT.set !== 'gate' || isEngineIgnited || wingK.flap > 0 || wingK.kr > 0 || SPOOL.some(s => s.n2 > 0.005) || camera.zoom > (st.mode === 'far' ? Z_IN : Z_OUT);

      const _m = new THREE.Matrix4(), _n = new THREE.Matrix3(), _v = new THREE.Vector3(), _c = new THREE.Color(), rigid = (o) => { const L = [...fans, ...hpcs, ...compressors]; for (; o && o !== plane; o = o.parent) if (L.includes(o)) return o; return plane; };

      const S = { x: new Float32Array(3e5), n: new Float32Array(3e5), k: new Int16Array(4e5), c: new Uint32Array(1e5), ix: new Uint32Array(1 << 19), V: new Int32Array(1 << 18), D: new Int32Array(1 << 20), nv: 0, ni: 0 };
      const more = (k) => { const a = S[k], b = new a.constructor(a.length * 2); b.set(a); a.buffer.transfer(0); S[k] = b; }, H = (a, b, c, d) => { let h = Math.imul(a, 73856093) ^ Math.imul(b, 19349663) ^ Math.imul(c, 83492791) ^ Math.imul(d, 0x9E3779B1); h ^= h >>> 15; h = Math.imul(h, 0x85EBCA6B); return h ^ h >>> 13; };
      const Buf = () => { S.V.fill(0); S.D.fill(0); S.nv = S.ni = 0; };
      const put = (x, y, z, nx, ny, nz, c, line, cz) => {
        const ax = Math.abs(nx), ay = Math.abs(ny), az = Math.abs(nz), CELL = CELLS[cz], f = cz * 8 + (line ? 0 : ax > ay && ax > az ? (nx > 0 ? 1 : 2) : ay > az ? (ny > 0 ? 3 : 4) : nz > 0 ? 5 : 6), X = Math.round(x / CELL), Y = Math.round(y / CELL), Z = Math.round(z / CELL);
        if ((S.nv + 1) * 2 > S.V.length) { const m = new Int32Array(S.V.length * 2); S.V.buffer.transfer(0); S.V = m; for (let i = 0; i < S.nv; i++) { let p = H(S.k[i * 4], S.k[i * 4 + 1], S.k[i * 4 + 2], S.k[i * 4 + 3] ^ S.c[i]) & m.length - 1; while (m[p]) p = p + 1 & m.length - 1; m[p] = i + 1; } }
        const M = S.V, k = S.k, mask = M.length - 1; let p = H(X, Y, Z, f ^ c) & mask;
        for (let t; (t = M[p]); p = p + 1 & mask) { const i = t - 1, q = i * 4; if (k[q] === X && k[q + 1] === Y && k[q + 2] === Z && k[q + 3] === f && S.c[i] === c) { if (!line) { S.n[i * 3] += nx; S.n[i * 3 + 1] += ny; S.n[i * 3 + 2] += nz; } return i; } }
        const i = S.nv++; M[p] = i + 1; if (i * 4 + 4 > S.k.length) more('k'); if (i * 3 + 3 > S.x.length) { more('x'); more('n'); } if (i >= S.c.length) more('c');
        S.k[i * 4] = X; S.k[i * 4 + 1] = Y; S.k[i * 4 + 2] = Z; S.k[i * 4 + 3] = f; S.x[i * 3] = x; S.x[i * 3 + 1] = y; S.x[i * 3 + 2] = z; S.n[i * 3] = nx; S.n[i * 3 + 1] = ny; S.n[i * 3 + 2] = nz; S.c[i] = c; return i;
      };
      const face = (a, b, c, w) => {
        const lo = w === 2 ? Math.min(a, b) : Math.min(a, b, c), hi = w === 2 ? Math.max(a, b) : Math.max(a, b, c), md = w === 2 ? 0 : a + b + c - lo - hi, T = S.D, mask = T.length - 1; if (S.ni / w * 1.5 > mask) throw new Error('far: bảng đầy');
        let p = H(lo, md, hi, 7) & mask; const I = S.ix; for (let t; (t = T[p]); p = p + 1 & mask) { const q = (t - 1) * w, A = I[q], B = I[q + 1], C = w === 2 ? 0 : I[q + 2]; if (A + B + C === a + b + (w === 2 ? 0 : c) && (w === 2 ? Math.min(A, B) === lo : Math.min(A, B, C) === lo && Math.max(A, B, C) === hi)) return; }
        T[p] = S.ni / w + 1; if (S.ni + 3 > S.ix.length) more('ix'); S.ix[S.ni++] = a; S.ix[S.ni++] = b; if (w === 3) S.ix[S.ni++] = c;
      };
      const add = (o, root) => {
        const cz = o.material.transparent && o.material.opacity < 0.2 ? 2 : root !== plane || o.userData.tag === 'eng' || o.parent.userData.tag === 'eng' ? 1 : 0, g = o.geometry, A = g.attributes, P = A.position, m = o.material, N = A.normal, C = A.wc || (m.vertexColors && A.color), ix = g.index && g.index.array, tot = ix ? ix.length : P.count, r = g.drawRange, s0 = r.start, s1 = Math.min(tot, r.count === Infinity ? tot : r.start + r.count), step = o.isLine ? 2 : 3;
        _m.copy(root.matrixWorld).invert().multiply(o.matrixWorld); const e = _m.elements, flip = _m.determinant() < 0; _n.getNormalMatrix(_m); const E = _n.elements, base = m.isMeshStandardMaterial && A.tz ? 0x0a0908 : m.color.getHex(THREE.LinearSRGBColorSpace), id = new Int32Array(P.count).fill(-1);
        const vert = (i, F) => {
          if (!F && id[i] >= 0) return id[i]; const x = P.getX(i), y = P.getY(i), z = P.getZ(i); let nx = 0, ny = 0, nz = 0, c = base;
          if (N && step === 3) { const a = F ? F[0] : N.getX(i), b = F ? F[1] : N.getY(i), d = F ? F[2] : N.getZ(i); nx = E[0] * a + E[3] * b + E[6] * d; ny = E[1] * a + E[4] * b + E[7] * d; nz = E[2] * a + E[5] * b + E[8] * d; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l; }
          if (C) c = (Math.min(255, Math.round(C.getX(i) * 255)) & 0xf8) << 16 | (Math.min(255, Math.round(C.getY(i) * 255)) & 0xf8) << 8 | Math.min(255, Math.round(C.getZ(i) * 255)) & 0xf8;
          const at = put(e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14], nx, ny, nz, c, step === 2, cz); if (!F) id[i] = at; return at;
        };
        for (let i = s0; i + step <= s1; i += step) {
          let F = null; if (N && step === 3) { const p = ix ? ix[i] : i; if (flatFace.is(N, p)) { const q = ix ? ix[i + 1] : i + 1, r = ix ? ix[i + 2] : i + 2, x = P.getX(p), y = P.getY(p), z = P.getZ(p), ux = P.getX(q) - x, uy = P.getY(q) - y, uz = P.getZ(q) - z, vx = P.getX(r) - x, vy = P.getY(r) - y, vz = P.getZ(r) - z; F = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx]; } }
          const a = vert(ix ? ix[i] : i, F), b = vert(ix ? ix[i + 1] : i + 1, F);
          if (step === 2) { if (a !== b) face(a, b, 0, 2); continue; }
          const c = vert(ix ? ix[i + 2] : i + 2, F); if (a !== b && b !== c && a !== c) flip ? face(a, c, b, 3) : face(a, b, c, 3);
        }
        st.from += (s1 - s0) / step;
      };
      const geoOf = (line) => {
        const n = S.nv, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(S.x.slice(0, n * 3), 3)); let one = true; for (let i = 1; i < n && one; i++) one = S.c[i] === S.c[0];
        if (!line) { const N = new Int8Array(n * 4), B = S.n; for (let i = 0; i < n; i++) { const x = B[i * 3], y = B[i * 3 + 1], z = B[i * 3 + 2], l = 127 / (Math.hypot(x, y, z) || 1); N[i * 4] = Math.round(x * l); N[i * 4 + 1] = Math.round(y * l); N[i * 4 + 2] = Math.round(z * l); } g.setAttribute('normal', new THREE.BufferAttribute(N, 4, true)); }
        if (!one) { const c = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { const h = S.c[i]; c[i * 4] = h >> 16; c[i * 4 + 1] = h >> 8 & 255; c[i * 4 + 2] = h & 255; c[i * 4 + 3] = 255; } g.setAttribute('color', new THREE.BufferAttribute(c, 4, true)); }
        g.setIndex(n < 65536 ? new THREE.BufferAttribute(Uint16Array.from(S.ix.subarray(0, S.ni)), 1, true) : new THREE.BufferAttribute(S.ix.slice(0, S.ni), 1)); return { g, one: one ? S.c[0] : null };
      };
      const mats = new Map(), matOf = (K, one) => {
        const id = K.id + '|' + one; if (mats.has(id)) return mats.get(id); const p = { transparent: K.t, opacity: K.op, side: K.side, depthWrite: K.dw, polygonOffset: K.po !== 0, polygonOffsetFactor: K.po, polygonOffsetUnits: K.po * 2, vertexColors: one === null };
        const m = K.line ? new THREE.LineBasicNodeMaterial(p) : K.flat ? new THREE.MeshBasicNodeMaterial(p) : new THREE.MeshLambertNodeMaterial(p); if (one !== null) m.color.setHex(one, THREE.LinearSRGBColorSpace); if (K.line || K.flat) m.lights = false; mats.set(id, m); return m;
      };
      const build = () => {
        if (!st.on || !renderer.backend.isWebGPUBackend) { st.on = false; return; } const t0 = performance.now(), roots = new Map(), share = new Map(); plane.updateMatrixWorld(true);
        const lamps = new Set(plane.userData.lights.all.map(L => L.sp)); for (const s of lamps) keep.add(s);
        const walk = (o) => {
          if (!o.visible) return; const m = o.material;
          if (o.geometry && m && !o.isSprite && !Array.isArray(m) && !o.isInstancedMesh && !(m.transparent && m.opacity < 0.01) && o.geometry.attributes.position && o.geometry.attributes.position.count) {
            const R = rigid(o), line = !!o.isLine, flat = !line && /Basic/.test(m.type), t = !!m.transparent, op = t ? +m.opacity.toFixed(2) : 1, po = m.polygonOffset ? m.polygonOffsetFactor : 0;
            const K = { line, flat, t, op, po, side: line ? 0 : m.side, dw: m.depthWrite, ro: o.renderOrder, cast: o.castShadow, rec: o.receiveShadow }; K.id = [line, flat, t, op, po, K.side, K.dw, K.ro, K.cast, K.rec].join();
            if (!roots.has(R)) roots.set(R, new Map()); const G = roots.get(R); if (!G.has(K.id)) G.set(K.id, { K, L: [] }); G.get(K.id).L.push(o);
          }
          for (const c of o.children) walk(c);
        };
        for (const c of plane.children) walk(c);
        for (const [R, G] of roots) {
          const par = R === plane ? box : new THREE.Group(); if (par !== box) { box.add(par); spin.push([R, par]); }
          for (const { K, L } of G.values()) {
            const sig = R === plane ? '' : K.id + L.map(o => o.geometry.uuid + o.material.color.getHex()).join(); let q = sig && share.get(sig);
            if (!q) { Buf(); for (const o of L) add(o, R); if (!S.ni) continue; q = geoOf(K.line); if (sig) share.set(sig, q); }
            const m = matOf(K, q.one), o = K.line ? new THREE.LineSegments(q.g, m) : new THREE.Mesh(q.g, m); o.castShadow = K.cast; o.receiveShadow = K.rec; o.renderOrder = K.ro; o.userData.noFade = true; par.add(o); st.objs++; st[K.line ? 'line' : 'tri'] += q.g.index.count / (K.line ? 2 : 3);
          }
        }
        for (const k in S) if (S[k].buffer) { S[k].buffer.transfer(0); S[k] = null; } box.userData.noFade = true; plane.add(box); box.traverse(o => { if (o.isMesh) coarse.add(o, o.geometry); }); coarse.free(); keep.add(box); watch(); st.mode = want() ? 'near' : 'far'; box.visible = st.mode === 'far'; st.ms = performance.now() - t0;
      };

      const ROS = new Set(), pins = new Set(), under = (o) => { for (; o; o = o.parent) { if (o === box) return false; if (o === plane) return true; } return false; };
      const watch = () => { const Q = renderer._objects, f = Q.createRenderObject.bind(Q); Q.createRenderObject = (...a) => { const r = f(...a); if (under(r.object)) { ROS.add(r); const d = r.onDispose; r.onDispose = () => { ROS.delete(r); d(); }; } return r; }; };
      const release = () => {
        const B = renderer.backend, out = new Set(), G = new Set(); drawCache.wipe();
        for (const r of [...ROS]) {
          const ns = renderer._nodes.get(r).nodeBuilderState, pl = renderer._pipelines.get(r).pipeline; for (const x of [ns, pl, pl && pl.vertexProgram, pl && pl.fragmentProgram]) if (x && !pins.has(x)) { pins.add(x); x.usedTimes++; }
          for (const g of r._bindings || []) if (g.name === 'object') for (const b of g.bindings) if (b.isUniformBuffer && B.has(b)) { const d = B.get(b); if (d.buffer) d.buffer.destroy(); B.delete(b); }
          r.dispose();
        }
        ROS.clear(); box.traverse(o => { if (o.geometry) out.add(o.geometry); }); scene.traverse(o => { if (o.geometry && !under(o)) out.add(o.geometry); }); plane.traverse(o => { const g = o.geometry; if (g && !out.has(g) && !G.has(g)) { G.add(g); if (meshSleep.up(g)) meshSleep.back(g) ? st.back++ : st.stay++; } }); st.freed++; memTrim.tidy(5);
      };

      const list = () => { const L = []; const f = (o) => { if (!o.visible) return; if (o.geometry && o.material) L.push(o); for (const c of o.children) f(c); }; for (const c of plane.children) if (!keep.has(c)) f(c); return L; };
      const seen = new Set(), kind = (o) => { const m = [].concat(o.material)[0], g = o.geometry; return [m.type, m.transparent, m.side, m.depthWrite, m.polygonOffset, m.colorNode ? m.colorNode.id : 0, m.opacityNode ? m.opacityNode.id : 0, m.vertexColors, !!m.map, !!m.envMap, Object.keys(g.attributes), !!g.index, o.castShadow, o.receiveShadow, o.isInstancedMesh ? o.uuid : ''].join(); };
      const pre = (dt) => {
        if (!st.on) return; if (!made) { made = true; build(); if (!st.on) return; } const w = want(); calm = w ? 0 : calm + dt;
        if (st.mode === 'far' && w) { st.mode = 'load'; queue = null; } else if (st.mode !== 'far' && calm > HOLD && !(SKW.warm.begun && !SKW.warm.ready)) { st.mode = 'far'; queue = null; st.swaps++; release(); }
        if (CV.on && st.mode === 'load') st.mode = 'near';
        if (st.mode === 'load') {
          if (!queue) queue = list(); let n = 24, nm = 1; batch = [];
          while (queue.length && n-- > 0) { const o = queue[queue.length - 1]; if (o.geometry.__z) { for (let i = queue.length - 1, k = 0; i >= 0 && k < 60; i--) if (queue[i].geometry.__z) { meshSleep.wake(queue[i]); k++; } break; } const id = kind(o); if (!seen.has(id)) { if (nm-- <= 0) break; seen.add(id); } queue.pop(); meshSleep.stash(o.geometry); batch.push(o); }
          st.left = queue.length; if (!queue.length && !batch.length) { st.mode = 'near'; queue = null; }
        }
        box.visible = st.mode !== 'near'; if (st.mode === 'near') return; for (const [R, g] of spin) { g.position.setFromMatrixPosition(R.matrix); if (R.parent !== plane) { R.updateWorldMatrix(true, false); _m.copy(FLEX.inv.value).multiply(R.matrixWorld); _m.decompose(g.position, g.quaternion, g.scale); } else { g.position.copy(R.position); g.quaternion.copy(R.quaternion); g.scale.copy(R.scale); } }
        if (st.mode === 'far') { for (const c of plane.children) if (!keep.has(c) && c.visible) { undo.push([c, 'visible', true]); c.visible = false; c.__far = true; } for (const s of keep) if (s.isSprite && s.visible && s.material.opacity < 0.01) { undo.push([s, 'visible', true]); s.visible = false; } }
        else { const B = new Set(batch); for (const o of list()) { if (B.has(o)) { undo.push([o, 'frustumCulled', o.frustumCulled]); o.frustumCulled = false; } else if (o.layers.mask) { undo.push([o.layers, 'mask', o.layers.mask]); o.layers.mask = 0; } } }
      };
      const post = () => { if (!undo.length) return; for (let i = undo.length; i--;) undo[i][0][undo[i][1]] = undo[i][2]; undo = []; };
      return { st, pre, post, box, mine: (o) => st.on && under(o), asleep: (o) => st.on && st.mode === 'far' && (() => { for (; o; o = o.parent) if (o.__far) return true; return false; })() };
    })();
    window.__far = farPlane;
