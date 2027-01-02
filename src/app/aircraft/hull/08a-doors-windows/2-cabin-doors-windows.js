        const DOOR_X = [26.5, 13.2, 1.44, -10.15, -24.5].map(gx), DW = S747 * 0.55, DH = S747 * 0.975, DYC = hy(1.725);

        const WIN_RUNS = [[-23.2, -10.9], [-9.2, 0.4], [3.58, 3.58], [5.6, 5.6], [6.6, 11.2], [14.7, 25.4], [27.85, 31.9]];
        const WIN_HX = S747 * 0.12, WIN_HH = S747 * 0.17, WIN_YC = hy(1.72);

        const UP_Z = [10.15, 10.64];
        for (let z = 12.64; z <= 19.8; z += 0.508) UP_Z.push(z);
        for (let z = 21.78; z <= 25.85; z += 0.505) UP_Z.push(z);
        const UP_YC = hy(4.32), UP_HH = S747 * 0.16, UD_X = gx(20.8), UD_YC = hy(4.40), UD_HX = S747 * 0.6;
        for (const sd of [1, -1]) {
          for (const [z0, z1] of WIN_RUNS) for (let z = z0; z <= z1 + 1e-6; z += 0.5) {
            const x = gx(z);
            if (DOOR_X.some(dx => Math.abs(x - dx) < DW + 0.12)) continue;
            const [ca, ha] = arcAt(x, WIN_YC, WIN_HH);
            roundWindow(glassT, x, ca, WIN_HX, ha, sd);
          }
          for (const dx of DOOR_X) {
            if (sd > 0 && dx === DOOR_X[4]) continue;

            const [ca, ha] = arcAt(dx, DYC, DH);
            doorSolid(doorT, sd, dx, ca, DW, ha, DTH);
            roundOutline(inkT, sd, dx, ca, DW, ha, 0.02, DTH);
          }
          for (const z of UP_Z) { const x = gx(z), [ca, ha] = humpArc(x, UP_YC, UP_HH); humpWindow(glassT, x, ca, WIN_HX, ha, sd); }

          {
            const [ca, ha] = humpArc(UD_X, UD_YC, DH), Rs = DH * 2 / (2 * ha);
            doorSolid(doorT, sd, UD_X, ca, UD_HX, ha, DTH, null, null, skinPt);
            roundOutline(inkT, sd, UD_X, ca, UD_HX, ha, 0.02, DTH, null, skinPt, Rs);
          }
        }
