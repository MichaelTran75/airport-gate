    let theta = 0.42, phi = 0.9, tTheta = theta, tPhi = phi, radius = 420, autoRotate = false;
    const target = new THREE.Vector3(12, 0, 6); camera.zoom = 0.58;
    const keys = {};

    const skyLock = () => FLT.set === 'sky';
    window.addEventListener('keydown', e => { if (!skyLock() && ['w', 'a', 's', 'd'].includes(e.key.toLowerCase())) { keys[e.key.toLowerCase()] = true; FLT.tgtT = null; } });
    window.addEventListener('keyup', e => { if (['w', 'a', 's', 'd'].includes(e.key.toLowerCase())) keys[e.key.toLowerCase()] = false; });
    const dom = renderer.domElement; let drag = false, panDrag = false, lx = 0, ly = 0; dom.style.touchAction = 'none';
    dom.addEventListener('contextmenu', e => e.preventDefault());

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const intersectPoint = new THREE.Vector3();

    const coordHud = document.createElement('div');
    coordHud.id = 'coordHud';
    coordHud.style.cssText = 'position:fixed;bottom:16px;left:50%;transform:translateX(-50%);z-index:999;background:none;color:#222222;font-family:"SF Mono",ui-monospace,monospace;font-size:7px;font-weight:600;pointer-events:none;letter-spacing:0.25px;text-shadow:0 1px 2px rgba(255,255,255,0.8);white-space:nowrap;text-align:center;display:flex;flex-direction:column;align-items:center;gap:2px;';
    coordHud.innerHTML = '<span id="coordVal">X: 0.00, Y: 0.00, Z: 0.00</span><span style="font-size:6px;font-weight:700;color:#5a4738;letter-spacing:0.6px;text-transform:uppercase;">Michael Tran</span>';
    document.body.appendChild(coordHud);

    dom.addEventListener('pointerdown', e => { if (skyLock() && e.button !== 0) return; panDrag = e.button === 2; drag = !panDrag; if (panDrag) FLT.tgtT = null; autoRotate = false; syncBtn(); lx = e.clientX; ly = e.clientY; dom.setPointerCapture && dom.setPointerCapture(e.pointerId); });
    dom.addEventListener('pointermove', e => {
      if (drag) {
        tTheta -= (e.clientX - lx) * 0.005; tPhi -= (e.clientY - ly) * 0.005; tPhi = Math.max(0.2, Math.min(1.4, tPhi)); lx = e.clientX; ly = e.clientY;
      } else if (panDrag) {

        const k = (camera.right - camera.left) / camera.zoom / Math.max(1, W());
        const dx = (e.clientX - lx) * k, dy = (e.clientY - ly) * k / Math.cos(phi);
        target.x -= Math.cos(theta) * dx + Math.sin(theta) * dy;
        target.z -= -Math.sin(theta) * dx + Math.cos(theta) * dy;
        lx = e.clientX; ly = e.clientY;
      }
      const rect = dom.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);

      if (raycaster.ray.intersectPlane(groundPlane, intersectPoint)) {
        const el = document.getElementById('coordVal');
        if (el) el.innerHTML = `X: ${intersectPoint.x.toFixed(2)}, Y: ${intersectPoint.y.toFixed(2)}, Z: ${intersectPoint.z.toFixed(2)}`;
      }

      dom.style.cursor = drag || panDrag ? 'grabbing' : XR.over || VX.over ? 'pointer' : 'default';
    });
    dom.addEventListener('click', e => xrClick(e));

    window.addEventListener('pointerup', () => { drag = false; panDrag = false; });
    dom.addEventListener('wheel', e => { if (skyLock()) return; e.preventDefault(); FLT.zoomT = 0; camera.zoom *= (e.deltaY > 0 ? 0.92 : 1.08); camera.zoom = Math.max(0.1, Math.min(26, camera.zoom)); camera.updateProjectionMatrix(); }, { passive: false });
    const bR = document.getElementById('btnRotate'), bL = document.getElementById('btnLabels'), bRe = document.getElementById('btnReset');
    function syncBtn() { if (bR) bR.innerHTML = '<i class="ti ti-player-' + (autoRotate ? 'pause' : 'play') + '"></i>Tự xoay'; }
    { const b = document.getElementById('btnInfo'); if (b) b.addEventListener('click', () => b.setAttribute('aria-expanded', b.closest('.panel').classList.toggle('open'))); }
    if (bR) bR.addEventListener('click', () => { autoRotate = !autoRotate; syncBtn(); });
    if (bL) bL.addEventListener('click', () => {
      labelGroup.visible = !labelGroup.visible;
      bL.innerHTML = '<i class="ti ti-' + (labelGroup.visible ? 'tag' : 'tag-off') + '"></i>Nhãn';
    });
    if (bRe) bRe.addEventListener('click', () => {
      if (FLT.set !== 'gate' && FLT.v0) return view(FLT.v0);
      FLT.zoomT = 0; FLT.tgtT = null; tTheta = 0.42; tPhi = 0.9; camera.zoom = 0.58; target.set(12, 0, 6); camera.updateProjectionMatrix(); autoRotate = false; syncBtn(); });

    const MAX_PX = (+(/[?&]px=([\d.]+)/.exec(location.search) || [])[1] || 0.729) * 1e6;
    function resize() {
      const w = W(), h = Hv();
      if (!w || !h) return;
      const pr = Math.max(0.3, Math.min(window.devicePixelRatio || 1, PX_R, Math.sqrt(MAX_PX / (w * h))));
      if (Math.abs(renderer.getPixelRatio() - pr) > 1e-3) renderer.setPixelRatio(pr);
      renderer.setSize(w, h, false);
      const a = w / h, d = 46;
      camera.left = -d * a; camera.right = d * a; camera.top = d; camera.bottom = -d;
      camera.updateProjectionMatrix();
    }
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    resize();

    window.__info = () => ({ calls: renderer.info.render.drawCalls, tris: renderer.info.render.triangles });

    window.__view = (o = {}) => { if (o.theta !== undefined) tTheta = theta = o.theta; if (o.phi !== undefined) tPhi = phi = o.phi; if (o.zoom) { camera.zoom = o.zoom; camera.updateProjectionMatrix(); } if (o.target) target.set(o.target[0], o.target[1], o.target[2]); autoRotate = false; syncBtn(); };
