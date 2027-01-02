        const bVm = new Map(), bpos = [];
        const blockV = (u, v) => { const k = bkey(u, v); let id = bVm.get(k); if (id === undefined) { id = bpos.length / 3; const p = band(u, v); bpos.push(p[0], p[1], p[2]); bVm.set(k, id); } return id; };
        const BP = (k) => [bpos[3 * k], bpos[3 * k + 1], bpos[3 * k + 2]];
        const botU = [], topU = [], lineV = new Map();
        const addLV = (u, v) => { const k = Math.round(u * 1e5); if (!lineV.has(k)) lineV.set(k, []); lineV.get(k).push(v); };
        for (const L of [...crossM.values(), ...crossR.values()]) for (const X of L) {
          if (Math.abs(X.v) < 1e-9) botU.push(X.u); else if (Math.abs(X.v - 1) < 1e-9) topU.push(X.u); else if (Math.abs(Math.abs(X.u) - 6) < 1e-9) addLV(X.u, X.v);
        }
        for (const s of SLABS) for (const b of s.bd) { addLV(s.uL, b[0]); addLV(s.uR, b[1]); }
        const onLine = (u, v0, v1) => {
          const lo = Math.min(v0, v1), hi = Math.max(v0, v1), r = [...new Set((lineV.get(Math.round(u * 1e5)) || []).filter(v => v > lo + 1e-7 && v < hi - 1e-7).map(v => +v.toFixed(9)))].sort((a, b) => a - b);
          return v0 < v1 ? r : r.reverse();
        };
        const frameT = [], glassT = [];
        for (const s of SLABS) for (let j = 0; j < s.bd.length - 1; j++) {
          const b0 = s.bd[j], b1 = s.bd[j + 1], P = [[s.uL, b0[0]]];
          if (j === 0) botU.filter(u => u > s.uL + 1e-7 && u < s.uR - 1e-7).sort((a, b) => a - b).forEach(u => P.push([u, 0]));
          P.push([s.uR, b0[1]]); onLine(s.uR, b0[1], b1[1]).forEach(v => P.push([s.uR, v])); P.push([s.uR, b1[1]]);
          if (j === s.bd.length - 2) topU.filter(u => u > s.uL + 1e-7 && u < s.uR - 1e-7).sort((a, b) => b - a).forEach(u => P.push([u, 1]));
          P.push([s.uL, b1[0]]); onLine(s.uL, b1[0], b0[0]).forEach(v => P.push([s.uL, v]));
          const Q = []; for (const p of P) { const l = Q[Q.length - 1]; if (!l || Math.abs(l[0] - p[0]) > 1e-9 || Math.abs(l[1] - p[1]) > 1e-9) Q.push(p); }
          if (Q.length > 2 && Math.abs(Q[0][0] - Q[Q.length - 1][0]) < 1e-9 && Math.abs(Q[0][1] - Q[Q.length - 1][1]) < 1e-9) Q.pop();
          if (Q.length < 3) continue;
          const um = (s.uL + s.uR) / 2, vm = (b0[0] + b0[1] + b1[0] + b1[1]) / 4, su = lenUV(um, vm, 1, 0), sv = lenUV(um, vm, 0, 1), ids = Q.map(([u, v]) => blockV(u, v));
          for (const t of earClip(Q.map(([u, v]) => [u * su, v * sv]))) (j === s.glass ? glassT : frameT).push(ids[t[0]], ids[t[1]], ids[t[2]]);
        }
        for (const T of [frameT, glassT]) for (let k = 0; k < T.length; k += 3) {
          const A = BP(T[k]), B = BP(T[k + 1]), C = BP(T[k + 2]);
          if (!outward([(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3, (A[2] + B[2] + C[2]) / 3], crs(sub(B, A), sub(C, A)))) { const t = T[k + 1]; T[k + 1] = T[k + 2]; T[k + 2] = t; }
        }
        const bAll = new THREE.BufferGeometry(); bAll.setAttribute('position', new THREE.Float32BufferAttribute(bpos, 3)); bAll.setIndex([...frameT, ...glassT]); bAll.computeVertexNormals();
        const mkBlock = (T, mat, ro) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', bAll.attributes.position); g.setAttribute('normal', bAll.attributes.normal); g.setIndex(T); const m = new THREE.Mesh(g, mat); m.position.y = FY; m.userData.noFade = true; m.renderOrder = ro; plane.add(m); return m; };
        mkBlock(frameT, new THREE.MeshLambertMaterial({ color: 0xc3c7cc, side: THREE.DoubleSide }), 3);
        mkBlock(glassT, new THREE.MeshPhongMaterial({ color: 0x262c32, transparent: true, opacity: 0.95, shininess: 100, side: THREE.DoubleSide }), 4);

        const inkT = [], LIFT = 0.0015;
        const lifted = (u, v) => { const p = band(u, v), n = bandN(u, v); return [p[0] + n[0] * LIFT, p[1] + n[1] * LIFT, p[2] + n[2] * LIFT]; };
        const quadInk = (A, B, C, D) => inkT.push(...A, ...B, ...C, ...A, ...C, ...D);
        { const W = 0.009, IN = BR.map(([u, v]) => {
            const du = Math.abs(Math.abs(u) - 6) < 1e-9 ? -Math.sign(u) * W / lenUV(u - Math.sign(u) * 1e-3, v, 1, 0) : 0, dv = v < 0.5 ? W / lenUV(u, 0, 0, 1) : -W / lenUV(u, 1, 0, 1);
            return [u + du, v + dv]; });
          for (let k = 0; k < BR.length; k++) { const k2 = (k + 1) % BR.length; quadInk(lifted(...BR[k]), lifted(...BR[k2]), lifted(...IN[k2]), lifted(...IN[k])); } }
        for (const sd of [-1, 1]) for (const pl of PANES) {
          const L = [];
          for (let k = 0; k < pl.length; k++) {
            const a = pl[k], b = pl[(k + 1) % pl.length]; L.push(a);
            const ts = []; for (let m = Math.ceil(Math.min(a[0], b[0])); m <= Math.floor(Math.max(a[0], b[0])); m++) { const t = (m - a[0]) / (b[0] - a[0]); if (t > 1e-6 && t < 1 - 1e-6) ts.push([t, m]); }
            ts.sort((p, q) => p[0] - q[0]).forEach(([t, m]) => L.push([m, a[1] + (b[1] - a[1]) * t]));
          }
          const W = 0.0045, n = L.length, P3 = L.map(([u, v]) => band(sd * u, v)), N3 = L.map(([u, v]) => { const m = Math.abs(u - Math.round(u)) < 1e-6; const n0 = bandN(sd * (u - (m ? 1e-3 : 0)), v), n1 = bandN(sd * (u + (m ? 1e-3 : 0)), v); return unit([n0[0] + n1[0], n0[1] + n1[1], n0[2] + n1[2]]); });
          const side = P3.map((p, k) => { const t = unit(sub(P3[(k + 1) % n], P3[(k + n - 1) % n])); return unit(crs(N3[k], t)); });
          const off = (k, s) => [P3[k][0] + side[k][0] * s + N3[k][0] * LIFT, P3[k][1] + side[k][1] * s + N3[k][1] * LIFT, P3[k][2] + side[k][2] * s + N3[k][2] * LIFT];
          for (let k = 0; k < n; k++) { const k2 = (k + 1) % n; quadInk(off(k, W), off(k2, W), off(k2, -W), off(k, -W)); }
        }
        { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(inkT, 3)); g.computeVertexNormals();
          const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0x2e2b24, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }));
          m.position.y = FY; m.userData.noFade = true; m.renderOrder = 5; plane.add(m); }

        const wGeo = [], fo = new THREE.Object3D();
        const rod = (p1, p2, r) => {
          const d = new THREE.Vector3().subVectors(p2, p1), g = new THREE.CylinderGeometry(r, r, d.length(), 6);
          g.rotateX(Math.PI / 2); fo.position.copy(p1).addScaledVector(d, 0.5); fo.lookAt(p2); fo.updateMatrix(); wGeo.push(g.applyMatrix4(fo.matrix));
        };
        for (const sd of [-1, 1]) {
          const W3 = (u, v, h) => { const p = band(sd * u, v), n = bandN(sd * u, v); return new THREE.Vector3(p[0] + n[0] * h, p[1] + n[1] * h, p[2] + n[2] * h); };
          const piv = W3(3.43, 0.18, 0.012);
          wGeo.push(new THREE.SphereGeometry(0.014, 8, 6).translate(piv.x, piv.y, piv.z));
          rod(piv, W3(2.43, 0.24, 0.008), 0.005);
          rod(W3(2.96, 0.22, 0.010), W3(0.98, 0.19, 0.010), 0.007);
        }
        { const m = new THREE.Mesh(mergeGeometries(wGeo), new THREE.MeshLambertMaterial({ color: 0x2e2b24 })); m.position.y = FY; m.userData.noFade = true; m.renderOrder = 4; plane.add(m); }
      })();
