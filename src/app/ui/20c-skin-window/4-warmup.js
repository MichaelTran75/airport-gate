      const warm = { begun: false, ready: false, left: -1, pre() {}, post() {}, flush() {} }; {
        let Q = null, undo = []; const lay = new Map(), seen = new Set(), key = ([o, [m], k]) => { const q = k === 2 ? o.m : o; return [m.type, m.transparent, m.side, m.colorNode ? m.colorNode.id : 0, m.opacityNode ? m.opacityNode.id : 0, !!m.map, !!m.envMap, Object.entries(q.geometry.attributes).map(([n, A]) => n + A.normalized).sort(), !!q.geometry.index, q.receiveShadow, q.isInstancedMesh ? q.uuid : ''].join(); };
        const shut = (o) => { for (let q = o.parent; q; q = q.parent) if (!q.visible) return true; return false; };
        const put = (o, k, v) => { undo.push([o, k, o[k]]); o[k] = v; }, show = (o) => { if (lay.has(o)) { o.layers.mask = lay.get(o); lay.delete(o); } };
        const list = () => { const A = [], B = [];
          for (const it of items) { A.push([it, [it.s.H], 2], [it.O, [it.s.G], 3]); if (it.s.F) A.push([it.O, [it.s.F], 3]);
            if (it.s.low && it.m.receiveShadow) { const D = new THREE.Mesh(it.m.geometry, it.s.G); D.receiveShadow = true; D.visible = false; D.userData = { noFade: true, xr: true }; it.m.add(D); A.push([D, [it.s.G], 3]); } }
          for (const W of WELLS.groups) for (const [o, , c] of W.mats) { const D = o.isMesh ? new THREE.Mesh(o.geometry, c) : new THREE.LineSegments(o.geometry, c); D.receiveShadow = o.receiveShadow; D.visible = false; D.userData = { noFade: true, xr: true }; o.add(D); A.push([D, [c], 3]); }
          { const L = plane.userData.link.packs[0], done = new Set(); for (const [o, a] of L.mats) { if (done.has(o.type)) continue; done.add(o.type); const D = o.isMesh ? new THREE.Mesh(o.geometry, a) : new THREE.LineSegments(o.geometry, a); D.visible = false; D.userData = { noFade: true, xr: true }; L.box.add(D); A.push([D, [a], 3]); } }
          for (const o of mer) A.push([o, [o.material], 1]);
          const walk = (o, L, k) => { if (o.material) { lay.set(o, o.layers.mask); o.layers.mask = 0; L.push([o, [].concat(o.material), k]); } for (const c of o.children) if (k === 0 || c.visible) walk(c, L, k); }; for (const g of inside) walk(g, g === CR.root ? B : A, g === CR.root ? 4 : 0);
          const id = new Map(), by = (L) => { for (const t of L) if (!id.has(t[1][0])) id.set(t[1][0], id.size); return L.sort((a, b) => id.get(b[1][0]) - id.get(a[1][0])); }; return [...by(B), ...by(A)]; };
        warm.pre = (wait) => {
          if (!warm.left) return; const first = !Q; Q = Q || list(); let nw = wait ? warm.ready ? 2 : 6 : 1, n = wait ? 90 : 30; const used = new Set();
          if (first) { const i = Q.findIndex(t => t[2] === 4 && t[1][0].envMap); if (i >= 0) { const t = Q.splice(i, 1)[0]; Q.push(t); } nw = n = 2; }
          while (Q.length && n-- > 0) { const t = Q[Q.length - 1], [o, M, k] = t, m = k === 2 ? o.m : o, id = key(t); if (used.has(m) || (k === 4 && !warm.ready && !first) || (!seen.has(id) && nw-- <= 0)) break; Q.pop(); if (k > 1 && k < 4 && shut(m)) { if (!seen.has(id)) nw++; continue; } used.add(m); seen.add(id);
            if (k !== 2) show(o); put(m, 'frustumCulled', false); if (k === 2) put(m, 'material', M[0]); else if (k === 3) { put(o, 'material', M[0]); put(o, 'visible', true); } else if (k < 2) put(o, 'visible', true); }
          for (const g of inside) put(g, 'visible', true); warm.left = Q.length;
        };
        warm.post = () => { if (!undo.length) return; for (let i = undo.length; i--;) undo[i][0][undo[i][1]] = undo[i][2]; undo = []; warm.ready = !Q.length || Q[Q.length - 1][2] === 4; };
        warm.flush = () => { if (!Q) return; for (const o of [...lay.keys()]) show(o); Q = []; warm.left = 0; warm.ready = true; };
      }
      return { U, set, cast, warm, items, inside, tris: FI.length / 4 };
    })();
