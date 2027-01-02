      (function bellyFairing() {

        const XA = gx(-8.96), XF = gx(15.09), A = 1.3, BH = 0.55, yc = gy(-2.31) + BH;
        const fseg = (rA, rF, xa, xf) => {
          const g = new THREE.CylinderGeometry(rA, rF, xf - xa, 24);
          g.rotateZ(Math.PI / 2); g.scale(1, BH, A); g.translate((xa + xf) / 2, yc, 0);
          pb.add(g, WHITE, { thresh: 14 });
        };
        const x1 = XA + 2.45, x2 = XF - 2.45;
        fseg(0.5, 1.0, XA, x1);
        fseg(1.0, 1.0, x1, x2);
        fseg(1.0, 0.55, x2, XF);

        const zr = A * Math.sqrt(1 - (0.25 / BH) ** 2);
        for (const s of [-1, 1]) pb.P(x2 - x1, 0.05, 0.05, (x1 + x2) / 2, yc + 0.25, s * zr, MID, { soft: true });
      })();

      const bellyLow = (x, l) => {
        const A = 1.3, BH = 0.55, yc = gy(-2.31) + BH, z = zOf(x), k = z > 9.68 ? 1 - 0.45 * (z - 9.68) / 5.41 : z < -3.55 ? 1 - 0.5 * (-3.55 - z) / 5.41 : 1, r = rOfX(x), q = Math.PI / 12, a = l / (A * k);
        const hull = l < r ? FY + hullDeform(x, -Math.sqrt(r * r - l * l), l).y : 99; if (a >= 1 || z < -8.96 || z > 15.09) return hull;
        const i = Math.floor(Math.asin(a) / q), s0 = Math.sin(i * q), s1 = Math.sin((i + 1) * q), c = Math.cos(i * q) + (Math.cos((i + 1) * q) - Math.cos(i * q)) * (a - s0) / (s1 - s0);
        return Math.min(hull, yc - BH * k * c);
      };
      bellyLow.ls = [1, 2, 3, 4, 5].map(i => 1.3 * Math.sin(i * Math.PI / 12));
    yield;
