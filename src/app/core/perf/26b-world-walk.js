    const worldWalk = (() => {
      const st = { on: true, node: 0, upd: 0, shadow: 0, skip: 0, why: '' }, P = THREE.Object3D.prototype, A = P.updateMatrixWorld, U = P.updateWorldMatrix; let stamp = 1, drawn = 0, hash = 0, geo = 0, cast = [], last = {}, frames = 0;

      const off = (o) => { const c = o.__w, p = o.position, q = o.quaternion, s = o.scale; return p.x !== c.x || p.y !== c.y || p.z !== c.z || q._x !== c.qx || q._y !== c.qy || q._z !== c.qz || q._w !== c.qw || s.x !== c.sx || s.y !== c.sy || s.z !== c.sz; };
      P.updateMatrixWorld = function (f) { if (this.__w && off(this)) this.__w.d = true; return A.call(this, f); };
      P.updateWorldMatrix = function (p, c) { for (let o = this; o; o = p ? o.parent : null) if (o.__w && off(o)) o.__w.d = true; return U.call(this, p, c); };
      const walk = (o, ps) => {
        let c = o.__w; if (!c) c = o.__w = { x: NaN, y: 0, z: 0, qx: 0, qy: 0, qz: 0, qw: 0, sx: 0, sy: 0, sz: 0, s: 0, ps: -1, d: true, m: null, r: 0 }; st.node++;
        if (o.matrixAutoUpdate) {
          if (off(o)) {
            const p = o.position, q = o.quaternion, s = o.scale; c.x = p.x; c.y = p.y; c.z = p.z; c.qx = q._x; c.qy = q._y; c.qz = q._z; c.qw = q._w; c.sx = s.x; c.sy = s.y; c.sz = s.z; o.matrix.compose(p, q, s); c.d = true;
          }
        }
        if (c.d || c.ps !== ps || o.matrixWorldNeedsUpdate && !o.matrixAutoUpdate) {
          c.d = false; c.ps = ps; c.s = ++stamp; o.matrixWorldNeedsUpdate = false; st.upd++; if (o.parent) o.matrixWorld.multiplyMatrices(o.parent.matrixWorld, o.matrix); else o.matrixWorld.copy(o.matrix);
        }
        if (o.geometry && o.geometry.__z && (o.layers.mask || farPlane.st.mode !== 'load')) meshSleep.wake(o);
        if (o.castShadow && o.isMesh) {
          cast.push(o); const g = o.geometry; hash = (hash + Math.imul(o.id, 2654435761)) | 0; geo += g.attributes.position.version + (o.isInstancedMesh ? o.instanceMatrix.version + o.count : 0) + (g.drawRange.count === Infinity ? 0 : g.drawRange.count);
        }
        const k = o.children; for (let i = 0; i < k.length; i++) if (k[i].visible) walk(k[i], c.s);
      };
      const need = (thr) => {
        const s = sun.position, t = sun.target.position, L = last; if (L.x !== s.x || L.y !== s.y || L.z !== s.z || L.tx !== t.x || L.ty !== t.y || L.tz !== t.z) { L.x = s.x; L.y = s.y; L.z = s.z; L.tx = t.x; L.ty = t.y; L.tz = t.z; return 'nắng'; }
        if (hash !== L.hash) return 'vật'; if (geo !== L.geo && frames - L.f > 2) return 'lưới';
        for (const o of cast) {
          const c = o.__w; if (c.s <= drawn) continue; const e = o.matrixWorld.elements, m = c.m; if (!m) return 'mới'; if (!c.r) { const g = o.geometry; if (!g.boundingSphere) g.computeBoundingSphere(); c.r = g.boundingSphere.radius + g.boundingSphere.center.length() || 1; }
          let r = 0; for (let i = 0; i < 11; i++) { const d = Math.abs(e[i] - m[i]); if (d > r) r = d; } if (Math.abs(e[12] - m[12]) + Math.abs(e[13] - m[13]) + Math.abs(e[14] - m[14]) + r * c.r > thr) { if (st.log) { st.log[o.id] = (st.log[o.id] || 0) + 1; continue; } return 'dời ' + o.id; }
        }
        return '';
      };
      return { st, redraw() { last = {}; }, step(cam) {
        frames++; st.node = st.upd = 0; if (!st.on) { scene.matrixWorldAutoUpdate = true; sun.shadow.autoUpdate = true; stamp++; scene.traverse(o => { if (o.__w) o.__w.d = true; }); return; }
        scene.matrixWorldAutoUpdate = false; sun.shadow.autoUpdate = false; hash = geo = 0; cast.length = 0; walk(scene, 0);
        const px = cam.isOrthographicCamera ? (cam.top - cam.bottom) / cam.zoom / Math.max(1, Hv()) : 0.02, why = need(Math.min(0.6 * (sc.right - sc.left) / sun.shadow.mapSize.x, 1.2 * px));
        if (!why) { st.skip++; return; } sun.shadow.needsUpdate = true; st.shadow++; st.why = why; drawn = stamp; last.hash = hash; last.geo = geo; last.f = frames;
        for (const o of cast) { const c = o.__w; if (!c.m) c.m = new Float32Array(16); if (c.ms !== c.s) { c.ms = c.s; c.m.set(o.matrixWorld.elements); } }
      } };
    })();
    window.__ww = worldWalk.st;
