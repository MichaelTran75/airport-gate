      {
        const IN = Bag();
        const ECO = 0x6f7f90, BIZ = 0x56616e, FST = 0x8a7355, SHELL = 0xe9e4d6, GAL = 0xd5dce4, ULD = 0xc9cfd6, SCR = 0x26303a;
        const MD = 0.75, UD = 3.43;
        const hwAt = (z, y) => { const c = cM(z), h = hM(z), t = (y - c) / h; return Wm(z) * Math.sqrt(Math.max(0, 1 - t * t)); };

        const skinLathe = (z, y) => {
          const x = gx(z), r = rOfX(x), yl = gy(y) - FY, cy = cOffX(x), ky = kyX(x), hp = humpX(x);
          const ys = (t) => cy + ky * r * Math.sin(t) + (t > 0 && hp > 0 ? hp * lobe(t, x) : 0);
          if (yl <= ys(-Math.PI / 2) || yl >= ys(Math.PI / 2)) return 0;
          let a = -Math.PI / 2, b = Math.PI / 2; for (let k = 0; k < 36; k++) { const m = (a + b) / 2; if (ys(m) < yl) a = m; else b = m; }
          return r * Math.cos((a + b) / 2) / S747;
        };
        const NRING = (() => {
          const by = new Map(); for (let k = 0; k < NOSE_V.length; k += 3) { const w = NOSE_V[k], y = NOSE_V[k + 1], z = +NOSE_V[k + 2].toFixed(3); if (w < -1e-6) continue; if (!by.has(z)) by.set(z, []); by.get(z).push([w, y]); }
          return [...by].filter(([, pts]) => pts.length >= 4).map(([z, pts]) => ({ z, pts: pts.sort((p, q) => Math.atan2(p[1] - 1.32, p[0]) - Math.atan2(q[1] - 1.32, q[0])) })).sort((a, b) => a.z - b.z);
        })();
        const ringHW = (R, y) => { let best = -1; for (let i = 0; i < R.pts.length - 1; i++) { const [w0, y0] = R.pts[i], [w1, y1] = R.pts[i + 1]; if ((y - y0) * (y - y1) <= 0 && y0 !== y1) best = Math.max(best, w0 + (w1 - w0) * (y - y0) / (y1 - y0)); } return best; };
        const skinNose = (z, y) => {
          let lo = null, hi = null;
          for (const R of NRING) { const h = ringHW(R, y); if (h < 0) continue; if (R.z <= z) lo = [R.z, h]; else if (!hi) hi = [R.z, h]; }
          if (!lo && !hi) return 0; if (!lo) return hi[1]; if (!hi) return lo[1];
          return lo[1] + (hi[1] - lo[1]) * (z - lo[0]) / (hi[0] - lo[0]);
        };

        const noseRay = (() => {
          plane.updateMatrixWorld(true);
          const inv = plane.matrixWorld.clone().invert(), XS = gx(25.6), TR = [], v = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
          plane.traverse(o => {
            if (!o.isMesh || !o.geometry || !o.geometry.attributes.position) return;
            const g = o.geometry; if (!g.boundingBox) g.computeBoundingBox(); if (g.boundingBox.max.x < XS - 1) return;
            const m = o.matrixWorld.clone().premultiply(inv), P = g.attributes.position, I = g.index, n = I ? I.count / 3 : P.count / 3;
            for (let t = 0; t < n; t++) {
              for (let k = 0; k < 3; k++) v[k].fromBufferAttribute(P, I ? I.getX(3 * t + k) : 3 * t + k).applyMatrix4(m);
              if (Math.max(v[0].x, v[1].x, v[2].x) < XS || Math.max(v[0].z, v[1].z, v[2].z) < 0) continue;
              TR.push(v[0].x, v[0].y, v[0].z, v[1].x, v[1].y, v[1].z, v[2].x, v[2].y, v[2].z);
            }
          });
          const NB = 96, x0 = XS, x1 = gx(36.0), bs = NB / (x1 - x0), BK = Array.from({ length: NB }, () => []);
          const bi = (x) => Math.max(0, Math.min(NB - 1, Math.floor((x - x0) * bs)));
          for (let q = 0; q < TR.length; q += 9) { const a = Math.min(TR[q], TR[q + 3], TR[q + 6]), b = Math.max(TR[q], TR[q + 3], TR[q + 6]); for (let k = bi(a); k <= bi(b); k++) BK[k].push(q); }
          return (z, y) => {
            const X = gx(z), Y = gy(y); let best = Infinity;
            for (const q of BK[bi(X)]) {
              const ax = TR[q], ay = TR[q + 1], az = TR[q + 2], bx = TR[q + 3], by = TR[q + 4], bz = TR[q + 5], cx = TR[q + 6], cy = TR[q + 7], cz = TR[q + 8], d = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy); if (Math.abs(d) < 1e-12) continue;
              const w1 = ((by - cy) * (X - cx) + (cx - bx) * (Y - cy)) / d, w2 = ((cy - ay) * (X - cx) + (ax - cx) * (Y - cy)) / d, w3 = 1 - w1 - w2;
              if (w1 < -1e-6 || w2 < -1e-6 || w3 < -1e-6) continue;
              const zz = w1 * az + w2 * bz + w3 * cz; if (zz > 1e-4 && zz < best) best = zz;
            }
            return best === Infinity ? 0 : best / S747;
          };
        })();
        const skinHW = (z, y) => z < 25.6 ? skinLathe(z, y) : Math.min(skinLathe(z, y) || Infinity, noseRay(z, y));
        window.__skinHW = skinHW;

        const LINING = 0.07;
        const B = (z, y, l, dz, dy, dl, col, o = {}) => {
          let ez = dz, ey = dy, el = dl;
          if (o.rz) { const c = Math.abs(Math.cos(o.rz)), s = Math.abs(Math.sin(o.rz)); ez = dz * c + dy * s; ey = dz * s + dy * c; }
          if (o.ry) { const c = Math.abs(Math.cos(o.ry)), s = Math.abs(Math.sin(o.ry)); ez = dz * c + dl * s; el = dz * s + dl * c; }
          let hw = Infinity; for (const zz of [z - ez / 2, z, z + ez / 2]) for (const yy of [y - ey / 2, y + ey / 2]) hw = Math.min(hw, skinHW(zz, yy));
          hw -= LINING; if (hw < 0.03) return;
          if (Math.abs(l) + el / 2 > hw) {
            if (el > 2 * hw || Math.abs(l) < 1e-6) { const k = Math.min(1, 2 * hw / el); dl *= k; el *= k; l = 0; if (dl < 0.04) return; }
            else l = Math.sign(l) * (hw - el / 2);
          }
          IN.P(S747 * dz, S747 * dy, S747 * dl, gx(z), gy(y), S747 * l, col, Object.assign({ soft: true }, o));
        };
