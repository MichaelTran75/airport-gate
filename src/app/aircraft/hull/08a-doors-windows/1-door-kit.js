      (function fuselageInk() {

        const fp = (x, ang, sd, off = 0) => {
          const R = rOfX(x) + 0.03 + off;
          return new THREE.Vector3(x, FY + cOffX(x) + kyX(x) * R * Math.sin(ang), sd * R * Math.cos(ang));
        };
        function strip(tris, railA, railB, N) {
          for (let i = 0; i < N; i++) {
            const t0 = i / N, t1 = (i + 1) / N;
            const a0 = railA(t0), a1 = railA(t1), b0 = railB(t0), b1 = railB(t1);
            tris.push(a0.x, a0.y, a0.z, b0.x, b0.y, b0.z, a1.x, a1.y, a1.z,
              b0.x, b0.y, b0.z, b1.x, b1.y, b1.z, a1.x, a1.y, a1.z);
          }
        }
        const lerp = (a, b, t) => a + (b - a) * t;

        const NW = 16, WSE = [];
        for (let i = 0; i < NW; i++) {
          const t = i / NW * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
          WSE.push([Math.sign(c) * Math.pow(Math.abs(c), 2 / 3.2), Math.sign(s) * Math.pow(Math.abs(s), 2 / 3.2)]);
        }
        function roundWindow(tris, cx, ca, hx, ha, sd) {
          const C = fp(cx, ca, sd);
          for (let i = 0; i < NW; i++) {
            const u = WSE[i], v = WSE[(i + 1) % NW];
            const A = fp(cx + u[0] * hx, ca + u[1] * ha, sd), B = fp(cx + v[0] * hx, ca + v[1] * ha, sd);
            tris.push(C.x, C.y, C.z, A.x, A.y, A.z, B.x, B.y, B.z);
          }
        }

        const NDR = 32, DSE = [];
        for (let i = 0; i < NDR; i++) {
          const t = i / NDR * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
          DSE.push([Math.sign(c) * Math.pow(Math.abs(c), 2 / 4.0), Math.sign(s) * Math.pow(Math.abs(s), 2 / 4.0)]);
        }
        const dBound = (cx, ca, hx, ha) => DSE.map(u => [cx + u[0] * hx, ca + u[1] * ha]);

        function doorSolid(tris, sd, cx, ca, hx, ha, th, xf, backTris, pf = fp) {
          const T = xf || (v => v);
          const P = dBound(cx, ca, hx, ha), C = T(pf(cx, ca, sd, th));
          const C0 = backTris ? T(pf(cx, ca, sd, 0)) : null;
          for (let i = 0; i < NDR; i++) {
            const a = P[i], b = P[(i + 1) % NDR];
            const A = T(pf(a[0], a[1], sd, th)), B = T(pf(b[0], b[1], sd, th));
            const A0 = T(pf(a[0], a[1], sd, 0)), B0 = T(pf(b[0], b[1], sd, 0));
            tris.push(C.x, C.y, C.z, A.x, A.y, A.z, B.x, B.y, B.z);
            tris.push(A0.x, A0.y, A0.z, A.x, A.y, A.z, B.x, B.y, B.z,
              A0.x, A0.y, A0.z, B.x, B.y, B.z, B0.x, B0.y, B0.z);
            if (backTris) backTris.push(C0.x, C0.y, C0.z, B0.x, B0.y, B0.z, A0.x, A0.y, A0.z);
          }
        }

        function roundOutline(tris, sd, cx, ca, hx, ha, w, off, xf, pf = fp, Rs) {
          const T = xf || (v => v);
          const P = dBound(cx, ca, hx, ha), R = Rs || (rOfX(cx) + 0.03 + off) * kyX(cx), h = w / 2;
          for (let i = 0; i < NDR; i++) {
            const a = P[i], b = P[(i + 1) % NDR];
            let dx = b[0] - a[0], ds = (b[1] - a[1]) * R;
            const L = Math.hypot(dx, ds) || 1; dx /= L; ds /= L;
            const nx = -ds * h, ns = dx * h;
            const q = (p, k) => T(pf(p[0] + k * nx, p[1] + k * ns / R, sd, off));
            const A1 = q(a, 1), A2 = q(a, -1), B1 = q(b, 1), B2 = q(b, -1);
            tris.push(A1.x, A1.y, A1.z, A2.x, A2.y, A2.z, B1.x, B1.y, B1.z,
              A2.x, A2.y, A2.z, B2.x, B2.y, B2.z, B1.x, B1.y, B1.z);
          }
        }

        const hinge = (cx, ca, ha, sd, op) => {
          const R = rOfX(cx) + 0.03, aT = ca + ha;
          const hy = FY + cOffX(cx) + kyX(cx) * R * Math.sin(aT), hz = sd * R * Math.cos(aT);
          const co = Math.cos(op), si = Math.sin(op);
          return (v) => {
            const y = v.y - hy, z = v.z - hz;
            return new THREE.Vector3(v.x, hy + y * co - z * si, hz + y * si + z * co);
          };
        };

        const arcAt = (x, yc, hh) => {
          const R = rOfX(x) + 0.03, k = kyX(x), s = Math.max(-0.97, Math.min(0.97, (yc - cOffX(x)) / (k * R)));
          const ca = Math.asin(s); return [ca, hh / (k * R * Math.cos(ca))];
        };

        const skinRaw = (x, phi) => { const r = rOfX(x), d = hullDeform(x, r * Math.sin(phi), r * Math.cos(phi)); return new THREE.Vector3(x, FY + d.y, d.z); };
        const skinPt = (x, phi, sd, off) => {
          const P = skinRaw(x, phi), e = 0.004;
          const n = new THREE.Vector3().crossVectors(skinRaw(x + e, phi).sub(skinRaw(x - e, phi)), skinRaw(x, phi + e).sub(skinRaw(x, phi - e))).normalize();
          if (n.y * (P.y - FY) + n.z * P.z < 0) n.negate();
          P.addScaledVector(n, off); P.z *= sd; return P;
        };
        const phiAt = (x, yRel) => {
          let lo = 0, hi = Math.PI / 2;
          for (let i = 0; i < 32; i++) { const m = (lo + hi) / 2; if (skinRaw(x, m).y - FY < yRel) lo = m; else hi = m; }
          return (lo + hi) / 2;
        };
        function humpWindow(tris, cx, ca, hx, ha, sd) {
          const C = skinPt(cx, ca, sd, 0.03);
          for (let i = 0; i < NW; i++) {
            const u = WSE[i], v = WSE[(i + 1) % NW];
            const A = skinPt(cx + u[0] * hx, ca + u[1] * ha, sd, 0.03), B = skinPt(cx + v[0] * hx, ca + v[1] * ha, sd, 0.03);
            tris.push(C.x, C.y, C.z, A.x, A.y, A.z, B.x, B.y, B.z);
          }
        }
        const humpArc = (x, yc, hh) => { const a0 = phiAt(x, yc - hh), a1 = phiAt(x, yc + hh); return [(a0 + a1) / 2, (a1 - a0) / 2]; };
        const inkT = [], glassT = [], doorT = [], doorBackT = [];
        const DTH = 0.035;
        const hy = (y) => S747 * (y - 1.32);
