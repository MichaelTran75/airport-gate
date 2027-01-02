    const LSK = (() => {
      const { crs, nrm, sub } = AP, flatC = new Map();

      const set = () => ({ k0: AP.Kit(), k1: AP.Kit(), k2: AP.Kit(), g0: AP.Kit(), g1: AP.Kit(), gl: AP.Kit(), signs: [] });
      const flat = (g) => { g.traverse(m => {
        if (!m.isMesh) return; const a = m.material, id = a.color.getHex() + '/' + a.opacity;
        if (!flatC.has(id)) { const n = a.clone(); n.polygonOffset = false; flatC.set(id, n); }
        m.material = flatC.get(id);
      }); return g; };

      function bar(K, a, b, w, h, col, ink = 's', o = {}) {
        const d = nrm(sub(b, a)), side = Math.abs(d[1]) > 0.999 ? [1, 0, 0] : nrm(crs(d, [0, 1, 0])), up = crs(side, d), h2 = o.h2 ?? h, V = [];
        for (const [p, q] of [[a, h], [b, h2]]) for (const [s, t] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const k = o.top ? (t < 0 ? -q : 0) : t * q / 2; V.push([0, 1, 2].map(i => p[i] + side[i] * s * w / 2 + up[i] * k)); }
        for (const f of [[0, 4, 5, 1], [1, 5, 6, 2], [2, 6, 7, 3], [3, 7, 4, 0], [0, 1, 2, 3], [4, 7, 6, 5]]) K.quad(V[f[0]], V[f[1]], V[f[2]], V[f[3]], col);
        if (ink) { for (let i = 0; i < 4; i++) K.line(V[i], V[i + 4], ink); if (o.ends !== false) { K.poly(V.slice(0, 4), ink, true); K.poly(V.slice(4), ink, true); } }
      }

      const oq = (K, P, col, ref) => { const n = crs(sub(P[1], P[0]), sub(P[2], P[0])), m = [0, 1, 2].map(i => P.reduce((s, p) => s + p[i], 0) / P.length - ref[i]); K.fan(n[0] * m[0] + n[1] * m[1] + n[2] * m[2] < 0 ? P.slice().reverse() : P, col); };
      const slab = (K, x0, x1, z0, z1, y, col, ink) => { K.quad([x0, y, z0], [x0, y, z1], [x1, y, z1], [x1, y, z0], col); if (ink) K.poly([[x0, y + 0.012, z0], [x0, y + 0.012, z1], [x1, y + 0.012, z1], [x1, y + 0.012, z0]], ink, true); };
      const disc = (K, x, y, z, r, col, ink, n = 10) => { const P = []; for (let i = 0; i < n; i++) { const a = -i / n * 2 * Math.PI; P.push([x + r * Math.cos(a), y, z + r * Math.sin(a)]); } K.fan(P, col); if (ink) K.poly(P.map(p => [p[0], y + 0.012, p[2]]), ink, true); };
      const plate = (K, K2, x, y, z, w, col) => { K.box([x, y + 0.008, z], [w, 0.016, w], col, { ink: 'f' }); for (const s of [-1, 1]) for (const t of [-1, 1]) K2.rod([x + s * w * 0.36, y + 0.016, z + t * w * 0.36], [x + s * w * 0.36, y + 0.045, z + t * w * 0.36], w * 0.06, AP.COL.dsteel, { seg: 6, ink: 'r' }); };

      function signMesh(list, par) {
        if (!list.length) return null;
        const c = document.createElement('canvas'), W = 1024; let x = 0, y = 0, rh = 0; const box = list.map(s => { const n = [].concat(s.t).length, h = Math.round(Math.min(200, (s.px || 80) * n)), w = Math.min(W - 4, Math.round(h * s.w / s.h)); if (x + w + 4 > W) { x = 0; y += rh + 4; rh = 0; } const r = [x + 2, y + 2, w, h]; x += w + 4; rh = Math.max(rh, h); return r; });
        c.width = W; c.height = y + rh + 4; const g = c.getContext('2d'), pos = [], uv = [], nor = [];
        list.forEach((s, i) => {
          const [bx, by, w, h] = box[i], L = [].concat(s.t); g.fillStyle = s.bg || '#3a342c'; g.fillRect(bx - 1, by - 1, w + 2, h + 2); g.fillStyle = s.fg || '#f3efe0'; g.textAlign = 'center'; g.textBaseline = 'middle';
          if (s.border) { g.strokeStyle = s.border; g.lineWidth = h * 0.06; g.strokeRect(bx + h * 0.07, by + h * 0.07, w - h * 0.14, h - h * 0.14); }
          L.forEach((q, j) => { let f = h / L.length * (s.k || 0.62); const F = () => { g.font = '700 ' + f + 'px "Helvetica Neue", Arial, sans-serif'; }; F(); const tw = g.measureText(q).width; if (tw > w * 0.9) { f *= w * 0.9 / tw; F(); } g.fillText(q, bx + w / 2, by + h * (j + 0.54) / L.length); });
          const a = s.ry || 0, ux = Math.cos(a), uz = -Math.sin(a), U = [ux * s.w / 2, 0, uz * s.w / 2], V = [0, s.h / 2, 0], P = (e, f) => [s.p[0] + U[0] * e + V[0] * f, s.p[1] + U[1] * e + V[1] * f, s.p[2] + U[2] * e + V[2] * f];
          const T = (e, f) => [(bx + w * (e + 1) / 2) / W, 1 - (by + h * (1 - f) / 2) / c.height]; for (const [e, f] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) { pos.push(...P(e, f)); uv.push(...T(e, f)); nor.push(0, 1, 0); }
        });
        const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
        const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); q.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
        const m = new THREE.Mesh(q, new THREE.MeshBasicMaterial({ map: t })); par.add(m); return m;
      }

      function done(S, par, name, o = {}) {
        S.k0.build(par, { name: name + '-0', cast: true, receive: true }); S.k1.build(par, { name: name + '-1', min: o.m1 || 1.5, receive: true }); S.k2.build(par, { name: name + '-2', min: o.m2 || 4 });
        flat(S.g0.build(par, { name: name + '-g0', receive: true })); flat(S.g1.build(par, { name: name + '-g1', min: o.m1 || 1.5, receive: true }));
        S.gl.build(par, { name: name + '-gl', op: o.glop || 0.42, sro: 2 }); signMesh(S.signs, par);
      }
      return { set, flat, bar, oq, slab, disc, plate, signMesh, done };
    })();

    const LS = LSK.set();
