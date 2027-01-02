        for (let k = 0; k < 9; k++) for (const x of [(xT(5) + xT(7)) / 2, (xT(15) + xT(17)) / 2]) {
          const q = on(x, (ZG[k] + ZG[k + 1]) / 2), at = (p, w) => q(p[0], p[1], w);
          prism(R0K, [[-0.42, -0.02], [-0.42, 0.17], [0.42, 0.17], [0.42, -0.02]], at, -0.68, 0.68, C.white, 's');
          for (const s of [-1, 1]) prism(R0K, [[s * 0.012, 0.215], [s * 0.012, 0.185], [s * 0.47, 0.155], [s * 0.47, 0.185]], at, -0.73, 0.73, C.white, 's');
          for (const s of [-1, 1]) for (const w of [-0.5, 0.5]) R2.box(q(s * 0.05, 0.215, w), [0.06, 0.02, 0.05], C.dsteel, { rz: an(x), ink: 'r' });
          for (const s of [-1, 1]) { face([q(s * 0.42, 0.08, -0.7), q(s * 0.42, 0.08, 0.7), q(s * 0.6, 0.012, 0.86), q(s * 0.6, 0.012, -0.86)]); face([q(-0.42, 0.08, s * 0.68), q(0.42, 0.08, s * 0.68), q(0.6, 0.012, s * 0.86), q(-0.6, 0.012, s * 0.86)]); }
          R1.poly([q(-0.6, 0.014, -0.86), q(0.6, 0.014, -0.86), q(0.6, 0.014, 0.86), q(-0.6, 0.014, 0.86)], 'f', true);
        }

        const xa = xT(13), xb = xT(15), yS = yF(xa) + 0.3;
        for (const k of [2, 6]) {
          const z0 = ZG[k], cx = (xa + xb) / 2;
          for (const w of [-0.6, 0.6]) {
            for (const x of [xa, xb]) { R0K.rod([x, yF(x) - 0.02, z0 + w], [x, yS - 0.09, z0 + w], 0.045, C.steel, { seg: 8 }); R1.tube([[x, yF(x), z0 + w], [x, yF(x) + 0.09, z0 + w]], [0.11, 0.055], C.dsteel, { seg: 10, ink: 'f' }); }
            for (const [h, b, y] of [[0.014, 0.1, yS - 0.007], [0.06, 0.014, yS - 0.044], [0.014, 0.1, yS - 0.081]]) R0K.box([cx, y, z0 + w], [xb - xa + 0.4, h, b], C.steel, { ink: h < 0.02 ? 's' : 0 });
          }
          for (const x of [xa - 0.1, xa + 0.55, cx, xb - 0.55, xb + 0.1]) R1.box([x, yS - 0.045, z0], [0.08, 0.06, 1.18], C.steel, { ink: 'f' });
          const y0 = yS + 0.03, H = 0.74, W = 0.56, xs = [xa + 0.12, xa + 0.72, xa + 1.36, xa + 2.1, xb - 0.12];
          R0K.box([(xs[0] + xs[4]) / 2, yS + 0.015, z0], [xs[4] - xs[0] - 0.06, 0.03, 2 * W - 0.06], C.dsteel, { ink: 0 });
          R0K.box([(xs[0] + xs[4]) / 2, y0 + H / 2, z0], [xs[4] - xs[0], H, 2 * W], C.white, { ink: 's' });
          for (let i = 1; i < 4; i++) R1.poly([[xs[i], y0, z0 - W - 0.002], [xs[i], y0 + H + 0.002, z0 - W - 0.002], [xs[i], y0 + H + 0.002, z0 + W + 0.002], [xs[i], y0, z0 + W + 0.002]], 'f');
          for (const e of [-1, 1]) {
            for (let i = 0; i < 2; i++) { const a = xs[i] + 0.07, b = xs[i + 1] - 0.07, z = z0 + e * (W + 0.008); R1.box([(a + b) / 2, y0 + H / 2, z], [b - a, H - 0.14, 0.016], C.wall, { ink: 'f' }); for (const y of [0.2, 0.54]) R2.box([b - 0.05, y0 + y, z + e * 0.02], [0.03, 0.07, 0.025], C.dsteel, { ink: 'r' }); for (const y of [0.16, 0.58]) R2.box([a + 0.02, y0 + y, z + e * 0.014], [0.03, 0.06, 0.016], C.steel, { ink: 'r' }); }
            for (let j = 0; j < 9; j++) R1.box([(xs[3] + xs[4]) / 2, y0 + 0.1 + j * 0.068, z0 + e * (W + 0.006)], [xs[4] - xs[3] - 0.12, 0.012, 0.03], C.steel, { ink: 'f' });
          }
          prism(R0K, [[0, 0.62], [-0.3, 0.42], [-0.3, 0.38], [0, 0.2]], (p, w) => [xs[0] + p[0], y0 + p[1], z0 + w], -0.44, 0.44, C.white, 's');
          for (let j = 0; j < 4; j++) R2.line([xs[0] - 0.06 - j * 0.065, y0 + 0.238 + j * 0.039, z0 - 0.42], [xs[0] - 0.06 - j * 0.065, y0 + 0.238 + j * 0.039, z0 + 0.42], 'r');
          for (const w of [-0.27, 0.27]) {
            const c = [(xs[3] + xs[4]) / 2, y0 + H, z0 + w]; R0K.tube([[c[0], c[1], c[2]], [c[0], c[1] + 0.07, c[2]]], 0.22, C.steel, { seg: 16, cap: false, ink: 's' }); R1.fan(R1.loop([c[0], c[1] + 0.03, c[2]], [0.215, 0, 0], [0, 0, 0.215], 'f', 16), C.dsteel);
            for (const r of [0.07, 0.14]) R2.loop([c[0], c[1] + 0.07, c[2]], [r, 0, 0], [0, 0, r], 'r', 16); for (let i = 0; i < 6; i++) { const t = i * Math.PI / 6; R2.line([c[0] - 0.22 * Math.cos(t), c[1] + 0.071, c[2] - 0.22 * Math.sin(t)], [c[0] + 0.22 * Math.cos(t), c[1] + 0.071, c[2] + 0.22 * Math.sin(t)], 'r'); }
          }

          for (const w of [-0.27, 0.27]) { const x = (xs[2] + xs[3]) / 2; R0K.box([x, (yF(x) + yS) / 2, z0 + w], [0.36, yS - yF(x), 0.36], C.white, { ink: 's' }); R1.box([x, yF(x) + 0.05, z0 + w], [0.44, 0.1, 0.44], C.wall, { ink: 'f' }); R2.box([x, yS - 0.14, z0 + w], [0.38, 0.03, 0.38], C.steel, { ink: 'r' }); }
          R1.box([xs[2] + 0.2, y0 + 0.4, z0 + W + 0.05], [0.22, 0.42, 0.1], C.steel, { ink: 'f' }); R1.tube([[xs[2] + 0.2, y0 + 0.2, z0 + W + 0.06], [xs[2] + 0.2, yS - 0.12, z0 + W + 0.06], [xs[2] + 0.2, yF(xs[2] + 0.2), z0 + W + 0.14]], 0.02, C.dsteel, { seg: 6 });

          const zw = z0 - 0.98; R1.box([cx, yS - 0.01, zw], [xb - xa + 0.4, 0.024, 0.42], C.wall, { ink: 'f' }); for (const x of [xa, xb]) R1.rod([x, yF(x), zw - 0.17], [x, yS - 0.02, zw - 0.17], 0.025, C.steel, { seg: 6 }); for (const x of [xa, cx, xb]) R1.box([x, yS - 0.04, zw + 0.1], [0.06, 0.04, 0.62], C.steel, { ink: 'f' });
          for (let x = xa - 0.1; x < xb + 0.15; x += 0.1) R2.line([x, yS + 0.003, zw - 0.2], [x, yS + 0.003, zw + 0.2], 'r');
          for (const h of [0.25, 0.5]) R1.rod([xa - 0.2, yS + h, zw - 0.2], [xb + 0.2, yS + h, zw - 0.2], 0.012, C.steel, { seg: 5 }); for (let i = 0; i <= 4; i++) { const x = xa - 0.2 + i * (xb - xa + 0.4) / 4; R1.rod([x, yS - 0.02, zw - 0.2], [x, yS + 0.5, zw - 0.2], 0.012, C.steel, { seg: 5 }); }
          R1.box([xa - 0.32, yS - 0.11, zw], [0.2, 0.024, 0.42], C.wall, { ink: 'f' }); R1.box([xa - 0.32, (yF(xa - 0.32) + yS - 0.12) / 2, zw], [0.03, yS - 0.12 - yF(xa - 0.32), 0.36], C.steel, { ink: 'f' });
        }
