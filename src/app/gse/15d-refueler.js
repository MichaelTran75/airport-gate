    const GSE_X = {};

    const LOADER_S = 0.39, LOADER_DECK = (gy(-1.23) * 1.1 + 0.05 - 0.12) / LOADER_S;

    function refueler(topM) {
      const b = Bag(); b.spin = []; for (const px of [2.25, -2.3]) for (const s of [-1, 1]) stdWheel(b, px, s * 0.98, 0.5, s); b.spin.forEach(w => { w[4] = w[0] > 0; });
      const g = b.build(), cab = fuelTruck(true); cab.position.set(2.25 - 6.22, -0.04, 0); g.add(cab);
      g.userData.topM = topM; g.userData.hoseIn = [[-0.6, 0.64, 1.26], [-0.6, 0.42, 1.28], [-0.64, 0.2, 1.4], [-0.72, 0.045, 1.62]];
      return g;
    }
