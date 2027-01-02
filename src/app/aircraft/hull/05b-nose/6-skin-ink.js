        const fN = faces.map(f => {
          let n = [0, 0, 0], c = [0, 0, 0];
          for (let k = 0; k < f.length; k++) { const a = PV(f[k]), b = PV(f[(k + 1) % f.length]); n[0] += (a[1] - b[1]) * (a[2] + b[2]); n[1] += (a[2] - b[2]) * (a[0] + b[0]); n[2] += (a[0] - b[0]) * (a[1] + b[1]); c = [c[0] + a[0] / f.length, c[1] + a[1] / f.length, c[2] + a[2] / f.length]; }
          n = unit(n); return outward(c, n) ? n : n.map(t => -t);
        });
        const eF = new Map(), ek = (a, b) => a < b ? a * 1e6 + b : b * 1e6 + a;
        faces.forEach((f, fi) => { for (let k = 0; k < f.length; k++) { const key = ek(f[k], f[(k + 1) % f.length]); if (!eF.has(key)) eF.set(key, []); eF.get(key).push(fi); } });
        const crease = (a, b) => { const L = eF.get(ek(a, b)); return L && L.length === 2 ? Math.acos(Math.max(-1, Math.min(1, dot(fN[L[0]], fN[L[1]])))) * 180 / Math.PI : 0; };
        const pieces = (a, b, L, startIn) => {
          if (!L || !L.length) return startIn ? [] : [[a, b]];
          const pts = [a, ...L.slice().sort((p, q) => p.t - q.t).map(X => skinBV(X.u, X.v)), b], out = [];
          let inside = startIn; for (let k = 0; k < pts.length - 1; k++) { if (!inside) out.push([pts[k], pts[k + 1]]); inside = !inside; }
          return out;
        };
        const RING_TH = 6;
        const segM = [], segR = [];
        const draw = (list, segs, th) => {
          const chains = []; let cur = null;
          for (const p of list) { if (cur && cur[cur.length - 1][1] === p[0]) cur.push(p); else { cur = [p]; chains.push(cur); } }
          for (const ch of chains) {
            const n = ch.length, vis = ch.map(([a, b]) => crease(a, b) > th);
            const runs = (val) => { const R = []; let s = -1; for (let k = 0; k <= n; k++) { const on = k < n && vis[k] === val; if (on && s < 0) s = k; if (!on && s >= 0) { R.push([s, k]); s = -1; } } return R; };
            for (const [s, e] of runs(false)) if (s > 0 && e < n && e - s <= 2) for (let k = s; k < e; k++) vis[k] = true;
            for (const [s, e] of runs(true)) if (e - s <= 2) for (let k = s; k < e; k++) vis[k] = false;
            ch.forEach(([a, b], k) => { if (vis[k]) segs.push(...PV(a), ...PV(b)); });
          }
        };
        for (let c = 0; c < 120; c++) {
          const L = [];
          for (let i = 0; i < I_RAD; i++) L.push(...pieces(vid[i][c], vid[i + 1][c], crossM.get(c * 1000 + i), ins(i, c)));
          if (c % 2 === 0) {
            const k = c / 2; L.push([vid[I_RAD][c], vid[I_RAD + 1][k]]);
            for (let i = I_RAD + 1; i < I_T2; i++) L.push([vid[i][k], vid[i + 1][k]]);
            if (k % 2 === 0) {
              const m = k / 2; L.push([vid[I_T2][k], vid[I_T2 + 1][m]]);
              for (let i = I_T2 + 1; i < NR - 1; i++) L.push([vid[i][m], vid[i + 1][m]]);
              L.push([vid[NR - 1][m], vTip]);
            }
          }
          draw(L, segM, 2);
        }
        for (let i = 1; i < NR; i++) {
          const n = NCOL(i), L = [];
          for (let c = 0; c < n; c++) L.push(...pieces(vid[i][c], vid[i][(c + 1) % n], n === 120 ? crossR.get(i * 1000 + c) : null, n === 120 && ins(i, c)));
          draw(L, segR, RING_TH);
        }
        for (const [sg, nm] of [[segM, 'noseMer'], [segR, 'noseRing']]) { const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(sg, 3)); const ls = new THREE.LineSegments(lg, LINE); ls.name = nm; nose.add(ls); }

        { const pts = []; for (let c = 0; c <= 120; c++) pts.push(new THREE.Vector3(...PV(vid[I_RAD][c % 120])));
          const ln = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x3d3b36 })); ln.position.y = FY; plane.add(ln); }
