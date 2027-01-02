    const idle = (() => {
      const MS = 1000 * (+(/[?&]idle=([\d.]+)/.exec(location.search) || [])[1] || 60), tag = document.getElementById('idleTag'), st = { on: false, n: 0 }; let last = performance.now(), mx = NaN, my = NaN, mute = false;
      const show = (v) => { if (tag) tag.classList.toggle('on', v); };
      const touch = () => {
        last = performance.now(); if (!st.on) return; st.on = false; show(false); { const d = clock.getDelta(); clock.elapsedTime -= d; } rafLast = 0;
        if (mute && audioCtx && !document.hidden) audioCtx.resume(); mute = false; requestAnimationFrame(loop);
      };

      addEventListener('pointermove', e => { if (e.screenX === mx && e.screenY === my) return; mx = e.screenX; my = e.screenY; touch(); }, { passive: true, capture: true });
      for (const k of ['pointerdown', 'click', 'wheel', 'keydown', 'touchstart', 'resize', 'focus']) addEventListener(k, touch, { passive: true, capture: true });
      document.addEventListener('visibilitychange', () => { if (!document.hidden) touch(); });
      new ResizeObserver(touch).observe(container);
      return { st, touch, step() {
        if (DEP.active || FLT.phase) { last = performance.now(); return false; } if (performance.now() - last < MS) return false;
        st.on = true; st.n++; show(true); if (audioCtx && audioCtx.state === 'running') { mute = true; audioCtx.suspend(); } return true;
      } };
    })();
    window.__idle = idle;
