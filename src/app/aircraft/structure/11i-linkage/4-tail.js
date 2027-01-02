        const tl = (P, y) => { for (let i = 0; i < P.length - 1; i++) if (y <= P[i + 1][1]) return P[i][0] + (P[i + 1][0] - P[i][0]) * Math.max(0, (y - P[i][1]) / (P[i + 1][1] - P[i][1])); return P[P.length - 1][0]; };
        for (const T of TAILS) {
          const pre = (p) => T.flip === null ? p : T.flip ? [p[0], p[2], -p[1]] : [p[0], -p[2], p[1]], pt = (y, u, h) => { const l = tl(T.le, y), t = tl(T.te, y); return pre([l + (t - l) * u, y, h * T.D(y, l - t) / 2 * tChord(u)]); }, up = T.flip === null ? 1 : T.flip ? 1 : -1, uR = T.uH - 0.05;
          T.root.updateMatrix(); for (const M of T.mov) for (const f of [0.3, 0.7]) { const y = M.a + (M.b - M.a) * f; jack(PT_, M.mv, pt(y, uR - 0.05, 0), pt(y, T.uH + 0.04, -0.62 * up), [-26, -13, 0, 13, 26], 0.052 * m, C.lru, T.root); }
        }

        const y0 = 3.52, z0 = -29.5, z1 = -33.4, w = 0.62, h = 0.24, PV = new V3(...P3(z1 - 0.1, y0, 0)), TG = new THREE.Group(), JX = P3(z0 + 0.22, 0, 0)[0]; TG.position.copy(PV); plane.add(TG);
        { const K = SX.Kit(); for (const l of [-w, 0, w]) K.box(P3((z0 + z1) / 2, y0, l), [(z0 - z1) * m, 2 * h * m, 0.05 * m], C.beam, { ink: 's' }); for (let k = 0; k <= 6; k++) K.box(P3(z0 + (z1 - z0) * k / 6, y0, 0), [0.05 * m, 2 * h * m, 2 * w * m], k % 6 ? C.web : C.steel, { ink: k % 6 ? 'f' : 'h' });
          for (const s of [-1, 1]) for (const o of [-0.1, 0.1]) K.box(P3(z0 + 0.13, y0, s * 0.2 + o * 0.2), [0.3 * m, 0.22 * m, 0.03 * m], C.beam, { ink: 'f' }); K.build(TG, { origin: PV, name: 'mov' }); TG.name = 'mov'; }
        const J0 = [JX, gy(y0), 0], RJ = JX - PV.x, lift = (d) => RJ * Math.tan(d * Math.PI / 180);
        PT_.part(K => { const a = 1.95, b = 4.35; K.rod(P3(z0 + 0.22, a, 0), P3(z0 + 0.22, b, 0), 0.05 * m, C.steel, { seg: 10, ink: 's' }); const H = [], n = Math.round((b - a) / 0.05); for (let i = 0; i <= n * 8; i++) { const t = i / 8 * 2 * Math.PI, p = P3(z0 + 0.22, a + i / 8 * 0.05, 0); H.push([p[0] + Math.cos(t) * 0.054 * m, p[1], Math.sin(t) * 0.054 * m]); } K.poly(H, 'f'); }, () => new M4().makeTranslation(JX, 0, 0).multiply(new M4().makeRotationY(-lift(hinge.v) / m * 2 * Math.PI / 0.05)).multiply(new M4().makeTranslation(-JX, 0, 0)));
        PT_.part(K => { K.box(J0, [0.24 * m, 0.32 * m, 0.26 * m], C.org, { ink: 'h' }); for (const s of [-1, 1]) K.rod(add(J0, [0, 0, s * 0.13 * m]), add(J0, [0, 0, s * 0.27 * m]), 0.045 * m, C.steel, { seg: 9, ink: 's' }); }, () => new M4().makeTranslation(0, lift(hinge.v), 0));
        PT_.part(K => { for (const s of [-1, 1]) K.rod(P3(z1 - 0.1, y0, s * 0.35), P3(z1 - 0.1, y0, s * 0.85), 0.11 * m, C.mech, { seg: 10, ink: 's' }); K.box(P3(z0 + 0.22, 1.98, 0), [0.4 * m, 0.24 * m, 0.4 * m], C.mech, { ink: 's' }); for (const s of [-1, 1]) K.rod(P3(z0 + 0.22, 2.0, s * 0.16), P3(z0 + 0.22, 2.0, s * 0.55), 0.09 * m, C.lru, { seg: 9, ink: 's' }); K.box(P3(z0 + 0.22, 4.4, 0), [0.3 * m, 0.1 * m, 0.3 * m], C.mech, { ink: 's' }); });
        const HS = TAILS.filter(T => T.flip !== null).map(T => ({ r: T.root, p: T.root.position.clone(), q: T.root.quaternion.clone() })), Z = new V3(0, 0, 1), _q = new THREE.Quaternion();
        const trim = (d) => { hinge.v = d; _q.setFromAxisAngle(Z, d * Math.PI / 180); TG.quaternion.copy(_q); for (const o of HS) { o.r.position.copy(o.p).sub(PV).applyQuaternion(_q).add(PV); o.r.quaternion.copy(_q).multiply(o.q); o.r.updateMatrix(); } };
        PT_.done();

        const FL = flapE(1), KR0 = MV.find(q => q.kind === 'kr'), SP = MV.filter(q => q.kind === 'sp');
        plane.userData.link = { packs, trim: () => hinge.v, set see(v) { for (const p of packs) if (p.see !== v) { p.see = v; p.show(); } },
          step() {
            const d = -3 * (FL.v || 0); if (Math.abs(d - hinge.v) > 1e-4) trim(d);
            for (const [p, o] of [[PF, (FL.v || 0) > 0.002], [PK, (KR0.v || 0) > 0.002], [PW, SP.some(q => (q.v || 0) > 0.002)]]) if (p.open !== o) { p.open = o; p.show(); }
            for (const p of packs) if (p.open || p.see) p.move();
          } };
      })();
