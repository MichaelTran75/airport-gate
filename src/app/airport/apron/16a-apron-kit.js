    let APRON_RM = null;
    const CREW = {};
    (function apronKit() {
      const rmb = Bag();

      const cone = (p) => {
        rmb.P(0.25, 0.025, 0.25, p.x, VY + 0.0125, p.z, DARK, { soft: true });
        rmb.C(0.1, 0.35, p.x, VY + 0.2, p.z, ORANGE_GLOW, { r2: 0.02, seg: 10 });
        rmb.C(0.066, 0.062, p.x, VY + 0.236, p.z, WHITE, { r2: 0.055, seg: 10, noEdge: true });
      };
      for (const s of ENG_SPANS) cone(lw(engX(s) + 2.85, 0, -s));
      cone(lw(-18.6, 0, 0)); cone(lw(19.6, 0, -1.4));

      const spots = []; for (const s of [-1, 1]) for (const d of [-1, 1]) spots.push([NG_X, s * 0.4435 * S747, d, true]);
      for (const s of [-1, 1]) for (const w of [-0.56, 0.56]) spots.push([WG_X + 0.735 * S747, s * WG_Z + w * S747, 1, false]);

      APRON_RM = rmb.build(); scene.add(APRON_RM); APRON_RM.userData.chocks = spots;
    })();
