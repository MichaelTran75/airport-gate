    const SKY = { set: null, deck: null, puffs: [], trails: null, speed: 30, baked: null, tile: 160 };

    const SKY_SUN = [90, 140, 55], SKY_CAM = { theta: -0.6737, phi: 1.1921 };

    function skyBake(opt) {
      let seed = opt.seed | 0;
      const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let q = Math.imul(seed ^ (seed >>> 15), 1 | seed); q = (q + Math.imul(q ^ (q >>> 7), 61 | q)) ^ q; return ((q ^ (q >>> 14)) >>> 0) / 4294967296; };
      const hash = (x, y, s) => { let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1442695041)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
      const vn = (x, y, s, P) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), m = (a) => P ? ((a % P) + P) % P : a;
        const a = hash(m(xi), m(yi), s), b = hash(m(xi + 1), m(yi), s), c = hash(m(xi), m(yi + 1), s), d = hash(m(xi + 1), m(yi + 1), s); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
      const fbm = (x, y, s, P) => { let sum = 0, amp = 0.5, f = 1; for (let o = 0; o < 4; o++) { sum += amp * vn(x * f, y * f, s + o * 17, P ? P * f : 0); f *= 2; amp *= 0.5; } return sum / 0.9375; };
      const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
      const nrm = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
      const L = nrm(opt.sun), toSRGB = (c) => Math.round(255 * Math.pow(Math.min(1, Math.max(0, c)), 1 / 2.2));
      const out = {};
      if (opt.deckN)

      {
        const N = opt.deckN, C = new Float32Array(N * N * 3), A = new Float32Array(N * N), TOP = new Float32Array(N * N);
        const LT = [L[0], L[1], -L[2]];
        const puffs = [];
        for (let c = 0; c < opt.deckCells; c++) {
          const cx = rnd(), cy = rnd(), Rc = 0.022 + Math.pow(rnd(), 1.6) * 0.07, n = Math.round(14 + Rc * 1300), dome = Rc * (0.5 + rnd() * 0.5);
          for (let k = 0; k < n; k++) {
            const a = rnd() * 6.283, d = Math.sqrt(rnd()) * Rc, f = 1 - d / Rc, r = Rc * (0.11 + 0.17 * rnd()) * (0.55 + 0.45 * f);
            puffs.push([cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.8, r, dome * f * f + r * 0.5]);
          }
        }
        puffs.sort((p, q) => p[3] - q[3]);
        for (const p of puffs) {
          const R = Math.ceil(p[2] * 1.15 * N), ix = Math.round(p[0] * N), iy = Math.round(p[1] * N), r = p[2];
          for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) {
            const du = i / N, dv = j / N, d = Math.hypot(du, dv) / r; if (d >= 1.15) continue;
            const X = ((ix + i) % N + N) % N, Y = ((iy + j) % N + N) % N, k = Y * N + X;
            const ero = d * (1 + (fbm(X / N * 40, Y / N * 40, 21, 40) - 0.5) * 1.1);
            const a = sm(1.08, 0.45, ero); if (a <= 0.003) continue;
            const q = Math.max(0, 1 - Math.min(1, d) ** 2), up = Math.sqrt(q), bump = (fbm(X / N * 64, Y / N * 64, 31, 64) - 0.5) * 0.5;
            const nn = nrm([du / r * 0.55 + bump, up + 0.55, dv / r * 0.55 - bump]);
            const ndl = nn[0] * LT[0] + nn[1] * LT[1] + nn[2] * LT[2], hgt = p[3] - r * 0.5 + r * up;
            const direct = Math.max(0, 0.35 + 0.65 * ndl), amb = 0.55 + 0.45 * nn[1], low = Math.min(1, hgt / 0.05);
            const col = [0.42 * amb * (0.7 + 0.3 * low) + 0.6 * direct, 0.46 * amb * (0.7 + 0.3 * low) + 0.57 * direct, 0.55 * amb * (0.7 + 0.3 * low) + 0.52 * direct];
            for (let c = 0; c < 3; c++) C[k * 3 + c] = col[c] * a + C[k * 3 + c] * (1 - a);
            A[k] = a + A[k] * (1 - a); if (a > 0.4) TOP[k] = Math.max(TOP[k], hgt);
          }
        }
        const Lh = Math.hypot(LT[0], LT[2]), su = LT[0] / Lh, sv = LT[2] / Lh, tanE = LT[1] / Lh, g = (i, j) => TOP[((j % N + N) % N) * N + ((i % N + N) % N)];
        const img = new Uint8ClampedArray(N * N * 4);
        for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
          const k = j * N + i, o = k * 4, h = TOP[k];
          let sh = 0;
          for (let st = 1; st <= 12; st++) { const d = st * 3, hh = g(Math.round(i - su * d), Math.round(j - sv * d)) - (h + d / N * tanE); if (hh > 0) sh = Math.max(sh, Math.min(1, hh * 60)); }
          const gr = [0.27 + 0.05 * fbm(i / N * 5, j / N * 5, 9, 5), 0.33 + 0.06 * fbm(i / N * 5, j / N * 5, 13, 5), 0.39];
          for (let c = 0; c < 3; c++) {
            const v = (C[k * 3 + c] * opt.deckAlpha + gr[c] * (1 - A[k] * opt.deckAlpha)) * (1 - 0.55 * sh * opt.deckAlpha);
            img[o + c] = toSRGB(v);
          }
          img[o + 3] = 255;
        }

        for (let pass = 0; pass < 2; pass++) {
          const src = img.slice();
          for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) for (let c = 0; c < 3; c++) {
            let acc = 0; for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) acc += src[((((j + dj) % N + N) % N) * N + (((i + di) % N + N) % N)) * 4 + c];
            img[(j * N + i) * 4 + c] = acc / 9;
          }
        }
        out.deck = { N, data: img };
      }

      {
        const th = opt.cam.theta, ph = opt.cam.phi, zc = [Math.sin(ph) * Math.sin(th), Math.cos(ph), Math.sin(ph) * Math.cos(th)];
        const xc = nrm([zc[2], 0, -zc[0]]), yc = [zc[1] * xc[2] - zc[2] * xc[1], zc[2] * xc[0] - zc[0] * xc[2], zc[0] * xc[1] - zc[1] * xc[0]];
        const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
        out.clouds = [];
        for (let ci = 0; ci < opt.clouds.length; ci++) {
          const size = opt.clouds[ci], R = rnd, Lc = size * (2.0 + R()), Wd = size * (0.95 + R() * 0.4), Hm = size * (0.75 + R() * 0.55), P = [];
          const add = (x, y, z, r) => { if (P.length < 70) P.push([x, y, z, r]); };
          const nb = 8 + (R() * 5 | 0);
          for (let i = 0; i < nb; i++) { const a = R() * 6.283, rr = Math.sqrt(R()) * 0.9, r = size * (0.46 + R() * 0.16) * (1 - 0.3 * rr); add(Math.cos(a) * rr * Lc * 0.5, r * 0.5, Math.sin(a) * rr * Wd * 0.5, r); }
          const nt = 2 + (R() * 4 | 0);
          for (let t = 0; t < nt; t++) {
            const tx = (R() - 0.5) * Lc * 0.65, tz = (R() - 0.5) * Wd * 0.45, top = Hm * (0.5 + R() * 0.5) * (1 - 0.6 * Math.abs(tx) / Lc);
            let y = size * 0.45, r = size * (0.52 + R() * 0.12);
            while (y < top) { add(tx + (R() - 0.5) * r * 0.5, y, tz + (R() - 0.5) * r * 0.5, r); y += r * 0.55; r *= 0.87; }
            const nc = 3 + (R() * 3 | 0);
            for (let c = 0; c < nc; c++) { const a = R() * 6.283; add(tx + Math.cos(a) * r * 0.75, y - r * 0.25 + R() * r * 0.35, tz + Math.sin(a) * r * 0.6, r * (0.55 + R() * 0.25)); }
          }
          const sun = P.map((p, i) => { let tau = 0; for (let k = 1; k <= 6; k++) { const s = k * p[3] * 0.7, x = p[0] + L[0] * s, y = p[1] + L[1] * s, z = p[2] + L[2] * s; for (let j = 0; j < P.length; j++) { if (j === i) continue; const q = P[j], f = 1 - ((x - q[0]) ** 2 + (y - q[1]) ** 2 + (z - q[2]) ** 2) / (q[3] * q[3]); if (f > 0) tau += f * f; } } return Math.max(0.22, Math.exp(-tau * 0.35)); });
          const S = P.map((p, i) => [dot(p, xc), dot(p, yc), dot(p, zc), p[3], i]).sort((a, b) => a[2] - b[2]);
          let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9;
          for (const s of S) { u0 = Math.min(u0, s[0] - s[3] * 1.2); u1 = Math.max(u1, s[0] + s[3] * 1.2); v0 = Math.min(v0, s[1] - s[3] * 1.2); v1 = Math.max(v1, s[1] + s[3] * 1.2); }
          const W = opt.cloudPx, Hh = Math.max(32, Math.round(W * (v1 - v0) / (u1 - u0))), ppu = W / (u1 - u0);
          const Cb = new Float32Array(W * Hh * 3), Ab = new Float32Array(W * Hh), base = P.reduce((m, p) => Math.min(m, p[1] - p[3] * 0.25), 1e9) + size * 0.22;
          const lit = [0.70, 0.68, 0.62], shade = [0.46, 0.51, 0.60], bas = [0.27, 0.31, 0.39];
          for (const s of S) {
            const p = P[s[4]], r = s[3], cx = (s[0] - u0) * ppu, cy = (v1 - s[1]) * ppu, rp = r * ppu * 1.15, sk = sun[s[4]];
            const hk = Math.min(1, Math.max(0, (p[1] - base) / (Hm + 1e-6)));
            for (let j = Math.max(0, Math.floor(cy - rp)); j <= Math.min(Hh - 1, Math.ceil(cy + rp)); j++) for (let i = Math.max(0, Math.floor(cx - rp)); i <= Math.min(W - 1, Math.ceil(cx + rp)); i++) {
              const du = (i - cx) / ppu / r, dv = (cy - j) / ppu / r, d = Math.hypot(du, dv); if (d >= 1.15) continue;
              const e = fbm(i / W * 11 + ci * 7.3, j / Hh * 11 * Hh / W + s[4] * 0.37, 5);
              const a0 = sm(1.08, 0.66, d * (1 + (e - 0.5) * 0.55)); if (a0 <= 0.003) continue;
              const q = Math.max(0, 1 - Math.min(1, d) ** 2), hz = Math.sqrt(q);
              const b1 = (fbm(i / W * 23 + ci, j / Hh * 23 * Hh / W, 17) - 0.5) * 0.9, b2 = (fbm(i / W * 23 + ci + 9.1, j / Hh * 23 * Hh / W, 23) - 0.5) * 0.9;
              const ncam = nrm([du * 0.9 + b1, dv * 0.9 + b2, hz + 0.25]);
              const n = [ncam[0] * xc[0] + ncam[1] * yc[0] + ncam[2] * zc[0], ncam[0] * xc[1] + ncam[1] * yc[1] + ncam[2] * zc[1], ncam[0] * xc[2] + ncam[1] * yc[2] + ncam[2] * zc[2]];
              const yW = p[1] + du * r * xc[1] + dv * r * yc[1] + hz * r * zc[1];
              const a = a0 * sm(base - size * 0.06, base + size * 0.16, yW); if (a <= 0.003) continue;
              const ndl = n[0] * L[0] + n[1] * L[1] + n[2] * L[2];
              const direct = sk * Math.min(1, Math.max(0, 0.42 + 0.58 * ndl)), ambK = Math.min(1, Math.max(0, 0.18 + 0.5 * hk + 0.32 * n[1]));
              const k = j * W + i;
              for (let c = 0; c < 3; c++) { const col = bas[c] + (shade[c] - bas[c]) * ambK + lit[c] * direct * 0.95; Cb[k * 3 + c] = col * a + Cb[k * 3 + c] * (1 - a); }
              Ab[k] = a + Ab[k] * (1 - a);
            }
          }
          const img = new Uint8ClampedArray(W * Hh * 4);
          for (let k = 0; k < W * Hh; k++) { const a = Ab[k]; if (a < 0.004) continue; for (let c = 0; c < 3; c++) img[k * 4 + c] = toSRGB(Cb[k * 3 + c] / a); img[k * 4 + 3] = Math.round(255 * a); }
          out.clouds.push({ W, H: Hh, data: img, w: u1 - u0, h: v1 - v0, cu: (u0 + u1) / 2, cv: (v0 + v1) / 2, base });
        }
      }
      return out;
    }

    function skyBakeStart() {
      if (SKY.baking) return; SKY.baking = true;
      const opt = { seed: 20261014, sun: SKY_SUN, cam: SKY_CAM, deckN: 0, clouds: [26, 22, 30, 18, 24, 20, 16, 28, 12, 14], cloudPx: 300 };
      const done = (r) => { SKY.baked = r; if (SKY.set) skyApplyBake(); };
      try {
        const url = URL.createObjectURL(new Blob(['onmessage = (e) => { const r = (' + skyBake.toString() + ')(e.data); const t = [...(r.deck ? [r.deck.data.buffer] : []), ...r.clouds.map(c => c.data.buffer)]; postMessage(r, t); };'], { type: 'text/javascript' }));
        const w = new Worker(url);
        w.onmessage = (e) => { w.terminate(); URL.revokeObjectURL(url); done(e.data); };
        w.onerror = (e) => { e.preventDefault?.(); w.terminate(); URL.revokeObjectURL(url); done(skyBake(opt)); };
        w.postMessage(opt);
      } catch (e) { done(skyBake(opt)); }
    }
    if (depBtn) depBtn.addEventListener('click', skyBakeStart, { once: true });
