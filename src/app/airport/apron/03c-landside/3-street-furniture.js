      for (const z of [-42, -28.5, -14, 0, 14, 28, 42, 56]) {
        const x = 94.85, H = 4.3; plate(k1, k2, x, YW, z, 0.2, C.steel);
        k0.tube([[x, YW, z], [x, YW + 1.2, z], [x, H - 0.35, z], [x - 0.12, H - 0.1, z], [x - 0.4, H, z], [x - 1.0, H + 0.04, z]], [0.052, 0.045, 0.03, 0.028, 0.025, 0.022], C.steel, { seg: 8 });
        k0.box([x - 1.2, H + 0.045, z], [0.44, 0.045, 0.16], C.dsteel, { rz: -0.07 }); k1.box([x - 1.22, H + 0.024, z], [0.3, 0.012, 0.12], C.lamp, { rz: -0.07, ink: 'f' });
        k2.box([x - 0.05, YW + 0.42, z], [0.012, 0.24, 0.05], C.steel, { ink: 'r' });
      }

      const gantry = (z, w, h, t) => {
        const x = 94.85, y0 = 2.7, xc = 93.95 - w / 2 + 0.4; plate(k1, k2, x, YW, z, 0.3, C.steel); k0.rod([x, YW, z], [x, y0 + h + 0.1, z], 0.075, C.steel, { seg: 10, ink: 's' });
        for (const y of [y0 + h * 0.25, y0 + h * 0.75]) k0.rod([x, y, z], [xc - w / 2 + 0.1, y, z], 0.036, C.steel, { seg: 8 });
        k0.box([xc, y0 + h / 2, z - 0.07], [w, h, 0.03], C.dark, { ink: 's' });
        for (const e of [-0.35, 0, 0.35]) { k1.box([xc + e * w, y0 + h / 2, z - 0.045], [0.05, h * 0.92, 0.02], C.alu, { ink: 'f' }); for (const q of [0.25, 0.75]) k2.box([xc + e * w, y0 + h * q, z], [0.07, 0.09, 0.085], C.dsteel, { ink: 'r' }); }
        LS.signs.push({ t, w: w - 0.06, h: h - 0.06, p: [xc, y0 + h / 2, z - 0.088], ry: Math.PI, bg: '#4d463a', fg: '#fbf6e8', k: 0.5 });
      };
      gantry(-44.6, 2.5, 1.15, ['↑  Ga đến · Arrivals', '↑  Taxi · Bus', '↗  Bãi đỗ xe P1']); gantry(36.5, 2.1, 0.8, ['↑  Lối ra · Exit', '↗  Bãi đỗ xe P1']);

      const stop = (z, t, bg) => { const x = 88.62; plate(k1, k2, x, YW, z, 0.12, C.dsteel); k0.rod([x, YW, z], [x, YW + 1.3, z], 0.02, C.dsteel, { seg: 7 }); k0.box([x, YW + 1.14, z], [0.42, 0.3, 0.03], C.dark, { ink: 's' }); for (const s of [0, 1]) LS.signs.push({ t, w: 0.38, h: 0.26, p: [x, YW + 1.14, z + (s ? 0.023 : -0.023)], ry: s ? 0 : Math.PI, bg, fg: '#fffaf0' });
        k1.box([x, YW + 0.72, z], [0.26, 0.36, 0.022], C.alu, { ink: 'f' }); for (const s of [-1, 1]) { k1.box([x, YW + 0.72, z + s * 0.0125], [0.22, 0.31, 0.002], C.white, { ink: null }); for (let i = 0; i < 7; i++) k1.line([x - 0.09, YW + 0.84 - i * 0.04, z + s * 0.016], [x + 0.09 - (i % 3) * 0.03, YW + 0.84 - i * 0.04, z + s * 0.016], 'r'); } };
      stop(27.2, 'BUS', '#5f7f98'); stop(-6.4, 'TAXI', '#8a6a35'); stop(-31.2, 'UBER', '#2e2b26'); stop(14.7, 'UBER', '#2e2b26');
    })();
