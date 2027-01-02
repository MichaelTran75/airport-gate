    const EH = { e: -1, sg: 1, hold: 0, over: false, key: '', run: null };
    const ehSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), ehBtn = document.createElement('button');
    ehSvg.id = 'engLine'; ehSvg.setAttribute('aria-hidden', 'true'); ehSvg.innerHTML = '<path class="sh"/><path/>';
    ehBtn.id = 'engPlay'; ehBtn.type = 'button'; ehBtn.tabIndex = -1; document.body.append(ehSvg, ehBtn);
    const ehPath = [...ehSvg.children], _ehv = new THREE.Vector3();
    const ehPick = (p) => { let b = 1e9; EH.sg = p.z < 0 ? -1 : 1; ENG_SPANS.forEach((s, i) => { const d = Math.abs(Math.abs(p.z) - s); if (d < b) { b = d; EH.e = i; } }); };
    EH.tap = (p) => { ehPick(p); EH.hold = 4; };
    ehBtn.addEventListener('pointerenter', () => { EH.over = true; }); ehBtn.addEventListener('pointerleave', () => { EH.over = false; });
    ehBtn.addEventListener('click', () => { if (engineButton && !engineButton.disabled) engineButton.click(); EH.hold = Math.max(EH.hold, 1); });
    ehBtn.addEventListener('wheel', e => { e.preventDefault(); dom.dispatchEvent(new WheelEvent('wheel', e)); }, { passive: false });

    let ehRing = null;
    const ehRings = () => ehRing || (ehRing = [...FLOW_GEO.wallOut, [FLOW_GEO.xPlug, 0.02]].map(([x, r]) => [x * ES, r * ES]));
    function ehHull() {
      const s = ENG_SPANS[EH.e], R = dom.getBoundingClientRect(), P = [], n = 28;
      for (const [x, r] of ehRings()) for (let i = 0; i < n; i++) {
        const a = i / n * Math.PI * 2; _ehv.set(engX(s) + x, engY(s) + r * Math.cos(a), EH.sg * s + r * Math.sin(a)).applyMatrix4(plane.matrixWorld).project(camera);
        P.push([R.left + (_ehv.x + 1) / 2 * R.width, R.top + (1 - _ehv.y) / 2 * R.height]);
      }
      P.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      const half = (L) => { const H = []; for (const p of L) { while (H.length > 1) { const a = H[H.length - 2], b = H[H.length - 1]; if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break; H.pop(); } H.push(p); } H.pop(); return H; };
      return [...half(P), ...half(P.reverse())];
    }
    function engHoverStep(dt) {
      const hit = !CV.on && XR.over === 2 && !drag && !panDrag;
      if (hit) { ehPick(XR.to); EH.hold = Math.max(EH.hold, 0.45); } else if (!EH.over) EH.hold -= dt;
      const on = !CV.on && FLOW_GEO && EH.e >= 0 && (EH.hold > 0 || EH.over); ehSvg.classList.toggle('on', !!on);
      const act = on && engineButton && !engineButton.disabled && !DEP.active && !FLT.phase; ehBtn.classList.toggle('on', !!act);
      if (!on) { EH.hold = 0; EH.over = false; EH.key = ''; return; }
      if (EH.run !== isEngineIgnited) { EH.run = isEngineIgnited; ehBtn.innerHTML = '<i class="ti ti-player-' + (EH.run ? 'pause' : 'play') + '"></i>' + (EH.run ? 'Tắt Engine' : 'Engine'); ehBtn.title = EH.run ? 'Tắt động cơ' : 'Chạy mô phỏng động cơ'; }
      const k = [EH.e, EH.sg, W(), Hv(), ...camera.matrixWorldInverse.elements, camera.zoom, ...plane.matrixWorld.elements].map(v => v.toFixed(3)).join(); if (k === EH.key) return; EH.key = k;
      const H = ehHull(); let x0 = 1e9, x1 = -1e9, y0 = 1e9; for (const [x, y] of H) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); }
      const d = 'M' + H.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z'; for (const p of ehPath) p.setAttribute('d', d);
      ehBtn.style.transform = `translate(${Math.max(64, Math.min(W() - 64, (x0 + x1) / 2)).toFixed(1)}px, ${Math.max(60, Math.min(Hv() - 90, y0 + 3)).toFixed(1)}px) translate(-50%, -100%)`;
    }
    window.__engHover = () => ({ ...EH, tap: undefined, on: ehSvg.classList.contains('on'), play: ehBtn.classList.contains('on') });
