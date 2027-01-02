      const _c = new THREE.Vector3(), _v = new THREE.Vector3(), _d = new THREE.Vector3();
      const set = (e, k, all) => {
        U.f.value.setFromMatrixColumn(plane.matrixWorld, 0).normalize(); U.k.value = k; U.full.value = e > 0 ? 1 : 0; U.e.value = e; for (const o of mer) o.visible = e > 0; const vis = e > 0 || k > 0; for (const o of inside) o.visible = vis; plane.userData.link.see = vis; if (WELLS.see !== vis) { WELLS.see = vis; WELLS.show(); }
        for (const s of sets.values()) if (s.low) s.G.opacity = 1 + (s.low - 1) * e; else if (s.glass) s.W.opacity = 1 - 0.05 * e;
        const sc = 1 / plane.scale.x; if (k > 0) { _c.copy(U.c.value).applyMatrix4(FLEX.inv.value); _v.copy(U.v.value).transformDirection(FLEX.inv.value); }
        for (const it of items) { if (it.at && k > 0) it.c.copy(it.at).applyMatrix4(it.m.matrixWorld).applyMatrix4(FLEX.inv.value);
          const hit = k > 0 && (all || (_d.copy(it.c).sub(_c), _d.addScaledVector(_v, -_d.dot(_v)).length() < it.r + U.r.value * sc)), s = it.s, O = it.O;
          it.m.material = s.low && e > 0 ? s.G : hit ? s.H : s.S; O.visible = hit;
          if (hit) { const f = s.low && e > 0; O.material = f ? s.F : s.G; O.renderOrder = f ? -1.5 : it.ro; }
        }
      };

      const V = [], F = [], add = (p) => V.push(p[0], p[1], p[2]) / 3 - 1, quad = (a, b, c, d, t) => F.push(a, b, c, t, a, c, d, t);
      const loft = (R, t, close = true) => { const I = R.map(r => r.map(add)); for (let i = 0; i < I.length - 1; i++) { const n = I[i].length; for (let j = 0; j < (close ? n : n - 1); j++) quad(I[i][j], I[i][(j + 1) % n], I[i + 1][(j + 1) % n], I[i + 1][j], t); } };
      { const ring = (z) => { const R = []; for (let i = 0; i < 20; i++) { const t = -Math.PI / 2 + (i + 0.5) / 20 * 2 * Math.PI, m = Math.cos(t) < 0, p = HU.at(z, m ? Math.PI - t : t); R.push([p[0], p[1], m ? -p[2] : p[2]]); } return R; };
        loft([Array.from({ length: 20 }, () => [-16.6, gy(3.69), 0]), ...[-37.4, -34, -30, -26, -22, -18, -14, -10, -5, 0, 3, 6, 9, 12, 16, 20, 23, 26, 28, 29.5, 30.5, 31.5, 32.5, 33.5, 34.3, 35, 35.5, 35.85].map(ring)], 1);
        const x0 = gx(-8.96), x1 = gx(15.09), yc = gy(-2.31) + 0.55; loft([[x0, 0.5], [x0 + 2.45, 1], [x1 - 2.45, 1], [x1, 0.55]].map(([x, k]) => Array.from({ length: 12 }, (_, i) => { const t = i / 12 * 2 * Math.PI; return [x, yc + 0.55 * k * Math.sin(t), 1.3 * k * Math.cos(t)]; })), 1);
        for (const T0 of HU.tails) { const at = onEdge, m = new THREE.Matrix4().makeRotationX(T0.flip === null ? 0 : T0.flip ? -Math.PI / 2 : Math.PI / 2).premultiply(T0.root.matrix);
          loft([0, 0.25, 0.5, 0.75, 1].map(f => { const y = f * T0.yMax, l = at(T0.le, y), t = at(T0.te, y), h = T0.D(y, l - t) / 2, x = l + (t - l) * 0.3; return [[l, 0], [x, h], [t, 0], [x, -h]].map(([a, z]) => _p.set(a, y, z).applyMatrix4(m).toArray()); }), 1); }
        for (const P of HU.pyls) { const L = [...P.lower, ...P.upper].map(a => new THREE.Vector2(a[0], a[1])), I = L.map(a => add([a.x, a.y, P.ez])); for (const f of THREE.ShapeUtils.triangulateShape(L, [])) F.push(I[f[0]], I[f[1]], I[f[2]], 1); }
        for (const sg of [-1, 1]) loft([1.5, 3.3, 4, 6, 8.8, 12, 16, 21, 26, 30, 32, 33.3, 34.37].map(s => { const l = wingAt(WING_LE, S747 * s - WROOT), t = wingAt(WING_TE, S747 * s - WROOT), x = l + (t - l) * 0.3, y = wingMidY(S747 * s), h = wingHalfT(x, S747 * s); return [[l, y, sg * S747 * s], [x, y + h, sg * S747 * s], [t, y, sg * S747 * s], [x, y - h, sg * S747 * s]]; }), 1);
        for (const sg of [-1, 1]) for (const E of ENG) loft([[0, 0], [0, 1.4], [0.4, 1.68], [1.6, 1.74], [2.8, 1.66], [4.2, 1.35], [5.5, 0.85], [7.3, 0.05]].map(([d, r]) => Array.from({ length: 14 }, (_, i) => { const t = i / 14 * 2 * Math.PI; return [E.lip - d * S747, E.y + r * S747 * Math.sin(t), sg * E.s + r * S747 * Math.cos(t)]; })), 2);
      }
      const V0 = new Float32Array(V), VF = new Float32Array(V), FI = new Uint16Array(F), sig = [0, 0, 0], O3 = new THREE.Vector3(), D3 = new THREE.Vector3(), hitP = new THREE.Vector3();
      const cast = (o, d) => {
        const f = [FLEX.amp.value, FLEX.asy.value, FLEX.m2.value]; if (f.some((x, i) => Math.abs(x - sig[i]) > 1e-3)) { f.forEach((x, i) => { sig[i] = x; }); for (let i = 0; i < V0.length; i += 3) VF[i + 1] = V0[i + 1] + flexDy(V0[i], V0[i + 2], f[0]); }
        O3.copy(o).applyMatrix4(FLEX.inv.value); D3.copy(d).transformDirection(FLEX.inv.value); const ox = O3.x, oy = O3.y, oz = O3.z, dx = D3.x, dy = D3.y, dz = D3.z; let best = Infinity, tag = 0;
        for (let i = 0; i < FI.length; i += 4) {
          const a = FI[i] * 3, b = FI[i + 1] * 3, c = FI[i + 2] * 3, ax = VF[a], ay = VF[a + 1], az = VF[a + 2], e1x = VF[b] - ax, e1y = VF[b + 1] - ay, e1z = VF[b + 2] - az, e2x = VF[c] - ax, e2y = VF[c + 1] - ay, e2z = VF[c + 2] - az;
          const px = dy * e2z - dz * e2y, py = dz * e2x - dx * e2z, pz = dx * e2y - dy * e2x, det = e1x * px + e1y * py + e1z * pz; if (det < 1e-12 && det > -1e-12) continue;
          const tx = ox - ax, ty = oy - ay, tz = oz - az, u = (tx * px + ty * py + tz * pz) / det; if (u < 0 || u > 1) continue;
          const qx = ty * e1z - tz * e1y, qy = tz * e1x - tx * e1z, qz = tx * e1y - ty * e1x, v = (dx * qx + dy * qy + dz * qz) / det; if (v < 0 || u + v > 1) continue;
          const t = (e2x * qx + e2y * qy + e2z * qz) / det; if (t > 0 && t < best) { best = t; tag = FI[i + 3]; }
        }
        return tag ? { t: tag, p: hitP.set(ox + dx * best, oy + dy * best, oz + dz * best) } : null;
      };
