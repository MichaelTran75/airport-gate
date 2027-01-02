      {
        const T = THREE.TSL, G = CAB.root = new THREE.Group();
        G.scale.setScalar(S747); G.position.set(gx(0), gy(0), 0); G.userData.noFade = G.userData.noFlex = true; plane.add(G);

        const hemiC = new THREE.HemisphereLight(0xfff6e8, 0x6f6254, 1.0), down = new THREE.DirectionalLight(0xfff0dc, 1.15), dl = new THREE.DirectionalLight(0xe6f0ff, 0.9), dr = new THREE.DirectionalLight(0xe6f0ff, 0.55);
        const put = (l, x, y, z) => { l.layers.set(5); l.position.set(x, y, z); G.add(l); if (l.target) { l.target.position.set(0, 0, 0); G.add(l.target); } };
        hemiC.layers.set(5); hemiC.position.set(0, 1e4, 0); scene.add(hemiC);
         put(down, 0.25, 1, 0.12); put(dl, 0.12, 0.42, -1); put(dr, -0.1, 0.42, 1);
        CAB.lights = { hemi: hemiC, down, dl, dr };
        const LN = T.lights([hemiC, down, dl, dr]);

        const cv = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); fn(g, w, h); return c; };
        const tex = (c, rep, srgb = true, an = 8) => { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; if (rep) t.repeat.set(rep, rep); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = an; return t; };
        let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
        const px = (w, h, f) => cv(w, h, (g) => { const im = g.createImageData(w, h), d = im.data; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = f(x, y), k = (y * w + x) * 4; d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2]; d[k + 3] = 255; } g.putImageData(im, 0, 0); });
        const nrm = (w, h, H, s) => px(w, h, (x, y) => { const dx = (H((x + 1) % w, y) - H((x + w - 1) % w, y)) * s, dy = (H(x, (y + 1) % h) - H(x, (y + h - 1) % h)) * s, l = 1 / Math.hypot(dx, dy, 1); return [(-dx * l * 0.5 + 0.5) * 255, (dy * l * 0.5 + 0.5) * 255, (l * 0.5 + 0.5) * 255]; });
        const noise = (n) => { const a = new Float32Array(n * n); for (let i = 0; i < a.length; i++) a[i] = rnd(); return (x, y) => a[(((y % n) + n) % n) * n + (((x % n) + n) % n)]; };
        const smooth = (N, n, c) => (x, y) => { const u = x / c, v = y / c, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, e = a * a * (3 - 2 * a), f = b * b * (3 - 2 * b), m = n / c, q = (p, r) => N(((p % m) + m) % m, ((r % m) + m) % m); return (q(i, j) * (1 - e) + q(i + 1, j) * e) * (1 - f) + (q(i, j + 1) * (1 - e) + q(i + 1, j + 1) * e) * f; };
        const N0 = noise(256), low = smooth(N0, 256, 32), mid = smooth(N0, 256, 8);

        const weaveH = (x, y) => { const a = ((x + y) >> 2) & 1, u = (x & 3) / 3 - 0.5, v = (y & 3) / 3 - 0.5; return 0.55 + (a ? 1 - 2.2 * u * u : 1 - 2.2 * v * v) * 0.35 + N0(x, y) * 0.1; };
        const fabNrm = tex(nrm(256, 256, weaveH, 1.6), 0, false);
        const fabric = (c, k = 26) => tex(px(256, 256, (x, y) => { const t = N0(x >> 1, (y >> 1) + 90) - 0.5, h = weaveH(x, y), m = 0.72 + 0.3 * h; return c.map(v => Math.max(0, Math.min(255, v * m + t * k + (low(x, y) - 0.5) * 3))); }));
        const leaH = (x, y) => { let d1 = 9, d2 = 9; const cx = x >> 3, cy = y >> 3; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const p = ((cx + i) & 31), q = ((cy + j) & 31), dx = cx + i + N0(p, q) - x / 8, dy = cy + j + N0(p + 40, q) - y / 8, d = Math.hypot(dx, dy); if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; } return Math.min(1, (d2 - d1) * 2.4); };
        const leaNrm = tex(nrm(256, 256, leaH, 0.8), 0, false), peelNrm = tex(nrm(256, 256, (x, y) => mid(x, y), 0.35), 0, false);
        const carNrm = tex(nrm(256, 256, (x, y) => N0(x, y) * 0.6 + mid(x, y) * 0.6, 1.8), 0, false);
        const carpet = tex(px(256, 256, (x, y) => { const s = N0(x, y) * 0.35 + 0.7 + (low(x, y) - 0.5) * 0.12, d = ((x + y * 2) % 64 < 3 || (x - y * 2 + 1024) % 64 < 3) ? 1.55 : 1; return [44 * s * d, 52 * s * d, 66 * s * d]; }));

        const env = new THREE.CanvasTexture(cv(512, 256, (g, w, h) => {
          const a = g.createLinearGradient(0, 0, 0, h); a.addColorStop(0, '#fff7ea'); a.addColorStop(0.28, '#d9d0c2'); a.addColorStop(0.5, '#a89f93'); a.addColorStop(0.62, '#5d5852'); a.addColorStop(1, '#24262b'); g.fillStyle = a; g.fillRect(0, 0, w, h);
          g.fillStyle = '#ffffff'; for (let x = 0; x < w; x += 128) g.fillRect(x + 20, 26, 88, 9);
          g.fillStyle = '#f2f8ff'; for (let x = 6; x < w; x += 21) if ((x % 256) > 60 && (x % 256) < 200) g.fillRect(x, 108, 9, 17);
        })); env.mapping = THREE.EquirectangularReflectionMapping; env.colorSpace = THREE.SRGBColorSpace;
        const mats = new Map();

        const mk = (key, o) => { mats.set(key, o); };
        const mat = (key, seat) => {
          const id = key + (seat ? '|s' : ''); if (mats.has(id) && mats.get(id).isMaterial) return mats.get(id);
          const o = mats.get(key).isMaterial ? mats.get(key).userData.o : mats.get(key), m = new (o.basic ? THREE.MeshBasicNodeMaterial : o.phys ? THREE.MeshPhysicalNodeMaterial : THREE.MeshStandardNodeMaterial)();
          const { basic, phys, ns, rep, ...p } = o; for (const k in p) if (p[k] !== undefined) { if (m[k] && m[k].isColor) m[k].set(p[k]); else m[k] = p[k]; }
          if (ns) m.normalScale.set(ns, ns);
          if (!basic) { m.lightsNode = LN; m.envMap = env; if (o.envMapIntensity === undefined) m.envMapIntensity = 0.75; }
          m.fog = false;
          if (seat && !basic) { const y = T.positionGeometry.y, k = T.mix(T.float(0.3), T.float(1), T.smoothstep(0, 0.62, y)); m.colorNode = (p.map ? T.texture(p.map, T.uv()) : T.vec4(1)).mul(T.materialColor === undefined ? 1 : T.vec4(T.uniform(m.color), 1)).mul(T.vec4(T.vec3(k), 1)); m.aoNode = k; }
          m.userData.o = o; mats.set(seat ? id : key, m); return m;
        };
        CAB.mat = mat; CAB.tex = tex; CAB.cv = cv; CAB.mk = mk; CAB.env = env; CAB.T = T; CAB.LN = LN; CAB.mats = { has: (m) => [...mats.values()].includes(m) };
        const SP = 6.2;
        CAB.SP = SP;
        mk('fabE', { map: fabric([62, 82, 112]), normalMap: fabNrm, ns: 0.8, roughness: 0.95, envMapIntensity: 0.4 });
        mk('fabW', { map: fabric([46, 92, 104]), normalMap: fabNrm, ns: 0.8, roughness: 0.95, envMapIntensity: 0.4 });
        mk('fabJ', { map: fabric([74, 78, 92], 18), normalMap: fabNrm, ns: 0.6, roughness: 0.9, envMapIntensity: 0.45 });
        mk('blanket', { map: fabric([168, 158, 142], 16), normalMap: fabNrm, ns: 1.0, roughness: 1, envMapIntensity: 0.35 });
        mk('pillow', { color: 0xf0ebe0, normalMap: fabNrm, ns: 0.35, roughness: 0.9, envMapIntensity: 0.4 });
        mk('leaF', { color: 0x9a7048, normalMap: leaNrm, ns: 0.55, roughness: 0.52 });
        mk('leaD', { color: 0x2b2d33, normalMap: leaNrm, ns: 0.5, roughness: 0.55 });
        mk('leaC', { color: 0xd8cfbd, normalMap: leaNrm, ns: 0.45, roughness: 0.6 });
        mk('plaL', { color: 0xd6d2c8, normalMap: peelNrm, ns: 0.25, roughness: 0.48 });
        mk('plaW', { color: 0xece7db, normalMap: peelNrm, ns: 0.18, roughness: 0.55, side: THREE.DoubleSide });
        mk('plaG', { color: 0x8b8d90, normalMap: peelNrm, ns: 0.25, roughness: 0.5 });
        mk('plaD', { color: 0x23262b, normalMap: peelNrm, ns: 0.3, roughness: 0.42 });
        mk('metal', { color: 0xc9cbcd, metalness: 1, roughness: 0.28, envMapIntensity: 1.1 });
        mk('brush', { color: 0xb4b6b8, metalness: 0.9, roughness: 0.42, normalMap: peelNrm, ns: 0.2, envMapIntensity: 1.0 });
        mk('brass', { color: 0xc49a5a, metalness: 1, roughness: 0.3, envMapIntensity: 1.1 });
        mk('black', { color: 0x0a0b0d, roughness: 0.16, envMapIntensity: 0.9 });
        mk('carpet', { map: carpet, normalMap: carNrm, ns: 1.0, roughness: 1, envMapIntensity: 0.3 });
        mk('led', { basic: true, color: 0xfff3df }); mk('ledB', { basic: true, color: 0x9fc4ff }); mk('lampW', { basic: true, color: 0xffd9a0 });
        const wood = tex(px(512, 256, (x, y) => { const wob = low(x >> 1, y >> 2) * 16 + mid(x >> 3, y) * 2.5, w = Math.sin((y + wob) * 0.294) * 0.5 + 0.5, f = N0(x >> 5, y) * 0.5 + N0(x >> 3, (y * 3) & 255) * 0.5, k = 0.66 + w * 0.2 + f * 0.26; return [142 * k, 92 * k, 56 * k]; }));
        mk('wood', { phys: true, map: wood, roughness: 0.5, clearcoat: 0.8, clearcoatRoughness: 0.12 });
