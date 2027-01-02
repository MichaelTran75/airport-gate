        const plug = []; mk('main', /wing|slot|body|chan/, (b) => { for (const s of [1, -1]) {
          const X = _gX, Z = _gZ, Y = _gUp, [a, e, , w1] = SLOT;

          { const c = V(1, -0.8, s * 1.4), zs = seq(-0.55, 2.45, 0.5), ls = seq(0.2, 2.7, 0.18), top = 0.5, low = (z, l) => lowM(z, Math.max(l, 0.34));
            sheet(b, zs.map(z => V(z, low(z, 0.2), s * 0.2)), zs.map(z => V(z, top, s * 0.2)), c, WELL_C.wall);
            for (const z of [-0.55, 2.45]) sheet(b, ls.map(l => V(z, low(z, l), s * l)), ls.map(l => V(z, top, s * l)), c, WELL_C.wall);
            for (const [z0, z1, y0] of [[-0.55, a, null], [a, e, -0.02], [e, 2.45, null]]) sheet(b, [V(z0, y0 ?? low(z0, 2.7), s * 2.7), V(z1, y0 ?? low(z1, 2.7), s * 2.7)], [V(z0, top, s * 2.7), V(z1, top, s * 2.7)], c, WELL_C.wall);
            sheet(b, [V(-0.55, top, s * 0.2), V(2.45, top, s * 0.2)], [V(-0.55, top, s * 2.7), V(2.45, top, s * 2.7)], c, WELL_C.roof);
            for (const z of zs.slice(1, -1)) { bar(b, V(z, top - 0.08, s * 0.2), V(z, top - 0.08, s * 2.7), 0.07, 0.16, X); bar(b, V(z, low(z, 0.2), s * 0.25), V(z, top - 0.16, s * 0.25), 0.07, 0.1, X); if (z < a - 0.1 || z > e + 0.1) bar(b, V(z, low(z, 2.7) + 0.05, s * 2.66), V(z, top - 0.16, s * 2.66), 0.07, 0.08, X); }
            for (const l of [0.75, 1.3, 1.85]) for (const z of [-0.55, 2.45]) { const q = Math.sign(1 - z) * 0.035; bar(b, V(z + q, low(z, l) + 0.05, s * l), V(z + q, top - 0.16, s * l), 0.07, 0.07, Z); }
            for (const y of [-1.55, -0.6]) { bar(b, V(-0.55, y, s * 0.23), V(2.45, y, s * 0.23), 0.06, 0.06, Y); for (const z of [-0.52, 2.42]) bar(b, V(z, y, s * 0.2), V(z, y, s * (y < -1 ? 2.3 : 2.66)), 0.06, 0.06, Y); }
            for (const [k, col] of [[0, SILVER], [1, GEAR_C.paint], [2, 0xb9713f]]) gHose(b, [V(2.41, -1.2, s * (2.1 - k * 0.1)), V(2.38, 0.18 - k * 0.09, s * (2.1 - k * 0.1)), V(2.3, 0.24 - k * 0.09, s * (0.6 - k * 0.09)), V(1.7, 0.2 - k * 0.09, s * 0.34), V(-0.5, 0.2 - k * 0.09, s * 0.34)], 0.026 * K, col);
            rim(b, s, [[-0.55, 0.34], [2.45, 0.34], [2.45, 2.7], [e, 2.7]], lowM, c); rim(b, s, [[a, 2.7], [-0.55, 2.7], [-0.55, 0.34]], lowM, c); }

          { const c = V((a + e) / 2, -0.55, s * 3.8), ls = seq(2.79, w1, 0.2), bot = (z, l) => (wingBotY(gx(z), l * K) - gy(0)) / K, up = (z, l) => (wellY(z, l) - gy(0)) / K - 0.045 * Math.min(1, Math.max(0, (3.5 - l) * 3)), zs = seq(a, e, 0.27), lm = CHAN.c + CHAN.m * (a - 0.4) - CHAN.w, zm = a + (CHAN.c + CHAN.w - w1) / -CHAN.m;
            for (const z of [a, e]) { const F = [[2.7, lowM(z, 2.7)], [2.772, -1.41], [2.87, -1.096], [2.87, -0.95], [2.79, bot(z, 2.79)]]; sheet(b, F.map(([l, y]) => V(z, y, s * l)), F.map(([l]) => V(z, bot(z, 2.79), s * 2.7)), c, WELL_C.wall, { noEdge: true });
              const q = z === a ? [2.7, ...ls.filter(l => l < lm - 0.02), lm] : [2.7, ...ls]; sheet(b, q.map(l => V(z, bot(z, Math.max(l, 2.79)), s * l)), q.map(l => V(z, up(z, l), s * l)), c, WELL_C.wall); }
            const zo1 = [zm, ...zs.filter(z => z > zm + 0.02)]; sheet(b, zo1.map(z => V(z, bot(z, w1), s * w1)), zo1.map(z => V(z, up(z, w1), s * w1)), c, WELL_C.wall);

            const mth = [[a, lm], [a, w1], [(a + zm) / 2, w1], [zm, w1]], hd = (z, l) => Math.min(up(z, l), bot(z, l) + CHAN.h), row = (f) => mth.map(([z, l]) => V(z, f(z, l), s * l)); sheet(b, row(hd), row(up), c, WELL_C.wall); plug.push([s, row(bot), row(hd), c]);
            for (let i = 0; i < ls.length - 1; i++) sheet(b, zs.map(z => V(z, up(z, i ? ls[i] : 2.7), s * (i ? ls[i] : 2.7))), zs.map(z => V(z, up(z, ls[i + 1]), s * ls[i + 1])), V((a + e) / 2, -0.9, s * ls[i]), WELL_C.roof, { noEdge: true });
            for (const l of ls.filter((_, i) => i % 2)) for (const z of [a, e]) { const q = z === a ? 0.025 : -0.025; bar(b, V(z + q, bot(z, l) + 0.02, s * l), V(z + q, up(z, l), s * l), 0.05, 0.05, Z); }
            for (const [A, B] of [[[a, 3.42], [0.76, 3.42]], [[0.76, 3.42], [a, 3.8]]]) sheet(b, [A, B].map(([z, l]) => V(z, bot(z, l) + 0.03, s * l)), [A, B].map(([z, l]) => V(z, up(z, l), s * l)), c, WELL_C.rib, { soft: false });
            sheet(b, [V(a, bot(a, 3.42) + 0.03, s * 3.42), V(0.76, bot(0.76, 3.42) + 0.03, s * 3.42)], [V(a, bot(a, 3.8) + 0.03, s * 3.8), V(a + 0.001, bot(a, 3.8) + 0.03, s * 3.8)], V(1, -2, s * 3.5), WELL_C.rib);
            const L0 = (z, l) => bot(z, l);

            const lo = (z, q) => CHAN.c + CHAN.m * (z - 0.4) + q * CHAN.w, zc = seq(CHAN.z0, a, 0.24), ze = a + (lo(a, 1) - w1) / -CHAN.m, zo = [...zc, 0.7, ze], cc = V(0, -0.45, s * lo(0, 0)), up2 = (z, l) => bot(z, l) + CHAN.h;
            for (const [Z1, q] of [[zo, 1], [zc, -1]]) sheet(b, Z1.map(z => V(z, bot(z, lo(z, q)), s * lo(z, q))), Z1.map(z => V(z, up2(z, lo(z, q)), s * lo(z, q))), cc, WELL_C.wall);
            sheet(b, [-1, 0, 1].map(q => V(CHAN.z0, bot(CHAN.z0, lo(CHAN.z0, q)), s * lo(CHAN.z0, q))), [-1, 0, 1].map(q => V(CHAN.z0, up2(CHAN.z0, lo(CHAN.z0, q)), s * lo(CHAN.z0, q))), cc, WELL_C.wall);
            sheet(b, zo.map(z => V(z, up2(z, lo(z, 1)), s * lo(z, 1))), zo.map(z => V(z, up2(z, lo(z, -1)), s * lo(z, -1))), cc, WELL_C.roof); rim(b, s, [[a, 2.8], [a, lo(a, -1)]], L0, c, 0.07); rim(b, s, [[ze, w1], [e, w1], [e, 2.8]], L0, c, 0.07); }

          { const c = V(-2.8, -1.1, s * 1.3), top = -0.1, zs = seq(-5.05, -0.6, 0.5), W = aftW, low = (z, l) => lowM(z, Math.max(l, 0.34));
            sheet(b, zs.map(z => V(z, low(z, 0.2), s * 0.2)), zs.map(z => V(z, top, s * 0.2)), c, WELL_C.wall); sheet(b, zs.map(z => V(z, low(z, W(z)) + 0.01, s * W(z))), zs.map(z => V(z, top, s * W(z))), c, WELL_C.wall);
            for (const z of [-5.05, -0.6]) { const ls = seq(0.2, W(z), 0.18); sheet(b, ls.map(l => V(z, low(z, l), s * l)), ls.map(l => V(z, top, s * l)), c, WELL_C.wall); }
            sheet(b, zs.map(z => V(z, top, s * 0.2)), zs.map(z => V(z, top, s * W(z))), c, WELL_C.roof);
            for (const z of zs.slice(1, -1)) { bar(b, V(z, top - 0.05, s * 0.2), V(z, top - 0.05, s * W(z)), 0.07, 0.1, X); bar(b, V(z, low(z, 0.2), s * 0.24), V(z, top - 0.1, s * 0.24), 0.07, 0.08, X); bar(b, V(z, low(z, W(z)) + 0.03, s * (W(z) - 0.035)), V(z, top - 0.1, s * (W(z) - 0.035)), 0.07, 0.07, X); }
            for (const l of [0.75, 1.3, 1.85]) for (const z of [-5.05, -0.6]) { const q = Math.sign(-2.8 - z) * 0.035; bar(b, V(z + q, low(z, l) + 0.05, s * l), V(z + q, top - 0.1, s * l), 0.07, 0.07, Z); }
            for (const y of [-1.45, -0.7]) { bar(b, V(-5.05, y, s * 0.22), V(-0.6, y, s * 0.22), 0.06, 0.05, Y); bar(b, V(-3.6, y, s * 2.47), V(-0.6, y, s * 2.47), 0.06, 0.05, Y); bar(b, V(-5.02, y, s * 0.2), V(-5.02, y, s * 2.38), 0.06, 0.06, Y); }
            for (const [k, col] of [[0, SILVER], [1, GEAR_C.paint], [2, 0xb9713f]]) gHose(b, [V(-4.98, -1.9, s * (0.75 - k * 0.1)), V(-4.95, -0.36 - k * 0.09, s * (0.75 - k * 0.1)), V(-4.7, -0.26 - k * 0.02, s * (0.6 - k * 0.09)), V(-0.66, -0.26 - k * 0.02, s * (0.6 - k * 0.09))], 0.026 * K, col);
            gRod(b, V(-4.9, -1.25, s * 1.0), V(-4.9, -0.65, s * 1.0), 0.13 * K, 0.13 * K, GEAR_C.paint, 14); gRod(b, V(-4.9, -1.3, s * 1.0), V(-4.9, -0.6, s * 1.0), 0.05 * K, 0.05 * K, SILVER, 8);
            rim(b, s, [[-0.6, 0.34], [-0.6, 2.37], [-5.05, 2.37], [-5.05, 1.215], [-4.22, 1.215], [-4.22, 0.34], [-0.6, 0.34]], lowM, c); }
        } });
        for (const [s, A, B, c] of plug) { const u = s > 0 ? 'R' : 'L'; mk('plug', new RegExp('(wing0|slot)' + u), (b) => sheet(b, A, B, c, WELL_C.wall)); plane.userData.wells.groups.at(-1).off = 'chan' + u; }

        mk('nose', /nose/, (b) => { const low = (z, l) => (NOSE_LOW(gx(z), Math.abs(l) * K) - gy(0)) / K, c = V(29.6, -0.5, 0), top = 0.52, zs = seq(27.6, 31.6, 0.5), ls = seq(-0.8, 0.8, 0.16), X = _gX, Z = _gZ, Y = _gUp;
          for (const l of [-0.8, 0.8]) { const s = Math.sign(l); sheet(b, zs.map(z => V(z, low(z, 0.8), l)), zs.map(z => V(z, top, l)), c, WELL_C.wall);
            for (const z of zs.slice(1, -1)) bar(b, V(z, low(z, 0.8) + 0.04, l - s * 0.025), V(z, top - 0.05, l - s * 0.025), 0.06, 0.05, X); for (const y of [-0.7, -0.1]) bar(b, V(27.6, y, l - s * 0.02), V(31.6, y, l - s * 0.02), 0.05, 0.04, Y);
            gHose(b, [V(27.66, -1.4, l - s * 0.2), V(27.68, 0.2, l - s * 0.2), V(27.9, 0.36, l - s * 0.14), V(31.5, 0.36, l - s * 0.14)], 0.022 * K, s > 0 ? SILVER : 0xb9713f); }
          for (const z of [27.6, 31.6]) sheet(b, ls.map(l => V(z, low(z, l), l)), ls.map(l => V(z, top, l)), c, WELL_C.wall);
          sheet(b, [V(27.6, top, -0.8), V(31.6, top, -0.8)], [V(27.6, top, 0.8), V(31.6, top, 0.8)], c, WELL_C.roof);
          for (const z of zs.slice(1, -1)) bar(b, V(z, top - 0.025, -0.8), V(z, top - 0.025, 0.8), 0.06, 0.05, X); for (const l of [-0.35, 0.35]) bar(b, V(27.63, low(27.6, l), l), V(27.63, top, l), 0.06, 0.06, Z);
          rim(b, 1, [[27.6, -0.74], [31.5, -0.74], [31.5, 0.74], [27.6, 0.74], [27.6, -0.74]], low, c, 0.07); });
      }
