      const frame = (q, x0, x1) => {
        const L = x1 - x0, xc = (x0 + x1) / 2; q.P(L, 0.05, 2.62, xc, -0.05, 0, CREAM, { soft: true });
        for (const s of [-1, 1]) { q.P(L, 0.2, 0.07, xc, -0.05, s * 1.345, WHITE, { soft: true }); q.P(L, 0.03, 0.05, xc, 0.115, s * 1.345, STEEL, { noEdge: true }); q.P(L - 0.2, 0.05, 0.015, xc, -0.06, s * 1.385, PAINT, { noEdge: true }); for (let x = x0 + 0.25; x < x1; x += 0.5) bolt(q, x, 0.02, s * 1.385, 'z', 0.02); q.P(L, 0.1, 0.09, xc, -0.13, s * 0.8, MID, { soft: true }); }
        q.P(L, 0.05, 0.1, xc, 0.0, 0, MID, { soft: true }); for (let x = x0 + 0.4; x < x1 - 0.2; x += 0.8) q.P(0.09, 0.09, 2.6, x, -0.12, 0, MID, { soft: true });
      };
      const rg = (() => { const g = new THREE.CylinderGeometry(LD_G.roll, LD_G.roll, 1.2, 12).toNonIndexed(), n = g.attributes.position.count, p = g.attributes.position, c = new Float32Array(n * 3), k = new THREE.Color(); for (let i = 0; i < n; i += 3) { const a = Math.atan2(p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2), p.getX(i) + p.getX(i + 1) + p.getX(i + 2)), d = Math.abs(((a / Math.PI * 2) % 2 + 2) % 2 - 1) < 0.28; k.set(d ? 0x8c7d68 : 0xece6d6); for (let j = 0; j < 3; j++) k.toArray(c, (i + j) * 3); } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.rotateX(Math.PI / 2); stripUV(g); return g; })();
      const rm = new THREE.MeshLambertMaterial({ vertexColors: true }), rollers = [];
      const belt = (grp, x0, x1) => { const n = Math.round((x1 - x0 - 0.2) / 0.3), im = new THREE.InstancedMesh(rg, rm, (n + 1) * 2), xs = []; for (let i = 0; i <= n; i++) for (const s of [-1, 1]) xs.push([x0 + 0.1 + i * (x1 - x0 - 0.2) / n, s * 0.66]); im.receiveShadow = true; im.frustumCulled = false; grp.add(im); rollers.push({ im, xs, a: 0, last: null }); };
      const deckM = new THREE.Group(), deckF = new THREE.Group(); root.add(deckM, deckF);
      { const q = Bag(); frame(q, LD_G.x0, LD_G.x1); for (const s of [-1, 1]) { hazard(q, LD_G.x0 + 0.05, LD_G.x0 + 1.25, -0.05, s * 1.385, 0.14, s); q.P(0.16, 0.1, 0.1, LD_G.x0 + 0.1, -0.16, s * 1.2, DARK, {}); q.P(3.3, 0.03, 0.12, -3.9, -0.2, s * 0.95, STEEL, { noEdge: true }); q.P(0.26, 0.2, 0.05, X1, -0.18, s * 0.92, MID, { soft: true }); } q.P(0.05, 0.1, 0.16, LD_G.x0 - 0.02, -0.06, 1.05, 0xc23a2a, {}); q.P(0.05, 0.1, 0.16, LD_G.x0 - 0.02, -0.06, -1.05, 0xc23a2a, {}); deckM.add(q.build()); belt(deckM, LD_G.x0, LD_G.x1); }
      { const q = Bag(), P0 = 2.5, P1 = 4.0, RZ = 1.44; frame(q, LD_G.f0, LD_G.f1);

        const rail = (x0, x1, z) => { const n = Math.max(1, Math.round((x1 - x0) / 1.1)); for (const y of [1.25, 0.72]) rod(q, [x0, y, z], [x1, y, z], 0.03, MID); q.P(x1 - x0, 0.12, 0.02, (x0 + x1) / 2, 0.14, z, ORG, { soft: true }); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; rod(q, [x, -0.1, z], [x, 1.25, z], 0.032, MID); q.P(0.12, 0.12, 0.05, x, -0.02, z - Math.sign(z) * 0.03, MID, { noEdge: true }); } };
        rail(1.0, 5.6, -RZ); rail(P1 + 0.05, 5.6, RZ); rail(1.95, P0 - 0.05, RZ);
        for (const s of [-1, 1]) { rod(q, [LX + s * 0.36, -0.2, LZ], [LX + s * 0.36, 1.25, LZ], 0.03, MID); q.P(0.26, 0.2, 0.05, X2, -0.18, s * 0.76, MID, { soft: true }); q.P(1.7, 0.03, 0.12, 4.3, -0.2, s * 0.8, STEEL, { noEdge: true }); }
        ladder(q, -2.75, -0.12, 0.27, LZ); rod(q, [LX - 0.36, 0.8, LZ], [LX + 0.36, 0.66, LZ], 0.014, ORG, 6);

        const cx = (P0 + P1) / 2, z0 = 1.42, z1 = 2.36, zc = (z0 + z1) / 2; q.P(P1 - P0, 0.05, z1 - z0, cx, 0.0, zc, CREAM, { soft: true }); for (let i = 0; i < 11; i++) q.P(0.02, 0.012, z1 - z0 - 0.06, P0 + 0.08 + i * 0.134, 0.03, zc, PAINT, { noEdge: true });
        for (const x of [P0, P1]) { q.P(0.05, 0.12, z1 - z0, x, -0.02, zc, WHITE, { soft: true }); rod(q, [x, -0.55, 1.3], [x, -0.05, z1 - 0.1], 0.035, MID); for (const y of [1.2, 0.68]) rod(q, [x, y, z0 + 0.05], [x, y, z1], 0.028, MID); for (const z of [z0 + 0.05, z1]) rod(q, [x, 0, z], [x, 1.2, z], 0.03, MID); }
        for (const y of [1.2, 0.68]) rod(q, [P0, y, z1], [P1, y, z1], 0.028, MID); q.P(P1 - P0, 0.12, 0.02, cx, 0.1, z1, ORG, { soft: true });

        q.P(0.34, 0.86, 0.56, 3.66, 0.45, 1.9, CREAM, { soft: true }); q.P(0.44, 0.05, 0.66, 3.62, 0.93, 1.9, DARK, { rz: 0.35, soft: true }); q.P(0.02, 0.34, 0.4, 3.485, 0.5, 1.9, MID, { soft: true });
        for (let i = 0; i < 3; i++) q.C(0.045, 0.02, 3.72, 0.985, 1.72 + i * 0.12, WHITE, { seg: 12, noEdge: true }); for (let i = 0; i < 6; i++) q.C(0.018, 0.03, 3.6 - (i % 2) * 0.06, 0.945 - (i % 2) * 0.02, 1.98 + (i >> 1) * 0.07, [0xc23a2a, 0x3f8a4f, ORG][i % 3], { seg: 8, noEdge: true });
        rod(q, [P1, 1.2, z1], [P1, 2.35, z1], 0.028, MID); q.P(0.14, 0.12, 0.16, P1 + 0.02, 2.2, z1 - 0.02, DARK, {}); q.P(0.02, 0.09, 0.12, P1 + 0.1, 2.2, z1 - 0.02, WHITE, { noEdge: true }); q.C(0.08, 0.06, P1, 2.38, z1, DARK, { seg: 12 }); q.C(0.06, 0.12, P1, 2.46, z1, ORANGE_GLOW, { seg: 12 });
        for (const s of [-1, 1]) { q.P(0.12, 0.16, 0.24, LD_G.f1 - 0.02, -0.04, s * 1.15, DARK, { soft: true }); hazard(q, 5.75, 7.05, -0.05, s * 1.385, 0.14, s); }
        deckF.add(q.build()); belt(deckF, LD_G.f0, LD_G.f1); }

      const hinge = (par, x, y, fn) => { const q = Bag(); fn(q); const g = q.build(); g.position.set(x, y, 0); par.add(g); return g; };
      const stop = hinge(deckM, LD_G.x0 + 0.02, 0.03, q => { q.C(0.03, 2.5, 0, 0, 0, STEEL, { axis: 'z', seg: 8 }); for (const z of [-0.95, -0.32, 0.32, 0.95]) { q.P(0.05, 0.3, 0.2, 0, 0.16, z, ORG, {}); q.P(0.03, 0.14, 0.18, 0.035, 0.22, z, DARK, { noEdge: true }); } });
      const flap = hinge(deckF, LD_G.f1, 0.06, q => { q.C(0.03, 2.4, 0, 0, 0, STEEL, { axis: 'z', seg: 8 }); q.P(0.5, 0.03, 2.3, 0.26, 0, 0, CREAM, { soft: true }); for (let i = 0; i < 8; i++) q.P(0.4, 0.012, 0.03, 0.26, 0.02, -0.98 + i * 0.28, PAINT, { noEdge: true }); });

      const jacks = []; for (const x of [-5.35, 4.75]) { const q0 = Bag(), q1 = Bag(); for (const s of [-1, 1]) { q0.C(0.09, 0.42, x, 0.42, s * 1.27, MID, { seg: 12 }); q0.P(0.16, 0.14, 0.16, x, 0.3, s * 1.18, MID, { soft: true }); q0.C(0.1, 0.05, x, 0.64, s * 1.27, DARK, { seg: 12 }); q1.C(0.055, 0.4, x, 0.22, s * 1.27, STEEL, { seg: 10 }); q1.C(0.17, 0.035, x, 0.02, s * 1.27, DARK, { seg: 14 }); } root.add(q0.build()); const g = q1.build(); root.add(g); jacks.push(g); }

      const wheel = (() => { const q = Bag(), t = new THREE.TorusGeometry(0.17, 0.022, 8, 24); t.rotateX(Math.PI / 2); q.add(t, DARK, { thresh: 40 }); for (let i = 0; i < 3; i++) q.P(0.17, 0.02, 0.03, 0.085 * Math.cos(i * 2.094), 0, -0.085 * Math.sin(i * 2.094), MID, { ry: i * 2.094, noEdge: true }); q.C(0.035, 0.05, 0, 0, 0, MID, { seg: 10 }); const g = new THREE.Group(), w = q.build(); g.add(w); g.position.set(3.44, 1.04, 1.72); g.rotation.z = 0.6; deckF.add(g); return w; })();
      const lever = (() => { const q = Bag(); q.C(0.014, 0.2, 0, 0.1, 0, STEEL, { seg: 6 }); q.C(0.03, 0.05, 0, 0.21, 0, DARK, { seg: 10 }); const g = q.build(); g.position.set(3.55, 0.93, 2.1); deckF.add(g); return g; })();

      const bU = Bag(); ld3(bU, 0, 0, 0, -Math.PI / 2, 0.9966 / (2.05 * LOADER_S)); const uld = new THREE.Group(); uld.add(bU.build()); uld.position.set(-3, LD_G.top, 0); root.add(uld);
      root.userData.lift = { sc, deckM, deckF, rollers, stop, flap, jacks, wheel, lever, uld, yMin: yB1 + 0.36, yTop: dY };
      return root;
    }
