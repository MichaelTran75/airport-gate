      (function makeAPU() {
        const X0 = gx(-37.5), X1 = -16.6;
        const c0 = cOffX(X0), r0 = rOfX(X0), h0 = kyX(X0) * r0;
        const cE = gy(3.69) - FY, rE = 0.12;
        const sec = (x) => {
          const t = Math.min(1, Math.max(0, (x - X0) / (X1 - X0))), e = t * t * (3 - 2 * t);
          return [c0 + (cE - c0) * e, h0 + (rE - h0) * e, r0 + (rE - r0) * e];
        };
        const put = (g, color, opt = {}) => { const m = edged(g, color, opt); m.position.y = FY; plane.add(m); };
        const shell = (k = 1, seg = 28) => {
          const g = new THREE.CylinderGeometry(1, 1, X0 - X1, seg, 6, true);
          g.rotateZ(Math.PI / 2); g.translate((X0 + X1) / 2, 0, 0);
          const p = g.attributes.position;
          for (let i = 0; i < p.count; i++) {
            const [c, hh, hw] = sec(p.getX(i));
            p.setY(i, c + p.getY(i) * hh * k); p.setZ(i, p.getZ(i) * hw * k);
          }
          g.computeVertexNormals(); return g;
        };
        const frustum = (rF, rA, xF, xA, seg = 24) => {
          const g = new THREE.CylinderGeometry(rA, rF, xF - xA, seg, 1, true);
          g.rotateZ(Math.PI / 2); g.translate((xF + xA) / 2, cE, 0); return g;
        };
        const disc = (rIn, rOut, x) => {
          const g = rIn > 0 ? new THREE.RingGeometry(rIn, rOut, 24) : new THREE.CircleGeometry(rOut, 24);
          g.rotateY(Math.PI / 2); g.translate(x, cE, 0); return g;
        };
        const FLAT = (c) => new THREE.MeshLambertMaterial({ color: c, side: THREE.DoubleSide });
        put(shell(), SILVER, { thresh: 8 });

        { const g = new THREE.CylinderGeometry(1, 1, 0.05, 28, 1, true); g.rotateZ(Math.PI / 2); g.translate(X0 - 0.035, 0, 0);
          const p = g.attributes.position;
          for (let i = 0; i < p.count; i++) { const [c, hh, hw] = sec(p.getX(i)); p.setY(i, c + p.getY(i) * hh * 1.03); p.setZ(i, p.getZ(i) * hw * 1.03); }
          g.computeVertexNormals(); put(g, MID, { thresh: 20 }); }
        const k = rE / 0.1467;
        put(disc(0.1148 * k, 0.1467 * k, X1), MID, { mat: FLAT(MID) });
        put(frustum(0.1075 * k, 0.1148 * k, X1 + 0.325, X1 + 0.01), DARK, { thresh: 20 });

        put(disc(0.0638 * k, 0.1075 * k, X1 + 0.335), SILVER, { mat: FLAT(SILVER) });
        put(frustum(0.0602 * k, 0.0638 * k, X1 + 0.569, X1 + 0.348), DARK_NAVY, { thresh: 20 });
        put(disc(0, 0.0602 * k, X1 + 0.569), DARK_NAVY, { mat: FLAT(DARK_NAVY) });

        { const xd = X0 - 0.09, [c, hh] = sec(xd); put(new THREE.BoxGeometry(0.1, 0.1, 0.025).translate(xd, c - hh + 0.03, 0), DARK, { thresh: 20 }); }

        for (const s of [-1, 1]) {
          const xs = X0 + 0.02, c = cOffX(xs), hw = rOfX(xs), hh = kyX(xs) * hw;
          const capGeo = new THREE.CylinderGeometry(0.035, 0.035, 0.22, 8);
          capGeo.rotateZ(Math.PI / 2); capGeo.translate(xs, c + 0.35 * hh, s * hw * 0.92);
          put(capGeo, MID, { thresh: 15 });
        }
      })();
