    const labelGroup = new THREE.Group(); labelGroup.visible = true; labelGroup.renderOrder = 20; scene.add(labelGroup);

    const lbRoot = document.createElement('div'); lbRoot.id = 'labels'; document.getElementById('scene').after(lbRoot);
    const lbPen = document.createElement('canvas').getContext('2d'); lbPen.font = "600 11px Inter, system-ui, sans-serif";
    const LABELS = [];
    function addLabel(text, dot, pos, to, url, scaleMult = 1.0) {
      const k = 0.052 * scaleMult, w = Math.ceil(lbPen.measureText(text).width * 46 / 11) + 132, h = 108, sp = new THREE.Object3D(), el = document.createElement(url ? 'a' : 'div'), b = document.createElement('i');
      el.className = 'lb'; b.style.background = dot; el.append(b, text); el.hidden = true; lbRoot.append(el); sp.position.copy(pos); labelGroup.add(sp);
      if (url) { el.href = url; el.target = '_blank'; el.rel = 'noopener'; el.draggable = false; el.addEventListener('wheel', e => { e.preventDefault(); renderer.domElement.dispatchEvent(new WheelEvent('wheel', e)); }, { passive: false }); }
      const d = pos.clone().sub(to), ln = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), d]), new THREE.LineBasicMaterial({ color: 0x3a3530, transparent: true, opacity: 0.5, depthTest: false }));
      ln.position.copy(to); ln.renderOrder = 19; labelGroup.add(ln);
      LABELS.push({ sp, ln, el, to: to.clone(), d, len: d.length(), w: w * k, h: h * k, k: 1, s: 1 });
      return [sp, ln];
    }
    addLabel('Nhà ga hành khách', '#5a8f7b', new THREE.Vector3(70, 52, -6), new THREE.Vector3(70, 10.6, -6));
    addLabel('Nhà chứa xe mặt đất', '#df9e51', new THREE.Vector3((DP.X0 + DP.X1) / 2, 15, DP.ZM), new THREE.Vector3((DP.X0 + DP.X1) / 2, 4.3, DP.ZM), null, 0.6);
    const FUEL_LABEL = addLabel('Jet Fuel 60,000 - 200,000 lít/lần', '#0099ff', new THREE.Vector3(-5, 22.25, -16), new THREE.Vector3(-5, 1.75, -16), null, 0.5);

    for (const [n, s, c, y] of [['cater', 'Xe suất ăn', '#5d7a50', 9], ['bulk', 'Băng tải hành lý rời', '#df9e51', 13], ['water', 'Xe nước sạch', '#5f7f98', 9], ['lav', 'Xe hút vệ sinh', '#8a7355', 9]]) { const v = svcOf(n), p = v.o.position, h = n === 'cater' ? 3.9 : 1.5; v.label = addLabel(s, c, new THREE.Vector3(p.x, h + y, p.z), new THREE.Vector3(p.x, h, p.z), null, 0.45); }

    const ENG_LABEL = new THREE.Group(); ENG_LABEL.matrixAutoUpdate = false; ENG_LABEL.renderOrder = 20; labelGroup.add(ENG_LABEL);
    ENG_LABEL.add(...addLabel('Jet Engine (YouTube)', '#ff5500', lw(engX(ENG_SPANS[1]), 16.5, ENG_SPANS[1]), lw(engX(ENG_SPANS[1]), engY(ENG_SPANS[1]) + 0.35, ENG_SPANS[1]), 'https://www.youtube.com/watch?v=QtxVdC7pBQM', 0.45));

    const LB_Z = 0.58, LB_PX = 28, LB_MIN = 21, _lbP = new THREE.Vector3(); let lbBox = [], lbT = 0;
    function labelStep(dt) {
      if (lbRoot.hidden === labelGroup.visible) lbRoot.hidden = !labelGroup.visible; if (!labelGroup.visible) { lbT = 0; return; }
      const w = W(), h = Hv(), ppw = h * camera.zoom / (camera.top - camera.bottom), off0 = LB_Z / camera.zoom;
      if ((lbT -= dt) <= 0) {
        lbT = 0.5; const o = container.getBoundingClientRect(); lbBox = [];
        for (const e of wrapEl.querySelectorAll('.title b, .panel, .btnbar > button')) { const r = e.getBoundingClientRect(); if (r.width) lbBox.push([r.left - o.left - 4, r.top - o.top - 4, r.right - o.left + 4, r.bottom - o.top + 4]); }
      }
      camera.updateMatrixWorld(); const put = [];
      for (let i = LABELS.length; i--;) { const L = LABELS[i];
        const s = L.s = Math.max(LB_MIN / (L.h * ppw), Math.min(1, Math.max(off0, LB_PX / (L.h * ppw)))), hh = L.h * s, off = Math.min(1, Math.max(off0, (hh / 2 + 22 / ppw) / (L.len * Math.max(0.1, Math.sin(phi)))));
        L.sp.position.copy(L.to).addScaledVector(L.d, off); L.ln.scale.setScalar(Math.max(1e-3, off - hh * 0.5 / L.len));
        _lbP.copy(L.sp.position); if (L.sp.parent === ENG_LABEL) _lbP.applyMatrix4(ENG_LABEL.matrix); _lbP.project(camera);
        const x = (_lbP.x + 1) * w / 2, y = (1 - _lbP.y) * h / 2, a = L.w * s * ppw / 2, b = hh * ppw / 2, r = L.r = [x - a, y - b, x + a, y + b];
        const ok = r[0] > 2 && r[1] > 2 && r[2] < w - 2 && r[3] < h - 2 && ![lbBox, put].some(B => B.some(q => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1])); if (ok && L.sp.visible) put.push(r);
        L.k += ((ok ? 1 : 0) - L.k) * (1 - Math.exp(-dt / 0.09)); if (Math.abs((ok ? 1 : 0) - L.k) < 0.01) L.k = ok ? 1 : 0;
        L.ln.material.opacity = 0.5 * L.k;
        const see = L.k > 0 && L.sp.visible && L.sp.layers.test(camera.layers), e = L.el, u = (b * 2 * 46 / 108).toFixed(2); if (e.hidden === see) e.hidden = !see; if (!see) continue;
        if (L.u !== u) e.style.setProperty('--u', (L.u = u) + 'px'); const at = `translate(${(x - a).toFixed(1)}px,${(y - b).toFixed(1)}px)`; if (L.at !== at) e.style.transform = L.at = at;
        const o = L.k.toFixed(2); if (L.o !== o) { e.style.opacity = L.o = o; e.style.pointerEvents = L.k > 0.5 ? '' : 'none'; }
      }
    }
    window.__labels = () => LABELS.map(L => ({ r: L.r && L.r.map(v => +v.toFixed(1)), k: +L.k.toFixed(2), s: +L.s.toFixed(3), to: L.to.toArray().map(v => +v.toFixed(2)) }));
