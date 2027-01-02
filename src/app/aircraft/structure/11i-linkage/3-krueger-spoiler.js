          const AF = MV.find(q => q.kind === 'flap' && q.sg === sg && q.par);
          for (const s of [4.6, 6.6, 8.2, 9.9]) {
            const y = yOf(s), p = at(y, 0.925, -0.3), own = { ...AF, par: null }, Q = []; for (let i = 0; i <= 10; i++) Q.push(ap(movM(own, FMAX * i / 10).invert(), p)); const a = at(y, 0.952, -0.1), P = [a, ...Q, add(Q[10], nrm(sub(Q[10], Q[9])), 0.05 * m)];
            PF.part(K => { for (const o of [-0.05, 0.05]) rail(K, P, o * m, 0.065 * m, 0.014 * m, C.steel, 'f'); for (const o of [-0.05, 0.05]) plate(K, [add(a, [0.02 * m, 0.03 * m, 0]), add(a, [0.02 * m, -0.03 * m, 0]), at(y, 0.975, -0.4), at(y, 0.975, 0.3)], o * m, 0.016 * m, C.beam); }, () => cur(AF));
            PF.part(K => { K.rod(add(p, [0, 0, -0.085 * m]), add(p, [0, 0, 0.085 * m]), 0.024 * m, C.org, { seg: 10, ink: 'f' }); for (const o of [-0.08, 0.08]) plate(K, [add(p, [-0.03 * m, 0, 0]), at(y, 0.905, 0.35), at(y, 0.885, 0.35), at(y, 0.885, -0.45), add(p, [0, -0.03 * m, 0])], o * m, 0.012 * m, C.beam); }, () => cur(AF.par));
          }

          { const KR = MV.filter(q => q.kind === 'kr' && q.sg === sg), sh = [];
            for (const k of KR) for (const f of [0.22, 0.78]) {
              const y = yOf(k.sp[0] + (k.sp[1] - k.sp[0]) * f), D = at(y, 0.11, -0.2), ax = k.axis.toArray(), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], Hd = add(k.H.toArray(), ax, dot(sub(D, k.H.toArray()), ax)), af = sub(at(y, 0.1, -1), at(y, 0.012, -1)), e1 = nrm(add(af, ax, -dot(af, ax))), e2 = nrm(SX.crs(ax, e1)), rho = 0.036 * (LEx(y) - TEx(y));
              const q0 = add(add(Hd, e1, rho), e2, 0.05 * m * Math.sign(e2[1])), ds = []; for (let i = 0; i <= 20; i++) ds.push(len(sub(ap(movM(k, i / 20), q0), D))); const a = Math.min(...ds), b = Math.max(...ds), r = (b - a) / 2 * 1.06, L = (a + b) / 2;
              const w = (p) => { const d = sub(p, D); return [dot(d, e1), dot(d, e2)]; }, tip = () => { const [px, py] = w(ap(cur(k), q0)), d = Math.hypot(px, py), t = (r * r - L * L + d * d) / (2 * d), h = Math.sqrt(Math.max(0, r * r - t * t)), s = Math.sign(e2[1]); return add(add(D, e1, (px * t - s * py * h) / d), e2, (py * t + s * px * h) / d); };
              sh.push(D);
              PK.part(K => { K.box([0, 0, 0], [0.09 * m, 0.09 * m, 0.09 * m], C.mech, { ink: 'f' }); K.box([r / 2, 0, 0], [r, 0.055 * m, 0.03 * m], C.steel, { ink: 's' }); K.rod([r, 0, -0.03 * m], [r, 0, 0.045 * m], 0.022 * m, C.mech, { seg: 8, ink: 'f' }); }, () => dirM(D, sub(tip(), D), 0, SX.crs(ax, sub(tip(), D))));
              PK.part(K => { K.rod([0, 0, 0], [L, 0, 0], 0.019 * m, C.steel, { seg: 7, ink: 'f' }); for (const x of [0, L]) K.rod([x, 0, -0.022 * m], [x, 0, 0.022 * m], 0.03 * m, C.mech, { seg: 8, ink: 'f' }); }, () => { const t = tip(); return dirM(t, sub(ap(cur(k), q0), t)); });
              PK.part(K => { K.box(q0, [0.1 * m, 0.045 * m, 0.07 * m], C.beam, { ink: 'f' }); }, () => cur(k));
              PK.part(K => { K.box(add(D, [0.0, 0.0, 0.11 * m]), [0.15 * m, 0.15 * m, 0.1 * m], C.lru, { ink: 's' }); });
            }
            for (let i = 0; i < sh.length - 1; i++) shaft(sh[i], sh[i + 1], 0.02 * m, (v) => sg * v * 60, KR[0], PK); }

          for (const s of MV.filter(q => q.kind === 'sp' && q.sg === sg)) { const y = yOf((s.sp[0] + s.sp[1]) / 2), q = at(y, 0.69, 1, -0.05); jack(PW, s, at(y, 0.615, -0.35), q, [0, 0.25, 0.5, 0.75, 1], 0.05 * m, C.lru);
            PW.part(K => { for (const f of [0.1, 0.9]) { const w = yOf(s.sp[0] + (s.sp[1] - s.sp[0]) * f); K.box(at(w, 0.606, 0.8), [0.12 * m, 0.1 * m, 0.05 * m], C.steel, { ink: 'f' }); } }); }
          for (const s of MV.filter(q => q.kind === 'ail' && q.sg === sg)) for (const f of [0.3, 0.7]) { const y = yOf(s.sp[0] + (s.sp[1] - s.sp[0]) * f); jack(PW, s, at(y, 0.615, -0.1), at(y, 0.798, -0.72), [-25, -12, 0, 12, 25], 0.055 * m, C.lru); }
        }
        PF.done(); PK.done(); PW.done();
