      const SX = DetailKit({ frame: 0xb7bca0, beam: 0xc9ccb6, web: 0xa9b098, mech: 0x8b939c, steel: 0xc4cad1, hot: 0xb9713f, air: 0xe6e0cf, fuel: 0xcf9f4e, hyd: 0x9a5a48,
          elec: 0x3f5060, lru: 0x626d75, water: 0x7d9cae, oxy: 0x86a07c, cable: 0x5a4634, org: 0xd9713c, comp: 0xa39a86 });

      const P3 = (z, y, l) => [gx(z), gy(y), S747 * l], yMof = (p) => (p[1] - 0.109) / S747 - 4.09;
      const skRaw = (z, th) => { const x = gx(z); if (z > 26 && NOSE_SKIN) { const p = NOSE_SKIN(x, -th); return [x, FY + p[1], p[2]]; } const r = rOfX(x), d = hullDeform(x, r * Math.sin(th), r * Math.cos(th)); return [x, FY + d.y, d.z]; };
      const skP = (z, th, d = 0) => { const p = skRaw(z, th); if (!d) return p; const a = skRaw(z, th - 0.02), b = skRaw(z, th + 0.02), ty = b[1] - a[1], tz = b[2] - a[2], l = Math.hypot(ty, tz) || 1; return [p[0], p[1] + tz / l * d * S747, p[2] - ty / l * d * S747]; };
      const skN = (z, th) => { const a = skRaw(z, th - 0.02), b = skRaw(z, th + 0.02), ty = b[1] - a[1], tz = b[2] - a[2], l = Math.hypot(ty, tz) || 1; return [0, -tz / l, ty / l]; };
      const thY = (z, y) => { const Y = gy(y); let a = -Math.PI / 2, b = Math.PI / 2; for (let k = 0; k < 30; k++) { const m = (a + b) / 2; if (skRaw(z, m)[1] < Y) a = m; else b = m; } return (a + b) / 2; };
      const skS = (z, y, sd, d = 0) => { const p = skP(z, thY(z, y), d); return [p[0], p[1], sd * p[2]]; };
      const hwS = (z, y) => { const t = thY(z, y), p = skRaw(z, t); return Math.abs(p[1] - gy(y)) > 0.01 ? 0 : p[2] / S747; };
      const lowY = (z, l) => { let a = -Math.PI / 2, b = 0; for (let k = 0; k < 28; k++) { const m = (a + b) / 2; if (skRaw(z, m)[2] / S747 < l) a = m; else b = m; } return yMof(skRaw(z, (a + b) / 2)); };
      const topYl = (z, l) => { let a = 0, b = Math.PI / 2; for (let k = 0; k < 28; k++) { const m = (a + b) / 2; if (skRaw(z, m)[2] / S747 > l) a = m; else b = m; } return yMof(skRaw(z, (a + b) / 2)); };
      const DOORZ = [26.5, 13.2, 1.44, -10.15, -24.5], CARGO = [[17.5, 1.36, -1.25, 0.48], [-13.0, 1.36, -1.25, 0.48], [-19.5, 0.6, -0.98, 0.28]];
      const zFS = zOf(WING_LE[0][0] - WS.U_FS * (WING_LE[0][0] - WING_TE[0][0])), zRS = zOf(WING_LE[0][0] - WS.U_RS * (WING_LE[0][0] - WING_TE[0][0])), WELL = -8.0;

      const cutout = (z, th, sd, m = 0) => {
        const p = skRaw(z, th), y = yMof(p);
        if (y > 0.72 - m && y < 2.73 + m && DOORZ.some(d => Math.abs(z - d) < 0.58 + m)) return true;
        if (y > 3.4 && y < 5.42 && Math.abs(z - 20.8) < 0.63 + m) return true;
        if (sd > 0 && CARGO.some(([c, h, a, b]) => Math.abs(z - c) < h + m && y > a && y < b)) return true;
        if (z < zFS + 0.1 && z > WELL && y < 0.4) return true;
        if (z > 27.3 && z < 31.6 && y < 0 && Math.abs(p[2]) < 0.74 * S747) return true;
        return z > 28.5 && NOSE_SKIN.glass(p[0], -th);
      };

      (function airframe() {
        const K = SX.Kit(), C = SX.COL, { add, mix } = SX, TAU = Math.PI * 2, N = 72;
