    const memTrim = (() => {
      const done = new WeakSet(), free = new Set(), st = { mb: 0, n: 0 }; let seen = -1, late = 0, push = 0, wait2 = 0, nap = 0;
      const up = (a, A) => { const d = A.has(a) && A.get(a); return !!d && d.version !== undefined; };
      const lite = (a, A, wait) => {
        if (!a || done.has(a) || a.isInterleavedBufferAttribute || a.isInstancedBufferAttribute || a.usage === THREE.DynamicDrawUsage || a.version > 0) return; if (!up(a, A) || wait.has(a.array.buffer)) return;
        const b = a.array.buffer; done.add(a); st.mb += a.array.byteLength / 1048576; st.n++; a.array = new a.array.constructor(0); if (b.transfer) free.add(b);
      };
      const pic = (x, X, busy) => {
        const c = x && (x.isCanvasTexture || x.isDataTexture) && x.image; if (!c || busy.has(c) || done.has(x) || x.version !== 1 || x.userData.keep || c.width * c.height < 8e3) return; const d = X.has(x) && X.get(x); if (!d || !d.initialized) return;
        done.add(x); st.mb += c.width * c.height / 262144; x.source.data = { width: c.width, height: c.height }; if (x.isCanvasTexture) c.width = c.height = 1;
      };
      const sweep = () => {
        const A = renderer._attributes, X = renderer._textures; if (!A || !X || !renderer.backend.isWebGPUBackend) return;

        const busy = new Set(); scene.traverse(o => { for (const m of [].concat(o.material || [])) for (const k in m) { const x = m[k]; if (x && x.isTexture && x.image && !(X.has(x) && X.get(x).initialized)) busy.add(x.image); } });
        const wait = new Set(), stay = (a) => { if (a && !a.isInterleavedBufferAttribute && !done.has(a) && (a.version > 0 || a.usage === THREE.DynamicDrawUsage || !up(a, A))) wait.add(a.array.buffer); };
        scene.traverse(o => { const g = o.geometry; if (!g) return; if (g.userData.keep || o.isSprite) { for (const k in g.attributes) if (g.attributes[k].array) wait.add(g.attributes[k].array.buffer); if (g.index) wait.add(g.index.array.buffer); return; } for (const k in g.attributes) stay(g.attributes[k]); stay(g.index); });
        scene.traverse(o => {
          const g = o.geometry; if (!g || o.isSprite || g.userData.keep) return; if (!g.__zk && meshSleep.up(g) && farPlane.mine(o)) meshSleep.stash(g, true);
          if (!g.boundingSphere) g.computeBoundingSphere(); if (!g.boundingBox) g.computeBoundingBox(); for (const k in g.attributes) lite(g.attributes[k], A, wait); lite(g.index, A, wait);
          for (const m of [].concat(o.material)) if (m) { pic(m.map, X, busy); pic(m.normalMap, X, busy); }
          for (const x of WHK.pics) pic(x, X, busy);
        });
        for (const b of free) b.transfer(0); free.clear();
      };
      return { st, sweep, forget(a) { done.delete(a); }, tidy(n) { push = n; wait2 = 0.8; }, step(dt) {
        if ((SKW.warm.begun && (!SKW.warm.ready || SKW.warm.left)) || !VX.list.length) return; const n = renderer.info.memory.geometries; if (n !== seen) { seen = n; late = 1.5; } if (late > 0 && (late -= dt) <= 0) { const first = !st.n; sweep(); if (first) { push = 4; nap = 2.5; } }
        if (nap && (nap -= dt) <= 0) { nap = 0; meshSleep.lull().then(() => { push = 6; }); }

        if (push && (wait2 -= dt) <= 0) { push--; wait2 = 0.4; try { st.gc = new ArrayBuffer(4e8).byteLength; } catch (e) { push = 0; } } } };
    })();
    window.__mem = memTrim;
