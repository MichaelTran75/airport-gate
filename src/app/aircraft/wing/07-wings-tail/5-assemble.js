      for (const sgn of [1, -1]) {

        const lePts = WING_LE, tePts = WING_TE;
        const WD = (y, c) => wingTc(y) * c;
        const wMid = (y) => (sgn < 0 ? 1 : -1) * (wingMidY(y + WROOT) - WY0);
        wingStruct(sgn);
        const wing = new THREE.Group(); wing.position.set(0.0, WY0, sgn * WROOT); wing.userData.isWing = true;
        plane.add(wing);
        beginInk();
        const wp = (y0, y1, u0, u1) => addWingPanel(wing, lePts, tePts, WD, y0, y1, u0, u1, sgn < 0, wMid);
        wp(3.9, 4.25, 0.30, 0.38); wp(7.6, 7.95, 0.32, 0.40);
        endInk(wing, sgn < 0);

        const hlePts = [[-12.4, 0], [gx(-28.22), S747 * 2.3 - 0.3], [gx(-28.97), S747 * 2.8 - 0.3], [gx(-36.57), S747 * 10.8 - 0.3], [gx(-36.85), S747 * 11.03 - 0.3]];
        const htePts = [[gx(-36.47), 0], [gx(-37.03), S747 * 2.8 - 0.3], [gx(-39.19), S747 * 10.8 - 0.3], [gx(-39.25), S747 * 11.03 - 0.3]];
        const HD = (y, c) => 0.09 * c;
        const hs = tailSurf(hlePts, htePts, HD, hlePts[hlePts.length - 1][1], [[0.5, 2.39], [2.41, 4.5]], 0.70, sgn < 0, 'el');

        hs.position.set(0, gy(3.60) - (S747 * 2.8 - 0.3) * 0.131, sgn * 0.3); hs.rotation.x = -sgn * Math.atan(0.131);
        hs.userData.isWing = true;
        plane.add(hs);

        const CANOE = [
          [6.28, [[1.68, 0, 0, 0], [0.78, 0.245, 0, 0.36], [-0.73, 0.40, 0, 0.69], [-2.20, 0.435, 0, 0.80], [-3.07, 0.435, 0, 0.88], [-4.06, 0.405, 0, 0.87]],
            [[-4.49, 0.32, -0.07, -0.80], [-5.39, 0.01, -0.41, -0.52]]],
          [8.82, [[1.17, 0, 0, 0], [0.27, 0.235, 0, 0.34], [-1.24, 0.395, 0, 0.63], [-2.71, 0.43, 0, 0.81], [-3.83, 0.435, 0, 0.87], [-5.01, 0.41, 0, 0.85]],
            [[-5.43, 0.315, -0.07, -0.78], [-6.33, 0.01, -0.41, -0.52]]],
          [14.82, [[-2.97, 0, 0, 0], [-3.87, 0.205, 0, 0.26], [-4.70, 0.285, 0, 0.41], [-5.89, 0.355, 0, 0.56], [-6.83, 0.355, 0, 0.63], [-7.70, 0.345, 0, 0.66]],
            [[-8.33, 0.265, -0.10, -0.59], [-9.08, 0.01, -0.36, -0.46]]],
          [18.25, [[-5.69, 0, 0, 0], [-6.59, 0.185, 0, 0.29], [-7.40, 0.24, 0, 0.44], [-8.48, 0.31, 0, 0.57], [-9.55, 0.315, 0, 0.59]],
            [[-10.22, 0.245, -0.09, -0.53], [-11.00, 0.01, -0.30, -0.39]]]];
        for (const [sp, under, aft] of CANOE) {
          const fz = S747 * sp, xTE = wingAt(WING_TE, fz - WROOT), yTE = wingBotY(xTE + 1e-3, fz);
          const st = [...under.map(([z, hw, , dp]) => { const x = gx(z), yb = wingBotY(x, fz); return [x, S747 * hw, yb + 0.05, yb - S747 * dp]; }),
            ...aft.map(([z, hw, tp, bt]) => [gx(z), S747 * hw, yTE + S747 * tp, yTE + S747 * bt])];
          const cr = (k, j, t) => {
            const P = (i) => st[Math.max(0, Math.min(st.length - 1, i))][j], p0 = P(k - 1), p1 = P(k), p2 = P(k + 1), p3 = P(k + 2);
            return 0.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t * t * t);
          };
          const ax = []; WS.canoe.push({ s: sgn * fz, ax });
          for (let k = 0; k < st.length - 1; k++) for (let q = 0; q < (k === st.length - 2 ? 5 : 4); q++) {
            const t = q / 4, tp = cr(k, 2, t), bt = Math.min(cr(k, 3, t), tp - 0.002); ax.push([cr(k, 0, t), (tp + bt) / 2, Math.max(0.002, cr(k, 1, t)), (tp - bt) / 2]);
          }
          canoeSplit(sgn, sp, ax);
        }
      }
      { const WB = wb.build({ cast: false }); WB.traverse(o => { o.userData.noFade = true; }); plane.add(WB); }

      const FIN_K = (15.15 - 4.6) / (14.59 - 4.6), FIN_Y0 = gy(4.6), fy = (y) => S747 * (y - 4.6) * FIN_K;
      const flePts = [[-9.4, 0], [gx(-22.58), fy(4.75)], [gx(-23.36), fy(4.9)], [gx(-24.44), fy(5.2)], [gx(-24.98), fy(5.5)],
      [gx(-25.58), fy(6.0)], [gx(-35.22), fy(14.0)], [gx(-35.91), fy(14.5)], [gx(-36.68), fy(14.58)]];
      const ftePts = [[-15.62, 0], [gx(-35.99), fy(4.9)], [gx(-36.43), fy(6.0)], [gx(-39.67), fy(14.0)], [gx(-39.87), fy(14.5)], [gx(-39.9), fy(14.58)]];
      const FD = (y, c) => 0.12 * c;
      const fin = tailSurf(flePts, ftePts, FD, flePts[flePts.length - 1][1], [[0.3, 2.28], [2.32, 4.3]], 0.68, null, 'ru'); fin.position.set(0, FIN_Y0, 0);
      fin.userData.isWing = true;
      plane.add(fin);
