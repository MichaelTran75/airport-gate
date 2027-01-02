      for (const r of GEAR_RIG) if (r.kind !== 'nose') {
        const K = S747, d = { s: r.u, low: bellyLow, ls: bellyLow.ls, xs: [gx(-3.55)] };
        if (r.kind === 'wing') {
          const T = 0.004, F = [[2.7, -1.484], [2.772, -1.41], [2.87, -1.096], [2.862, -0.99]], G = [gx(SLOT[0]), gx(SLOT[1])].map(x => F.map(([l, y], i) => { const n = i < 2 ? 0.7 : 0; return new THREE.Vector3(x, gy(y) - 2.4 * T * n, r.u * (l * K + 2.4 * T * Math.sqrt(1 - n * n))); }));
          const I = G.map(q => q.map((p, i) => new THREE.Vector3(p.x, p.y + 0.8 * T, p.z - r.u * T))).reverse(); if (r.u < 0) { G.reverse(); I.reverse(); } gearDoor(r, { ...d, x0: gx(-0.55), x1: gx(2.45), h: 0.34 * K, e: 2.7 * K, open: 1.5, id: 'wing0', add: [[patchGeo(G, new THREE.Vector3(0, 0.6 * T, -r.u * 0.8 * T)), WHITE], [patchGeo(I), DOOR_IN]] });

          const lo = (z, s) => CHAN.c + CHAN.m * (z - 0.4) + s * CHAN.w, z1 = 0.4 + (CHAN.c + CHAN.w - SLOT[3]) / -CHAN.m, W = (z, l, d) => new THREE.Vector3(gx(z), wingBotY(gx(z), l * K) - d, r.u * l * K), H = W(CHAN.z0, lo(CHAN.z0, 1), 0), E = W(z1, lo(z1, 1), 0).sub(H);
          const al = Math.atan2(E.y, E.x), be = -Math.atan2(E.z, Math.hypot(E.x, E.y)), q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, be, al, 'ZYX')).invert(), zs = [CHAN.z0, 0, 0.399, 0.401, 0.7, z1 - 0.02], b = Bag();
          const face = (d, rev) => { const P = zs.map(z => [0, 0.5, 1].map(t => { const a = lo(z, 1) - 0.01, i = z < 0.4 ? lo(z, -1) + 0.01 : SLOT[3]; return W(z, a + (i - a) * t, d).sub(H).applyQuaternion(q); })); return (r.u > 0) === !rev ? P : P.reverse(); };
          b.add(patchGeo(face(0.004)), WHITE, { thresh: 30 }); b.add(patchGeo(face(-0.006, true)), DOOR_IN, { thresh: 30, soft: true }); r.doors.push({ bag: b, H, al, be, open: r.u * 1.35, id: 'chan' });
        }
        else {
          gearDoor(r, { ...d, x0: gx(-2.6), x1: gx(-0.6), xs: [], h: 0.34 * K, e: 2.37 * K, open: 1.5, id: 'body0' });
          gearDoor(r, { ...d, x0: gx(-4.22), x1: gx(-2.63), h: 0.34 * K, e: 1.2 * K, open: 1.5, id: 'body1' });
          gearDoor(r, { ...d, x0: gx(-5.05), x1: gx(-2.63), h: 2.37 * K, e: 1.23 * K, open: 2.15, stay: true, nl: 14, id: 'body2' });
        }
      }
