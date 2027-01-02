      {
        const glowTex = (() => {
          const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
          const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.22, 'rgba(255,255,255,0.6)'); g.addColorStop(1, 'rgba(255,255,255,0)');
          x.fillStyle = g; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
        })();
        const ALL = [];
        const lamp = (x, y, z, col, r, glow, on) => {
          const m = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), new THREE.MeshBasicMaterial({ color: col })); m.position.set(x, y, z); m.userData.noFade = m.userData.noFlex = true;
          const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: col, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: on ? 0.9 : 0 }));
          sp.scale.setScalar(glow); sp.position.set(x, y, z); sp.userData.noFade = sp.userData.noFlex = true; sp.renderOrder = 6;
          plane.add(m, sp); const L = { m, sp, col: new THREE.Color(col), base: new THREE.Vector3(x, y, z) }; ALL.push(L); return L;
        };
        const beacons = [lamp(gx(0.0), FY + topY(gx(0.0)) + 0.045, 0, 0xff1a10, 0.05, 1.3, false),
          lamp(gx(16.0), gy(-2.084) - 0.045, 0, 0xff1a10, 0.05, 1.3, false)];
        const sT = S747 * 34.37, yT = sT - WROOT, xL = wingAt(WING_LE, yT), xR = wingAt(WING_TE, yT), yW = wingMidY(sT);
        for (const sg of [-1, 1]) {
          lamp(xL - 0.06, yW, sg * (sT + 0.02), sg < 0 ? 0xff2a1a : 0x1aff5a, 0.035, 0.75, true);
          lamp(xR + 0.03, yW, sg * (sT - 0.02), 0xfff6e0, 0.03, 0.55, true);
        }

        const strobes = [];
        for (const sg of [-1, 1]) strobes.push(lamp(xL - 0.16, yW + 0.012, sg * (sT + 0.03), 0xf2f6ff, 0.028, 2.6, false));
        strobes.push(lamp(-16.5, gy(3.69) + 0.15, 0, 0xf2f6ff, 0.03, 2.2, false));
        const beams = [], beam = (p, dir, sw, glow) => { const L = lamp(p[0], p[1], p[2], 0xfff1d2, 0.034, glow, false); return Object.assign(L, { dir: dir.normalize(), sw, g: glow, k: 0 }); };
        for (const sg of [-1, 1]) {
          const at = (s) => [wingAt(WING_LE, S747 * s - WROOT) + 0.05, wingMidY(S747 * s) - 0.03, sg * S747 * s];
          beams.push(beam(at(3.55), new THREE.Vector3(1, -0.05, 0), 'land', 1.5), beam(at(4.6), new THREE.Vector3(1, -0.05, 0), 'land', 1.5));
          beams.push(beam(at(4.08), new THREE.Vector3(Math.cos(0.35), -0.03, sg * Math.sin(0.35)), 'turnoff', 1.1));
        }
        for (const z of [-0.13, 0.13]) beams.push(beam([NG_X + 0.2 * S747, 0.109 + 2.07 * S747, z * S747], new THREE.Vector3(1, -0.16, 0), 'taxi', 1.0));
        plane.userData.lights = { beacons, strobes, beams, all: ALL };
        for (const b of [...beacons, ...strobes, ...beams]) b.m.material.color.copy(b.col).multiplyScalar(0.3);
      }
      plane.add(pb.build());
      plane.add(eb.build({ cast: false }));

      plane.userData.gear = GEAR_RIG.map((r) => {
        const mk = (name, piv, parent) => {
          const g = new THREE.Group(); g.userData.piv = piv.clone(); g.position.copy(piv); if (parent) g.position.sub(parent.userData.piv);
          const b = r.part[name];
          if (b) { const m = b.build(); m.traverse(o => { o.userData.noFade = true; }); m.position.copy(piv).negate(); g.add(m); }
          (parent || plane).add(g); return g;
        };
        const p = r.pin, strut = mk('strut', p.T), up = mk('up', p.W);
        const G = { strut, up, truck: r.part.truck ? mk('truck', p.TP, strut) : null, lo: mk('lo', p.S, strut), k1: mk('k1', p.K, up), k2: mk('k2', p.L, strut) };
        G.flag = r.part.flag ? mk('flag', p.K, up) : null;
        G.steer = r.part.steer ? mk('steer', p.SG, strut) : null;
        if (r.part.yT) { const O = new THREE.Vector3(); for (const n of ['yT', 'yW', 'yR', 'a2', 'a3', 'a4', 'a5']) G[n] = mk(n, O); }
        G.wheels = r.wheels.map((w) => { const g = mk(w.name, w.c, G.steer || G.truck || strut); g.userData.o = r.part[w.name].o; return g; });
        if (r.kind === 'body' && G.truck) G.truck.rotation.order = 'ZYX';
        G.doors = (r.doors || []).map((d) => {
          const g = new THREE.Group(); g.name = 'gearDoor'; g.position.copy(d.H); g.rotation.order = 'ZYX'; g.rotation.z = d.al; g.rotation.y = d.be || 0; g.add(d.bag.build({ receive: true })); plane.add(g);
          return { g, open: d.open, stay: d.stay, id: d.id + (r.kind === 'nose' ? '' : r.u > 0 ? 'R' : 'L'), hole: { visible: false } };
        });
        return { kind: r.kind, u: r.u, axis: r.axis, pin: p, g: G, J: p.J.clone() };
      });
      {
        const R = plane.userData.gear.find((q) => q.kind === 'nose');
        if (R) for (const f of plane.userData.lights.beams) if (f.sw === 'taxi') for (const o of [f.m, f.sp]) { o.position.sub(R.pin.T); R.g.strut.add(o); }
      }
      cutWells(); buildWells();
      makeTransparent(plane, 0.75);
    })();
    plane.updateMatrixWorld(true);
    const lw = (x, y, z) => plane.localToWorld(new THREE.Vector3(x, y, z));

    function onGround(pts, r, n = 240) {
      const yMin = 0.12 + r + 0.002;
      const sp = new THREE.CatmullRomCurve3(pts, false, 'centripetal').getSpacedPoints(n);
      for (const p of sp) if (p.y < yMin) p.y = yMin;
      return new THREE.CatmullRomCurve3(sp, false, 'centripetal');
    }

    yield;
