    const lin = (tab, k) => {
      if (k <= tab[0][0]) return tab[0][1];
      for (let i = 0; i < tab.length - 1; i++) if (k <= tab[i + 1][0]) return tab[i][1] + (tab[i + 1][1] - tab[i][1]) * (k - tab[i][0]) / (tab[i + 1][0] - tab[i][0]);
      return tab[tab.length - 1][1];
    };

    const WING_LE_M = [[0, 12.62], [3.3, 12.62], [4, 10.86], [5, 9.60], [6, 8.67], [10, 4.93], [14, 1.26], [20, -4.19], [26, -9.31],
    [30, -12.69], [32, -14.60], [33, -16.11], [34, -18.02], [34.37, -18.75]];
    const WING_TE_M = [[0, -3.29], [3.3, -3.29], [4, -3.52], [6, -4.19], [10, -5.53], [12, -6.37], [16, -8.51], [20, -10.65], [22, -11.78],
    [26, -14.19], [28, -15.40], [30, -16.62], [32, -17.85], [33, -18.56], [34, -19.35], [34.37, -19.65]];
    const WING_MID_GLB = [[0, -0.45], [3.5, -0.42], [5, -0.33], [6, -0.20], [7, -0.05], [8, 0.03], [9, 0.15], [10, 0.27], [11, 0.35],
    [12, 0.415], [14, 0.53], [16, 0.64], [18, 0.755], [20, 0.87], [22, 0.965], [24, 1.05], [26, 1.135], [28, 1.21], [30, 1.30],
    [33, 1.52], [34, 1.71], [34.37, 1.79]];

    const WING_DIH = [[0, 0], [4, 0], [11.93, 0.32], [21.18, 0.885], [34.37, 0.775]];
    const WING_MID_M = [...new Set([...WING_MID_GLB, ...WING_DIH].map(p => p[0]))].sort((a, b) => a - b).map(sp => [sp, lin(WING_MID_GLB, sp) + lin(WING_DIH, sp)]);
    const WING_TC_M = [[0, 0.12], [3.3, 0.12], [10, 0.104], [20, 0.09], [30, 0.082], [34.37, 0.08]];
    const WROOT = 0.5;
    const toWing = (m) => m.map(([s, z]) => [gx(z), Math.max(0, S747 * s - WROOT)]);
    const WING_LE = toWing(WING_LE_M), WING_TE = toWing(WING_TE_M);
    const wingAt = (pts, y) => {
      for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[i], p1 = pts[i + 1];
        if (y >= p0[1] && y <= p1[1] && p1[1] > p0[1]) return p0[0] + (p1[0] - p0[0]) * (y - p0[1]) / (p1[1] - p0[1]);
      }
      return y < pts[0][1] ? pts[0][0] : pts[pts.length - 1][0];
    };
    const wingMidY = (s) => gy(lin(WING_MID_M, s / S747));
    const WY0 = wingMidY(WROOT);
    const wingTc = (y) => lin(WING_TC_M, (y + WROOT) / S747);
    const tChord = (u) => (u < 0.25) ? Math.sin((u / 0.25) * Math.PI / 2) : 1.0 - 0.9 * ((u - 0.25) / 0.75);
    const wingHalfT = (x, s) => {
      const y = s - WROOT, le = wingAt(WING_LE, y), te = wingAt(WING_TE, y), c = le - te;
      return 0.5 * wingTc(y) * c * tChord(Math.min(1, Math.max(0, (le - x) / c)));
    };
    const wingBotY = (x, s) => wingMidY(s) - wingHalfT(x, s);
    window.__wingY = (x, s) => [wingMidY(s), wingHalfT(x, s)];

    const ES = 1.184;
    const ENG = [{ s: S747 * 11.925, lip: gx(8.52), y: gy(-1.52) }, { s: S747 * 21.085, lip: gx(0.19), y: gy(-0.38) }];
    const ENG_SPANS = ENG.map(e => e.s);
    const engOf = (s) => ENG.reduce((a, e) => Math.abs(e.s - s) < Math.abs(a.s - s) ? e : a);
    const engX = (s) => engOf(s).lip - 0.83 * ES;
    const engY = (s) => engOf(s).y;

    const WG_X = gx(-1.64), WG_Z = S747 * 5.5, BG_X = gx(-4.64), BG_Z = S747 * 1.92, NG_X = gx(28.0);
    const TIRE_R = S747 * 0.66, NTIRE_R = S747 * 0.635, BOGIE_GS = 0.529;

    const L1_X = gx(26.5), L1_HALFW = S747 * 2.883, CARGO_FWD_X = gx(17.5);
    const plane = new THREE.Group();
    const fans = [];

    const ENG_SPOOL = [1, 0, 2, 3];
    const compressors = [];
    const ROTOR = { mesh: null, lp: null, hp: null };
    const hpcs = [];
    const allCombMats = [];
    const allFuelRingMats = [];
    const windSimulations = [];
    let FLOW_GEO = null;
    let windFlow = null;
    const enginePointLights = [];

    const revSleeves = [], REV_STROKE = 0.7 * S747;
    plane.position.copy(PPOS); plane.rotation.y = PROT; plane.scale.set(1.1, 1.1, 1.1); scene.add(plane);
