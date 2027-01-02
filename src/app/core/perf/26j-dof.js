    const dofStep = (() => {
      const ask = (/[?&]dof=([\w.]+)/.exec(location.search) || [])[1], rq = (/[?&]rcas=([\w.]+)/.exec(location.search) || [])[1], RC = rq === 'off' ? 0 : rq ? Math.min(1, +rq || 0) : 0.87, POW = ask === 'off' ? 0 : ask ? Math.min(4, +ask || 0) : 1, SHARP = 0.26, RAD = 0.0032, RC_MV = 0, SOFT = +(/[?&]soft=([\d.]+)/.exec(location.search) || [0, AA4 ? 0.5 : 1])[1];
      let G = null, amt = 0; const U = new Float32Array(8), st = window.__dof = { k: 0, kb: 0, rc: 0, mv: 0 }, M1 = new THREE.Matrix4(), M0 = new THREE.Matrix4(), qa = new THREE.Vector3(), qb = new THREE.Vector3(); let mv = 0;

      const drift = (cam, dt, w, h) => {
        M1.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); const z = cam === camera ? qa.copy(target).applyMatrix4(M1).z : 0.98; qa.set(0.6, 0.5, z).unproject(cam); qb.copy(qa).applyMatrix4(M0); M0.copy(M1);
        const v = Math.hypot((qb.x - 0.6) * w, (qb.y - 0.5) * h) / 2 / Math.max(dt, 1e-3), g = THREE.MathUtils.smoothstep(v, 3, 30); mv += (g - mv) * (1 - Math.exp(-dt / (g > mv ? 0.12 : 0.45))); return mv;
      };
      const WGSL = `
struct U { px: vec2f, rad: f32, sharp: f32, amt: f32, rc: f32, soft: f32, b: f32 };
@group(0) @binding(0) var<uniform> u: U; @group(0) @binding(1) var s: sampler; @group(0) @binding(2) var A: texture_2d<f32>; @group(0) @binding(3) var H: texture_2d<f32>;
struct V { @builtin(position) p: vec4f, @location(0) uv: vec2f };
@vertex fn vs(@builtin(vertex_index) i: u32) -> V { let q = vec2f(f32((i << 1u) & 2u), f32(i & 2u)); var o: V; o.p = vec4f(q.x * 2. - 1., 1. - q.y * 2., 0., 1.); o.uv = q; return o; }
@fragment fn half(v: V) -> @location(0) vec4f { let d = u.px; return (textureSampleLevel(A, s, v.uv + d * vec2f(-1., -1.), 0.) + textureSampleLevel(A, s, v.uv + d * vec2f(1., -1.), 0.) + textureSampleLevel(A, s, v.uv + d * vec2f(-1., 1.), 0.) + textureSampleLevel(A, s, v.uv + d, 0.)) * .25; }
@fragment fn blur(v: V) -> @location(0) vec4f {
  let y = abs(v.uv.y - .5); let k = smoothstep(u.sharp, .5, y) * u.amt; let r = vec2f(u.rad * u.px.x / u.px.y, u.rad) * k; var c = textureSampleLevel(H, s, v.uv, 0.);
  for (var i = 0; i < 12; i++) { let t = f32(i) * 2.39996; let q = sqrt((f32(i) + .5) / 12.); c += textureSampleLevel(H, s, v.uv + vec2f(cos(t), sin(t)) * q * r, 0.); }
  return vec4f(c.rgb / 13., smoothstep(0., .25, k)); }
fn lu(c: vec4f) -> f32 { return dot(c.rgb, vec3f(.299, .587, .114)); }
fn at(p: vec2f) -> vec4f { return textureSampleLevel(A, s, p, 0.); }
@fragment fn aa(v: V) -> @location(0) vec4f {
  let p = v.uv; let d = u.px; let m = at(p); let l = lu(m); let n = lu(at(p + vec2f(0., -d.y))); let b = lu(at(p + vec2f(0., d.y))); let w = lu(at(p + vec2f(-d.x, 0.))); let e = lu(at(p + vec2f(d.x, 0.)));
  let hi = max(l, max(max(n, b), max(w, e))); let lo = min(l, min(min(n, b), min(w, e))); let r = hi - lo; if (r < max(.04, hi * .1)) { return m; }
  let nw = lu(at(p - d)); let se = lu(at(p + d)); let ne = lu(at(p + vec2f(d.x, -d.y))); let sw = lu(at(p + vec2f(-d.x, d.y)));
  let eh = abs(nw + sw - 2. * w) + 2. * abs(n + b - 2. * l) + abs(ne + se - 2. * e); let ev = abs(nw + ne - 2. * n) + 2. * abs(w + e - 2. * l) + abs(sw + se - 2. * b); let hz = eh >= ev;
  let l1 = select(w, n, hz); let l2 = select(e, b, hz); let g1 = abs(l1 - l); let g2 = abs(l2 - l); let st = select(d.x, d.y, hz) * select(1., -1., g1 >= g2); let la = .5 * (l + select(l2, l1, g1 >= g2)); let gr = .25 * max(g1, g2);
  let sd = select(vec2f(st, 0.), vec2f(0., st), hz); let o = select(vec2f(0., d.y), vec2f(d.x, 0.), hz); let c0 = p + sd * .5; var pa = c0; var pb = c0; var ea = 0.; var eb = 0.; var da = false; var db = false;
  for (var i = 0; i < 9; i++) { let k = select(1., 1.5, i > 2) + select(0., 1.5, i > 5); if (!da) { pa -= o * k; ea = lu(at(pa)) - la; da = abs(ea) >= gr; } if (!db) { pb += o * k; eb = lu(at(pb)) - la; db = abs(eb) >= gr; } if (da && db) { break; } }
  let ta = select(p.y - pa.y, p.x - pa.x, hz); let tb = select(pb.y - p.y, pb.x - p.x, hz); let good = (select(eb, ea, ta < tb) < 0.) != (l - la < 0.); let po = select(0., .5 - min(ta, tb) / (ta + tb), good);
  let av = (2. * (n + b + w + e) + nw + ne + sw + se) / 12.; let q = clamp(abs(av - l) / r, 0., 1.); let sb = q * q * (3. - 2. * q); let c = at(p + sd * max(po, sb * sb * .75)); if (u.soft <= 0.) { return c; }
  let t = (4. * m + 2. * (at(p - vec2f(0., d.y)) + at(p + vec2f(0., d.y)) + at(p - vec2f(d.x, 0.)) + at(p + vec2f(d.x, 0.))) + at(p - d) + at(p + d) + at(p + vec2f(d.x, -d.y)) + at(p + vec2f(-d.x, d.y))) / 16.; return mix(c, t, u.soft * smoothstep(.04, .2, r)); }
@fragment fn rcas(v: V) -> @location(0) vec4f {
  let p = v.uv; let d = u.px; let m = at(p); let n = at(p - vec2f(0., d.y)); let b = at(p + vec2f(0., d.y)); let w = at(p - vec2f(d.x, 0.)); let e = at(p + vec2f(d.x, 0.));
  let lo = min(min(n, b), min(w, e)).rgb; let hi = max(max(n, b), max(w, e)).rgb; let k = max(-min(lo, m.rgb) / max(4. * hi, vec3f(1e-4)), (1. - max(hi, m.rgb)) / min(4. * lo - 4., vec3f(-1e-4)));
  let l = lu(m); let a = vec4f(lu(n), lu(b), lu(w), lu(e)); let r = max(l, max(max(a.x, a.y), max(a.z, a.w))) - min(l, min(min(a.x, a.y), min(a.z, a.w)));
  let q = max(-.1875, min(max(k.r, max(k.g, k.b)), 0.)) * u.rc * (1. - .5 * clamp(abs(dot(a, vec4f(.25)) - l) / max(r, 1e-4), 0., 1.)) * (1. - .8 * smoothstep(.12, .45, r));
  return vec4f((q * (n + b + w + e).rgb + m.rgb) / (4. * q + 1.), m.a); }`;
      const make = () => {
        const dev = renderer.backend.device, cx = renderer.domElement.getContext('webgpu'); if (!dev || !cx || !(cx.getConfiguration ? cx.getConfiguration() : cx)) return false;
        const fmt = navigator.gpu.getPreferredCanvasFormat(), E = GPUShaderStage, lay = dev.createBindGroupLayout({ entries: [{ binding: 0, visibility: E.FRAGMENT, buffer: {} }, { binding: 1, visibility: E.FRAGMENT, sampler: {} }, { binding: 2, visibility: E.FRAGMENT, texture: {} }, { binding: 3, visibility: E.FRAGMENT, texture: {} }] });
        const mod = dev.createShaderModule({ code: WGSL }), pl = dev.createPipelineLayout({ bindGroupLayouts: [lay] }), pipe = (f) => dev.createRenderPipeline({ layout: pl, vertex: { module: mod, entryPoint: 'vs' }, fragment: { module: mod, entryPoint: f, targets: [{ format: fmt, blend: f === 'blur' ? { color: { srcFactor: 'src-alpha', dstFactor: 'one-minus-src-alpha' }, alpha: { srcFactor: 'zero', dstFactor: 'one' } } : undefined }] }, primitive: { topology: 'triangle-list' } });
        return { dev, cx, fmt, lay, half: pipe('half'), blur: pipe('blur'), aa: pipe('aa'), rcas: RC ? pipe('rcas') : null, sm: dev.createSampler({ magFilter: 'linear', minFilter: 'linear' }), ub: dev.createBuffer({ size: 32, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST }), w: 0, h: 0 };
      };
      const size = (w, h) => {
        for (const k of ['A', 'H', 'N', 'S']) if (G[k]) G[k].destroy(); const X = GPUTextureUsage, t = (w, h, usage) => G.dev.createTexture({ size: [w, h], format: G.fmt, usage }), hw = w + 1 >> 1, hh = h + 1 >> 1;
        G.A = t(w, h, X.COPY_DST | X.TEXTURE_BINDING); G.H = t(hw, hh, X.RENDER_ATTACHMENT | X.TEXTURE_BINDING); G.N = t(1, 1, X.TEXTURE_BINDING); G.w = w; G.h = h; if (G.aa && G.rcas) G.S = t(w, h, X.RENDER_ATTACHMENT | X.TEXTURE_BINDING); st.kb = Math.round((w * h * (G.S ? 2 : 1) + hw * hh) * 4 / 1024);
        const bg = (H, A = G.A) => G.dev.createBindGroup({ layout: G.lay, entries: [{ binding: 0, resource: { buffer: G.ub } }, { binding: 1, resource: G.sm }, { binding: 2, resource: A.createView() }, { binding: 3, resource: H.createView() }] }); G.b1 = bg(G.N); G.b2 = bg(G.H); G.b3 = bg(G.N, G.S || G.A);
      };
      return (dt, cam) => {
        if (G === false) return; const on = POW && FLT.set === 'gate' && !CV.on ? Math.min(1, Math.tan(Math.min(1.4, phi)) / 1.26) : 0; amt += (on - amt) * (1 - Math.exp(-dt / 0.25));
        try {
          if (!G) { G = make(); if (!G) return; } const c = renderer.domElement, w = c.width, h = c.height; if (w !== G.w || h !== G.h) size(w, h);
          st.k = amt; U.set([1 / w, 1 / h, RAD * POW, SHARP, amt, st.rc = RC * (1 - (1 - RC_MV) * (st.mv = drift(cam, dt, w, h))), SOFT * st.mv]); G.dev.queue.writeBuffer(G.ub, 0, U); const tex = G.cx.getCurrentTexture(), e = G.dev.createCommandEncoder(), y0 = Math.floor(h * (0.5 - SHARP));
          e.copyTextureToTexture({ texture: tex }, { texture: G.A }, [w, h]);
          const pass = (view, loadOp, p, b) => { const r = e.beginRenderPass({ colorAttachments: [{ view, loadOp, storeOp: 'store', clearValue: [0, 0, 0, 0] }] }); r.setPipeline(p); r.setBindGroup(0, b); return r; };
          if (G.aa) { const r = pass((G.S || tex).createView(), 'clear', G.aa, G.b1); r.draw(3); r.end(); }
          if (G.rcas) { const r = pass(tex.createView(), 'clear', G.rcas, G.b3); r.draw(3); r.end(); }
          if (amt >= 0.02) { { const r = pass(G.H.createView(), 'clear', G.half, G.b1); r.draw(3); r.end(); } { const r = pass(tex.createView(), 'load', G.blur, G.b2); r.setScissorRect(0, 0, w, y0); r.draw(3); r.setScissorRect(0, h - y0, w, y0); r.draw(3); r.end(); } }
          G.dev.queue.submit([e.finish()]);
        } catch (err) { G = false; console.warn('dof:', err.message); }
      };
    })();
