      const rs = new THREE.Shape(), NRF = 28;
      for (let i = 0; i <= NRF; i++) { const x = RX0 + (RX1 - RX0) * i / NRF; if (i) rs.lineTo(x, yR(x)); else rs.moveTo(x, yR(x)); }
      for (let i = NRF; i >= 0; i--) { const x = RX0 + (RX1 - RX0) * i / NRF; rs.lineTo(x, yU(x)); }
      const rg = new THREE.ExtrudeGeometry(rs, { depth: LZ + 2 * ROV, bevelEnabled: false });
      rg.translate(0, 0, Z0 - ROV);
      {
        const p = rg.attributes.position, n = rg.attributes.normal;
        for (let i = 0; i < p.count; i++) {
          if (Math.abs(n.getZ(i)) > 0.5 || Math.abs(n.getX(i)) > 0.95) continue;
          const x = p.getX(i), sl = (yR(x + 0.01) - yR(x - 0.01)) / 0.02;
          const up = Math.abs(p.getY(i) - yR(x)) < Math.abs(p.getY(i) - yU(x)) ? 1 : -1, L = Math.hypot(sl, 1);
          n.setXYZ(i, -sl / L * up, up / L, 0);
        }
      }
      rf.add(rg, WHITE, { thresh: 12 });

      const KX0 = 66.6, KX1 = 68.9, KXC = (KX0 + KX1) / 2, KZ0 = Z0 + 3, KZ1 = Z1 - 3, KL = KZ1 - KZ0, KY = 10.5;
      for (const x of [KX0, KX1]) {
        glassBox(0.05, 0.6, KL, x, KY + 0.3, (KZ0 + KZ1) / 2);
        for (let i = 0; i <= 36; i++) tb.P(0.08, 0.64, 0.08, x, KY + 0.3, KZ0 + i * KL / 36, WHITE, { soft: true });
      }
      const KE = KY + 0.6, KR = KE + 0.24;
      { const s = new THREE.Shape(), w = (KX1 - KX0) / 2 + 0.15; s.moveTo(-w, 0); s.lineTo(w, 0); s.lineTo(w, 0.08); s.lineTo(0, KR - KE); s.lineTo(-w, 0.08); s.closePath(); rf.add(new THREE.ExtrudeGeometry(s, { depth: KL + 0.3, bevelEnabled: false }).translate(KXC, KE, KZ0 - 0.15), WHITE, {}); }
      for (const z of [KZ0, KZ1]) rf.P(KX1 - KX0, 0.6, 0.1, KXC, KY + 0.3, z, WHITE, { soft: true });

      const ribs = [], RW = 0.035;
      for (let j = 0; j <= 20; j++) {
        const z = Z0 - ROV + 0.6 + j * (LZ + 2 * ROV - 1.2) / 20;
        for (let i = 0; i < NRF; i++) {
          const xa = RX0 + (RX1 - RX0) * i / NRF, xb = RX0 + (RX1 - RX0) * (i + 1) / NRF;
          if (xb > KX0 - 0.1 && xa < KX1 + 0.1 && z > KZ0 && z < KZ1) continue;
          const ya = yR(xa) + 0.02, yb = yR(xb) + 0.02;
          ribs.push(xa, ya, z - RW, xb, yb, z - RW, xb, yb, z + RW, xa, ya, z - RW, xb, yb, z + RW, xa, ya, z + RW);
        }
      }

      const mem = (ax, ay, bx, by, z, t, col, o = {}) => {
        const L = Math.hypot(bx - ax, by - ay);
        sb.P(L + 0.6 * t, t, t, (ax + bx) / 2, (ay + by) / 2, z, col, Object.assign({ rz: Math.atan2(by - ay, bx - ax) }, o));
      };

      for (const z of ZG) {
        for (let i = 0; i < NPAN; i++) {
          const xa = xT(i), xb = xT(i + 1), xm = (xa + xb) / 2, xn = i < NPAN - 1 ? (xb + xT(i + 2)) / 2 : null;
          mem(xa, yU(xa) - 0.08, xb, yU(xb) - 0.08, z, 0.16, STEEL);
          mem(xa, yU(xa) - 0.08, xm, yBC(xm), z, 0.08, STEEL);
          mem(xm, yBC(xm), xb, yU(xb) - 0.08, z, 0.08, STEEL);
          if (xn !== null) mem(xm, yBC(xm), xn, yBC(xn), z, 0.13, STEEL);
        }
      }

      for (const x of [XB, XC]) {
        const yb = yBC(x) - 2.2, h = yb - FL;
        for (const z of ZG) {
          sb.C(0.2, h, x, FL + h / 2, z, STEEL, { r2: 0.16, seg: 12 });
          for (const s of [-1, 1]) mem(x, yb, x + s * 1.6, yBC(x + s * 1.6), z, 0.13, STEEL);
          sb.C(0.24, 0.12, x, FL + 0.06, z, STEEL, { seg: 12 });
        }
        sb.P(0.15, 0.15, LZ, x, yBC(x), ZM, STEEL, {});
      }

      for (const z of ZG) {
        if (Math.abs(z - R0.z) < 3) continue;
        { const ax = X0 - 0.15, ay = FL + 0.05, bx = RX0 + 1.4, by = yBC(RX0 + 1.4); pb.P(Math.hypot(bx - ax, by - ay) + 0.12, 0.2, 0.2, (ax + bx) / 2, (ay + by) / 2, z, STEEL, { rz: Math.atan2(by - ay, bx - ax) }); }
      }

      for (const z of ZG) for (const x of [XW + 0.45, XB, XC, X1 - 0.5]) {
        if ((x < 60 || x === XB) && z > 17.0 && z < 26.2) continue;
        sb.P(0.42, FB - H0, 0.42, x, (H0 + FB) / 2, z, CREAM, {});
      }
