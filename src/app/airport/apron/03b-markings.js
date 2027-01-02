    (function paint() {
      const pb = Bag();
      const strip = (w, d, x, z, ry = 0, c = PAINT) => pb.P(w, 0.002, d, x, 0.141, z, c, { ry, noEdge: true });

      for (let t = -50; t <= -24; t += 5.4) strip(3.3, 0.5, PPOS.x + PDIR.x * t, PPOS.z + PDIR.z * t, PROT);
      strip(42, 0.5, PPOS.x, PPOS.z, PROT);
      strip(0.5, 7, PPOS.x + PDIR.x * 21.5, PPOS.z + PDIR.z * 21.5, PROT);

      for (const s of [-1, 1]) strip(56, 0.35, PPOS.x - PDIR.x * 4 + PPERP.x * 17 * s, PPOS.z - PDIR.z * 4 + PPERP.z * 17 * s, PROT + s * 0.16);

      strip(0.4, 117, 44.5, 11.5); strip(0.4, 117, 55.5, 11.5);
      for (let z = -42; z <= 63; z += 7) strip(0.35, 3.2, 50, z);

      for (let i = 0; i < 7; i++) strip(8.5, 0.8, 47.5, 3 + i * 2.2, 0.62);

      for (const x of [89.35, 94.6]) pb.P(0.22, 0.002, 116, x, 0.004, 11.5, PAINT, { noEdge: true });
      for (let z = -45; z <= 68; z += 6) pb.P(0.2, 0.002, 2.6, 91.95, 0.004, z, PAINT, { noEdge: true });
      scene.add(pb.build({ cast: false, receive: true }));

      const BACK = [-PDIR.x, -PDIR.z];
      { const t = -41, o = -5.4; paintText('A1', PPOS.x + PDIR.x * t + PPERP.x * o, PPOS.z + PDIR.z * t + PPERP.z * o, 5.0, BACK); }

    })();
