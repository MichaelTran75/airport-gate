    const meshSleep = (() => {
      const st = { on: !!(window.CompressionStream && ArrayBuffer.prototype.transfer) && !/[?&]sleep=off/.test(location.search), n: 0, from: 0, to: 0, woke: 0, done: false }; let run = false;
      const pipe = (u, S) => { const s = new S('deflate-raw'), w = s.writable.getWriter(); w.write(u).catch(() => { }); w.close().catch(() => { }); return new Response(s.readable).arrayBuffer(); };
      const list = (g) => { const L = Object.values(g.attributes); if (g.index) L.push(g.index); return L; };
      const up = (g) => { const a = g.attributes.position; return !!a && renderer._attributes.has(a); };
      const idle = (g, own) => !g.userData.keep && !g.__z && !up(g) && list(g).every(a => !a.isInterleavedBufferAttribute && !a.isInstancedBufferAttribute && a.usage !== THREE.DynamicDrawUsage && a.array.length && a.array.byteLength === a.array.buffer.byteLength && own.get(a.array.buffer) === 1);
      const shown = (o) => { if (farPlane.asleep(o)) return false; for (; o; o = o.parent) if (!o.visible) return false; return true; };
      async function lull() {
        if (run || !st.on) return; run = true; const own = new Map(), us = new Map();
        scene.traverse(o => { const g = o.geometry; if (!g) return; if (us.has(g)) { us.get(g).push(o); return; } us.set(g, [o]); for (const a of list(g)) if (a.array) own.set(a.array.buffer, (own.get(a.array.buffer) || 0) + 1); });
        for (const [g, U] of us) {
          if (U.some(o => !(o.isMesh || o.isLineSegments) || o.isInstancedMesh || shown(o)) || !idle(g, own)) continue; const L = list(g), n = L.reduce((s, a) => s + a.array.byteLength, 0); if (n < 6144) continue;
          const { u, part } = meshCodec.enc(L, g);
          let z; try { z = await pipe(u, CompressionStream); } catch (e) { st.on = false; break; }
          if (up(g) || U.some(shown) || L.some(a => !a.array.length)) continue;
          if (!g.boundingSphere) g.computeBoundingSphere(); if (!g.boundingBox) g.computeBoundingBox();
          for (const [a, C] of part) { const b = a.array.buffer; a.array = new C(0); b.transfer(0); } u.buffer.transfer(0); g.__z = { z, n, part, wait: null }; st.n++; st.from += n / 1048576; st.to += z.byteLength / 1048576; if (st.n % 6 === 0) await rest(30);
        }
        run = false; st.done = true;
      }
      function wake(o) {
        const g = o.geometry, s = g.__z; if (!s.wait) { s.wait = []; s.hold = farPlane.mine(o);
          pipe(new Uint8Array(s.z), DecompressionStream).then(b => { for (const p of s.part) p[0].array = meshCodec.dec(b, p); g.__z = null; if (s.hold) g.__zk = s; st.woke++; for (const [p, m] of s.wait) p.layers.mask = m; }); }
        if (o.layers.mask) { s.wait.push([o, o.layers.mask]); o.layers.mask = 0; }
      }

      function stash(g, late) {
        if (!st.on || g.__z || g.__zk || g.__zw || g.userData.keep || up(g) && !late) return; const L = list(g); if (!L.every(a => !a.isInterleavedBufferAttribute && !a.isInstancedBufferAttribute && a.usage !== THREE.DynamicDrawUsage && a.array.length && a.array.byteLength === a.array.buffer.byteLength)) return;
        const { u, n, part } = meshCodec.enc(L, g); g.__zw = true; pipe(u, CompressionStream).then(z => { g.__zk = { z, n, part, wait: null, hold: true }; g.__zw = false; });
      }
      function back(g) { const s = g.__zk; if (!s) return false; g.dispose(); for (const [a, C] of s.part) { memTrim.forget(a); a.array = new C(0); } s.wait = null; g.__zk = null; g.__z = s; return true; }
      return { st, lull, wake, stash, back, up };
    })();
    window.__ms = meshSleep.st;
