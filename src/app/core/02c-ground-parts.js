    function paintText(text, x, z, h, up, opt = {}) {
      const c = document.createElement('canvas'), g = c.getContext('2d');
      const F = (opt.weight || 800) + ' 160px "Arial Narrow", "Helvetica Neue", Arial, sans-serif';
      g.font = F; const tw = Math.ceil(g.measureText(text).width) + 24;
      c.width = tw; c.height = 180; g.font = F;
      g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, tw / 2, 96);
      const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace;
      const geo = new THREE.PlaneGeometry(h * tw / 180, h);
      geo.rotateX(-Math.PI / 2);
      geo.rotateY(Math.atan2(-up[0], -up[1]));
      geo.translate(x, opt.y || 0.143, z);
      const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({
        map: t, color: opt.color || PAINT, transparent: true, depthWrite: false,
        polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6
      }));
      m.receiveShadow = true; scene.add(m); return m;
    }

    function ld3(b, x, y, z, ry = 0, k = 1) {
      const W = 2.05 * k, H = 1.66 * k, D = 1.566 * k, WB = W * 0.77, HC = H * 0.38, i = 0.07 * k;
      const pent = (n) => {
        const s = new THREE.Shape();
        s.moveTo(-W / 2 + n, n); s.lineTo(-W / 2 + WB - n * 0.6, n); s.lineTo(W / 2 - n, HC + n * 0.6);
        s.lineTo(W / 2 - n, H - n); s.lineTo(-W / 2 + n, H - n); s.lineTo(-W / 2 + n, n);
        return s;
      };
      const put = (g, col, o) => { g.rotateY(ry); g.translate(x, y, z); b.add(g, col, o); };
      put(new THREE.ExtrudeGeometry(pent(0), { depth: D, bevelEnabled: false }).translate(0, 0, -D / 2), CREAM, { thresh: 20 });
      put(new THREE.ShapeGeometry(pent(i)).translate(0, 0, D / 2 + 0.012 * k), WHITE, { soft: true });
      const c = Math.cos(ry), sn = Math.sin(ry);
      const P = (w, h, d, lx, ly, lz, col = 0xdcd5c3, rz = 0) => b.P(w, h, d, x + lx * c + lz * sn, y + ly, z - lx * sn + lz * c, col, { ry, rz, noEdge: true });
      const t = 0.045 * k, f = D / 2 + 0.006 * k, sx = W / 2 - (WB - W / 2), sl = Math.hypot(sx, HC), sa = Math.atan2(HC, sx);
      for (const s of [-1, 1]) { P(W, t, t, 0, H - t / 2, s * f); P(WB, t * 1.5, t, -W / 2 + WB / 2, t * 0.75, s * f, 0xc4bba6); P(t, H, t, -W / 2 + t / 2, H / 2, s * f); P(t, H - HC, t, W / 2 - t / 2, (H + HC) / 2, s * f); P(sl, t, t, (WB - W / 2 + W / 2) / 2, HC / 2 + t * 0.35, s * f, undefined, sa); for (const lx of [-0.55, 0.1]) P(0.26 * k, t * 0.8, t * 0.4, lx * k, t * 0.75, s * (f + t * 0.4), DARK); }
      for (const [lx, ly] of [[-W / 2, H - t / 2], [W / 2, H - t / 2], [-W / 2, t / 2], [W / 2, HC]]) P(t, t, D, lx - Math.sign(lx) * t * 0.3, ly, 0);
      for (const q of [-0.25, 0, 0.25]) P(t * 0.3, H - 3 * t, t * 0.6, -W / 2 - t * 0.1, H / 2, q * D);
      P(0.3 * k, 0.16 * k, 0.012 * k, -W * 0.2, H * 0.72, D / 2 + 0.018 * k, 0xc4bba6); P(0.02 * k, 0.3 * k, 0.03 * k, W * 0.3, H * 0.6, D / 2 + 0.022 * k, DARK);
    }

    const DOLLY_TOP = 0.562;
