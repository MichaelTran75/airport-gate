    const drawCache = (() => {
      const st = { on: true, gpu: false, run: 0, rec: 0, dir: 0, fresh: 0 }, NOP = THREE.Object3D.prototype.onBeforeRender, NOQ = THREE.Object3D.prototype.onAfterRender, passes = new Map(), mats = new WeakMap(), byGroup = new WeakMap(), nbsInfo = new WeakMap(), watch = new Map();
      const PIPE = ['version', 'side', 'transparent', 'blending', 'depthWrite', 'depthTest', 'depthFunc', 'colorWrite', 'premultipliedAlpha', 'polygonOffset', 'polygonOffsetFactor', 'polygonOffsetUnits', 'blendSrc', 'blendDst', 'blendEquation', 'alphaToCoverage', 'wireframe'];
      const NUM = ['opacity', 'emissiveIntensity', 'roughness', 'metalness', 'shininess', 'alphaTest', 'envMapIntensity', 'rotation', 'clearcoat', 'clearcoatRoughness'], COL = ['color', 'emissive', 'specular'], TEX = ['map', 'emissiveMap', 'normalMap', 'roughnessMap', 'envMap', 'alphaMap'];
      const num = (v) => v === true ? 1 : v === false || v == null ? 0 : v, mix = (h, x) => { h = Math.imul(h ^ x, 0x9E3779B1); return h ^ (h >>> 15); };
      let R, B, frame = 0, env = 0, envSig = '';
      const matOf = (m) => {
        let r = mats.get(m); if (!r) { r = { f: -1, sig: 0, ver: 0, v: [] }; mats.set(m, r); } if (r.f === frame) return r; r.f = frame;
        let h = m.id; for (const k of PIPE) h = mix(h, num(m[k]) * 64 | 0); r.sig = h; const v = r.v; let i = 0, ch = false; const put = (x) => { if (v[i] !== x) { v[i] = x; ch = true; } i++; };
        for (const k of NUM) put(m[k]); for (const k of COL) { const c = m[k]; if (c && c.isColor) { put(c.r); put(c.g); put(c.b); } } for (const k of TEX) { const t = m[k]; if (t && t.isTexture) { put(t.id); put(t.version); put(t.offset.x); put(t.offset.y); put(t.repeat.x); put(t.repeat.y); put(t.rotation); } }
        if (ch) r.ver++; return r;
      };

      const flat = (v) => typeof v === 'number' || typeof v === 'boolean' || v == null ? null : v.elements || (v.isColor ? [v.r, v.g, v.b] : v.isVector2 ? [v.x, v.y] : v.isVector3 ? [v.x, v.y, v.z] : v.isVector4 ? [v.x, v.y, v.z, v.w] : null);
      const infoOf = (n, ro) => {
        let r = nbsInfo.get(n); if (r) return r; const own = new Set(), w = []; for (const u of n.updateNodes) for (const k in u) if (u[k] && u[k].isUniformNode) own.add(u[k]);
        for (const g of ro.getBindings()) if (g.name === 'object') for (const b of g.bindings) for (const u of b.uniforms || []) { const d = u.nodeUniform && u.nodeUniform.node; if (!d || own.has(d) || d.updateType !== 'none') continue; let q = watch.get(d); if (!q) { q = { d, old: null, t: 0 }; watch.set(d, q); } if (!w.includes(q)) w.push(q); }
        r = { w, rid: -1, t: 0 }; nbsInfo.set(n, r); return r;
      };
      const tick = () => {
        frame++; for (const q of watch.values()) { const v = q.d.value, a = flat(v); if (!a) { if (q.old !== v) { q.old = v; q.t = frame; } continue; } let o = q.old; if (!o || o.length !== a.length) { q.old = Array.from(a); q.t = frame; continue; } for (let i = 0; i < a.length; i++) if (o[i] !== a[i]) { o[i] = a[i]; q.t = frame; } }
        const f = scene.fog, s = sun.shadow, e = [f && f.color.getHex(), f && f.near, f && f.far, s.bias, s.normalBias, s.intensity, s.radius, renderer.toneMappingExposure, scene.environmentIntensity].join(); if (e !== envSig) { envSig = e; env = frame; }
      };
      const refresh = (ro) => { const N = R._nodes; N.updateBefore(ro); R._geometries.updateForRender(ro); N.updateForRender(ro); R._bindings.updateForRender(ro); N.updateAfter(ro); st.fresh++; };
      const same = (M, j, e) => { for (let i = 0; i < 16; i++) if (M[j + i] !== e[i]) return false; return true; };

      const replay = (rec, rid) => {
        const L = rec.L, M = rec.M; rec.f = frame;
        for (let i = 0; i < L.length; i++) {
          const q = L[i], o = q.ro.object, e = o.matrixWorld.elements; let bad = q.live || q.mr !== null && q.mr.ver !== q.mv || q.t < env; if (!same(M, i * 16, e)) { M.set(e, i * 16); bad = true; }
          const A = q.at; for (let k = 0; k < A.length; k++) if (A[k].version !== q.av[k]) { q.av[k] = A[k].version; bad = true; }
          const I = q.info; if (!bad) for (let k = 0; k < I.w.length; k++) if (I.w[k].t > q.t) { bad = true; break; }
          if (I.rid !== rid) { I.rid = rid; bad = true; }
          if (bad) { if (q.mr) q.mv = q.mr.ver; q.t = frame; refresh(q.ro); }
        }
      };

      const emit = (rec, pass, S) => {
        for (const q of rec.L) {
          const w = q.raw; if (!w) continue; if (S.p !== w.p) pass.setPipeline(S.p = w.p); for (const [i, g] of w.g) if (S.g[i] !== g) pass.setBindGroup(i, S.g[i] = g); for (let i = 0; i < w.v.length; i++) if (S.v[i] !== w.v[i]) pass.setVertexBuffer(i, S.v[i] = w.v[i]);
          if (w.i) { if (S.i !== w.i) pass.setIndexBuffer(S.i = w.i, w.u16 ? 'uint16' : 'uint32'); pass.drawIndexed(w.n, w.k, w.f, 0, 0); } else pass.draw(w.n, w.k, w.f, 0);
        }
      };
      const kill = (g) => { const s = byGroup.get(g); if (s) for (const r of s) r.dead = true; };
      const drop = (r) => { for (const s of r.S) s.delete(r); r.S.length = 0; };
      const draw = (it, cam, scn, lights, pass) => R._currentRenderObjectFunction(it.object, scn, cam, it.geometry, it.material, it.group, lights, it.clippingContext, pass);
      const record = (P, key, list, a, b, cam, scn, lights, pass, ctx) => {
        const id = { ctx, scene: { static: false, version: 0 } }, d = B.get(id), pk = st.gpu; d.renderObjects = []; if (pk) B.beginBundle(ctx); R._currentRenderBundle = id;
        try { for (let i = a; i < b; i++) draw(list[i], cam, scn, lights, pass); } finally { R._currentRenderBundle = null; if (pk) B.finishBundle(ctx, id); }
        const ros = d.renderObjects, rec = { gpu: pk ? d.bundleGPU : null, dead: false, f: frame, L: [], S: [], M: new Float64Array(ros.length * 16) }, sh = !!scn.overrideMaterial;
        ros.forEach((ro, i) => {
          ro.bundle = null; const o = ro.object, mr = sh ? null : matOf(ro.material), at = [], g = ro.geometry; for (const x of ro.getAttributes()) at.push(x.isInterleavedBufferAttribute ? x.data : x); if (g.index) at.push(g.index);
          const ix = ro.getIndex(), dp = ro.getDrawParameters(), raw = dp && { p: B.get(ro.pipeline || R._pipelines.get(ro).pipeline).pipeline, g: ro.getBindings().map(b => [b.index, B.get(b).group]), v: ro.getVertexBuffers().map(x => B.get(x).buffer), i: ix && B.get(ix).buffer, u16: ix && ix.array instanceof Uint16Array, n: dp.vertexCount, k: dp.instanceCount, f: dp.firstVertex };
          rec.L.push({ ro, raw, mr, mv: mr && mr.ver, at, av: at.map(x => x.version), info: infoOf(ro.getNodeBuilderState(), ro), t: frame, live: !!(o.isInstancedMesh || o.userData.live) }); rec.M.set(o.matrixWorld.elements, i * 16);
          for (const bg of ro.getBindings()) { let s = byGroup.get(bg); if (!s) byGroup.set(bg, s = new Set()); if (!s.has(rec)) { s.add(rec); rec.S.push(s); } }
        });
        const old = P.map.get(key); if (old) drop(old); P.map.set(key, rec); st.rec++; return rec;
      };
      const render = (orig, list, cam, scn, lights, pass) => {
        const ctx = R._currentRenderContext, sh = !!scn.overrideMaterial, pk = ctx.id + (pass || '') + (list[0].material.transparent ? 't' : 'o'); let P = passes.get(pk); if (!P) passes.set(pk, P = { map: new Map(), seen: new Map(), sweep: 0, n: 0 }); P.n++;
        if (sh) list = list.filter(it => it.object.castShadow); const rid = R._nodes.nodeFrame.renderId, n = list.length; let queue = [];
        const flush = () => { if (!queue.length) return; const d = B.get(ctx); const S = { p: null, g: [], v: [], i: null }; let bs = []; for (const r of queue) if (r.gpu) bs.push(r.gpu); else { if (bs.length) { d.currentPass.executeBundles(bs); bs = []; S.p = S.i = null; S.g = []; S.v = []; } emit(r, d.currentPass, S); } if (bs.length) d.currentPass.executeBundles(bs); d.currentSets = { attributes: {}, bindingGroups: [], pipeline: null, index: null }; queue = []; };
        const run = (a, b, key) => {
          if (b <= a) return; const r = b - a > 3 ? P.map.get(key) : undefined; if (r && !r.dead) { replay(r, rid); if (!r.dead) { queue.push(r); st.run++; return; } }
          if (b - a > 3 && P.seen.get(key) === P.n - 1) { if (!st.gpu) flush(); const q = record(P, key, list, a, b, cam, scn, lights, pass, ctx); if (q.gpu) queue.push(q); return; }
          flush(); for (let i = a; i < b; i++) { draw(list[i], cam, scn, lights, pass); st.dir++; } P.seen.set(key, P.n);
        };
        let a = 0, h1 = 17, h2 = 91;
        for (let i = 0; i < n; i++) {
          const it = list[i], o = it.object, m = it.material, g = it.geometry;
          if (o.isSprite || it.group || o.onBeforeRender !== NOP || o.onAfterRender !== NOQ) { run(a, i, (h1 >>> 0) * 2097152 + (h2 >>> 11)); flush(); draw(it, cam, scn, lights, pass); st.dir++; a = i + 1; h1 = 17; h2 = 91; continue; }
          const s = matOf(m).sig, c = g.drawRange.count === Infinity ? -1 : g.drawRange.count, x = mix(mix(mix(mix(o.id, s), g.id), c), g.drawRange.start * 4 + (o.receiveShadow ? 1 : 0) + (o.count || 0) * 8);
          h1 = mix(h1, x); h2 = Math.imul(h2, 31) + x | 0; const len = i + 1 - a;
          if (len >= 96 || len >= 10 && (mix(o.id, 77) & 31) === 0) { run(a, i + 1, (h1 >>> 0) * 2097152 + (h2 >>> 11)); a = i + 1; h1 = 17; h2 = 91; }
        }
        run(a, n, (h1 >>> 0) * 2097152 + (h2 >>> 11)); flush();
        if (++P.sweep > 90) { P.sweep = 0; for (const [k, r] of P.map) if (r.dead || frame - r.f > 60) { P.map.delete(k); drop(r); } for (const [k, f] of P.seen) if (f < P.n - 1) P.seen.delete(k); }
      };
      const wipe = () => { for (const P of passes.values()) { for (const r of P.map.values()) { r.dead = true; drop(r); } P.map.clear(); P.seen.clear(); } };
      return { st, tick, wipe, install() {
        R = renderer; B = R.backend; if (!B.isWebGPUBackend || !R._renderObjects || !B.beginBundle) return; const orig = R._renderObjects.bind(R), ub = B.updateBindings.bind(B); window.__dc = st;
        B.updateBindings = (g, ...x) => { kill(g); return ub(g, ...x); };
        R.setOpaqueSort((p, q) => p.groupOrder - q.groupOrder || p.renderOrder - q.renderOrder || p.material.id - q.material.id || p.id - q.id);
        const go = (list, cam, scn, lights, pass) => st.on && list.length > 7 && !cam.isArrayCamera && !R._currentRenderBundle ? render(orig, list, cam, scn, lights, pass) : orig(list, cam, scn, lights, pass);

        R._renderObjects = (list, cam, scn, lights, pass = null) => { const keep = R._currentRenderBundle; if (!keep || !keep.ctx || keep.ctx === R._currentRenderContext) return go(list, cam, scn, lights, pass); R._currentRenderBundle = null; try { return go(list, cam, scn, lights, pass); } finally { R._currentRenderBundle = keep; } };
      } };
    })();
