    const XR = { on: false, k: 0, w: 0, z: -1, over: 0, px: 0, py: 0, in: false, down: null, c: new THREE.Vector3(), to: new THREE.Vector3(), last: '', cab: false, ms: 0 };
    const btnFrame = document.createElement('button');
    btnFrame.id = 'btnFrame'; btnFrame.title = 'Kết cấu: vỏ trong ra để xem khung sườn, dầm, sàn, ống dẫn, dây điện, nội thất (hoặc bấm thẳng vào máy bay)'; btnFrame.setAttribute('aria-pressed', 'false'); btnFrame.innerHTML = '<i class="ti ti-grid-dots"></i>Kết cấu';
    { const bar = document.querySelector('.btnbar'); if (bar) bar.insertBefore(btnFrame, document.getElementById('btnIgnite')); }
    function xrSet(on) { XR.on = !!on; btnFrame.setAttribute('aria-pressed', String(XR.on)); }
    btnFrame.addEventListener('click', () => xrSet(!XR.on));
    window.addEventListener('keydown', e => { if (e.key === 'Escape' && XR.on && !CV.on) xrSet(false); });

    { const at = (e) => { XR.px = e.clientX; XR.py = e.clientY; XR.in = e.pointerType !== 'touch'; };
      dom.addEventListener('pointermove', e => { at(e); const d = XR.down; if (d && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 5) d.far = true; });
      dom.addEventListener('pointerdown', e => { XR.down = { touch: e.pointerType === 'touch', x: e.clientX, y: e.clientY, t: performance.now(), far: !e.isPrimary || e.button !== 0 || !!XR.multi }; XR.multi = !e.isPrimary; at(e); });
      window.addEventListener('pointerup', e => { if (XR.down) XR.down.up = performance.now(); if (e.isPrimary) XR.multi = false; }); window.addEventListener('pointercancel', () => { if (XR.down) XR.down.far = true; });
      for (const n of ['pointerleave', 'pointercancel']) dom.addEventListener(n, () => { XR.in = false; }); window.addEventListener('blur', () => { XR.in = false; }); }
    const _xo = new THREE.Vector3(), _xd = new THREE.Vector3(), _xm = new THREE.Vector2(), _xc = new THREE.Raycaster();

    const _xb = new THREE.Box3(), _xm4 = new THREE.Matrix4(), _xr = new THREE.Ray(), _xq = new THREE.Vector3();
    function xrBehind(p) {
      const O = XR.occ || (XR.occ = [...BRIDGE.secG, BRIDGE.cab].map(o => { const m = o.children.find(c => c.isMesh || c.isGroup), box = new THREE.Box3(); o.updateWorldMatrix(true, true); const iv = o.matrixWorld.clone().invert(); m.traverse(c => { if (c.isMesh) { if (!c.geometry.boundingBox) c.geometry.computeBoundingBox(); box.union(_xb.copy(c.geometry.boundingBox).applyMatrix4(_xm4.multiplyMatrices(iv, c.matrixWorld))); } }); return { o, box }; }));
      for (let g = BRIDGE.secG[0]; g; g = g.parent) if (!g.visible) return false;
      const far = _xq.copy(p).applyMatrix4(plane.matrixWorld).sub(_xc.ray.origin).dot(_xc.ray.direction);
      return O.some(({ o, box }) => { _xr.copy(_xc.ray).applyMatrix4(_xm4.copy(o.matrixWorld).invert()); const q = _xr.intersectBox(box, _xd); return q && q.applyMatrix4(o.matrixWorld).sub(_xc.ray.origin).dot(_xc.ray.direction) < far - 0.05; });
    }
    function xrHit(x, y) { const r = dom.getBoundingClientRect(); _xm.set((x - r.left) / r.width * 2 - 1, 1 - (y - r.top) / r.height * 2); camera.updateMatrixWorld(); _xc.setFromCamera(_xm, camera); const h0 = SKW.cast(_xo.copy(_xc.ray.origin), _xd.copy(_xc.ray.direction)), h = h0 && xrBehind(h0.p) ? null : h0; XR.veh = vxFront(x, y, h); return XR.veh ? null : h; }

    function xrClick(e) { const d = XR.down; XR.down = null; if (!d || d.far || CV.on || (d.up || performance.now()) - d.t > 500 ) return; const h = xrHit(e.clientX, e.clientY); if (XR.veh) return vxToggle(XR.veh); if (h && h.t === 2 && d.touch) return EH.tap(h.p); if (h) xrSet(!XR.on); }

    function xrCabin(on) { XR.cab = on; XR.w = 0; XR.over = 0; if (on) { SKW.warm.flush(); SKW.set(0, 0); SKW.U.full.value = 1; plane.userData.cab.root.visible = true; } else xrApply(); }
    const xrEase = () => XR.k * XR.k * (3 - 2 * XR.k), xrApply = () => { SKW.set(xrEase(), XR.w); XR.key = XR.k + '|' + XR.w; };
    function airframeStep(dt) {
      if (Math.abs(camera.zoom - XR.z) > 1e-4) { XR.z = camera.zoom; const seen = new Map(); for (const o of plane.userData.af.lods) { const [z0, z1, op] = o.userData.lod; let a = seen.get(o.material); if (a === undefined) { const t = z1 > z0 ? Math.min(1, Math.max(0, (camera.zoom - z0) / (z1 - z0))) : 1; a = op * t; o.material.opacity = a; seen.set(o.material, a); } o.visible = a > 0.01; } }
      if (CV.on) return;
      const dr = Math.min(0.05, dt / FLT.play), ok = SKW.warm.ready, to = XR.on && ok ? 1 : 0; XR.k += (to - XR.k) * (1 - Math.exp(-dr / 0.28)); if (Math.abs(to - XR.k) < 0.004) XR.k = to;

      const held = drag || panDrag, p = plane.position, was = XR.over, wasV = VX.over;
      if (!XR.in || held) { XR.over = 0; XR.last = ''; VX.over = null; }
      else { const c = camera.position, s = [XR.px, XR.py, camera.zoom, c.x, c.y, c.z, p.x, p.y, p.z, GSE.on ? GSE.t : LC.t + cargoS, plane.rotation.x, plane.rotation.y, plane.rotation.z, FLEX.amp.value].map(v => v.toFixed(3)).join(); if (s !== XR.last) { XR.last = s; const t0 = performance.now(), h = xrHit(XR.px, XR.py); XR.ms = performance.now() - t0; XR.over = h ? h.t : 0; VX.over = XR.veh; if (h) XR.to.copy(h.p); } }
      if (((was > 0) !== (XR.over > 0) || wasV !== VX.over || XR.held) && !held) dom.style.cursor = XR.over || VX.over ? 'pointer' : 'default';
      XR.held = held; const wt = XR.over === 1 && ok ? 1 : 0; if (wt) { if (XR.w === 0) XR.c.copy(XR.to); else XR.c.lerp(XR.to, 1 - Math.exp(-dr / 0.06)); }
      XR.w += (wt - XR.w) * (1 - Math.exp(-dr / 0.07)); if (Math.abs(wt - XR.w) < 0.006) XR.w = wt;
      if (XR.w > 0) {
        const U = SKW.U, m = S747 * plane.scale.x; U.r.value = Math.max(2.5 * m, Math.min(9 * m, 105 * (camera.right - camera.left) / camera.zoom / Math.max(1, W())));
        U.c.value.copy(XR.c).applyMatrix4(plane.matrixWorld); U.v.value.copy(camera.position).sub(target).normalize();
      }
      if (XR.w > 0 || XR.key !== XR.k + '|' + XR.w) xrApply();
    }
    window.__xray = { occ: () => { xrBehind(new THREE.Vector3()); return XR.occ.map(q => [q.box.min.toArray(), q.box.max.toArray()].map(v => v.map(n => +n.toFixed(2)))); }, state: () => ({ on: XR.on, k: +XR.k.toFixed(3), hover: +XR.w.toFixed(3), over: ['', 'body', 'engine'][XR.over], inside: SKW.inside.filter(o => o.visible).length + '/' + SKW.inside.length, r: +SKW.U.r.value.toFixed(2), ms: XR.ms, cabin: XR.cab, ready: SKW.warm.ready, warm: SKW.warm.left }), set: xrSet, hoverAt: (x, y) => { XR.px = x; XR.py = y; XR.in = x !== undefined; }, hit: (x, y) => { const h = xrHit(x, y); return h && { t: h.t, p: h.p.toArray() }; } };
