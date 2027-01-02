        const lav = (x, z, dir, y0 = MD, H = 2.32) => {
          const m = Math.min(hw(x - 0.5, y0 + 0.1), hw(x + 0.5, y0 + 0.1), hw(x, y0 + 2)) - 0.13 - 0.475; z = Math.sign(z) * Math.min(Math.abs(z), m); blocks.push([x, z, 1, 0.95, y0 > 2]);
          K.add('plaW', rb(1.0, H, 0.95, 0.05, [2, 3, 2], null, 3), x, y0 + H / 2, z);
          const s = dir === 'z' ? -Math.sign(z) : dir === 'x+' ? 1 : -1, at = (u, y, o) => dir === 'z' ? [x + u, y0 + y, z + s * (0.475 + o)] : [x + s * (0.5 + o), y0 + y, z + u], R = (w, h, t, r) => dir === 'z' ? rb(w, h, t, r, [1, 2, 1], null, 2) : rb(t, h, w, r, [1, 2, 1], null, 2);
          K.add('seam', R(0.66, 1.93, 0.006, 0.002), ...at(0, 0.98, 0.001)); for (const u of [-0.16, 0.16]) K.add('plaL', R(0.312, 1.88, 0.02, 0.008), ...at(u, 0.98, 0.006)); K.add('metal', R(0.1, 0.035, 0.03, 0.01), ...at(0.2, 1.0, 0.025)); K.add('black', R(0.1, 0.1, 0.012, 0.004), ...at(0.2, 1.12, 0.018)); K.add('ledB', R(0.05, 0.012, 0.004, 0.0015), ...at(0.2, 1.14, 0.026)); K.add('sign', signG(0.17, 0.09, 1), ...at(0, 2.06, 0.012), 0, dir === 'z' ? (s > 0 ? 0 : Math.PI) : s * Math.PI / 2);
        };
        galley(26.0, 0, 1.8, MD); lav(26.0, -2.0, 'x-'); lav(26.0, 2.0, 'x-'); galley(12.55, 1.2, 1.5, MD); lav(12.55, -0.6, 'x+'); lav(7.35, -0.52, 'x-'); lav(7.35, 0.52, 'x-');
        galley(-10.0, 0, 1.75, MD); lav(-9.7, -2.1, 'z'); lav(-9.7, 2.1, 'z');
        for (const x of [-17.7, -18.9, -20.1]) for (const s of [-1, 1]) lav(x, s * 1.9, 'z'); galley(-24.6, 0, 2.6, MD); galley(-21.6, 0, 1.0, MD);
        { const y0 = UD, x = 26.92; lav(x - 0.02, -0.98, 'z', UD, 1.86); galley(x, 0.98, 0.8, UD, 0.72, 1.86); }

        const bulk = (x, zs, y0, H, ai, face) => {
          for (const [z, w] of zs) { K.add('wood', rb(0.045, 1.05, w, 0.015, [1, 2, 3], null, 2), x, y0 + 0.53, z); K.add('plaW', rb(0.045, H - 1.07, w, 0.015, [1, 2, 3], null, 2), x, y0 + 1.07 + (H - 1.07) / 2, z); K.add('brass', rb(0.05, 0.012, w, 0.004, [1, 1, 1], null, 1), x, y0 + 1.062, z); blocks.push([x, z, 0.1, w, y0 > 2]); }
          if (face) { K.add('plaD', rb(0.03, 0.46, 0.8, 0.012, [1, 1, 1], null, 2), x + face * 0.035, y0 + 1.42, 0); const g = new THREE.PlaneGeometry(0.75, 0.42); g.rotateY(face * Math.PI / 2); K.add('ife', g, x + face * 0.0515, y0 + 1.42, 0); }
          for (const a of ai) { K.add('metal', cyl(0.012, 0.012, 0.8, 8), x + 0.05, y0 + H - 0.24, a, Math.PI / 2); for (const s of [-1, 1]) K.add('curt', bg(...(() => { const G = [], U = [], Q = [], n = 40; for (let j = 0; j <= 6; j++) for (let i = 0; i <= n; i++) { const t = i / n, v = j / 6, pin = 1 - 0.35 * Math.sin(Math.PI * Math.min(1, v * 1.25)) * 0.8; G.push(0.05 + 0.028 * Math.sin(t * 34) * (0.6 + 0.4 * v), 0.04 + (H - 0.3) * (1 - v), s * (0.3 - t * 0.17 * pin)); U.push(t * 3, v * 9); if (i && j) { const q = j * (n + 1) + i; Q.push(q - n - 2, q - 1, q, q - n - 2, q, q - n - 1); } } return [G, null, U, Q]; })()), x, y0, a); }
        };
        bulk(16.0, [[0, 1.2], [2.25, 1.55], [-2.25, 1.55]], MD, 2.3, [-0.94, 0.94], 1); bulk(12.08, [[-2.36, 1.3], [2.36, 1.3]], MD, 2.3, [-1.25, 1.25], 0); bulk(-8.95, [[0, 1.7]], MD, 2.3, [-1.16, 1.16], 1); bulk(27.02, [[0, 1.5]], MD, 2.3, [-1.12, 1.12], 1);

        for (const z of [-1.28, -0.43, 0.43, 1.28]) { K.add('wood', rb(0.06, 1.95, 0.846, 0.006, [1, 4, 2], null, 2), 31.0, MD + 1.0, z); K.add('brass', rb(0.02, 0.3, 0.018, 0.006, [1, 1, 1], null, 2), 30.95, MD + 1.05, z + (z % 1 < 0 ? 0.34 : -0.34) * (Math.abs(z) > 1 ? 1 : -1)); } K.add('brass', rb(0.07, 0.014, 3.44, 0.005, [1, 1, 1], null, 1), 31.0, MD + 1.985, 0); K.add('plaW', rb(0.05, 0.42, 3.4, 0.02, [1, 1, 3], null, 2), 31.02, MD + 2.2, 0); K.add('cove', rb(0.01, 0.012, 3.3, 0.004, [1, 1, 1], null, 1), 30.96, MD + 2.02, 0);

        { const st = (t) => [15.9 - 2.35 * t, -1.5 + 0.28 * Math.sin(Math.PI * t)], n = 15, rl = [], rr = [];
          for (let i = 0; i < n; i++) { const t = i / (n - 1), [x, z] = st(t), y = MD + (i + 1) * (UD - MD) / n, a = 0.32 * (t - 0.5); K.add('plaL', rb(0.3, 0.17, 0.98, 0.012, [1, 1, 1], null, 2), x, y - 0.095, z, 0, a); K.add('carpet', rb(0.3, 0.012, 0.95, 0.005, [1, 1, 2], null, 1), x, y - 0.004, z, 0, a); K.add('led', rb(0.008, 0.01, 0.9, 0.003, [1, 1, 1], null, 1), x + 0.152, y - 0.02, z, 0, a); rl.push([x, y + 0.9, z - 0.46]); rr.push([x, y + 0.9, z + 0.47]); if (i % 2 === 0) K.add('metal', cyl(0.011, 0.011, 0.9, 10), x, y + 0.45, z + 0.47); }
          K.add('metal', tube(rr, 0.02, 60, 10)); K.add('metal', tube(rl, 0.02, 60, 10)); K.add('metal', tube(rr.map(p => [p[0], p[1] - 0.42, p[2]]), 0.008, 60, 8));
          for (const z of [-0.84]) { K.add('metal', tube([[13.8, UD + 0.95, z], [16.1, UD + 0.95, z], [16.12, UD + 0.95, z - 0.03], [16.12, UD + 0.95, -1.95]], 0.02, 40, 10)); for (let x = 13.8; x < 16.2; x += 0.29) K.add('metal', cyl(0.009, 0.009, 0.95, 8), x, UD + 0.475, z); for (let q = -1.95; q < -0.9; q += 0.26) K.add('metal', cyl(0.009, 0.009, 0.95, 8), 16.12, UD + 0.475, q); } }

        { const [a, b, c, d] = STAIR, h = UD + 0.02 - 2.86, y = 2.86 + h / 2; for (const z of [c + 0.02, d]) K.add('plaW', rb(b - a + 0.06, h, 0.03, 0.01, [2, 1, 1], null, 1), (a + b) / 2, y, z); for (const x of [a, b]) K.add('plaW', rb(0.03, h, d - c, 0.01, [1, 1, 2], null, 1), x, y, (c + d) / 2); K.add('cove', rb(b - a - 0.1, 0.012, 0.012, 0.004, [1, 1, 1], null, 1), (a + b) / 2, 3.12, d - 0.03); }

        for (const r of CAB.rows) for (const a of r.ai) for (const s of [-1, 1]) K.add('plaL', rb(0.8, 0.004, 0.022, 0.0015, [1, 1, 1], null, 1), r.z, r.y + 0.003, a + s * (r.k === 'e' || r.k === 'w' ? 0.2 : 0.24));

        for (const d of [0, 1]) { const key = 'floor' + d; mk(key, { roughness: 1, normalMap: mat('carpet').normalMap, ns: 1, envMapIntensity: 0.25 }); const m = mat(key), ao = tex(floorAO(d), 0, false); m.colorNode = T.texture(mat('carpet').map, T.uv()).mul(T.vec4(T.vec3(T.texture(ao, T.vec2(T.positionLocal.x.add(27).div(60), T.float(1).sub(T.positionLocal.z.add(3.4).div(6.8)))).r), 1)); K.add(key, d ? floorG(13.0, 27.35, UD, true) : floorG(-26, 32.4, MD)); }

        { const cap = (x, y0, y1, face) => { const G = [], U = [], Q = [], n = 14; for (let j = 0; j <= n; j++) { const y = y0 + (y1 - y0) * j / n, h = Math.max(0.02, hw(x, y) - 0.05); G.push(x, y, -h, x, y, h); U.push(-h, y, h, y); if (j) { const a = 2 * j - 2; Q.push(a, a + 1, a + 3, a, a + 3, a + 2); } } K.add('wall', bg(G, null, U, Q)); }; cap(-25.4, MD, 3.2); cap(31.6, MD, 3.2); cap(13.05, UD, 5.55); cap(27.33, UD, 5.4); }
        CAB.shell.add(K.build()); CAB.shell.traverse(o => { o.userData.noFade = o.userData.noFlex = true; });
        const P0 = CAB.shell.children[0]; CAB.paneM = P0.children.filter(m => m.name === 'pane'); CAB.paneM.forEach(m => { m.renderOrder = 20; });
      }
