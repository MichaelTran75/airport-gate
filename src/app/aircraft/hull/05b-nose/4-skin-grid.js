        const ZS = [];
        for (let k = 0; k <= 27; k++) ZS.push(26.0 + 0.25 * k);
        ZS.push(32.989);
        for (let k = 0; k <= 6; k++) ZS.push(33.25 + 0.25 * k);
        ZS.push(34.882, 35.012, 35.143, 35.272, 35.398, 35.516, 35.627, 35.724, 35.804, 35.864);
        const NR = ZS.length, XS = ZS.map(gx), X_TIP = gx(35.91), I_RAD = 28, I_T2 = 38, NCOL = (i) => i <= I_RAD ? 120 : i <= I_T2 ? 60 : 30;
        const pos = [], gs = [], vid = [];
        const addV = (p, g = null) => { pos.push(p[0], p[1], p[2]); gs.push(g); return pos.length / 3 - 1; };
        const PV = (k) => [pos[3 * k], pos[3 * k + 1], pos[3 * k + 2]];
        for (let i = 0; i < NR; i++) {
          const n = NCOL(i), row = [];
          for (let c = 0; c < n; c++) {
            if (i === 0) { const j = c * NPT + NPT - 1; row.push(addV([fPos.getX(j), fPos.getY(j), fPos.getZ(j)])); }
            else { const s = skinAt(XS[i], c * TAU / n); row.push(addV(s.p, s)); }
          }
          vid.push(row);
        }
        const vTip = addV([X_TIP, 0, 0]);

        const PH1 = TAU / 120, PH = (c) => c * PH1;
        let bx0 = 1e9, bx1 = -1e9, bp0 = 1e9, bp1 = -1e9;
        for (const q of BD) { bx0 = Math.min(bx0, q.x); bx1 = Math.max(bx1, q.x); bp0 = Math.min(bp0, q.phi); bp1 = Math.max(bp1, q.phi); }
        const ri0 = Math.max(1, XS.findIndex(x => x > bx0) - 1), ri1 = XS.findIndex(x => x > bx1), ci0 = Math.floor(bp0 / PH1) - 1, ci1 = Math.ceil(bp1 / PH1) + 1;
        const inB = (x, phi) => { let r = false; for (let j = 0, k = NB - 1; j < NB; k = j++) { const a = BD[j], b = BD[k]; if ((a.phi > phi) !== (b.phi > phi) && x < (b.x - a.x) * (phi - a.phi) / (b.phi - a.phi) + a.x) r = !r; } return r; };
        NOSE_SKIN = (x, phi) => skinAt(x, phi).p; NOSE_SKIN.glass = (x, phi) => inB(x, ((phi % TAU) + TAU) % TAU);
        const INS = new Map();
        for (let i = ri0; i <= ri1; i++) for (let c = ci0; c <= ci1 + 1; c++) INS.set(i * 1000 + c, inB(XS[i], PH(c)));
        const ins = (i, c) => INS.get(i * 1000 + c) || false;

        const bkey = (u, v) => Math.round(u * 1e5) + ',' + Math.round(v * 1e5);
        const sV = new Map(), skinBV = (u, v) => { const k = bkey(u, v); let id = sV.get(k); if (id === undefined) { id = addV(band(u, v)); sV.set(k, id); } return id; };
        const crossM = new Map(), crossR = new Map();
        const addX = (map, key, X) => { if (!map.has(key)) map.set(key, []); const L = map.get(key); if (!L.some(Y => Math.abs(Y.t - X.t) < 1e-7)) L.push(X); };
        const mkX = (j, tj, t) => {
          const a = BD[j], b = BD[(j + 1) % NB]; let u = a.u + (b.u - a.u) * tj, v = a.v + (b.v - a.v) * tj;
          if (tj < 1e-7 && a.real) { u = a.u; v = a.v; } else if (tj > 1 - 1e-7 && b.real) { u = b.u; v = b.v; }
          return { t, beta: j + tj, u, v };
        };
        for (let j = 0; j < NB; j++) {
          const a = BD[j], b = BD[(j + 1) % NB];
          if (Math.abs(b.phi - a.phi) > 1e-12) for (let c = Math.ceil(Math.min(a.phi, b.phi) / PH1); c <= Math.floor(Math.max(a.phi, b.phi) / PH1); c++) {
            const tj = (PH(c) - a.phi) / (b.phi - a.phi); if (tj < 0 || tj >= 1) continue;
            const x = a.x + (b.x - a.x) * tj;
            for (let i = ri0; i < ri1; i++) if (x >= XS[i] && x <= XS[i + 1]) { addX(crossM, c * 1000 + i, mkX(j, tj, (x - XS[i]) / (XS[i + 1] - XS[i]))); break; }
          }
          if (Math.abs(b.x - a.x) > 1e-12) for (let i = ri0; i <= ri1; i++) {
            const tj = (XS[i] - a.x) / (b.x - a.x); if (tj < 0 || tj >= 1) continue;
            const phi = a.phi + (b.phi - a.phi) * tj, c = Math.floor(phi / PH1);
            addX(crossR, i * 1000 + c, mkX(j, tj, (phi - PH(c)) / PH1));
          }
        }

        const RK = 0.12, dB = BD.map(q => { const s = skinAt(q.x, q.phi); return Math.hypot(q.p[1] - s.cy, q.p[2]) - s.r; });
        for (let i = Math.max(1, ri0 - 2); i <= Math.min(I_RAD - 1, ri1 + 2); i++) for (let c = ci0 - 3; c <= ci1 + 3; c++) {
          const cc = (c + 120) % 120, id = vid[i][cc], g = gs[id]; if (!g || ins(i, c)) continue;
          let sw = 0, sd = 0, dmin = 1e9;
          for (let j = 0; j < NB; j++) { const q = BD[j]; if (Math.abs(q.x - XS[i]) > 2 * RK) continue; const d = Math.hypot(q.x - XS[i], (q.phi - PH(c)) * g.r); if (d < dmin) dmin = d; if (d < 2 * RK) { const w = 1 / (d * d + 1e-6); sw += w; sd += w * dB[j]; } }
          if (dmin >= RK || !sw) continue;
          const r = g.r + (sd / sw) * (1 - ss(0, RK, dmin));
          pos[3 * id + 1] = g.cy + g.ey * r; pos[3 * id + 2] = g.ez * r;
        }
