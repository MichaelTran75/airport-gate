    const FLAG = { Z: 2, W: 1.8, H: 1.2, NU: 14, NV: 9, M: 0.14, X: [-6.4, -3.4, -0.4], PZ: 9.6, TOP: 7.8, R: 0.05, h: 1 / 120, t: 0, acc: 0, list: [], ms: 0 };
    (function towerFlags() {
      const { W, H, NU, NV } = FLAG, N1 = NU + 1, n = N1 * (NV + 1), id = (i, j) => j * N1 + i, du = W / NU, dv = H / NV, g = new THREE.Group(); g.name = 'tower-flags'; TOWER.yard.add(g);
      const C = [], add = (a, b, k) => { const x = (a % N1 - b % N1) * du, y = ((a / N1 | 0) - (b / N1 | 0)) * dv; C.push([a, b, Math.hypot(x, y), k]); };
      for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { if (i < NU) add(id(i, j), id(i + 1, j), 1); if (j < NV) add(id(i, j), id(i, j + 1), 1); if (i < NU && j < NV) { add(id(i, j), id(i + 1, j + 1), 0.55); add(id(i + 1, j), id(i, j + 1), 0.55); } if (i < NU - 1) add(id(i, j), id(i + 2, j), 0.3); if (j < NV - 1) add(id(i, j), id(i, j + 2), 0.3); }
      C.sort((a, b) => b[3] - a[3]); const nm = C.findIndex(c => c[3] < 1);
      const CA = Uint16Array.from(C, c => c[0]), CB = Uint16Array.from(C, c => c[1]), CL = Float64Array.from(C, c => c[2]), CK = Float64Array.from(C, c => c[3]), nc = C.length;
      const idx = [], uv = new Float32Array(n * 2), rim = []; for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { uv.set([i / NU, 1 - j / NV], id(i, j) * 2); if (i < NU && j < NV) idx.push(id(i, j), id(i, j + 1), id(i + 1, j), id(i + 1, j), id(i, j + 1), id(i + 1, j + 1)); }
      for (let i = 0; i < NU; i++) rim.push(id(i, 0), id(i + 1, 0), id(i, NV), id(i + 1, NV)); for (let j = 0; j < NV; j++) rim.push(id(NU, j), id(NU, j + 1), id(0, j), id(0, j + 1));
      const paint = (col, star) => { const c = document.createElement('canvas'), w = c.width = 384, h = c.height = 256, x = c.getContext('2d'); x.fillStyle = col; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,.5)'; x.fillRect(0, 0, 8, h);
        if (star) { x.fillStyle = '#e8b93a'; x.beginPath(); for (let i = 0; i < 10; i++) { const r = h * 0.3 * (i % 2 ? 0.382 : 1), a = i * Math.PI / 5; x.lineTo(w / 2 + r * Math.sin(a), h / 2 - r * Math.cos(a)); } x.fill(); }
        x.strokeStyle = 'rgba(46,43,38,.28)'; x.lineWidth = 1; for (const q of [5, h - 5]) { x.beginPath(); x.moveTo(8, q); x.lineTo(w, q); x.stroke(); } x.beginPath(); x.moveTo(w - 6, 0); x.lineTo(w - 6, h); x.stroke();
        const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
      const ink = new THREE.LineBasicMaterial({ color: 0x4a3728, transparent: true, opacity: 0.45, depthWrite: false });
      FLAG.X.forEach((px, f) => {
        const p = new Float64Array(n * 3), q = new Float64Array(n * 3), pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), x0 = px + FLAG.R;
        for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { const u = i / NU, k = id(i, j) * 3; p[k] = x0 + u * W * 0.97; p[k + 1] = FLAG.TOP - j * dv - u * u * 0.25; p[k + 2] = FLAG.PZ + 0.12 * u * Math.sin(u * 7 + f); } q.set(p); pos.set(p);
        const G = new THREE.BufferGeometry(), A = (a, s) => { const b = new THREE.BufferAttribute(a, s); b.setUsage(THREE.DynamicDrawUsage); return b; }; G.setAttribute('position', A(pos, 3)); G.setAttribute('normal', A(nor, 3)); G.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); G.setIndex(idx);
        const E = new THREE.BufferGeometry(); E.setAttribute('position', G.attributes.position); E.setIndex(rim); for (const o of [G, E]) { o.userData.keep = true; o.boundingSphere = new THREE.Sphere(new THREE.Vector3(px, FLAG.TOP - H / 2, FLAG.PZ), 2.6); }
        const m = new THREE.Mesh(G, new THREE.MeshLambertMaterial({ map: paint(['#c23a2c', '#c23a2c', '#5f7f98'][f], !f), side: THREE.DoubleSide })), e = new THREE.LineSegments(E, ink); m.castShadow = m.receiveShadow = true; e.renderOrder = 1; g.add(m, e); FLAG.list.push({ p, q, pos, nor, G, px, x0 }); });

      const w3 = [0, 0, 0], wind = (t, s, y) => { const a = t - s / 6, U = Math.max(1.6, 5.4 + 1.7 * Math.sin(a * 0.43) + 1.1 * Math.sin(a * 1.07 + 1.3) + 0.6 * Math.sin(a * 2.31 + 4)), d = 0.3 + 0.2 * Math.sin(a * 0.23 + 2) + 0.12 * Math.sin(a * 0.71); w3[0] = U * Math.cos(d); w3[1] = 0.05 * U * Math.sin(a * 3.1 + y); w3[2] = U * Math.sin(d); return U; };
      const F = new Float64Array(n * 3);
      const step = (L, t) => {
        const { p, q, px, x0 } = L, h = FLAG.h, h2 = h * h, mp = FLAG.M * du * dv; F.fill(0); const U = wind(t, px + 6.4, 0), wx = w3[0], wy = w3[1], wz = w3[2];
        for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) {
          const a = id(i, j) * 3, b = a + 3, c = id(i, j + 1) * 3, d = c + 3, e0 = p[d] - p[a], e1 = p[d + 1] - p[a + 1], e2 = p[d + 2] - p[a + 2], g0 = p[b] - p[c], g1 = p[b + 1] - p[c + 1], g2 = p[b + 2] - p[c + 2];
          let nx = e1 * g2 - e2 * g1, ny = e2 * g0 - e0 * g2, nz = e0 * g1 - e1 * g0; const l = Math.hypot(nx, ny, nz) || 1e-9, S = l / 2; nx /= l; ny /= l; nz /= l;
          const s = (i + 0.5) * du, k = 6.2, ph = k * (s - 0.62 * U * t) + px, vt = U * (0.05 + 0.1 * s / W) * (Math.sin(ph) + 0.45 * Math.sin(1.9 * ph + 1.1 * j / NV + 0.7));
          const vx = wx - (p[a] - q[a] + p[d] - q[d]) / (2 * h), vy = wy - (p[a + 1] - q[a + 1] + p[d + 1] - q[d + 1]) / (2 * h), vz = wz + vt - (p[a + 2] - q[a + 2] + p[d + 2] - q[d + 2]) / (2 * h);
          const V = Math.hypot(vx, vy, vz), vn = vx * nx + vy * ny + vz * nz, P = 0.6 * 1.2 * S * V * vn, T = 0.6 * 0.05 * S * V, fx = (P * nx + T * (vx - vn * nx)) / 4, fy = (P * ny + T * (vy - vn * ny)) / 4, fz = (P * nz + T * (vz - vn * nz)) / 4;
          F[a] += fx; F[b] += fx; F[c] += fx; F[d] += fx; F[a + 1] += fy; F[b + 1] += fy; F[c + 1] += fy; F[d + 1] += fy; F[a + 2] += fz; F[b + 2] += fz; F[c + 2] += fz; F[d + 2] += fz; }
        const cap = 14 * h; for (let k = 0; k < n; k++) { if (k % N1 === 0) continue; const i = k * 3, edge = (k % N1 === NU ? 2 : 1) * (k < N1 || k >= n - N1 ? 2 : 1), im = edge / mp; for (let c = 0; c < 3; c++) { const v = Math.max(-cap, Math.min(cap, (p[i + c] - q[i + c]) * 0.999)); q[i + c] = p[i + c]; p[i + c] += v + (F[i + c] * im - (c === 1 ? 9.81 : 0)) * h2; } }
        for (let it = 0; it < 10; it++) for (let z = 0, nk = it & 1 ? nm : nc; z < nk; z++) { const c = it & 1 ? nk - 1 - z : z, a = CA[c], b = CB[c], i = a * 3, j = b * 3, x = p[j] - p[i], y = p[j + 1] - p[i + 1], w = p[j + 2] - p[i + 2], l = Math.sqrt(x * x + y * y + w * w) || 1e-9, wa = a % N1 ? 1 : 0, wb = b % N1 ? 1 : 0; if (!(wa + wb)) continue;
          const s = (l - CL[c]) / l * CK[c] / (wa + wb); if (wa) { p[i] += x * s; p[i + 1] += y * s; p[i + 2] += w * s; } if (wb) { p[j] -= x * s; p[j + 1] -= y * s; p[j + 2] -= w * s; } }
        for (let k = 0; k < n; k++) { const i = k * 3; if (k % N1 === 0) { p[i] = x0; p[i + 1] = FLAG.TOP - (k / N1 | 0) * dv; p[i + 2] = FLAG.PZ; continue; } const x = p[i] - px, z = p[i + 2] - FLAG.PZ, r = Math.hypot(x, z), R = 0.055; if (r < R) { const s = R / (r || 1e-9); p[i] = px + x * s; p[i + 2] = FLAG.PZ + z * s; } }
      };
      const draw = ({ p, pos, nor, G }) => {
        for (let k = 0; k < n * 3; k++) pos[k] = p[k];
        for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { const a = id(Math.max(0, i - 1), j) * 3, b = id(Math.min(NU, i + 1), j) * 3, c = id(i, Math.max(0, j - 1)) * 3, d = id(i, Math.min(NV, j + 1)) * 3, x = p[b] - p[a], y = p[b + 1] - p[a + 1], z = p[b + 2] - p[a + 2], u = p[c] - p[d], v = p[c + 1] - p[d + 1], w = p[c + 2] - p[d + 2], nx = y * w - z * v, ny = z * u - x * w, nz = x * v - y * u, l = Math.hypot(nx, ny, nz) || 1, k = id(i, j) * 3; nor[k] = nx / l; nor[k + 1] = ny / l; nor[k + 2] = nz / l; }
        G.attributes.position.needsUpdate = G.attributes.normal.needsUpdate = true; };
      FLAG.run = (dt) => { FLAG.acc = Math.min(FLAG.acc + dt, 6 * FLAG.h); let k = 0; while (FLAG.acc >= FLAG.h) { FLAG.acc -= FLAG.h; FLAG.t += FLAG.h; for (const L of FLAG.list) step(L, FLAG.t); k++; } if (k) FLAG.list.forEach(draw); return k; };
      for (const L of FLAG.list) draw(L); let last = performance.now(); const eye = new THREE.Vector3(), off = () => { TOWER.yard.localToWorld(eye.set(-2.5, FLAG.TOP - 0.6, FLAG.PZ)).project(camera); const m = 1 + 12 * camera.zoom / (camera.right - camera.left); return Math.abs(eye.x) > m || Math.abs(eye.y) > m * 1.6; };
      AP.view.push(() => { const t = performance.now(), dt = Math.min(0.05, (t - last) / 1000); last = t; if (!TOWER.g.visible || camera.zoom < FLAG.Z || CV.on || FLT.set !== 'gate' || off()) return; FLAG.run(dt); });
      window.__flag = FLAG;
    })();
