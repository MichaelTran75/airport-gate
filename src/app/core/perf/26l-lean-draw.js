    const flatFace = (() => {
      const st = { on: !/[?&]flat=off/.test(location.search), tri: 0, all: 0 }, MARK = 64;
      const ok = (o) => st.on && o.isMesh && [].concat(o.material).every(m => m && /MeshLambert/.test(m.type || m.constructor.type || ''));
      const is = (N, i) => { const x = N.getX(i), y = N.getY(i), z = N.getZ(i); return x * x + y * y + z * z < 0.4; };

      const mark = (g, N) => {
        const P = g.attributes.position.array, ix = g.index && g.index.array, nv = g.attributes.position.count, n = ix ? ix.length : nv, a = N.array, real = new Uint8Array(nv); let f = 0;
        for (let t = 0; t + 2 < n; t += 3) {
          const i = ix ? ix[t] : t, j = ix ? ix[t + 1] : t + 1, k = ix ? ix[t + 2] : t + 2, p = i * 4, q = j * 4, r = k * 4;
          let flat = Math.abs(a[p] - a[q]) < 3 && Math.abs(a[p + 1] - a[q + 1]) < 3 && Math.abs(a[p + 2] - a[q + 2]) < 3 && Math.abs(a[p] - a[r]) < 3 && Math.abs(a[p + 1] - a[r + 1]) < 3 && Math.abs(a[p + 2] - a[r + 2]) < 3;
          if (flat) {
            const A = i * 3, B = j * 3, C = k * 3, ux = P[B] - P[A], uy = P[B + 1] - P[A + 1], uz = P[B + 2] - P[A + 2], vx = P[C] - P[A], vy = P[C + 1] - P[A + 1], vz = P[C + 2] - P[A + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, l = Math.hypot(x, y, z);
            flat = l < 1e-12 || (x * a[p] + y * a[p + 1] + z * a[p + 2]) / l > 124;
          }
          if (flat) f++; else real[i] = real[j] = real[k] = 1;
        }
        for (let i = 0; i < nv; i++) if (!real[i]) { a[i * 4] = a[i * 4 + 2] = 0; a[i * 4 + 1] = MARK; }
        st.tri += f; st.all += n / 3; st.allFlat = f >= Math.floor(n / 3); return f;
      };
      const install = () => {
        const T = THREE.TSL, NM = THREE.NodeMaterial, N = renderer._nodes, B = renderer.backend; if (!T || !NM || !N) { st.on = false; return; }
        {
          const V = T.normalView, old = V.node; V.node = T.Fn((b) => {
            if (!/MeshLambert/.test(b.material.type) || b.shaderStage === 'vertex' || !b.geometry.hasAttribute('normal')) return old;
            const g = T.normalGeometry; return T.select(T.dot(g, g).lessThan(0.4), T.normalFlat.mul(T.faceDirection), old);
          })();
        }
        if (B.isWebGPUBackend && !/[?&]inst=off/.test(location.search)) {
          const get = N.getForRender.bind(N); N.getForRender = (ro) => { const o = ro.object; if (!o.isInstancedMesh || N.get(ro).nodeBuilderState) return get(ro); const c = o.count; o.count = 1001; try { return get(ro); } finally { o.count = c; } };

          const canon = (c) => { const m = new Map(), n = {}; return c.replace(/(nodeUniform|nodeVarying|nodeVar|NodeBuffer_)(\d+)/g, (s, p) => { let r = m.get(s); if (!r) m.set(s, r = p + (n[p] = (n[p] ?? -1) + 1)); return r; }); }, done = new WeakSet(), g1 = N.getForRender;
          N.getForRender = (ro) => { const s = g1(ro); if (s && !done.has(s)) { done.add(s); s.vertexShader = canon(s.vertexShader); s.fragmentShader = canon(s.fragmentShader); } return s; };
          const sd = NM.prototype.setupDiffuseColor; NM.prototype.setupDiffuseColor = function (b) { const t = this.transparent; if (b.renderer.getRenderTarget() === null) this.transparent = true; try { return sd.call(this, b); } finally { this.transparent = t; } };
        }
      };
      return { st, ok, is, mark, install };
    })();
    window.__ff = flatFace.st;

    const inkPull = (() => {
      const PULL = +(/[?&]ink=([\d.]+)/.exec(location.search) || [0, 2])[1]; let u = null;
      return { install() {
        const T = THREE.TSL, NM = THREE.NodeMaterial; if (!renderer.backend.isWebGPUBackend || !T || !NM) return; u = T.uniform(0).setGroup(T.renderGroup); const sp = NM.prototype.setupPosition;
        NM.prototype.setupPosition = function (b) { const n = sp.call(this, b); if (!/^Line/.test(this.type)) return n; return b.context.mvp = T.vec4(n.xy, n.z.sub(n.w.mul(u)), n.w); };
      }, step(cam) { if (u) u.value = cam.isOrthographicCamera ? PULL * (cam.top - cam.bottom) / cam.zoom / renderer.domElement.height / (cam.far - cam.near) : 0; } };
    })();

    const onePass = { n: 0, install() { if (/[?&]two=on/.test(location.search)) return; const S = new Set(); scene.traverse(o => { for (const m of [].concat(o.material || [])) if (m.transparent && m.side === THREE.DoubleSide && !m.forceSinglePass && !S.has(m)) { S.add(m); m.forceSinglePass = true; this.n++; } }); window.__one = this.n; } };
