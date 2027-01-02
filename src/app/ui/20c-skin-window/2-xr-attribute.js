      const _p = new THREE.Vector3(), _n = new THREE.Vector3(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _o = new THREE.Vector3(), AX0 = gx(-36), AX1 = gx(26);
      const zM = (x) => (x - 0.606) / S747, yM = (y) => (y - 0.109) / S747 - 4.09;
      const radial = (p, n) => { const x = Math.max(AX0, Math.min(AX1, p.x)); return n.set((p.x - x) * 1.5, p.y - gy(HU.cy(zM(x))), p.z); };
      const buried = (p) => { const z = zM(p.x), l = Math.abs(p.z) / S747; if (l > 3.4 || z < -37.4 || z > 30) return -1; const h = HU.hw(z, yM(p.y)); return Math.max(-1, Math.min(1, ((h > 0 ? h - l : -Math.max(0.3, l)) - 0.04) / 1.2)); };
      const onEdge = (P, y) => { for (let i = 0; i < P.length - 1; i++) if (y <= P[i + 1][1]) return P[i][0] + (P[i + 1][0] - P[i][0]) * Math.max(0, (y - P[i][1]) / (P[i + 1][1] - P[i][1])); return P[P.length - 1][0]; };

      const canoe = (p, n) => { for (const C of HU.canoe) { const dz = p.z - C.s; if (Math.abs(dz) > 0.25) continue; const A = C.ax; if (p.x > A[0][0] + 0.01 || p.x < A[A.length - 1][0] - 0.01) continue;
        let i = 0; while (i < A.length - 2 && p.x < A[i + 1][0]) i++; const t = Math.min(1, Math.max(0, (p.x - A[i][0]) / (A[i + 1][0] - A[i][0]))), [, y, w, h] = A[i].map((v, k) => v + (A[i + 1][k] - v) * t), dy = p.y - y;
        const e = Math.abs(dz / w) ** 2.5 + Math.abs(dy / h) ** 2.5; if (e < 0.6 || e > 1.5) continue; n.set(0, dy / h, dz / w); if (i > A.length - 8) n.x = -0.25; return true; } return false; };
      const setXR = (o, kind, root) => {
        if (o.geometry.attributes.xr) { const b = o.geometry.userData.belly; o.geometry = o.geometry.clone(); o.geometry.userData.belly = b; }
        const g = o.geometry, P = g.attributes.position, N = kind === 'hull' && o.isMesh && g.attributes.normal && [].concat(o.material)[0].side === THREE.FrontSide ? g.attributes.normal : null, A = new Int8Array(P.count * 4);
        rel.multiplyMatrices(inv, o.matrixWorld); rel.decompose(_o, _q, _s); _q.invert(); const inR = root ? new THREE.Matrix4().copy(root.matrixWorld).invert().multiply(o.matrixWorld) : null, rq = root ? new THREE.Quaternion().setFromRotationMatrix(root.matrix) : null, tail = root && HU.tails.find(q => q.root === root);
        for (let i = 0; i < P.count; i++) {
          _p.fromBufferAttribute(P, i); let b = -1, k = 127;
          if (kind === 'fin' || kind === 'hs') { k = 76; const l = _s.copy(_p).applyMatrix4(inR); _n.set(0, kind === 'hs' ? (l.y < 0 ? -1 : 1) : 0, kind === 'fin' ? (l.z < 0 ? -1 : 1) : 0).applyQuaternion(rq); if (tail) { const y = Math.abs(kind === 'hs' ? l.z : l.y), le = onEdge(tail.le, y), t = Math.max(0, 1 - (le - l.x) / (le - onEdge(tail.te, y)) / 0.1); k -= 32 * Math.min(1, t); } b = buried(_p.applyMatrix4(rel)); }
          else {
            _p.applyMatrix4(rel); const az = Math.abs(_p.z), out = az > 1.55;
            if (kind === 'door' && !out) radial(_p, _n);
            else if (kind === 'leg') _n.set(0, 0, _p.z);
            else if (kind === 'pyl') { k = 76; const s = ENG_SPANS.reduce((m, e) => Math.abs(e - az) < Math.abs(m - az) ? e : m, 1e9); _n.set(0, 0, (_p.z - Math.sign(_p.z) * s) < 0 ? -1 : 1); }
            else if (kind === 'hull' && out && canoe(_p, _n)) b = -1;
            else if (kind === 'wing' || out) {
              const y = az - WROOT, le = wingAt(WING_LE, y), c = le - wingAt(WING_TE, y), t = Math.max(0, 1 - (le - _p.x) / c / 0.1), dih = (wingMidY(az + 0.2) - wingMidY(Math.max(0, az - 0.2))) / 0.4;
              _n.set(0, 1, -Math.sign(_p.z) * dih).multiplyScalar(_p.y < wingMidY(az) ? -1 : 1); k = 76 - 32 * Math.min(1, t);
            }
            else if (N) { _n.fromBufferAttribute(N, i); _n.applyQuaternion(_o2q(rel)); if (_n.lengthSq() < 0.1) radial(_p, _n); }
            else radial(_p, _n);
            if (kind !== 'hull' || g.userData.belly) b = buried(_p);
          }
          _n.normalize().applyQuaternion(_q); A[i * 4] = Math.round(_n.x * k); A[i * 4 + 1] = Math.round(_n.y * k); A[i * 4 + 2] = Math.round(_n.z * k); A[i * 4 + 3] = Math.round(b * 127);
        }
        g.setAttribute('xr', new THREE.BufferAttribute(A, 4, true));
      };
      const _rq = new THREE.Quaternion(), _o2q = (m) => _rq.setFromRotationMatrix(m);

      let MER = null, DOORM = null; const mer = [], items = [], inside = [CR.box], IN = ['airframe', 'wing', 'systems', 'mov', 'tail'], own = new Set(), doors = new Set(), bb = new THREE.Box3(), b1 = new THREE.Box3();
      for (const G of plane.userData.gear) { for (const k in G.g) if (G.g[k] && G.g[k].isGroup) own.add(G.g[k]); for (const d of G.g.doors) doors.add(d.g); }
      const boxOf = (o) => { bb.makeEmpty(); o.traverse(c => { if (c.geometry && !c.isSprite && c.geometry.attributes.position.count) { if (!c.geometry.boundingBox) c.geometry.computeBoundingBox(); bb.union(b1.copy(c.geometry.boundingBox).applyMatrix4(rel.multiplyMatrices(inv, c.matrixWorld))); } }); return bb; };
      const reg = (o, kind, root) => {
        if (o.userData.tag === 'eng' || o.isSprite || o.isInstancedMesh) return;
        if (IN.includes(o.name)) { inside.push(o); return; } if (o.name === 'gearWell' || o.name === 'link') return;
        const kids = o.children.slice(); if (o.userData.tag === 'pyl') kind = 'pyl';
        if (o.geometry && o.material && !Array.isArray(o.material) && o.geometry.attributes.position.count) {
          const wing = kind === 'wing' || kind === 'fin' || kind === 'hs', s = setOf(o.material, wing); if (kind === 'hull' && !o.userData.noFade && boxOf(o).max.z > 1.62) o.geometry.userData.belly = true; setXR(o, kind, root);
          if (s.W && /Mer$/.test(o.name)) { mer.push(o); o.material = MER || (MER = copy(o.material, { opacityNode: opW.mul(U.e) })); o.visible = false; }
          else if (s.W) o.material = s.W;
          else { boxOf(o); const it = { m: o, s, c: bb.getCenter(new THREE.Vector3()), r: bb.getSize(new THREE.Vector3()).length() / 2 + 0.3, ro: o.renderOrder > 0 ? o.renderOrder : s.low ? -0.5 : -0.4 }; o.material = s.S; const O = it.O = new THREE.Mesh(o.geometry, s.G); O.visible = O.castShadow = false; O.renderOrder = it.ro; O.userData.noFade = O.userData.xr = true; o.add(O); items.push(it);
            if (kind === 'door' || kind === 'leg') it.at = o.geometry.boundingBox.getCenter(new THREE.Vector3()); }
        }
        for (const c of kids) reg(c, kind, root);
      };
      for (const c of plane.children.slice()) {
        if (own.has(c) || c.isSprite || c.userData.noFlex || c.renderOrder > 90 || inside.includes(c)) continue;
        if (doors.has(c)) { reg(c, 'door'); continue; }
        if (c.userData.isWing) { boxOf(c); const k = bb.min.x > -11 ? 'wing' : bb.max.z - bb.min.z < 1.2 ? 'fin' : 'hs'; reg(c, k, k === 'wing' ? null : c); continue; }
        if (c.isGroup && !c.name && c.children.length && c.children.every(o => o.userData.noFade)) { boxOf(c); if (bb.max.z > 14 && bb.min.z < -14) { inside.push(c); continue; } }
        reg(c, 'hull');
      }
      for (const R of plane.userData.gear) { const A = []; R.g.strut.traverse(o => { if (o.userData.tag === 'skin' && o.parent.userData.tag !== 'skin') A.push(o); }); for (const o of A) { if (o.isMesh) o.material = DOORM || (DOORM = copy(o.material, { transparent: true })); reg(o, 'leg'); } }

      { const OUT = U.full.lessThan(0.5).and(w0.lessThanEqual(EPS)), M = new Map(), cl = (m) => { if (!M.has(m)) M.set(m, copy(m, { colorNode: cut(m, OUT) })); return M.get(m); };
        for (const g of inside) g.traverse(o => { if (o.isSprite || !o.material) return; o.material = Array.isArray(o.material) ? o.material.map(cl) : cl(o.material); });

        for (const L of plane.userData.link.packs) { for (const o of L.g.children) L.mats.push([o, o.material, cl(o.material)]); L.show(); }
        for (const W of WELLS.groups) { W.mats = []; W.g.traverse(o => { if (o.material) W.mats.push([o, o.material, cl(o.material)]); }); } }
