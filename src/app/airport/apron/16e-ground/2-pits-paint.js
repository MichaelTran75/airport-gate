      const RED = 0xb5795f, rd = [refuelVehicle.position.x - PPOS.x, refuelVehicle.position.z - PPOS.z], rfA = rd[0] * PDIR.x + rd[1] * PDIR.z, rfB = rd[0] * PPERP.x + rd[1] * PPERP.z;
      const PITS = [-1, 1].flatMap(s => [-3.4, 3.6].map(d => [rfA + d, s * (Math.abs(rfB) + 1.9), s]));
      for (const [a, b] of PITS) {
        const [x, z] = xz(a, b), q = quadAt(x, z, 0.8, 0.8, PROT); B.poly(q, H - 0.0035, 0xe6e1d2); LP(q, YL, 'f', true);
        B.disc(x, z, 0.23, H, 0xa9a497, 28); B.disc(x, z, 0.19, H + 0.0035, 0xcbc5b6, 28); circ(x, z, 0.23, YL + 0.002, 'f', 28); circ(x, z, 0.19, YL + 0.002, 'f', 28); circ(x, z, 0.165, YL + 0.002, 'r', 28);
        seg(xz(a - 0.19, b), xz(a + 0.19, b), YL + 0.002, 'f'); for (const s of [-1, 1]) { LP(quadAt(...xz(a, b + s * 0.1), 0.09, 0.03, PROT), YL + 0.002, 'r', true); B.rect(...xz(a + s * 0.2, b), 0.05, 0.07, PROT, H + 0.007, 0x7d7a70); }
        for (let i = 0; i < 8; i++) { const t = i / 8 * T2 + 0.4; B.disc(x + 0.21 * Math.cos(t), z + 0.21 * Math.sin(t), 0.008, H + 0.007, 0x5b4a36, 6); }
        B.ring(x, z, 0.5, 0.545, YP, RED, 40);
      }

      for (const [a, b, w, d] of [[17.6, -3.1, 0.72, 0.5], [18.9, -3.1, 0.9, 0.62]]) {
        const [x, z] = xz(a, b), q = quadAt(x, z, w + 0.16, d + 0.16, PROT), q1 = quadAt(x, z, w, d, PROT); B.poly(q, H - 0.0035, 0xe6e1d2); B.poly(q1, H, 0xcbc5b6); LP(q, YL, 'f', true); LP(q1, YL, 'f', true); seg(xz(a, b - d / 2), xz(a, b + d / 2), YL, 'f');
        for (const s of [-1, 1]) { B.rect(...xz(a + s * (w / 2 - 0.08), b), 0.03, 0.12, PROT, H + 0.0035, 0x5b4a36); for (let i = -4; i <= 4; i++) for (let j = -2; j <= 2; j++) { const u = a + s * w / 4 + i * 0.03, v = b + j * 0.08, o = (i + j) & 1; seg(xz(u, v), xz(u + (o ? 0.018 : 0), v + (o ? 0 : 0.03)), YL, 'r'); } }
      }
      for (const [a, b] of [[12, -3.6], [12, 3.6], [rfA, rfB - 1.9], [rfA, -rfB + 1.9], [-6, -7.6], [-6, 7.6], [-14.5, 2.6]]) { const [x, z] = xz(a, b); B.disc(x, z, 0.055, H, 0xbdb7a8, 16); B.disc(x, z, 0.022, H + 0.0035, 0xb9713f, 10); B.ring(x, z, 0.1, 0.125, YP, PAINT, 24); circ(x, z, 0.055, YL, 'r', 16); }
      for (const [a, b] of [[13, 2.1], [13, -2.1], [3.5, 6.6], [3.5, -6.6], [-3, 9], [-3, -9], [-10, 4.6], [-10, -4.6], [-20.5, 1.6], [-20.5, -1.6]]) { const [x, z] = xz(a, b); B.disc(x, z, 0.075, H, 0xc3bdae, 18); B.disc(x, z, 0.058, H + 0.0035, 0x9a927f, 18); B.rect(x, z, 0.12, 0.018, PROT + 0.5, H + 0.007, 0xd5d0c2); circ(x, z, 0.075, YL, 'f', 18); }

      const ERL = [
        [20.6, 3.6], [18.4, 5.3], [7.5, 6.4], [-6.2, 19.4], [-13.2, 19.4], [-11, 9.6], [-14, 7.9], [-21.4, 7.9]];
      A.path([...ERL.map(([a, b]) => xz(a, b)).reverse(), ...[[20.6, -3.6], [18.6, -6.2], [16.2, -7], [11.8, -7], ...ERL.slice(2).map(([a, b]) => [a, -b])].map(([a, b]) => xz(a, b))], 0.085, YP, RED);
      const NW = NG_X * 1.1, TX = [];
      [['747-8'], ['A350'], ['777'], ['A330']].forEach(([s], i) => { const a = NW + i * 0.85; B.rect(...xz(a, 1.4), 0.09, 1.5, PROT, YP, PAINT); TX.push([s, ...xz(a, 2.85), 0.5, [-PDIR.x, -PDIR.z]]); });
      { const t = -41, o = -5.4; A.path([[-3.3, -3.5], [3.3, -3.5], [3.3, 3.5], [-3.3, 3.5]].map(([a, b]) => xz(t + a, o + b)), 0.12, YP, PAINT, true); }

      { const cx = 21.6, cz = 9, w = 6.4, d = 2.6; A.path(quadAt(cx, cz, w, d, 0), 0.07, YP, RED, true); for (let s = -d; s < w; s += 0.55) { const a = Math.max(0, s) + 0.05, b = Math.min(w, s + d) - 0.05; if (b - a > 0.15) A.seg([cx - w / 2 + a, cz + d / 2 - (a - s)], [cx - w / 2 + b, cz + d / 2 - (b - s)], 0.045, H + 0.0035, 0xc9a48e); } }
      for (const s of [-0.25, 0.25]) seg(xz(-21, s), xz(21, s), 0.1455, 'r');

      TX.push(['15 km/h', 47.3, 48, 0.9, [0, -1]], ['15 km/h', 52.9, -20, 0.9, [0, 1], 0.1475], ['NO PARKING', 21.6, 10.75, 0.42, [0, -1]], ['400 Hz', ...xz(17.6, -3.8), 0.24, [PPERP.x, PPERP.z]], ['PCA', ...xz(18.9, -3.85), 0.24, [PPERP.x, PPERP.z]], ...PITS.map(([a, b, s]) => ['JET A-1', ...xz(a, b - s * 0.85), 0.3, [-s * PPERP.x, -s * PPERP.z]]));
      {
        const S = 48, cv = document.createElement('canvas'); cv.width = 512; cv.height = 256; const g = cv.getContext('2d'), at = {}; g.font = '800 41px "Arial Narrow", "Helvetica Neue", Arial, sans-serif'; g.fillStyle = '#fff'; g.textBaseline = 'middle'; let cx = 4, cy = 4;
        for (const s of new Set(TX.map(t => t[0]))) { const w = Math.ceil(g.measureText(s).width) + 8; if (cx + w > 508) { cx = 4; cy += S + 6; } g.fillText(s, cx + 4, cy + S * 0.53); at[s] = [cx, cy, w]; cx += w + 6; }
        const P = [], U = [], N = []; for (const [s, x, z, h, up, y = 0.1385] of TX) { const [ax, ay, w] = at[s], hw = h * w / S / 2, l = Math.hypot(...up), u = [up[0] / l, up[1] / l], r = [-u[1], u[0]], V = (a, b) => [x + r[0] * a + u[0] * b, y, z + r[1] * a + u[1] * b], q = [V(-hw, -h / 2), V(hw, -h / 2), V(hw, h / 2), V(-hw, h / 2)], uv = [[ax, ay + S], [ax + w, ay + S], [ax + w, ay], [ax, ay]].map(([a, b]) => [a / 512, 1 - b / 256]); for (const i of [0, 1, 2, 0, 2, 3]) { P.push(...q[i]); U.push(...uv[i]); N.push(0, 1, 0); } }
        const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); const t = new THREE.CanvasTexture(cv); t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace;
        const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ map: t, color: PAINT, transparent: true, depthWrite: false })), w = new THREE.Group(); m.receiveShadow = true; w.name = 'ground-text'; w.add(m); scene.add(w); AP.tiers.push([m, 1.8]);
      }
