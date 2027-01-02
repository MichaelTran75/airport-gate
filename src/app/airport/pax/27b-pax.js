    AP.pax = (() => {
      const st = { on: false, ms: 0, kb: 0, n: 0 }; window.__pax = st; const ask = /[?&]pax=(\w+)/.exec(location.search), ARR = 30, LO = 150, NEAR = +(/[?&]plod=([\d.]+)/.exec(location.search) || [0, 1.8])[1]; if (ask && ask[1] === 'off') return () => {};
      const N = Math.max(40, Math.min(600, +(ask && ask[1]) || 300)), T = THREE.TSL; let sim = null, inner = null;

      const mats = (zone) => {
        const A = T.attribute('iA', 'vec4'), B = T.attribute('iB', 'vec4'), C = T.attribute('iC', 'vec4'), part = T.attribute('part', 'vec2'), j = part.x, is = (k) => T.step(T.abs(j.sub(k)), 0.5), any = (...k) => k.map(is).reduce((a, b) => a.add(b));
        const spin = (p, y, z, a) => { const c = T.cos(a), s = T.sin(a), dy = p.y.sub(y), dz = p.z.sub(z); return T.vec3(p.x, dy.mul(c).add(dz.mul(s)).add(y), dz.mul(c).sub(dy.mul(s)).add(z)); };
        const pos = T.Fn(() => {
          const p0 = T.positionGeometry, sw = T.sin(A.w), cw = T.cos(A.w), amp = B.z, sit = B.w, leg = any(1, 2, 3, 4), arm = any(5, 6, 7, 8), side = T.select(any(2, 4, 6, 8).greaterThan(0.5), T.float(-1), T.float(1)), roll = T.mod(C.y, 2), pack = T.step(1.5, T.mod(C.y, 4)), gone = T.float(1).sub(is(13).mul(T.step(C.y, 3.5))).sub(is(14).mul(T.step(C.y, 7.5))).sub(is(9).mul(roll.oneMinus())).sub(is(10).mul(pack.oneMinus())).sub(is(12).mul(T.step(2, C.z))), pull = roll.mul(any(6, 8)).mul(sit.oneMinus());
          const hip = T.mix(side.mul(sw).mul(amp), 1.5, sit), knee = T.mix(T.max(side.mul(cw), 0).mul(amp).mul(2), 1.5, sit), sh = T.mix(T.mix(side.mul(sw).mul(amp).mul(-0.9), 0.3, sit), -0.32, pull), el = T.mix(T.mix(amp.mul(0.7).add(0.18), 0.78, sit), 0.1, pull);
          const l1 = T.mix(p0, spin(p0, 0.48, 0, knee.negate()), any(3, 4)), lg = spin(l1, 0.9, 0, hip), a1 = T.mix(p0, spin(p0, 1.14, 0, el), any(7, 8)), ar = spin(a1, 1.42, 0, sh);

          const go = T.smoothstep(0.08, 0.35, C.w), cs = spin(p0, 0.03, -0.07, go.mul(-0.45)).add(T.vec3(-0.24, 0, T.mix(T.mix(-0.29, -0.65, go), 0.62, sit)));
          const q = T.mix(T.mix(T.mix(p0, lg, leg), ar, arm), cs, is(9)), drop = T.cos(amp.mul(sw)).oneMinus().mul(0.9).mul(sit.oneMinus()).add(sit.mul(0.42)).mul(any(9, 11).oneMinus());
          const k = T.attribute('cTop', 'vec4').w.mul(0.2).add(0.86).mul(WM).mul(gone).mul(T.step(0.02, C.x)).mul(zone ? (zone > 1 ? T.step(86.1, A.x) : T.step(86.1, A.x).oneMinus()) : 1), x = q.x.mul(k), z = q.z.mul(k);
          return T.vec3(A.x.add(x.mul(B.y)).add(z.mul(B.x)), A.y.add(q.y.sub(drop).mul(k)), A.z.sub(x.mul(B.x)).add(z.mul(B.y)));
        })();
        const top = T.attribute('cTop', 'vec4'), low = T.attribute('cLeg', 'vec4'), skin = T.attribute('cSkin', 'vec4'), hair = T.attribute('cHair', 'vec4'), c = part.y, on = (k) => T.step(T.abs(c.sub(k)), 0.5), lin = (v) => v.mul(v);
        const col = lin(top.xyz).mul(on(0)).add(lin(low.xyz).mul(on(1))).add(lin(skin.xyz).mul(on(2))).add(lin(hair.xyz).mul(on(3))).add(T.vec3(0.035, 0.028, 0.022).mul(on(4))).add(lin(T.vec3(low.w, skin.w, hair.w)).mul(on(5))).add(T.vec3(0.07, 0.05, 0.035).mul(on(6)));
        const solid = new THREE.MeshLambertNodeMaterial({ transparent: true, flatShading: true, side: THREE.DoubleSide, forceSinglePass: true }); solid.positionNode = pos; solid.colorNode = T.varying(col); solid.opacityNode = T.varying(C.x.mul(T.select(c.greaterThan(5.5), T.float(0.2), T.float(1)))).mul(T.materialOpacity);
        const line = new THREE.LineBasicNodeMaterial({ color: 0x4a3728, transparent: true, depthWrite: false }); line.positionNode = pos; line.opacityNode = T.varying(C.x).mul(T.materialOpacity); return [solid, line];
      };

      const paint = (c, staff) => {
        let r = 99; const rnd = () => (r = r * 48271 % 2147483647) / 2147483647, of = (L) => L[Math.floor(rnd() * L.length)], pk = (h, a) => ((h >> 16 & 255) | (h >> 8 & 255) << 8 | (h & 255) << 16 | a << 24) >>> 0;
        const TOP = [0xf3efe0, 0xe2d6c0, 0x5f7f98, 0x7f9a72, 0xa33a2a, 0xdf9e51, 0x6f7f86, 0x3a4b5c, 0xb08a5c, 0x8a7355, 0xc9b79a, 0x4f6b62, 0x8c5a4a, 0xd5dce4], LEG = [0x3a4b5c, 0x4a3728, 0x2e2b26, 0x8a7355, 0x6f7f86, 0xc9b79a, 0x55606b], SKIN = [0xf0cfb0, 0xe3b591, 0xcf9a72, 0xa8764f, 0x7a5236, 0xedc4a0], HAIR = [0x2b211b, 0x3a2a20, 0x17130f, 0x6b4a30, 0x9a7a52, 0x8b8780], BAG = [0x3a4b5c, 0xa33a2a, 0xdf9e51, 0x5f7f98, 0x2e2b26, 0x7f9a72, 0xb9b6aa, 0x8a7355];
        for (let i = 0; i < N; i++) { const b = of(BAG); c[i * 4] = pk(of(TOP), Math.floor(rnd() * 255)); c[i * 4 + 1] = pk(of(LEG), b >> 16 & 255); c[i * 4 + 2] = pk(of(SKIN), b >> 8 & 255); c[i * 4 + 3] = pk(of(HAIR), b & 255); }

        const ROLE = [[0x2f5a78, 0x2e3440, 0xe0913c], [0x4f6b4a, 0x3a4234, 0xe2c27a], [0x2e3440, 0x23262e, 0xd5dce4], [0xa33a2a, 0x2e2b26, 0xf3efe0], [0xf3efe0, 0x4a4a48, 0xa33a2a], [0x4d9a8a, 0x3c5a55, 0xe8e0b0], [0xe8792a, 0x2e3440, 0xf2ee9a]];
        staff.forEach(([role], q) => { const i = N + q, [u, v, b] = ROLE[role]; c[i * 4] = pk(u, Math.floor(rnd() * 200)); c[i * 4 + 1] = pk(v, b >> 16 & 255); c[i * 4 + 2] = pk(of(SKIN), b >> 8 & 255); c[i * 4 + 3] = pk(of(HAIR), b & 255); });
      };

      const load = async () => {
        const get = async (f) => { const r = await fetch(f + '?v=' + APP_V); if (!r.ok) throw new Error(f + ' ' + r.status); return r.arrayBuffer(); }, [code, bits] = await Promise.all([get('js/pax.wasm'), get('assets/pax-grid.bin')]);
        const pl = paxPlan(new Uint8Array(bits)), e = (await WebAssembly.instantiate(code, {})).instance.exports; if (e.__wasm_call_ctors) e.__wasm_call_ctors();

        const size = pl.size(N, LO), A = N + pl.staff.length;
        let need = 64; for (const k in size) need += size[k][0].BYTES_PER_ELEMENT * size[k][1] + 16; let p = e.memory.grow(Math.ceil(need / 65536)) * 65536; const M = {}, a = {}; for (const k in size) { const [K, n] = size[k]; M[k] = new K(e.memory.buffer, p, n); a[k] = [p, n]; p = (p + n * K.BYTES_PER_ELEMENT + 15) & ~15; }
        pl.fill(M, N, ARR, 12345); paint(M.c, pl.staff); e.b_prep(...a.g); e.b_park(...a.v, ...a.w); e.b_seed(...a.f, ...a.n, ...a.w, ...a.t);
        const S = [...a.f, ...a.n, ...a.w, ...a.t, ...a.g, ...a.p, ...a.h, ...a.s, ...a.v], D = [...a.o, ...a.oc, ...a.f, ...a.n, ...a.w, ...a.c, BigInt(A), BigInt(LO)];

        const [V, Q, I, L, LQ] = paxBody(), G = new THREE.Group(), live = [], [V0, Q0, I0] = paxBody(true), loP = new THREE.Float32BufferAttribute(V0, 3), loQ = new THREE.Float32BufferAttribute(Q0, 2), loI = new THREE.BufferAttribute(new Uint16Array(I0), 1, true), hi = [], lo = []; G.name = 'pax'; G.userData.noFade = true;
        const vp = new THREE.Float32BufferAttribute(V, 3), vq = new THREE.Float32BufferAttribute(Q, 2), ix = new THREE.BufferAttribute(new Uint16Array(I), 1, true), lp = new THREE.Float32BufferAttribute(L, 3), lq = new THREE.Float32BufferAttribute(LQ, 2);
        let d, c; for (const [from, cnt, ro, zone] of [[0, A, 3.63, 0], [A, LO, 3.13, 1], [A, LO, 0, 2]]) {
          if (zone < 2) { d = new THREE.InstancedInterleavedBuffer(M.o.subarray(from * 12, (from + cnt) * 12), 12); c = new THREE.InstancedInterleavedBuffer(new Uint8Array(M.oc.buffer, M.oc.byteOffset + from * 16, cnt * 16), 16); d.setUsage(THREE.DynamicDrawUsage); c.setUsage(THREE.DynamicDrawUsage); live.push(d, c); } const [solid, line] = mats(zone);
          const set = (g, P, K) => { g.setAttribute('position', P); g.setAttribute('part', K); ['iA', 'iB', 'iC'].forEach((k, i) => g.setAttribute(k, new THREE.InterleavedBufferAttribute(d, 4, i * 4))); ['cTop', 'cLeg', 'cSkin', 'cHair'].forEach((k, i) => g.setAttribute(k, new THREE.InterleavedBufferAttribute(c, 4, i * 4, true))); g.instanceCount = cnt; g.userData.keep = true; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(71, 2, -3), 60); g.boundingBox = new THREE.Box3(new THREE.Vector3(56, 0, -45), new THREE.Vector3(87, 4, 39)); return g; };
          const gs = set(new THREE.InstancedBufferGeometry(), vp, vq); gs.setIndex(ix); const m = new THREE.Mesh(gs, solid), n = new THREE.LineSegments(set(new THREE.InstancedBufferGeometry(), lp, lq), line), W = new THREE.Group(); m.userData.lod = [0.3, 0.8, 1]; n.userData.lod = AP.LOD.f; m.renderOrder = ro ? 0 : 1; n.renderOrder = ro ? 1 : 1.01;
          const gl = set(new THREE.InstancedBufferGeometry(), loP, loQ); gl.setIndex(loI); const far = new THREE.Mesh(gl, solid); far.userData.lod = m.userData.lod; far.renderOrder = m.renderOrder;
          for (const o of [m, far, n]) { o.frustumCulled = false; o.castShadow = o.receiveShadow = false; o.userData.noFade = true; AP.lods.push(o); const h = new THREE.Group(); h.userData.noFade = true; h.renderOrder = ro; h.add(o); W.add(h); if (o === m) hi.push(h); else if (o === far) lo.push(h); } W.renderOrder = ro; W.userData.noFade = true; G.add(W);
        }
        const cars = paxRides(M, pl.NV, scene, live); scene.add(G); inner = scene.getObjectByName('terminalInterior'); st.kb = Math.round((e.memory.buffer.byteLength + (V.length + Q.length + L.length + LQ.length) * 4 + I.length * 2 + (A + LO) * 64 + cars.bytes) / 1024); st.n = N; st.tri = I.length / 3; st.lo = I0.length / 3; st.M = M;
        sim = { G, hi, lo, cars: cars.G, live, run: (dt) => { e.b_step(dt, ...S); }, draw: () => e.b_draw(...D) }; st.on = true;
      };
      let begun = false; const FR = new THREE.Frustum(), MX = new THREE.Matrix4(), BX = new THREE.Box3(new THREE.Vector3(53, -1, -48), new THREE.Vector3(90, 5, 42));
      return (dt) => {
        if (!begun) { begun = true; load().catch(err => console.warn('pax:', err.message)); return; } if (!sim) return;
        const gate = FLT.set === 'gate'; sim.cars.visible = gate; sim.G.visible = gate && (!inner || inner.visible) && camera.zoom > 0.35; if (!gate) return; { const k = !CV.on && !FR.setFromProjectionMatrix(MX.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse), camera.coordinateSystem).intersectsBox(BX) ? 2 : camera.zoom < NEAR ? 1 : 0; if (sim.k !== k) { sim.k = st.k = k; for (const h of sim.hi) h.visible = !k; for (const h of sim.lo) h.visible = k === 1; } }
        const t0 = performance.now(); let d = Math.min(dt, 0.1); while (d > 1e-5) { const h = Math.min(d, 1 / 30); sim.run(h); d -= h; } sim.draw(); for (const b of sim.live) b.needsUpdate = true; st.ms += (performance.now() - t0 - st.ms) * 0.05;
      };
    })();
