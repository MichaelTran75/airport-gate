        const biz = (s) => {
          const K = Kit(), W = 0.66;
          K.add('fabJ', rb(0.56, 0.15, 0.52, 0.055, [8, 2, 8], ([x, y, z]) => [x, y + (y > 0 ? 0.016 * Math.cos(z * 4) : 0), z]), 0.02, 0.42, 0);
          const bk = (hh, th, y0, key, wd) => K.add(key, rb(th, hh, wd, 0.045, [2, 10, 10], ([x, y, z]) => { const v = (y + hh / 2) / hh, X = x + 0.05 * Math.abs(2 * z / wd) ** 3 + (x > 0 ? 0.03 * Math.sin(Math.PI * v) - 0.007 * gs(((v * 4) % 1 - 0.5) / 0.08) : 0), yy = y + hh / 2; return [X * 0.975 - yy * 0.22, X * 0.22 + yy * 0.975, z]; }), -0.24, y0, 0);
          bk(0.6, 0.11, 0.48, 'fabJ', 0.52);
          K.add('leaC', rb(0.1, 0.19, 0.4, 0.045, [2, 3, 8], ([x, y, z]) => [x + 0.09 * Math.abs(z / 0.2) ** 2.4, y, z]), -0.36, 1.13, 0, 0, 0, 0.2);

          { const P = [], U = [], I = [], nu = 36, nv = 8; for (const o of [0, 1]) for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const t = i / nu * 2 - 1, a = Math.max(-1, Math.min(1, t * 2.1)) * Math.PI / 2, ex = Math.max(0, Math.abs(t) - 0.476) / 0.524, R = 0.325 - o * 0.022, x = -0.32 - Math.cos(a) * (0.2 - o * 0.02) + ex * 0.86, z = Math.sin(a) * R, top = 1.24 - 0.5 * ex ** 1.6 - 0.02; const v = j / nv; P.push(x, 0.08 + (top - 0.08) * v, z); U.push(i * 0.1, v * 2); } const W1 = nu + 1, S = (nv + 1) * W1; for (const o of [0, 1]) for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const q = o * S + j * W1 + i; o ? I.push(q, q + W1 + 1, q + 1, q, q + W1, q + W1 + 1) : I.push(q, q + 1, q + W1 + 1, q, q + W1 + 1, q + W1); } for (let i = 0; i < nu; i++) { const q = nv * W1 + i; I.push(q, q + 1, q + S + 1, q, q + S + 1, q + S); } K.add('plaW', bg(P, null, U, I)); }
          K.add('wood', rb(0.5, 0.025, 0.13, 0.01, [2, 1, 1], null, 2), 0.1, 0.7, -s * 0.255); K.add('plaL', rb(0.48, 0.34, 0.11, 0.02, [2, 2, 1], null, 2), 0.1, 0.52, -s * 0.255);
          K.add('leaD', rb(0.42, 0.045, 0.06, 0.02, [3, 1, 1]), 0.02, 0.665, s * 0.29); K.add('plaL', rb(0.4, 0.26, 0.045, 0.02, [2, 2, 1], null, 2), 0.02, 0.52, s * 0.29);
          K.add('fabJ', rb(0.3, 0.13, 0.42, 0.045, [3, 2, 4]), 0.66, 0.4, 0); K.add('plaL', rb(0.34, 0.3, 0.5, 0.03, [2, 2, 2], null, 2), 0.67, 0.18, 0);
          K.add('plaD', rb(0.03, 0.27, 0.44, 0.012, [1, 2, 2], null, 2), -0.545, 0.93, 0); K.add('ife', screen(0.4, 0.235), -0.5615, 0.93, 0);
          K.add('metal', tube([[-0.34, 0.98, -s * 0.27], [-0.3, 1.1, -s * 0.25], [-0.22, 1.13, -s * 0.2]], 0.006, 10, 6)); K.add('lampW', LO ? null : new THREE.SphereGeometry(0.014, 10, 8), -0.21, 1.125, -s * 0.19);
          K.add('pillow', rb(0.12, 0.3, 0.4, 0.055, [3, 6, 6], ([x, y, z]) => { const k = 1 - 0.35 * Math.max((y / 0.15) ** 4, (z / 0.2) ** 4); return [x * k, y, z]; }), -0.13, 0.66, 0, 0, 0, 0.32);
          K.add('blanket', rb(0.26, 0.06, 0.34, 0.026, [4, 2, 5], ([x, y, z]) => [x, y + 0.006 * Math.sin(x * 40) + 0.004 * Math.sin(z * 31), z]), 0.67, 0.495, 0);
          K.add('metal', rb(0.05, 0.016, 0.06, 0.006, [1, 1, 1], null, 2), 0.02, 0.515, 0.05); K.add('brush', rb(0.9, 0.03, 0.5, 0.01, [1, 1, 1], null, 1), 0.05, 0.02, 0);
          return K;
        };
