        CAB.ife = cv(512, 288, () => { }); CAB.ifeT = tex(CAB.ife, 0, true, 4); CAB.ifeT.userData.keep = true; CAB.ifeT.wrapS = CAB.ifeT.wrapT = THREE.ClampToEdgeWrapping;
        mk('ife', { basic: true, map: CAB.ifeT });

        const screen = (w, h) => { const g = new THREE.PlaneGeometry(w, h); g.rotateY(-Math.PI / 2); return g; };
        CAB.screen = screen;

        const eco = (W, fab, big) => {
          const K = Kit(), w = W - 0.045, tilt = big ? 0.24 : 0.19;
          K.add(fab, rb(0.47, 0.12, w, 0.045, [8, 2, 8], ([x, y, z]) => { const t = (x + 0.235) / 0.47; return [x, y - 0.03 * Math.max(0, t - 0.75) ** 2 * 16 + (y > 0 ? 0.018 * (1 - (2 * z / w) ** 4) * Math.sin(Math.PI * Math.min(1, t * 1.1)) : 0) - 0.02 * (1 - t), z]; }), 0.02, 0.43, 0);

          const back = (th, off, key, hh = 0.62) => K.add(key, rb(th, hh, w * (off ? 0.99 : 0.96), Math.min(0.035, th * 0.45), [2, 12, 10], ([x, y, z]) => {
            const v = (y + hh / 2) / hh, u = 2 * z / w, wing = off ? 0 : 0.028 * Math.abs(u) ** 3, lum = off ? 0 : 0.03 * Math.sin(Math.PI * Math.min(1, v * 1.35)), seam = !off && x > 0 ? -0.006 * gs(((v * 5) % 1 - 0.5) / 0.09) : 0;
            const yy = y + hh / 2, s = Math.sin(tilt), c = Math.cos(tilt), X = x + wing + (x > 0 ? lum + seam : 0) - off, tw = off ? 1 - 0.1 * v ** 3 : 1; return [X * c - yy * s, X * s + yy * c, z * tw]; }), -0.2, 0.47, 0);
          back(0.085, 0, fab); back(0.03, 0.058, 'plaG', 0.7);
          const at = (dx, up) => [-0.2 + dx * Math.cos(tilt) - up * Math.sin(tilt), 0.47 + dx * Math.sin(tilt) + up * Math.cos(tilt)];
          { const [hx, hy] = at(0.03, 0.7); K.add('leaC', rb(0.075, 0.2, w * 0.82, 0.034, [2, 4, 10], ([x, y, z]) => [x + 0.075 * Math.abs(2 * z / w) ** 2.6, y, z]), hx, hy, 0, 0, 0, tilt); }
          { const [ix, iy] = at(-0.083, 0.585); K.add('plaD', rb(0.022, 0.185, 0.31, 0.01, [1, 2, 2], null, 2), ix, iy, 0, 0, 0, tilt); const [sx, sy] = at(-0.0955, 0.588); K.add('ife', screen(0.275, 0.155), sx, sy, 0, 0, 0, tilt); const [ux, uy] = at(-0.092, 0.475); K.add('black', rb(0.008, 0.014, 0.05, 0.003, [1, 1, 1], null, 1), ux, uy, 0.09, 0, 0, tilt); }
          { const [tx, ty] = at(-0.088, 0.33); K.add('plaL', rb(0.02, 0.225, 0.41, 0.009, [1, 2, 3], null, 2), tx, ty, 0, 0, 0, tilt); const [lx, ly] = at(-0.103, 0.455); K.add('plaD', rb(0.014, 0.018, 0.075, 0.006, [1, 1, 1], null, 2), lx, ly, 0, 0, 0, tilt); }
          { const [px0, py0] = at(-0.092, 0.115); K.add('leaD', rb(0.03, 0.17, 0.36, 0.013, [1, 3, 6], ([x, y, z]) => [x - 0.018 * Math.max(0, y / 0.085) * (1 - (z / 0.18) ** 2), y, z]), px0, py0, 0, 0, 0, tilt); K.add('pillow', rb(0.004, 0.13, 0.2, 0.0018, [1, 1, 1], null, 1), px0 + 0.002, py0 + 0.075, 0.02, 0, 0, tilt); }
          for (const s of [-1, 1]) {
            K.add('leaD', rb(0.36, 0.032, 0.045, 0.014, [4, 1, 1], ([x, y, z]) => [x, y + 0.008 * Math.sin((x + 0.18) / 0.36 * Math.PI), z]), -0.02, 0.665, s * W / 2);
            K.add('plaG', rb(0.3, 0.05, 0.03, 0.012, [3, 1, 1], null, 2), -0.03, 0.63, s * W / 2); K.add('plaG', rb(0.07, 0.24, 0.028, 0.012, [1, 3, 1], null, 2), -0.16, 0.52, s * W / 2);
            K.add('black', rb(0.05, 0.003, 0.022, 0.0012, [1, 1, 1], null, 1), 0.1, 0.682, s * W / 2);
          }
          for (const x of [-0.16, 0.16]) K.add('metal', cyl(0.018, 0.018, W, 10), x, 0.33, 0, Math.PI / 2);
          for (const s of [-1, 1]) { K.add('metal', tube([[0.18, 0.32, 0], [0.2, 0.16, 0], [0.24, 0.03, 0]], 0.014, 8, 6), 0, 0, s * W * 0.3); K.add('metal', tube([[-0.16, 0.32, 0], [-0.2, 0.15, 0], [-0.27, 0.03, 0]], 0.014, 8, 6), 0, 0, s * W * 0.3); K.add('brush', rb(0.56, 0.02, 0.04, 0.008, [1, 1, 1], null, 1), -0.02, 0.012, s * W * 0.3); }
          K.add('plaD', rb(0.26, 0.07, 0.3, 0.02, [1, 1, 1], null, 2), -0.02, 0.32, 0);
          for (const s of [-1, 1]) K.add('leaD', rb(0.05, 0.006, 0.19, 0.002, [1, 1, 5], ([x, y, z]) => [x + 0.03 * Math.sin(z * 9), y + 0.012 * Math.cos(z * 14), z], 1), -0.03, 0.505, s * 0.11, 0, s * 0.25);
          K.add('metal', rb(0.052, 0.016, 0.062, 0.006, [1, 1, 1], null, 2), -0.03, 0.515, 0.012, 0, 0.1);
          if (big) K.add('leaD', rb(0.13, 0.05, w * 0.8, 0.022, [2, 1, 3]), -0.31, 0.25, 0, 0, 0, 0.5);
          return K;
        };
