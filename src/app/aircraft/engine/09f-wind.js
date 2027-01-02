      {
        const TSL = THREE.TSL, DOM = { H: 0.025, X0: -8.0, X1: 3.6, R1: 2.0 }, NPW = 2400, NTW = 18;
        plane.updateMatrixWorld(true);
        const ENG = windSimulations.map(w => ({ ex: w.ex, ey: w.ey, ez: w.ez, axisH: (plane.position.y + w.ey * 1.1 - 0.12) / (1.1 * ES) }));

        const RING = 32, LEAD = 9, SPAN = 14, RW = NPW * 4, T = TSL;
        const posT = new THREE.DataTexture(new Float32Array(RW * RING), NPW, RING, THREE.RGBAFormat, THREE.FloatType), colT = new THREE.DataTexture(new Uint8Array(RW * RING), NPW, RING, THREE.RGBAFormat, THREE.UnsignedByteType);
        for (const x of [posT, colT]) { x.minFilter = x.magFilter = THREE.NearestFilter; x.generateMipmaps = false; x.userData.keep = true; x.needsUpdate = true; }
        const putRows = (tex, a, row, h) => {
          tex.image.data.set(a, row * RW); const B = renderer.backend, q = B.isWebGPUBackend && B.get(tex).texture;
          if (q) B.device.queue.writeTexture({ texture: q, origin: [0, row, 0] }, a, { bytesPerRow: RW * a.BYTES_PER_ELEMENT, rowsPerImage: h }, [NPW, h, 1]); else tex.needsUpdate = true;
        };

        const geo = new THREE.InstancedBufferGeometry(); { const P = [], I = []; for (let k = 0; k < NTW; k++) { P.push(k / (NTW - 1), 1, 0, k / (NTW - 1), -1, 0); if (k < NTW - 1) { const b = k * 2; I.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } }
          geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setIndex(I); geo.instanceCount = NPW; geo.userData.keep = true; }
        const uI = T.uniform(0), uF = T.uniform(0), uK = T.uniform(0), uKf = T.uniform(0), uCam = T.uniform(new THREE.Vector3(1, 0, 0)), uLpp = T.uniform(0.01), uFade = T.uniform(0), uGhost = T.uniform(0);
        const look = (() => {
          const n = T.int(T.instanceIndex), at = T.attribute('position', 'vec3'), u = at.x, base = T.int(uI);
          const row = (k) => T.textureLoad(posT, T.ivec2(n, k.bitAnd(T.int(RING - 1)))), crow = (k, r) => T.textureLoad(colT, T.ivec2(n, T.int(k).bitAnd(T.int(15)).mul(2).add(T.int(r))));
          const h0 = row(base).toVar(), born = h0.w, f = T.select(row(base.add(T.int(1))).w.equal(born), uF, T.float(0));
          const age = uI.sub(born).add(f).toVar(), q = f.sub(T.min(u.mul(SPAN), T.max(age.sub(0.001), 0))).toVar(), kf = T.floor(q), t = q.sub(kf).toVar(), k = base.add(T.int(kf)).toVar();

          const own = (v, alt) => T.select(v.w.equal(born), v.xyz, alt).toVar();
          const p1 = row(k).xyz.toVar(), p2 = own(row(k.add(T.int(1))), p1), p0 = own(row(k.sub(T.int(1))), p1), p3 = own(row(k.add(T.int(2))), p2);
          const a = p2.sub(p0), b = p0.mul(2).sub(p1.mul(5)).add(p2.mul(4)).sub(p3), c = p1.sub(p2).mul(3).add(p3).sub(p0);
          const p = p1.add(a.add(b.add(c.mul(t)).mul(t)).mul(t).mul(0.5)), d = a.add(b.mul(2).add(c.mul(3).mul(t)).mul(t)).toVar();
          const s = T.cross(T.select(T.dot(d, d).lessThan(1e-9), T.vec3(1, 0, 0), d), uCam).toVar(), side = s.div(T.max(T.length(s), 1e-6));

          const mine = (k) => T.int(crow(k, 1).z.mul(255).add(0.5)).equal(T.int(born).bitAnd(T.int(255))), kA = T.select(mine(uK), uK, uK.sub(1)).toVar(), kB = T.select(mine(uK.add(1)), uK.add(1), kA).toVar();
          const C = T.mix(crow(kA, 0), crow(kB, 0), uKf).toVar(), W = T.mix(crow(kA, 1), crow(kB, 1), uKf).toVar();
          const w = W.y.mul(0.003).add(0.005).add(uLpp.mul(2)).mul(W.x.mul(3)).mul(u.mul(2.4).add(0.8)), back = T.max(u.oneMinus(), 0);
          const al = C.w.mul(1.1).mul(T.pow(back, 1.3)).mul(T.min(u.mul((NTW - 1) / 1.5).add(0.35), 1)).mul(T.min(age.mul(1.25 / 60 / 0.3), 1));
          const e = T.varying(at.y);
          return { pos: p.add(side.mul(w.mul(at.y))), col: T.varying(T.mix(C.xyz, T.vec3(1), T.pow(back, 6).mul(0.18))), al: T.varying(al).mul(e.mul(e).oneMinus()) };
        })();
        const smoke = (k, order, test) => { const m = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false, depthTest: test, side: THREE.DoubleSide, toneMapped: false }); m.positionNode = look.pos; m.colorNode = look.col; m.opacityNode = look.al.mul(k);
          const o = new THREE.Mesh(geo, m); o.frustumCulled = false; o.renderOrder = order; o.visible = false; o.userData.noFade = true; plane.add(o); return o; };

        const flowMesh = smoke(uFade, 99, true), flowX = smoke(uGhost, 98, false);

        let ww = null, pool = null, wasOn = false, gen = 0, fly = 0, first = 0, top = -1, tau = 0, pace = 1, ms = 0;
        if (ENG.length && FLOW_GEO) {
          try {
            ww = new Worker('js/wind-worker.js?v=' + APP_V);
            ww.postMessage({ type: 'init', fg: FLOW_GEO, dom: DOM, eng: ENG, ES, NP: NPW });
            ww.onmessage = (e) => {
              const m = e.data; if (m.type !== 'frame') return;
              const P = new Float32Array(m.pos), C = new Uint8Array(m.col); pool.push([P, C]); if (m.gen !== gen) return; fly--; ms += (m.ms - ms) * 0.1;
              for (let s = 0; s < 2; s++) putRows(posT, P.subarray(s * RW, (s + 1) * RW), (m.at + s) % RING, 1); putRows(colT, C, ((m.at - 1 >> 1) % 16) * 2, 2);
              if (top < 0) tau = first = m.at; top = m.at + 1;
            };
            ww.onerror = (e) => { console.warn('Luồng gió: worker lỗi —', e.message || e); ww = null; };
          } catch (e) { console.warn('Luồng gió: không tạo được worker —', e); ww = null; }
        }
        const cd = new THREE.Vector3(), qInv = new THREE.Quaternion();
        windFlow = (dt, glow) => {
          if (glow < 0.01) {
            flowMesh.visible = flowX.visible = false;
            if (wasOn) { wasOn = false; gen++; fly = 0; top = -1; if (ww) ww.postMessage({ type: 'reset' }); }
            return;
          }
          wasOn = true; if (!ww) return; if (!pool) pool = [0, 1, 2, 3].map(() => [new Float32Array(RW * 2), new Uint8Array(RW * 2)]);
          if (top >= 0) {
            const room = top - 2 - tau; pace += (Math.min(1, Math.max(0, room / 1.5)) - pace) * (1 - Math.exp(-dt * 12)); tau = Math.min(Math.max(tau, top - 2), tau + Math.min(dt, 1 / 15) * 60 * pace);
            const i = Math.floor(tau), c = (tau - 1) / 2, k = Math.floor(c); uI.value = i; uF.value = tau - i; uK.value = k; uKf.value = k * 2 + 4 > top ? 0 : c - k;
          }
          const see = top > first + 2; flowMesh.visible = flowX.visible = see; uFade.value = glow; uGhost.value = glow * 0.25;
          camera.getWorldDirection(cd); uCam.value.copy(cd.applyQuaternion(qInv.copy(plane.quaternion).invert())); uLpp.value = camera.top / camera.zoom / (Math.max(1, Hv()) / 2) / 1.1;
          while (pool.length && (top < 0 ? fly < 2 : top + fly * 2 < tau + LEAD - 2)) { const [P, C] = pool.pop(); fly++; ww.postMessage({ type: 'step', gen, spool: Math.min(1, glow / 0.92), pos: P.buffer, col: C.buffer }, [P.buffer, C.buffer]); }
        };
        window.__wind = { st: () => ({ tau: +tau.toFixed(2), top, fly, pace: +pace.toFixed(2), ms: +ms.toFixed(1), gen }) };

        const tunMat = new THREE.LineBasicMaterial({ color: 0x2e2b24, transparent: true, opacity: 0, depthWrite: false });
        const tunSoft = new THREE.LineBasicMaterial({ color: 0x4a3728, transparent: true, opacity: 0, depthWrite: false });
        const tunnel = new THREE.Group(); tunnel.visible = false; tunnel.userData.noFade = tunnel.userData.noFlex = true;
        ENG.forEach(w => {
          const xa = w.ex + DOM.X0 * ES, xb = w.ex + DOM.X1 * ES, h = DOM.R1 * ES, y0 = w.ey - Math.min(DOM.R1, w.axisH) * ES, y1 = w.ey + h, z0 = w.ez - h, z1 = w.ez + h;
          const E = [], G = [], L = (A, x0, ya, za, x1, yb, zb) => A.push(x0, ya, za, x1, yb, zb);
          for (const x of [xa, xb]) { L(E, x, y0, z0, x, y1, z0); L(E, x, y1, z0, x, y1, z1); L(E, x, y1, z1, x, y0, z1); L(E, x, y0, z1, x, y0, z0); }
          for (const [y, z] of [[y0, z0], [y1, z0], [y1, z1], [y0, z1]]) L(E, xa, y, z, xb, y, z);
          for (const x of [xa, xb]) for (let k = 1; k < 8; k++) {
            const y = y0 + (y1 - y0) * k / 8, z = z0 + (z1 - z0) * k / 8; L(G, x, y, z0, x, y, z1); L(G, x, y0, z, x, y1, z);
          }
          for (let k = 1; k < 4; k++) { const x = xa + (xb - xa) * k / 4; L(G, x, y0, z0, x, y1, z0); L(G, x, y1, z0, x, y1, z1); L(G, x, y1, z1, x, y0, z1); L(G, x, y0, z1, x, y0, z0); }
          const mk = (A, m) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(A, 3)); const l = new THREE.LineSegments(g, m); l.userData.noFade = true; l.renderOrder = 97; tunnel.add(l); };
          mk(E, tunMat); mk(G, tunSoft);
        });
        plane.add(tunnel);
        const flowCore = windFlow;
        windFlow = (dt, glow) => { tunnel.visible = glow >= 0.01; tunMat.opacity = Math.min(1, glow / 0.3); tunSoft.opacity = 0.32 * Math.min(1, glow / 0.3); flowCore(dt, glow); };
        if (!ENG.length) windFlow = null;
      }
    yield;
