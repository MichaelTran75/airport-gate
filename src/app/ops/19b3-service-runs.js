    { const add = (n, b) => GBODY.set(svcOf(n).o, Object.assign({ s0: 1 }, b)); add('lav', { f: 1.75, b: 2.02, w: 0.63, ax: -2.3 * WSC, pr: 1.9, slot: 3 }); add('water', { f: 1.75, b: 2.02, w: 0.63, ax: -2.3 * WSC, pr: 1.8, slot: 2 }); add('bulk', { f: 2.08, b: 2.02, w: 0.56, ax: -1.55 * WSC, pr: 1.7, slot: 1 }); add('cater', { f: 2.05, b: 2.0, w: 0.66, ax: -2.3 * WSC, pr: 1.6, slot: 0 }); }
    const svcOrder = ['lav', 'water', 'bulk', 'cater'].map(svcOf), SVX = { bulk: 1, tail: 1 };
    for (const v of SVC.list) { v.home = { p: v.o.position.clone(), ry: v.o.rotation.y }; const dx = v.home.p.x - PPOS.x, dz = v.home.p.z - PPOS.z; v.a = dx * PDIR.x + dz * PDIR.z; v.b = dx * PPERP.x + dz * PPERP.z; v.right = v.b > 0; }
    const slotOf = (v) => { const b = GBODY.get(v.o); return { x: SP.XB[b.slot], z: SP.NOSE + b.f }; }, svcRun = (v) => gseOf(v.o);
    function svcPark(v, on = false) { const q = slotOf(v); v.o.position.set(q.x, VY, q.z); v.o.rotation.set(0, Math.PI / 2, 0); v.o.visible = true; v.k = v.to = v.v = 0; v.link = on; v.set(0); if (v.step) v.step(0, false); }
    const svcClear = () => svcOrder.every(v => { const r = svcRun(v); return !r || r.done || v.o.position.z < -22; }), svcIn = () => svcOrder.every(v => v.link), svcIdle = () => svcOrder.every(v => { const r = svcRun(v); return !r || r.done; });

    function svcDepart() {
      const X = DP.LANE, prev = (i) => () => { const r = svcRun(svcOrder[i - 1]); return !r || r.done || (r.i === r.legs.length - 1 && r.s > 7.5); };
      svcOrder.forEach((v, i) => {
        const b = GBODY.get(v.o), q = slotOf(v), xe = q.x + 4.6, za = q.z - b.ax, legs = [], back = leg([[xe, X], [q.x, X], [q.x, za]], 3.2, -1, { slow: [[0, 40, 2.6]], rest: 0.4 }); let go;
        if (v.right) {
          const a0 = v.a, B1 = 12.2, A1 = a0 + 6; legs.push(leg([SF(a0, v.b - b.ax), SF(a0, B1), SF(A1, B1)], 3, -1, { slow: [[0, 1.6, 0.9], [1.6, 40, 2.7]], rest: 0.4 }));
          const s = SF(A1, B1), zc = s[1] - (s[0] + 44) * PDIR.z / PDIR.x; go = leg([s, [-44, zc], [-44, X], [xe, X]], 3.4, 1);
        } else { const s = SF(v.a - b.ax, v.b), e = SF(-20.6, v.b); go = leg([s, e, [e[0] - 1.6, X], [xe, X]], 3.2, 1, { slow: [[0, 4, 1.0]] }); }
        if (i) { const h = sNear(go.P, SP.XB[b.slot + 1] - 4.2, X); go.holds.push({ s: h, test: prev(i) }); }
        v.to = v.right ? v.to : 0; legs.push(go, back); const lead = v.name === 'cater' ? svcOf('bulk') : null;
        gseRun(v.o, legs, { t0: v.right ? 0.4 : 1.4 + (v.name === 'water' ? 1.2 : 0), glat: 0.95, vm: 4.6, ready: () => v.k < 0.01 && (!lead || (() => { const r = svcRun(lead); return r.done || r.i > 0; })()) });
      });
    }
    function svcArrive() {
      const X = DP.LANE;
      for (const v of SVC.list) { svcPark(v); fadeObj(v.o, 1); }
      ['cater', 'bulk', 'lav', 'water'].map(svcOf).forEach((v, i) => {
        const b = GBODY.get(v.o), q = slotOf(v), za = q.z - b.ax, P0 = [[q.x, za], [q.x, X]]; let L;
        if (v.right) { L = leg([...P0, [-44, X], [-44, -2], SF(v.a, 14.6), SF(v.a, v.b - b.ax)], 3.2, 1); L.holds.push({ s: sNear(L.P, i ? -14 : -20, X), test: arrClear }); }
        else { const x1 = (() => { const a = -5.1, z0 = PPOS.z + PDIR.z * a, t = (X - z0) / PPERP.z; return SF(a, t); })(); L = leg([...P0, x1, SF(-5.1, v.b), SF(v.a - b.ax, v.b)], 3, 1); }
        const n = L.stop - (v.right ? 5 : 3); L.holds.push({ s: n, test: brakeTest }); L.slow.push([0, 5, 1.6], [n, L.stop, 0.75], [n - 7, n, 2.1]); L.away = true;
        gseRun(v.o, [L], { t0: v.right ? i * 3.5 : 1.5 + (i - 2) * 4, vm: 4.6, ready: v.right ? null : v.name === 'water' ? () => arrClear() && svcRun(svcOf('lav')).s > 14 : arrClear, end: () => { v.to = 1; } });
      });
    }

    function svcStep(dt) {
      const dep = GSE.on && GSE.mode === 'dep', arr = GSE.on && GSE.mode === 'arr', tw = (k, to, r) => k + Math.max(-r * dt, Math.min(r * dt, to - k)), C = svcOf('cater'), B = svcOf('bulk');
      if (dep && GSE.t > 0.9) { for (const v of SVC.list) v.link = false; B.to = 0; if (SVX.tail < 0.02) C.to = 0; }
      SVX.tail = tw(SVX.tail, C.link ? 1 : 0, 0.75); SVX.bulk = tw(SVX.bulk, dep ? (B.k > 0.35 ? 1 : 0) : arr ? (arrClear() || B.k > 0 ? 1 : 0) : 1, 0.5); const D = plane.userData.svcDoor; if (SVX.tail !== SVX.t0 || SVX.bulk !== SVX.b0) D.set(SVX.t0 = SVX.tail, SVX.b0 = SVX.bulk);
      for (const v of SVC.list) {
        if (v.k !== v.to) { v.k = tw(v.k, v.to, v.rate); v.set(v.k); } if (arr && v.to === 1 && v.k === 1) v.link = true;
        if (v.step) v.step(dt, v.link && v.k === 1); if (v.hose) v.hose.visible = v.link; if (v.label) for (const q of v.label) q.visible = v.link;
      }
    }
    function svcParkAll() { for (const r of GSE.runs) { const v = SVC.list.find(q => q.o === r.o); if (v) { svcPark(v); r.done = true; } } SVX.tail = SVX.bulk = SVX.t0 = SVX.b0 = 0; plane.userData.svcDoor.set(0, 0); for (const v of SVC.list) { v.link = false; if (v.hose) v.hose.visible = false; } }
    function svcHomeAll() { for (const v of SVC.list) { fadeObj(v.o, 1); v.o.position.copy(v.home.p); v.o.rotation.set(0, v.home.ry, 0); v.k = v.to = 1; v.link = true; v.set(1); } SVX.tail = SVX.bulk = SVX.t0 = SVX.b0 = 1; plane.userData.svcDoor.set(1, 1); fadeObj(bagCart, 1); svcStep(0); }
    window.__svc = { list: SVC.list, X: SVX, clear: svcClear };
