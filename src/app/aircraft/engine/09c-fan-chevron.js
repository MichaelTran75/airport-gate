        const GX_C = { blade: 0x2f3238, edge: 0xb9bec5, spin: 0x2a2c30, swirl: 0xf2f2ee };

        const FAN_BLUR = (() => {
          const N = 128, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), im = g.createImageData(N, N);
          for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
            const x = (i + 0.5) / N * 2 - 1, y = (j + 0.5) / N * 2 - 1, r = Math.hypot(x, y), th = Math.atan2(y, x), o = (j * N + i) * 4;
            const ring = Math.max(0, Math.min(1, (r - 0.34) / 0.08)) * Math.max(0, Math.min(1, (1 - r) / 0.05));
            const a = ring * (0.62 + 0.22 * Math.cos(18 * th + r * 5.2) * (0.4 + 0.6 * r) + 0.1 * r);
            im.data[o] = 44; im.data[o + 1] = 47; im.data[o + 2] = 53; im.data[o + 3] = Math.round(255 * Math.max(0, Math.min(1, a)));
          }
          g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
          const geo = new THREE.CircleGeometry(0.565, 48); geo.rotateY(Math.PI / 2); geo.translate(0.70, 0, 0);
          return { geo, mat: new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }) };
        })();
        let gxFan = null;
        const GX_FAN = () => {
          if (gxFan) return gxFan;
          const NB = 18, NS = 12, NC = 12, R0 = 0.19, R1 = 0.5635, D = Math.PI / 180;
          const ts = [...Array(NC + 1)].map((_, j) => (1 - Math.cos(Math.PI * j / NC)) / 2);
          const sec = [];
          for (let i = 0; i <= NS; i++) {
            const s = i / NS, r = R0 + (R1 - R0) * s;
            const le = -0.777 - 0.026 * Math.sin(Math.PI * s) + 0.027 * s * s, ch = -0.622 - 0.04 * s - le;
            const bs = (26 + 34 * Math.pow(s, 0.9)) * D, kc = (30 - 22 * s) * D, tm = 0.005 + 0.011 * (1 - s);
            const cs = [0];
            for (let j = 1; j <= NC; j++) cs.push(cs[j - 1] - Math.tan(bs + kc * (0.5 - (ts[j - 1] + ts[j]) / 2)) * (ts[j] - ts[j - 1]) * ch);
            const cm = cs[NC / 2], up = [], dn = [];
            for (let j = 0; j <= NC; j++) {
              const t = ts[j], b = bs + kc * (0.5 - t), a = le + t * ch, c = cs[j] - cm;
              const h = 5 * tm * (0.2969 * Math.sqrt(t) - 0.126 * t - 0.3516 * t * t + 0.2843 * t ** 3 - 0.1036 * t ** 4);
              up.push([a + h * Math.sin(b), c + h * Math.cos(b)]); dn.push([a - h * Math.sin(b), c - h * Math.cos(b)]);
            }
            sec.push({ r, up, dn });
          }
          const pos = [], iB = [], iE = [], iT = [], W = NC + 1;
          const put = (a, c, r, p0) => { const q = p0 + c / r; pos.push(-a, r * Math.cos(q), r * Math.sin(q)); };
          for (let k = 0; k < NB; k++) {
            const p0 = 2 * Math.PI * k / NB, b0 = pos.length / 3, d0 = b0 + (NS + 1) * W;
            for (const side of ['up', 'dn']) for (const sc of sec) for (const [a, c] of sc[side]) put(a, c, sc.r, p0);
            for (let i = 0; i < NS; i++) for (let j = 0; j < NC; j++) {
              const u = b0 + i * W + j, d = d0 + i * W + j, L = j < 2 ? iE : iB;
              L.push(u, u + W, u + 1, u + W, u + W + 1, u + 1, d, d + 1, d + W, d + W, d + 1, d + W + 1);
            }
            const t0 = pos.length / 3, st = sec[NS];
            for (const side of ['up', 'dn']) for (const [a, c] of st[side]) put(a, c, st.r, p0);
            for (let j = 0; j < NC; j++) iT.push(t0 + j, t0 + W + j, t0 + j + 1, t0 + W + j, t0 + W + j + 1, t0 + j + 1);
          }
          const geo = new THREE.BufferGeometry();
          geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex([...iB, ...iE, ...iT]); geo.computeVertexNormals();
          const part = (ix) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', geo.attributes.position); g.setAttribute('normal', geo.attributes.normal); g.setIndex(ix); return g.toNonIndexed(); };

          const spR = (t) => 0.1995 * (1 - Math.pow(1 - t, 1.5)), spA = (t) => -1.004 + 0.262 * t, sp = [];
          for (let i = 0; i <= 24; i++) { const t = 1 - i / 24; sp.push(new THREE.Vector2(spR(t), -spA(t))); }
          const spin = new THREE.LatheGeometry(sp, 48).rotateZ(-Math.PI / 2); spin.deleteAttribute('uv');
          const sw = [], si = [], NW = 40;
          for (let i = 0; i <= NW; i++) {
            const u = i / NW, r0 = 0.012 + 0.178 * u, a = spA(1 - Math.pow(1 - r0 / 0.1995, 2 / 3)), r = r0 + 0.003;
            const ph = 2 * Math.PI * 0.8 * u, hw = (0.004 + 0.022 * u) / r;
            for (const k of [-1, 0, 1]) sw.push(-a, r * Math.cos(ph + k * hw), r * Math.sin(ph + k * hw));
            if (i < NW) for (const v of [i * 3, i * 3 + 1]) si.push(v, v + 3, v + 1, v + 1, v + 3, v + 4);
          }
          const swirl = new THREE.BufferGeometry();
          swirl.setAttribute('position', new THREE.Float32BufferAttribute(sw, 3)); swirl.setIndex(si); swirl.computeVertexNormals();
          gxFan = [[GX_C.blade, part(iB)], [GX_C.edge, part(iE)], [GX_C.blade, part(iT)], [GX_C.spin, spin.toNonIndexed()], [GX_C.swirl, swirl.toNonIndexed()]];
          return gxFan;
        };

        const GX_CHEV = (n, a0, len, r0, slope, dip, skip) => {
          const pos = [], idx = [], NU = 4, NV = 4;
          for (let k = 0; k < n; k++) {
            const psi = 2 * Math.PI * (k + 0.5) / n, hw = Math.PI / n;
            if (skip && skip(psi)) continue;
            const b = pos.length / 3;
            for (let i = 0; i <= NU; i++) {
              const u = i / NU, a = a0 + len * u, r = r0 - slope * len * u - dip * u * u, w = hw * (1 - 0.97 * u);
              for (let j = 0; j <= NV; j++) { const q = psi + w * (2 * j / NV - 1); pos.push(-a, r * Math.cos(q), r * Math.sin(q)); }
            }
            for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const v = b + i * (NV + 1) + j; idx.push(v, v + 1, v + NV + 1, v + 1, v + NV + 2, v + NV + 1); }
          }
          const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
          return g;
        };
