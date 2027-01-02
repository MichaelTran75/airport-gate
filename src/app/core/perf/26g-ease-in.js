    const EASE_N = 110, EASE_MS = 45;
    async function easeIn(cam) {
      const cv = renderer.domElement, L = []; cv.style.opacity = 0; scene.traverseVisible(o => { if (o.material && o.layers.mask) L.push([o, o.layers.mask]); });
      for (const t of L) t[0].layers.mask = 0;
      try {
        for (let i = 0; i < L.length; i += EASE_N) { const S = L.slice(i, i + EASE_N); for (const [o, m] of S) o.layers.mask = m; sun.shadow.needsUpdate = true; renderer.render(scene, cam); for (const [o] of S) o.layers.mask = 0; loadPct(66 + 34 * (i + EASE_N) / L.length); await rest(EASE_MS); }
      } finally { for (const [o, m] of L) o.layers.mask = m; worldWalk.redraw(); cv.style.opacity = ''; }
    }
