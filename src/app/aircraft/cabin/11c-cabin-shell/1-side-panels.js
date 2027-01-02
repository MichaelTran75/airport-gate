      {
        const { rb, bg, tube, cyl, Kit, mk, mat, tex, cv, skinHW, T, rnd } = CAB, MD = CAB.MD, UD = CAB.UD, K = Kit();
        CAB.shell = new THREE.Group(); CAB.shell.visible = false; CAB.root.add(CAB.shell);
        const hwC = new Map(), hw = (x, y) => { const k = Math.round(x * 50) * 1000 + Math.round(y * 100); let v = hwC.get(k); if (v === undefined) hwC.set(k, v = skinHW(x, y)); return v; };
        const DOORS = [26.5, 13.2, 1.44, -10.15, -24.5], STAIR = [13.75, 16.1, -2.25, -0.85];
        const inStair = (x, z) => x > STAIR[0] && x < STAIR[1] && z > STAIR[2] && z < STAIR[3];
        const vgrad = (c) => cv(4, 256, (g, w, h) => { const a = g.createLinearGradient(0, h, 0, 0); c.forEach(([t, v]) => a.addColorStop(t, v)); g.fillStyle = a; g.fillRect(0, 0, w, h); });

        const deckAO = (lo, r) => { const y = T.positionLocal.y, d = T.select(y.lessThan(3.3), y.sub(MD), y.sub(UD)); return T.mix(T.float(lo), T.float(1), T.smoothstep(0, r, d)); };
        const wallM = (key, col, rough) => { mk(key, { color: col, roughness: rough, normalMap: CAB.mat('plaW').normalMap, ns: 0.12, side: THREE.DoubleSide }); const m = mat(key); m.colorNode = T.vec4(T.uniform(m.color).mul(deckAO(0.5, 0.55)), 1); return m; };
        wallM('wall', 0xeee8dc, 0.6); wallM('dado', 0x9aa0a6, 0.7);

        mk('ceil', { color: 0xf1ece2, roughness: 0.7, side: THREE.DoubleSide, emissive: 0xffe9cc, emissiveIntensity: 0.8, emissiveMap: (() => { const t = tex(vgrad([[0, '#fff'], [0.16, '#b4b4b4'], [0.5, '#7c7c7c'], [1, '#6c6c6c']])); t.wrapT = THREE.ClampToEdgeWrapping; return t; })() });
        mk('cove', { basic: true, color: 0xfff0d8, side: THREE.DoubleSide }); mk('pane', { phys: true, color: 0xffffff, transparent: true, opacity: 0.1, roughness: 0.04, depthWrite: false, side: THREE.DoubleSide });
        mk('sky', { basic: true, color: 0xcfe0ee }); mk('seam', { color: 0x4a4c50, roughness: 0.8, side: THREE.DoubleSide }); mk('curt', { map: mat('fabJ').map, normalMap: mat('fabJ').normalMap, roughness: 1, side: THREE.DoubleSide, envMapIntensity: 0.3 });
        const signC = cv(512, 128, (g) => { g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#c8201c'; g.font = '700 84px Helvetica, Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('EXIT', 128, 68); g.fillStyle = '#1c2a3a'; g.fillRect(256, 0, 256, 128); g.fillStyle = '#7fe08a'; g.font = '700 60px Helvetica, Arial'; g.fillText('WC', 384, 66); });
        mk('sign', { basic: true, map: tex(signC) });
        const signG = (w, h, half) => { const g = new THREE.PlaneGeometry(w, h), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setX(i, (u.getX(i) + half) / 2); return g; };

        const INS = 0.085, P = (x, y, s, off = 0) => [x, y, s * (hw(x, y) - INS - off)];
        const liner = (o) => {
          const { x0, x1, wins, yw, floorY, top, ceilY } = o, HX = 0.21, y0 = yw - 0.33, y1 = yw + 0.33;
          const xs = new Set([x0, x1]); for (const w of wins) { xs.add(+(w - HX).toFixed(3)); xs.add(+(w + HX).toFixed(3)); }
          let X = [...xs].filter(v => v >= x0 && v <= x1).sort((a, b) => a - b); { const Y = []; X.forEach((v, i) => { if (i) { const p = X[i - 1], n = Math.ceil((v - p) / 0.5); for (let k = 1; k < n; k++) Y.push(p + (v - p) * k / n); } Y.push(v); }); X = Y; }
          const isW = X.map((v, i) => i < X.length - 1 && wins.some(w => Math.abs((v + X[i + 1]) / 2 - w) < 0.02 && Math.abs(X[i + 1] - v - 2 * HX) < 0.01));
          const YS = []; for (let y = floorY; y < y0 - 0.02; y += (y0 - floorY) / 4) YS.push(y); const YB = [y0, y0 + 0.11, yw - 0.1, yw + 0.1, y1 - 0.11, y1]; const YT = []; for (let k = 1; k <= 4; k++) YT.push(y1 + (top - y1) * k / 4);
          const YA = [...YS, ...YB, ...YT], iB0 = YS.length, iB1 = iB0 + YB.length - 1;
          for (const s of [-1, 1]) {
            const pos = [], uv = [], I = [], add = (p) => { pos.push(...p); uv.push(p[0] * 2, p[1] * 2); return pos.length / 3 - 1; };
            const V = X.map(x => YA.map(y => add(P(x, y, s))));
            const quad = (a, b, c, d) => s > 0 ? I.push(a, c, b, a, d, c) : I.push(a, b, c, a, c, d);
            for (let i = 0; i < X.length - 1; i++) for (let j = 0; j < YA.length - 1; j++) { if (isW[i] && j >= iB0 && j < iB1) continue; quad(V[i][j], V[i + 1][j], V[i + 1][j + 1], V[i][j + 1]); }
            const pane = [], paneI = [], shade = Kit;
            for (let i = 0; i < X.length - 1; i++) if (isW[i]) {
              const cx = (X[i] + X[i + 1]) / 2, N = 56;
              const rr = (a, hx, hy, r) => { const c = Math.cos(a), q = Math.sin(a), n = 4.2, t = 1 / Math.pow(Math.pow(Math.abs(c) / hx, n) + Math.pow(Math.abs(q) / hy, n), 1 / n); return [cx + c * t, yw + q * t]; };

              const out = []; for (let j = iB0; j <= iB1; j++) { out.push(V[i][j], V[i + 1][j]); }
              const oa = out.map(k => ({ k, a: Math.atan2((pos[3 * k + 1] - yw), (pos[3 * k] - cx)) })).sort((p, q) => p.a - q.a);
              const rings = [[0.168, 0.232, 0], [0.157, 0.221, -0.006], [0.148, 0.212, 0.004], [0.136, 0.198, 0.03], [0.126, 0.184, 0.068]].map(([hx, hy, d]) => Array.from({ length: N }, (_, n) => { const a = -Math.PI + (n + 0.5) / N * 2 * Math.PI, [x, y] = rr(a, hx, hy); return { k: add(P(x, y, s, -d)), a }; }));
              const tri = (a, b, c) => s > 0 ? I.push(a, c, b) : I.push(a, b, c);
              { let p = 0, q = 0; const A = oa, B = rings[0], nA = A.length, nB = B.length, aa = (l, n, m) => l[n % m].a + (n >= m ? 2 * Math.PI : 0); while (p < nA || q < nB) { if (q >= nB || (p < nA && aa(A, p + 1, nA) < aa(B, q + 1, nB))) { tri(A[p % nA].k, A[(p + 1) % nA].k, B[q % nB].k); p++; } else { tri(A[p % nA].k, B[(q + 1) % nB].k, B[q % nB].k); q++; } } }
              for (let r = 0; r < rings.length - 1; r++) for (let n = 0; n < N; n++) { const a = rings[r][n].k, b = rings[r][(n + 1) % N].k, c = rings[r + 1][(n + 1) % N].k, d = rings[r + 1][n].k; tri(a, b, c); tri(a, c, d); }

              const f = [0, 0, 0.12, 0, 0.3, 0, 0.55, 0, 0][Math.floor(rnd() * 9)], b0 = pane.length / 3; for (let n = 0; n < N; n++) { const [x, y] = rr(n / N * 2 * Math.PI, 0.128, 0.186); pane.push(...P(x, y, s, -0.06)); } for (let n = 1; n < N - 1; n++) paneI.push(b0, b0 + n, b0 + n + 1);
              const yb = yw + 0.19 - 0.375 * Math.max(0.045, f); { const G = []; const Ix = []; for (let j = 0; j <= 4; j++) for (const x of [cx - 0.139, cx + 0.139]) G.push(...P(x, yb + (yw + 0.2 - yb) * j / 4, s, -0.042)); for (let j = 0; j < 4; j++) Ix.push(2 * j, 2 * j + 1, 2 * j + 3, 2 * j, 2 * j + 3, 2 * j + 2); K.add('wall', bg(G, null, G.filter((_, q) => q % 3 < 2), Ix)); }
              { const q = P(cx, yb + 0.012, s, -0.036); K.add('plaL', rb(0.2, 0.016, 0.012, 0.005, [2, 1, 1], null, 2), ...q); }
            }
            K.add('wall', bg(pos, null, uv, I)); if (pane.length) K.add('pane', bg(pane, null, pane.filter((_, q) => q % 3 < 2), paneI));

            const strip = (key, x, xw, ya, yb, off) => { const G = [], U = [], Q = [], n = 10; for (let j = 0; j <= n; j++) for (const e of [-xw / 2, xw / 2]) { const p = P(x + e, ya + (yb - ya) * j / n, s, off); G.push(...p); U.push(p[0], p[1]); } for (let j = 0; j < n; j++) Q.push(2 * j, 2 * j + 1, 2 * j + 3, 2 * j, 2 * j + 3, 2 * j + 2); K.add(key, bg(G, null, U, Q)); };
            for (let i = 1; i < X.length - 1; i++) if (isW[i] && Math.round((X[i] - x0) / 0.5) % 2 === 0) strip('seam', X[i] - 0.04, 0.006, floorY + 0.2, top, 0.002);
            { const G = [], U = [], Q = []; X.forEach((x, i) => { for (const [y, of] of [[floorY + 0.005, 0.02], [floorY + 0.17, 0.016], [floorY + 0.185, 0.0]]) { const p = P(x, y, s, of); G.push(...p); U.push(x, y); } if (i) for (let j = 0; j < 2; j++) { const a = (i - 1) * 3 + j; Q.push(a, a + 3, a + 4, a, a + 4, a + 1); } }); K.add('dado', bg(G, null, U, Q)); }
          }

          { const G = [], U = [], Q = [], n = 24; const C = []; for (let x = x0; x < x1 - 0.01; x += 0.5) C.push(x); C.push(x1); const cy = typeof ceilY === 'function' ? ceilY : () => ceilY;
            C.forEach((x, i) => { const h = hw(x, top) - INS; for (let j = 0; j <= n; j++) { const a = Math.PI * j / n, z = -Math.cos(a) * h, y = top + (cy(x) - top) * Math.pow(Math.sin(a), 0.72); G.push(x, y, z); const v = 1 - Math.abs(z) / h; U.push(x * 0.2, v); if (i && j) { const q = i * (n + 1) + j, xm = (x + C[i - 1]) / 2, zm = (z + G[3 * (q - 1) + 2]) / 2; if (o.hole && inStair(xm, zm)) continue; Q.push(q - n - 2, q - 1, q, q - n - 2, q, q - n - 1); } } }); K.add('ceil', bg(G, null, U, Q)); }
        };
        const near = (z, l, d) => l.some(v => Math.abs(z - v) < d);
        const W1 = []; for (const [a, b] of [[-23.2, -10.9], [-9.2, 0.4], [3.58, 3.58], [5.6, 5.6], [6.6, 11.2], [14.7, 25.4], [27.85, 31.9]]) for (let z = a; z <= b + 1e-6; z += 0.5) if (!near(z, DOORS, 0.85)) W1.push(z);
        const W2 = [10.15, 10.64].filter(() => false); for (let z = 12.64; z <= 19.8; z += 0.508) if (z > 13.3) W2.push(z); for (let z = 21.78; z <= 25.85; z += 0.505) W2.push(z);
        liner({ x0: -25.9, x1: 32.4, wins: W1, yw: 1.72, floorY: MD, top: 2.86, ceilY: 3.17, hole: true });
        liner({ x0: 13.0, x1: 27.33, wins: W2, yw: 4.32, floorY: UD, top: 5.0, ceilY: (x) => 5.52 - 0.09 * Math.max(0, x - 25) });
