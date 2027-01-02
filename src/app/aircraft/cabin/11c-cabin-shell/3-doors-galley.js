        const door = (x, s, y0) => {
          const f = ([a, b, c]) => { const y = y0 + 0.99 + b; return [x + a, y, s * (hw(x + a, y) - INS - 0.03) + s * c]; };
          K.add('seam', rb(1.2, 2.04, 0.05, 0.02, [3, 14, 1], f, 2)); K.add('wall', rb(1.12, 1.96, 0.09, 0.035, [3, 14, 1], f, 2));
          const g = (dx, y, off) => [x + dx, y0 + y, s * (hw(x + dx, y0 + y) - INS - 0.03 - off)];
          K.add('plaL', rb(0.96, 0.52, 0.2, 0.07, [4, 4, 2], ([a, b, c]) => { const y = y0 + 0.42 + b; return [x + a, y, s * (hw(x + a, y) - INS - 0.13) + s * c * (1 - 0.35 * Math.max(0, b / 0.26))]; }));
          { const q = g(0, 1.12, 0.05); K.add('plaG', rb(0.3, 0.4, 0.03, 0.014, [2, 2, 1], null, 2), ...q, s * -0.05); K.add('sky', rb(0.22, 0.31, 0.034, 0.016, [2, 2, 1], null, 2), q[0], q[1], q[2] - s * 0.002, s * -0.05); }
          K.add('metal', tube([g(-0.3, 1.5, 0.06), g(-0.28, 1.5, 0.12), g(0.1, 1.52, 0.13), g(0.26, 1.5, 0.1)], 0.016, 14, 8)); K.add('plaG', cyl(0.05, 0.05, 0.05, 18), ...g(-0.3, 1.5, 0.06), Math.PI / 2);
          K.add('metal', tube([g(0.5, 0.75, 0.05), g(0.5, 0.78, 0.1), g(0.5, 1.3, 0.1), g(0.5, 1.33, 0.05)], 0.014, 14, 8));
          for (const ry of [Math.PI / 2, -Math.PI / 2]) K.add('sign', signG(0.3, 0.13, 0), x + 0.02 * Math.sign(ry), y0 + 2.2, s * (hw(x, y0 + 2.2) - 0.36), 0, ry); K.add('plaL', rb(0.03, 0.17, 0.34, 0.01, [1, 1, 1], null, 2), x, y0 + 2.2, s * (hw(x, y0 + 2.2) - 0.36));
        };
        for (const x of DOORS) for (const s of [-1, 1]) door(x, s, MD);
        for (const s of [-1, 1]) K.add('plaL', rb(0.02, 0.02, 0.02, 0.005, [1, 1, 1], null, 1), 20.8, UD + 0.1, s);

        const galley = (x, z, w, y0, d = 0.8, H = 2.32) => {
          w = Math.min(w, 2 * (Math.min(hw(x, y0 + 0.2), hw(x, y0 + 2)) - 0.2 - Math.abs(z))); blocks.push([x, z, d, w, y0 > 2]);
          K.add('plaL', rb(d - 0.1, 1.06, w, 0.015, [1, 1, 1], null, 2), x, y0 + 0.53, z); K.add('plaL', rb(d - 0.1, H - 1.5, w, 0.015, [1, 1, 1], null, 2), x, y0 + 1.5 + (H - 1.5) / 2, z); K.add('plaL', rb(0.08, H, w, 0.01, [1, 1, 1], null, 1), x, y0 + H / 2, z);
          for (const s of [-1, 1]) K.add('plaL', rb(d, H, 0.03, 0.01, [1, 1, 1], null, 2), x, y0 + H / 2, z + s * (w / 2 - 0.015));
          K.add('brush', rb(d, 0.03, w - 0.04, 0.01, [1, 1, 1], null, 2), x, y0 + 1.07, z);
          const n = Math.max(1, Math.floor((w - 0.06) / 0.31)), c = (w - 0.06) / n;
          for (const q of [-1, 1]) for (let i = 0; i < n; i++) {
            const zz = z - (w - 0.06) / 2 + (i + 0.5) * c, X = x + q * (d / 2 - 0.045);
            K.add('brush', rb(0.03, 0.96, c - 0.025, 0.01, [1, 2, 1], null, 2), X, y0 + 0.56, zz); K.add('plaD', rb(0.012, 0.05, c * 0.6, 0.005, [1, 1, 1], null, 1), X + q * 0.018, y0 + 0.93, zz); K.add('metal', rb(0.014, 0.07, 0.03, 0.005, [1, 1, 1], null, 1), X + q * 0.02, y0 + 0.72, zz + c * 0.32); K.add('plaG', rb(0.01, 0.16, c * 0.55, 0.004, [1, 1, 1], null, 1), X + q * 0.016, y0 + 0.42, zz);
            const oven = i % 3 !== 1; K.add(oven ? 'black' : 'brush', rb(0.025, 0.36, c - 0.03, 0.01, [1, 2, 1], null, 2), X, y0 + 1.72, zz); if (oven) { K.add('metal', rb(0.02, 0.02, c * 0.7, 0.007, [1, 1, 1], null, 1), X + q * 0.024, y0 + 1.57, zz); K.add('ledB', rb(0.006, 0.016, 0.06, 0.002, [1, 1, 1], null, 1), X + q * 0.014, y0 + 1.86, zz); } else K.add('plaD', rb(0.01, 0.03, 0.07, 0.004, [1, 1, 1], null, 1), X + q * 0.016, y0 + 1.58, zz);
            K.add('plaW', rb(0.02, H - 1.98, c - 0.03, 0.008, [1, 1, 1], null, 1), X, y0 + 1.94 + (H - 1.98) / 2, zz); K.add('plaD', rb(0.01, 0.022, 0.06, 0.004, [1, 1, 1], null, 1), X + q * 0.013, y0 + 1.97, zz);
            if (i % 2 === 0) { K.add('plaD', rb(0.2, 0.3, c * 0.72, 0.02, [1, 1, 1], null, 2), x + q * 0.2, y0 + 1.24, zz); K.add('metal', cyl(0.05, 0.062, 0.15, 18), x + q * 0.31, y0 + 1.16, zz); K.add('ledB', rb(0.004, 0.012, 0.04, 0.0015, [1, 1, 1], null, 1), x + q * 0.302, y0 + 1.35, zz); }
          }
          for (const q of [-1, 1]) K.add('led', rb(0.02, 0.012, w - 0.1, 0.004, [1, 1, 1], null, 1), x + q * (d / 2 - 0.1), y0 + 1.492, z);
        };
