    const btnCabin = document.createElement('button'), cabBar = document.createElement('div'), cabVeil = document.createElement('div');
    btnCabin.id = 'btnCabin'; btnCabin.title = 'Vào trong máy bay: đi dọc khoang, ngồi ghế cửa sổ, vào buồng lái — kéo để nhìn quanh, lăn chuột / W S để đi'; btnCabin.setAttribute('aria-pressed', 'false'); btnCabin.innerHTML = '<i class="ti ti-armchair"></i>Nội thất';
    { const bar = document.querySelector('.btnbar'); if (bar) bar.insertBefore(btnCabin, document.getElementById('btnIgnite')); }
    cabBar.className = 'ui cabbar'; cabBar.hidden = true; cabBar.setAttribute('role', 'group'); cabBar.setAttribute('aria-label', 'Chọn chỗ trong khoang');
    for (const s of CV_STOPS) { const b = document.createElement('button'); b.textContent = s.n; b.dataset.id = s.id; b.addEventListener('click', () => cabinGo(s.id)); cabBar.appendChild(b); }
    cabVeil.className = 'cabveil'; const uiBox = wrapEl.querySelector('.ui-container'); (uiBox || wrapEl).appendChild(cabBar); wrapEl.insertBefore(cabVeil, uiBox);

    function cabinEase(done) {
      const L = []; CAB.root.traverseVisible(o => { if (o.material && o.layers.mask) { L.push([o, o.layers.mask]); o.layers.mask = 0; } }); cabVeil.textContent = 'Đang dựng khoang…';
      const next = () => { const t = L.splice(0, 4); for (const [o, m] of t) o.layers.mask = m; if (CV.on && L.length) return requestAnimationFrame(next); for (const [o, m] of L) o.layers.mask = m; cabVeil.textContent = ''; done(); }; requestAnimationFrame(next);
    }
    btnCabin.addEventListener('pointerenter', () => { if (CAB.build && started) setTimeout(() => { cabinReady(); if (!CV.on) CAB.root.visible = false; }, 60); }, { once: true });
    function cabinGo(id, cut) {
      const s = CV_STOPS.find(q => q.id === id) || CV_STOPS[1];
      const set = () => {
        cabinReady(); if (!CV.on) cabinShow(true);
        CV.stop = s; CV.x = CV.tx = s.x; CV.y = s.y; CV.z = s.z; CV.yaw = CV.tyaw = s.yaw; CV.pitch = CV.tpitch = s.pitch; CV.lodX = 1e9; CV.ifeT = CV.eisT = 9;
        const deck = s.id === 'deck'; CAB.cockpit.visible = deck; CAB.shell.visible = !deck; CAB.seatG.visible = !deck; if (CV.nose) CV.nose.visible = deck;
        for (const b of cabBar.children) b.setAttribute('aria-pressed', String(b.dataset.id === s.id));
      };
      if (cut) return set(); const first = !CV.eased, open = () => setTimeout(() => cabVeil.classList.remove('on'), 90); cabVeil.classList.add('on'); setTimeout(() => { set(); if (first) { CV.eased = true; cabinEase(open); } else open(); }, 190);
    }
    function cabinShow(on) {
      if (CV.on === on) return; CV.on = on; plane.updateMatrixWorld(true); if (on) xrCabin(true);
      for (const o of cvSkin()) { if (on) { o.userData._cv = o.visible; o.visible = false; } else o.visible = o.userData._cv; }
      cvSolid(on); cvSky.g.visible = on; labelGroup.traverse(o => { if (on) o.layers.set(6); else o.layers.set(0); });
      if (!on) { CAB.shell.visible = CAB.cockpit.visible = false; CAB.seatG.visible = true; if (CV.nose) CV.nose.visible = false; CAB.root.visible = false; cvWorldOff(); xrCabin(false); }
      wrapEl.classList.toggle('incabin', on); cabBar.hidden = !on; btnCabin.setAttribute('aria-pressed', String(on)); btnCabin.innerHTML = on ? '<i class="ti ti-door-exit"></i>Ra ngoài' : '<i class="ti ti-armchair"></i>Nội thất'; coordHud.style.display = on ? 'none' : 'flex'; CV.keys = {};
    }
    function cabinExit() { cabVeil.classList.add('on'); setTimeout(() => { cabinShow(false); setTimeout(() => cabVeil.classList.remove('on'), 90); }, 190); }
    btnCabin.addEventListener('click', () => CV.on ? cabinExit() : cabinGo(CV.stop ? CV.stop.id : 'biz'));

    { let d = false, x0 = 0, y0 = 0; const cap = { capture: true }, stop = (e) => { e.stopImmediatePropagation(); };
      dom.addEventListener('pointerdown', e => { if (!CV.on) return; stop(e); d = true; x0 = e.clientX; y0 = e.clientY; dom.setPointerCapture(e.pointerId); }, cap);
      dom.addEventListener('pointermove', e => { if (!CV.on) return; stop(e); dom.style.cursor = d ? 'grabbing' : 'grab'; if (!d) return; const k = cabinCam.fov * D2R / Math.max(1, Hv()); CV.tyaw += (e.clientX - x0) * k; CV.tpitch = Math.max(-1.2, Math.min(1.15, CV.tpitch + (e.clientY - y0) * k)); x0 = e.clientX; y0 = e.clientY; }, cap);
      dom.addEventListener('click', e => { if (CV.on) stop(e); }, cap); window.addEventListener('pointerup', () => { d = false; }); dom.addEventListener('pointercancel', () => { d = false; });
      dom.addEventListener('wheel', e => { if (!CV.on) return; e.preventDefault(); stop(e); cvWalk(-Math.max(-60, Math.min(60, e.deltaY)) * 0.006); }, { capture: true, passive: false });
      window.addEventListener('keydown', e => { if (!CV.on || e.metaKey || e.ctrlKey) return; const k = e.key.toLowerCase(); if (k === 'escape') return cabinExit(); if (['w', 's', 'a', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) { stop(e); e.preventDefault(); CV.keys[k] = true; } }, cap);
      window.addEventListener('keyup', e => { const k = e.key.toLowerCase(); if (CV.keys[k]) CV.keys[k] = false; }, cap); }
    function cvWalk(m) { const r = CV.stop.r; CV.tx = Math.max(r[0], Math.min(r[1], CV.tx + m * (Math.cos(CV.tyaw) >= 0 ? 1 : -1))); }
