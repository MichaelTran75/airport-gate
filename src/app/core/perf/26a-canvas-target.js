    const canvasTarget = () => {
      const B = renderer.backend, dev = B.device, cx = B.context, NM = THREE.NodeMaterial, T = THREE.TSL; if (!dev || !cx || !B.textureUtils || !NM || !T || !T.acesFilmicToneMapping) return false;
      const base = navigator.gpu.getPreferredCanvasFormat(), fmt = base + '-srgb', exp = renderer.toneMappingExposure;
      cx.configure({ device: dev, format: base, viewFormats: [fmt], usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC, alphaMode: 'opaque' });
      B.context = { getCurrentTexture: () => { const t = cx.getCurrentTexture(); return { createView: () => t.createView({ format: fmt }) }; } };
      B.utils.getPreferredCanvasFormat = () => fmt;
      const out = NM.prototype.setupOutput;
      NM.prototype.setupOutput = function (b, o) { o = out.call(this, b, o); if (b.renderer.getRenderTarget() !== null || this.userData.raw) return o; return T.vec4(T.acesFilmicToneMapping(o.rgb, T.float(exp)), o.a); };

      const mk = B.createTexture.bind(B); B.createTexture = (t, o) => { if (t.isDepthTexture && t.image.width === sun.shadow.mapSize.x) t.type = THREE.UnsignedShortType;
        if (t.isRenderTargetTexture && !t.isDepthTexture && t.image.width === sun.shadow.mapSize.x) t.internalFormat = 'r8unorm'; return mk(t, o); };

      const X = renderer._textures, up = X.updateTexture.bind(X), seen = new WeakSet();
      if (SHARE < 1) X.updateTexture = (t, o) => {
        if (t.isCanvasTexture && !seen.has(t)) { seen.add(t); const c = t.image; if (c && c.getContext && c.width * c.height >= 65536 && !t.userData.full) { const q = document.createElement('canvas'); q.width = Math.round(c.width * SHARE); q.height = Math.round(c.height * SHARE); const g = q.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, q.width, q.height); t.image = q; } }
        return up(t, o);
      };
      renderer.toneMapping = THREE.NoToneMapping; renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.samples = AA4 ? 4 : 0; renderer.depth = true;
      const old = B.textureUtils.colorBuffer; if (old) old.destroy(); B.textureUtils.colorBuffer = null; B.updateSize(); backdrop.install(); return true;
    };
