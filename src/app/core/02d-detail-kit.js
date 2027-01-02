    function DetailKit(COL, cfg = {}) {
      const LOD = cfg.lod || { h: [0, 0, 0.8], s: [1.4, 3, 0.62], f: [3.4, 6.5, 0.55], r: [7, 11, 0.6] };
      const matC = new Map(), triM = (c) => { if (!matC.has(c)) matC.set(c, new THREE.MeshLambertMaterial({ color: c, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2 })); return matC.get(c); };
      const linC = new Map(), linM = (k, ro) => { const id = k + ro; if (!linC.has(id)) linC.set(id, new THREE.LineBasicMaterial({ color: 0x4a3728, transparent: true, opacity: LOD[k][2], depthWrite: false })); return linC.get(id); };
      const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
      const crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len = (a) => Math.hypot(a[0], a[1], a[2]), nrm = (a) => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
      const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
      const lods = [], tiers = [];
      const BOX_T = [0, 1, 3, 0, 3, 2, 4, 6, 7, 4, 7, 5, 0, 4, 5, 0, 5, 1, 2, 3, 7, 2, 7, 6, 0, 2, 6, 0, 6, 4, 1, 5, 7, 1, 7, 3], BOX_L = [0, 1, 1, 3, 3, 2, 2, 0, 4, 5, 5, 7, 7, 6, 6, 4, 0, 4, 1, 5, 2, 6, 3, 7];
      const opC = new Map(), solM = (c, op) => { if (!(op < 1)) return triM(c); const id = c + '/' + op; if (!opC.has(id)) { const m = triM(c).clone(); Object.assign(m, { transparent: true, opacity: op, depthWrite: false, forceSinglePass: true }); opC.set(id, m); } return opC.get(id); };
      function Kit() {
        const T = new Map(), L = {}, tl = (c) => { let a = T.get(c); if (!a) T.set(c, a = new Nums()); return a; }, ll = (k) => L[k] || (L[k] = new Nums());
        const K = {
          tri(a, b, c, col) { const t = tl(col); t.put(a); t.put(b); t.put(c); },
          quad(a, b, c, d, col) { K.tri(a, b, c, col); K.tri(a, c, d, col); },
          tris(P, col) { const t = tl(col); for (let i = 0; i < P.length; i += 3) t.put3(P[i], P[i + 1], P[i + 2]); },
          lines(P, k = 's') { const t = ll(k); for (let i = 0; i < P.length; i += 3) t.put3(P[i], P[i + 1], P[i + 2]); },
          strip(A, B, col) { for (let i = 0; i < A.length - 1; i++) K.quad(A[i], A[i + 1], B[i + 1], B[i], col); },
          line(a, b, k = 's') { const t = ll(k); t.put(a); t.put(b); },
          poly(P, k = 's', closed) { for (let i = 0; i < P.length - 1; i++) K.line(P[i], P[i + 1], k); if (closed) K.line(P[P.length - 1], P[0], k); },
          fan(P, col) { for (let i = 1; i < P.length - 1; i++) K.tri(P[0], P[i], P[i + 1], col); },
          loop(c, u, v, k = 'f', n = 12) { const P = []; for (let i = 0; i < n; i++) { const t = i / n * 2 * Math.PI; P.push(add(add(c, u, Math.cos(t)), v, Math.sin(t))); } K.poly(P, k, true); return P; },

          tube(P, r, col, o = {}) {
            const n = o.seg || 7, R = []; let up = null;
            for (let i = 0; i < P.length; i++) {
              const t = nrm(add(i ? nrm(sub(P[i], P[i - 1])) : [0, 0, 0], i < P.length - 1 ? nrm(sub(P[i + 1], P[i])) : [0, 0, 0]));
              if (!up) up = Math.abs(t[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
              const s = nrm(crs(t, up)); up = nrm(crs(s, t)); const rr = Array.isArray(r) ? r[i] : r, ring = [];
              for (let k = 0; k < n; k++) { const a = k / n * 2 * Math.PI; ring.push(add(add(P[i], s, Math.cos(a) * rr), up, Math.sin(a) * rr)); }
              R.push(ring);
            }
            for (let i = 0; i < R.length - 1; i++) for (let k = 0; k < n; k++) K.quad(R[i][k], R[i + 1][k], R[i + 1][(k + 1) % n], R[i][(k + 1) % n], col);
            if (o.cap !== false) { K.fan(R[0], col); K.fan(R[R.length - 1].slice().reverse(), col); }
            if (o.ink) { K.poly(R[0], o.ink, true); K.poly(R[R.length - 1], o.ink, true); }
            if (o.clamp) { let acc = 0; for (let i = 0; i < P.length - 1; i++) { const d = len(sub(P[i + 1], P[i])); for (; acc < d; acc += o.clamp) K.poly(R[i].map((q, k) => add(mix(q, R[i + 1][k], acc / d), nrm(sub(R[i][k], P[i])), 0.002)), 'f', true); acc -= d; } }
          },
          rod(a, b, r, col, o) { K.tube([a, b], r, col, o); },

          box(c, [w, h, d], col, o = {}) {
            const cz = Math.cos(o.rz || 0), sz = Math.sin(o.rz || 0), cy = Math.cos(o.ry || 0), sy = Math.sin(o.ry || 0), V = [];
            for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) { const px = x * w / 2, py = y * h / 2, pz = z * d / 2, qx = px * cz - py * sz, qy = px * sz + py * cz; V.push([c[0] + qx * cy + pz * sy, c[1] + qy, c[2] - qx * sy + pz * cy]); }
            const t = tl(col), k = o.ink === undefined ? 's' : o.ink; for (let i = 0; i < 36; i++) t.put(V[BOX_T[i]]);
            if (k) { const l = ll(k); for (let i = 0; i < 24; i++) l.put(V[BOX_L[i]]); }
          },

          build(par, o = {}) {
            const g = new THREE.Group(), H = o.origin || { x: 0, y: 0, z: 0 }, ro = o.ro ?? -1, geo = (A) => { const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.BufferAttribute(A.take(), 3)); if (o.pre) o.pre(q); q.translate(-H.x, -H.y, -H.z); return q; };
            for (const [c, A] of T) { const q = geo(A); q.computeVertexNormals(); const m = o.mats ? new THREE.InstancedMesh(q, solM(c, o.op), o.mats.length) : new THREE.Mesh(q, solM(c, o.op)); if (o.mats) { o.mats.forEach((M4, i) => m.setMatrixAt(i, M4)); m.frustumCulled = false; } m.castShadow = !!o.cast; m.receiveShadow = !!o.receive; if (o.op < 1) m.renderOrder = o.sro || 0; m.userData.noFade = true; g.add(m); }
            for (const k in L) { let q = geo(L[k]); if (o.mats) q = mergeGeometries(o.mats.map(M4 => q.clone().applyMatrix4(M4))); const m = new THREE.LineSegments(q, linM(k, ro)); m.renderOrder = ro; m.userData.noFade = true; m.userData.lod = LOD[k]; lods.push(m); g.add(m); }
            g.userData.noFade = true; g.name = o.name || ''; T.clear(); for (const k in L) delete L[k];
            if (o.min) { const w = new THREE.Group(); w.name = g.name; w.add(g); tiers.push([g, o.min]); par.add(w); return w; }
            par.add(g); return g;
          },
          inst(par, mats, o = {}) { return K.build(par, Object.assign({ mats }, o)); }
        };
        return K;
      }
      return { COL, LOD, Kit, sub, add, crs, len, nrm, mix, lods, tiers };
    }

    const WM = 0.498;
    const AP = DetailKit({ wall: 0xf3efe0, white: 0xfffcf5, panel: 0xe4dcc8, conc: 0xcfc8b8, steel: 0xb9b6aa, dsteel: 0x7d7a70, alu: 0xd5dce4, dark: 0x4a3728, black: 0x2e2b26, glass: 0x3a4b5c,
      paint: 0x8a7355, wood: 0xb08a5c, fabric: 0x6f7f86, belt: 0x3b3833, rubber: 0x2b2b2b, orange: 0xdf9e51, red: 0xa33a2a, green: 0x7f9a72, blue: 0x5f7f98, copper: 0xb9713f, lamp: 0xfff0c8 });
    AP.z = -1; AP.view = [];

    AP.step = () => {
      for (const f of AP.view) f();
      const z = camera.zoom, n = AP.lods.length + AP.tiers.length; if (Math.abs(z - AP.z) < 1e-4 && n === AP.n) return; AP.z = z; AP.n = n;
      for (const o of AP.lods) { const [z0, z1, op] = o.userData.lod, a = z1 > z0 ? op * Math.min(1, Math.max(0, (z - z0) / (z1 - z0))) : op; o.material.opacity = a; o.visible = a > 0.01; }
      for (const [g, m] of AP.tiers) g.visible = z >= m;
    };

    AP.BE = '#F6D6A9';

    AP.sign = (lines, w, h, o = {}) => {
      const L = [].concat(lines), c = document.createElement('canvas'), px = o.px || 256; c.width = px; c.height = Math.max(16, Math.round(px * h / w)); const g = c.getContext('2d'); g.fillStyle = o.bg || '#3a342c'; g.fillRect(0, 0, c.width, c.height);
      g.fillStyle = o.fg || '#f3efe0'; g.textAlign = o.align || 'center'; g.textBaseline = 'middle'; const fs = c.height / L.length * (o.k || 0.68);
      L.forEach((s, i) => { let f = fs; const F = () => { g.font = (o.weight || 800) + ' ' + f + 'px "Helvetica Neue", Arial, sans-serif'; }; F(); const mw = c.width * 0.92, tw = g.measureText(s).width; if (tw > mw) { f *= mw / tw; F(); } g.fillText(s, o.align === 'left' ? c.width * 0.05 : c.width / 2, c.height * (i + 0.53) / L.length); });
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
      return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t }));
    };
