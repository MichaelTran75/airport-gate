    const VX = { list: [], over: null, t: 0, hold: new Set() };
    const vxInit = () => { const B = (o, x0, x1, y0, y1, z0, z1) => ({ o, b: new THREE.Box3(new THREE.Vector3(x0, y0, z0), new THREE.Vector3(x1, y1, z1)) }), L = belt.userData.lift;
      const add = (o, core, keep, hit) => VX.list.push({ o, core, keep, hit, k: 0, g: null, S: null });
      add(fuel, VCORE.tanker, [], [B(fuel, 1.4, 5.86, 0.2, 1.15, -1.15, 1.15), B(fuel, 5.86, 7.45, 0.3, 2.85, -1.15, 1.15), B(fuel.userData.trailer, -10.2, 1.8, 0.4, 3.0, -1.26, 1.26)]);
      add(refuelVehicle, VCORE.refueler, ['refuel-lift'], [B(refuelVehicle, -4, 1.9, 0.2, 1.15, -1.2, 1.2), B(refuelVehicle, -0.45, 1.9, 1.1, 2.1, -1.15, 1.15), B(refuelVehicle, 1.88, 3.48, 0.3, 2.8, -1.15, 1.15)]);
      add(gp, VCORE.gpu, [], [B(gp, -1.25, 1.05, 0.2, 1.92, -0.68, 0.68)]);
      for (const t of [gpTug, tugUnit]) add(t, () => VCORE.tug(t), [], [B(t, -1.98, 1.65, 0.2, 1.2, -0.85, 0.85), B(t, -1.72, 0.0, 1.2, 2.55, -0.8, 0.8)]);
      add(belt, VCORE.loader, [L.deckM, L.deckF, ...L.jacks, L.uld], [B(belt, -5.75, 5.05, 0.1, 0.95, -1.2, 1.2), B(L.deckM, LD_G.x0, LD_G.x1, -0.15, 0.15, -1.4, 1.4), B(L.deckF, LD_G.f0, LD_G.f1, -0.15, 0.15, -1.4, 1.4)]);
      add(pushTug, VCORE.push, [], [B(pushTug, -1.5, 6.55, 0.15, 1.32, -1.85, 1.85), B(pushTug, 4.0, 5.8, 1.32, 2.6, -1.75, -0.05)]);
      add(TOWER.g, VCORE.tower, TOWER.keep, [B(TOWER.s, -5.5, 5.5, 0, 60, -5.5, 5.5), ...[[6.3, 2.6], [4.6, 4.6], [2.6, 6.3]].map(([x, z]) => B(TOWER.s, -x, x, 60, 67.8, -z, z)), B(TOWER.s, 5.5, 13, 53, 60, -4.6, 4.6), B(TOWER.s, 5.5, 8, 49, 53, -2.6, 2.6), B(TOWER.s, -4.6, 4.6, 48.8, 55.4, 5.5, 13), B(TOWER.g, TWR.BLD[0], TWR.BLD[1], 0, 4.7, TWR.BLD[2], TWR.BLD[3])]);
      VX.list[VX.list.length - 1].dw = true;

      const cab = (o) => [B(o, -4, 1.88, 0.2, 1.15, -1.2, 1.2), B(o, 1.88, 3.48, 0.3, 2.8, -1.15, 1.15)], cp = cater.userData.parts, bp = bulkLoader.userData.parts;
      add(cater, VCORE.cater, [cp.A, cp.B, cp.legs, cp.plat, 'svc-cyl', 'svc-rod', 'cater-trolley'], [...cab(cater), B(cp.box, -3.9, 1.76, -0.15, 2.45, -1.22, 1.22)]); add(waterTruck, VCORE.water, [], [...cab(waterTruck), B(waterTruck, -3.98, 1.7, 1.1, 2.95, -1.18, 1.18)]);
      add(lavTruck, VCORE.lav, [], [...cab(lavTruck), B(lavTruck, -2.3, 1.72, 1.1, 2.6, -1.14, 1.14)]); add(bulkLoader, VCORE.bulk, ['svc-cyl', 'svc-rod', 'bulk-bag'], [B(bulkLoader, -2.55, 2.55, 0.2, 1.05, -1, 1), B(bp.boom, -1.85, 6.25, -0.15, 0.3, -0.45, 0.45)]); };

    function vxShell(v) {
      const S = [], C = new Map(), own = new Set(VX.list.filter(w => w !== v).map(w => w.o)), keep = new Set([...v.keep, ...v.g]);
      if (v.o === belt) for (const c of belt.children) if (c !== belt.children[0] && c.name !== 'loader-detail' && !(c.children[0] && /^loader-detail/.test(c.children[0].name || ''))) keep.add(c);
      const walk = (o) => { if (keep.has(o) || keep.has(o.name) || own.has(o)) return; if (o.material && !o.isInstancedMesh && !o.isSprite) { let c = C.get(o.material); if (!c) { c = o.material.clone(); Object.assign(c, { transparent: true, depthWrite: !!v.dw && !o.isLine, forceSinglePass: true }); c.userData = { op: o.material.opacity, line: !!o.isLine, map: !!o.material.map }; C.set(o.material, c); } S.push([o, o.material, c]); } for (const q of o.children) walk(q); };
      walk(v.o); v.S = S; v.C = [...C.values()];
    }

    const vxInkM = new Map(), vxInk = (m) => { const l = m.userData.lod; if (!l) return; const k = l.join(); if (!vxInkM.has(k)) vxInkM.set(k, m.material.clone()); m.material = vxInkM.get(k); m.userData.lod = [l[0], l[1], Math.min(1, l[2] * 1.6)]; };
    function vxLook(v, k) {
      const e = k * k * (3 - 2 * k), on = k > 0; if (on !== !!v.on) { v.on = on; for (const [m, a, c] of v.S) { m.material = on ? c : a; if (on && m.isMesh) { m.userData.ro = m.renderOrder; m.renderOrder = 1; } else if (m.isMesh) m.renderOrder = m.userData.ro || 0; } for (const g of v.g) g.visible = on; }
      if (!on) return; for (const [m, , c] of v.S) { const l = m.userData.lod; if (l) c.opacity = (l[1] > l[0] ? l[2] * Math.min(1, Math.max(0, (camera.zoom - l[0]) / (l[1] - l[0]))) : l[2]) * (1 - 0.5 * e); else c.opacity = c.userData.op * (1 - (c.userData.line ? 0.45 : c.userData.map ? 0.8 : 0.92) * e); }
    }
    const _vm = new THREE.Matrix4(), _vr = new THREE.Ray(), _vq = new THREE.Vector3();
    const vxShown = (o) => { for (let g = o; g; g = g.parent) if (!g.visible) return false; return true; };

    const _vb = new THREE.Box3(new THREE.Vector3(DP.X0, DP.G, DP.Z0), new THREE.Vector3(DP.X1, DP.EAVE, DP.Z1));
    const vxRoofed = (d) => { if (_vb.containsPoint(_xc.ray.origin) || !_xc.ray.intersectBox(_vb, _vq)) return false; const z = _vq.z; return _vq.sub(_xc.ray.origin).dot(_xc.ray.direction) < d - 0.05 && z > DP.Z0 + 0.02 && z < DP.Z1 - 0.02; };
    function vxCast(x, y) {
      const r = dom.getBoundingClientRect(); _xm.set((x - r.left) / r.width * 2 - 1, 1 - (y - r.top) / r.height * 2); _xc.setFromCamera(_xm, camera); let best = null;
      for (const v of VX.list) { if (!vxShown(v.o)) continue; for (const { o, b } of v.hit) { _vr.copy(_xc.ray).applyMatrix4(_vm.copy(o.matrixWorld).invert()); if (!_vr.intersectBox(b, _vq)) continue; const d = _vq.applyMatrix4(o.matrixWorld).sub(_xc.ray.origin).dot(_xc.ray.direction); if (vxRoofed(d)) continue; if (!best || d < best.d) best = { v, d }; } }
      return best;
    }
    const vxFront = (x, y, h) => { if (CV.on || FLT.set !== 'gate') return null; const c = vxCast(x, y); return c && (!h || c.d < _vq.copy(h.p).applyMatrix4(plane.matrixWorld).sub(_xc.ray.origin).dot(_xc.ray.direction)) ? c.v : null; };
    const vxToggle = (v) => { VX.hold.has(v) ? VX.hold.delete(v) : VX.hold.add(v); };
    window.addEventListener('keydown', e => { if (e.key === 'Escape' && !CV.on) VX.hold.clear(); });
    function vxStep(dt) {
      if (!VX.list.length) vxInit();
      for (const v of VX.list) if (!v.g && (VX.over === v || VX.hold.has(v))) { v.g = v.core(); for (const g of v.g) { g.visible = false; g.traverse(vxInk); } vxShell(v); AP.z = -1; return; }
      const dr = Math.min(0.05, dt / FLT.play); for (const v of VX.list) { if (!v.g) continue; const to = VX.hold.has(v) || VX.over === v ? 1 : 0; if (to === v.k && !to) continue; v.k += (to - v.k) * (1 - Math.exp(-dr / 0.14)); if (Math.abs(to - v.k) < 0.006) v.k = to; vxLook(v, v.k); }
    }
    window.__vx = { list: VX.list, hold: (i, on = true) => { on ? VX.hold.add(VX.list[i]) : VX.hold.delete(VX.list[i]); }, over: () => VX.list.indexOf(VX.over), ready: () => VX.list.length > 0, k: () => VX.list.map(v => +v.k.toFixed(2)) };
