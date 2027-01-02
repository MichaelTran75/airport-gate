        const faces = [], tris = [];
        const quad = (a, b, c, d) => {
          faces.push([a, b, c, d]);
          const A = PV(a), B = PV(b), C = PV(c), D = PV(d);
          if (Math.hypot(...sub(A, C)) <= Math.hypot(...sub(B, D))) tris.push(a, b, c, a, c, d); else tris.push(a, b, d, b, c, d);
        };
        const earClip = (Q) => {
          const n = Q.length; let A2 = 0; for (let k = 0; k < n; k++) { const a = Q[k], b = Q[(k + 1) % n]; A2 += a[0] * b[1] - b[0] * a[1]; }
          const idx = [...Array(n).keys()]; if (A2 < 0) idx.reverse();
          const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
          const ang = (a, b, c) => { const u = [b[0] - a[0], b[1] - a[1]], v = [c[0] - a[0], c[1] - a[1]]; return Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1]) / (Math.hypot(u[0], u[1]) * Math.hypot(v[0], v[1]) || 1)))); };
          const out = [];
          while (idx.length > 3) {
            let best = -1, bq = -1;
            for (let k = 0; k < idx.length; k++) {
              const ia = idx[(k + idx.length - 1) % idx.length], ib = idx[k], ic = idx[(k + 1) % idx.length], a = Q[ia], b = Q[ib], c = Q[ic];
              if (cr(a, b, c) <= 1e-12) continue;
              let ok = true;
              for (const j of idx) { if (j === ia || j === ib || j === ic) continue; const p = Q[j]; if (cr(a, b, p) >= -1e-12 && cr(b, c, p) >= -1e-12 && cr(c, a, p) >= -1e-12) { ok = false; break; } }
              if (!ok) continue;
              const q = Math.min(ang(a, b, c), ang(b, c, a), ang(c, a, b)); if (q > bq) { bq = q; best = k; }
            }
            if (best < 0) break;
            out.push([idx[(best + idx.length - 1) % idx.length], idx[best], idx[(best + 1) % idx.length]]); idx.splice(best, 1);
          }
          if (idx.length === 3 && Math.abs(cr(Q[idx[0]], Q[idx[1]], Q[idx[2]])) > 1e-12) out.push([idx[0], idx[1], idx[2]]);
          return out;
        };
        const cutCell = (i, c) => {
          const x0 = XS[i], x1 = XS[i + 1], p0 = PH(c), p1 = PH(c + 1), R = rOfX(x0);
          const corner = (ii, cc, x, p) => ({ kind: 'c', id: vid[ii][cc % 120], q: [x, p * R], ins: ins(ii, cc) });
          const xs = (L, rev) => (L || []).slice().sort((a, b) => rev ? b.t - a.t : a.t - b.t);
          const S = [corner(i, c, x0, p0)];
          for (const X of xs(crossM.get(c * 1000 + i), false)) S.push({ kind: 'x', X, q: [x0 + (x1 - x0) * X.t, p0 * R] });
          S.push(corner(i + 1, c, x1, p0));
          for (const X of xs(crossR.get((i + 1) * 1000 + c), false)) S.push({ kind: 'x', X, q: [x1, (p0 + PH1 * X.t) * R] });
          S.push(corner(i + 1, c + 1, x1, p1));
          for (const X of xs(crossM.get((c + 1) * 1000 + i), true)) S.push({ kind: 'x', X, q: [x0 + (x1 - x0) * X.t, p1 * R] });
          S.push(corner(i, c + 1, x0, p1));
          for (const X of xs(crossR.get(i * 1000 + c), true)) S.push({ kind: 'x', X, q: [x0, (p0 + PH1 * X.t) * R] });
          const XL = S.filter(e => e.kind === 'x');
          if (!XL.length) { if (!S[0].ins) quad(S[0].id, S[1].id, S[2].id, S[3].id); return; }
          let st = false; for (const e of S) { st = e.kind === 'c' ? e.ins : !st; e.after = st; }

          XL.sort((a, b) => a.X.beta - b.X.beta);
          const inCell = (bt) => { bt = ((bt % NB) + NB) % NB; const j = Math.floor(bt), t = bt - j, A = BD[j], B = BD[(j + 1) % NB], x = A.x + (B.x - A.x) * t, p = A.phi + (B.phi - A.phi) * t; return x > x0 && x < x1 && p > p0 && p < p1; };
          if (XL.length > 1) for (let k = 0; k < XL.length; k++) {
            const A = XL[k], B = XL[(k + 1) % XL.length]; let bB = B.X.beta; if (bB <= A.X.beta) bB += NB;
            if (inCell((A.X.beta + bB) / 2)) { A.next = B; B.prev = A; }
          }
          const chainVerts = (A) => { const out = []; let bB = A.next.X.beta; if (bB <= A.X.beta) bB += NB; for (let j = Math.floor(A.X.beta) + 1; j < bB; j++) { const q = BD[j % NB]; if (q.real && j > A.X.beta + 1e-9 && j < bB - 1e-9) out.push({ id: skinBV(q.u, q.v), q: [q.x, q.phi * R] }); } return out; };
          const used = new Set();
          for (let s0 = 0; s0 < S.length; s0++) {
            const e0 = S[s0]; if (used.has(s0) || (e0.kind === 'c' ? e0.ins : e0.after)) continue;
            const poly = []; let k = s0, guard = 0;
            do {
              const e = S[k]; used.add(k);
              if (e.kind === 'c') { poly.push({ id: e.id, q: e.q }); k = (k + 1) % S.length; continue; }
              poly.push({ id: skinBV(e.X.u, e.X.v), q: e.q });
              if (e.after && (e.next || e.prev)) {
                const verts = e.next ? chainVerts(e) : chainVerts(e.prev).reverse(), partner = e.next || e.prev;
                poly.push(...verts); k = S.indexOf(partner);
              } else k = (k + 1) % S.length;
            } while (k !== s0 && ++guard < 80);
            const P = []; for (const w of poly) if (!P.length || P[P.length - 1].id !== w.id) P.push(w);
            if (P.length > 2 && P[0].id === P[P.length - 1].id) P.pop();
            if (P.length < 3) continue;
            faces.push(P.map(w => w.id));
            for (const t of earClip(P.map(w => w.q))) tris.push(P[t[0]].id, P[t[1]].id, P[t[2]].id);
          }
        };
        for (let i = 0; i < NR - 1; i++) {
          const n0 = NCOL(i), n1 = NCOL(i + 1);
          if (n0 === n1) for (let c = 0; c < n0; c++) {
            if (n0 === 120 && i >= ri0 && i < ri1 && c >= ci0 && c <= ci1) { cutCell(i, c); continue; }
            quad(vid[i][c], vid[i + 1][c], vid[i + 1][(c + 1) % n0], vid[i][(c + 1) % n0]);
          }
          else for (let k = 0; k < n1; k++) {
            const a0 = vid[i][2 * k], a1 = vid[i][2 * k + 1], a2 = vid[i][(2 * k + 2) % n0], b0 = vid[i + 1][k], b1 = vid[i + 1][(k + 1) % n1];
            faces.push([a0, b0, b1, a2, a1]); tris.push(a0, a1, b0, a1, b1, b0, a1, a2, b1);
          }
        }
        { const n = NCOL(NR - 1); for (let c = 0; c < n; c++) { const a = vid[NR - 1][c], b = vid[NR - 1][(c + 1) % n]; faces.push([a, b, vTip]); tris.push(a, b, vTip); } }
        for (let k = 0; k < tris.length; k += 3) {
          const A = PV(tris[k]), B = PV(tris[k + 1]), C = PV(tris[k + 2]), c = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3, (A[2] + B[2] + C[2]) / 3];
          if (!outward(c, crs(sub(B, A), sub(C, A)))) { const t = tris[k + 1]; tris[k + 1] = tris[k + 2]; tris[k + 2] = t; }
        }
        const noseGeo = new THREE.BufferGeometry();
        noseGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); noseGeo.setIndex(tris); noseGeo.computeVertexNormals();
        fusGeo.computeBoundingSphere(); noseGeo.boundingSphere = fusGeo.boundingSphere.clone();
        const nose = new THREE.Mesh(noseGeo, M(WHITE)); nose.castShadow = true; nose.position.y = FY; plane.add(nose);
