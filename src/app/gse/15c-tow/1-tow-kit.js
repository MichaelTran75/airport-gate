    const TW = { ORG: 0xd98a3a, RED: 0xa63a2a, STEEL: SILVER, ALU: 0xdcd5c3, EYE: 2.206, PIV: 0.85, RR: 0.035 }, NE = { noEdge: true };
    const twV = (a) => new THREE.Vector3(a[0], a[1], a[2]);
    const twRod = (b, a, c, r, col, s = 7) => gRod(b, twV(a), twV(c), r, r, col, s, NE);
    const twPath = (b, pts, r, col, s = 6) => { for (let i = 0; i < pts.length - 1; i++) twRod(b, pts[i], pts[i + 1], r, col, s); };
    const twHaz = (b, ax, x0, x1, y, o, h) => { const n = Math.max(3, Math.round(Math.abs(x1 - x0) / 0.14)), w = Math.abs(x1 - x0) / n; for (let i = 0; i < n; i++) { const p = x0 + (i + 0.5) * (x1 - x0) / n, c = i % 2 ? DARK : TW.ORG; ax === 'x' ? b.P(w * 0.92, h, 0.012, p, y, o, c, NE) : b.P(0.012, h, w * 0.92, o, y, p, c, NE); } };

    function twArch(b, x, y, zIn, s, R, w, col, y0) {
      const S = new THREE.Shape(), a = 0.12; S.absarc(0, 0, R + 0.045, a, Math.PI - a, false); S.absarc(0, 0, R, Math.PI - a, a, true);
      const g = new THREE.ExtrudeGeometry(S, { depth: w, bevelEnabled: false, curveSegments: 14 }); g.translate(x, y, s > 0 ? zIn : -zIn - w); b.add(g, col, { thresh: 40, soft: true });
      const H = new THREE.Shape(), t = Math.asin(Math.max(-1, (y0 - y) / R)); H.absarc(0, 0, R, t, Math.PI - t, false); const h = new THREE.ShapeGeometry(H, 16); if (s < 0) h.rotateY(Math.PI); h.translate(x, y, s * (zIn + 0.008)); b.add(h, DARK, NE);
    }
