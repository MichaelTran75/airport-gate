    const container = document.getElementById('scene');
    const W = () => container.clientWidth, Hv = () => container.clientHeight;
    const clock = new THREE.Clock();
    const renderer = new THREE.WebGPURenderer({ antialias: !navigator.gpu, alpha: true });
    const PX_R = Math.min(1, Math.max(0.5, +(/[?&]dpr=([\d.]+)/.exec(location.search) || [])[1] || 0.75));
    const AA4 = !/[?&]aa=1/.test(location.search), SHARE = /[?&]img=full/.test(location.search) ? 1 : 0.7071;
    const FPS = Math.max(0, +(/[?&]fps=(\d+)/.exec(location.search) || [0, 50])[1]);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, PX_R));
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const shareShaders = () => {
      const N = renderer._nodes; if (!N || !N.getForRenderCacheKey) return; const OFF = { polygonOffset: false, polygonOffsetFactor: 0, polygonOffsetUnits: 0, depthTest: true, side: 0, shadowSide: null, forceSinglePass: false }, keys = new WeakMap();
      N.getForRenderCacheKey = (ro) => {
        let k = keys.get(ro); if (k !== undefined) return k; const m = ro.material, g = ro.geometry, keep = {}, ix = g.index, at = g.attributes;
        if (m.userData.xr) { const a = { ...at }; if (!Object.values(m).some(v => v && v.isTexture)) delete a.uv; if (/Basic/.test(m.type || m.constructor.type)) delete a.normal; g.attributes = a; }
        for (const p in OFF) if (p in m) { keep[p] = m[p]; m[p] = OFF[p]; } g.index = null; k = ro.getMaterialCacheKey() + ro.initialNodesCacheKey; Object.assign(m, keep); g.index = ix; g.attributes = at; keys.set(ro, k); return k;
      };
    };

    const leanTargets = () => {
      const B = renderer.backend, dev = B.device; if (!dev || !B.textureUtils) return; const get = renderer._getFrameBufferTarget;
      if (!canvasTarget()) { renderer.depth = false; renderer._getFrameBufferTarget = function () { this.depth = true; const s = this.samples; this.samples = 4; const t = get.call(this); this.samples = s; this.depth = false; return t; };
      const cb = B.textureUtils.colorBuffer; if (cb) cb.destroy(); B.textureUtils.colorBuffer = null; B.textureUtils.getColorBuffer = () => null; B.updateSize(); }

      const mk = dev.createBuffer.bind(dev); let tmp = new ArrayBuffer(65536);
      dev.createBuffer = (d) => {
        if (!d.mappedAtCreation) return mk(d); const b = mk({ label: d.label, size: d.size, usage: d.usage | GPUBufferUsage.COPY_DST }); if (tmp.byteLength < d.size) tmp = new ArrayBuffer(Math.ceil(d.size / 65536) * 65536);
        b.getMappedRange = () => tmp; b.unmap = () => { dev.queue.writeBuffer(b, 0, tmp, 0, d.size); delete b.getMappedRange; delete b.unmap; }; return b;
      };
      gpuPool(dev);
      const ce = dev.createCommandEncoder.bind(dev);
      dev.createCommandEncoder = (d) => {
        const e = ce(d), br = e.beginRenderPass.bind(e);
        e.beginRenderPass = (p) => { const c = p.colorAttachments[0], z = p.depthStencilAttachment; if (c && c.resolveTarget && c.loadOp === 'clear') { c.storeOp = 'discard'; if (z && z.depthLoadOp === 'clear') z.depthStoreOp = 'discard'; } return br(p); }; return e;
      };
    };
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xE2D6C0, 300, 1000);
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 4000); camera.zoom = 1.0; camera.layers.enable(1);

    const hemi = new THREE.HemisphereLight(0xdfe8f2, 0xc8b694, 0.78); scene.add(hemi);
    const amb = new THREE.AmbientLight(0xffffff, 0.3); scene.add(amb);
    const sun = new THREE.DirectionalLight(0xffeed8, 0.9);
    sun.position.set(90, 140, 55); sun.castShadow = true;
    { const s = /[?&]sh=2048/.test(location.search) ? 2048 : 1440; sun.shadow.mapSize.set(s, s); }
    sun.shadow.bias = -0.0003; sun.shadow.normalBias = 0.02;
    const sc = sun.shadow.camera; sc.left = -160; sc.right = 160; sc.top = 160; sc.bottom = -160; sc.near = 1; sc.far = 480;
    scene.add(sun);
