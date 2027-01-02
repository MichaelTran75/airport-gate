        const CHX = S747 * 1.32, CHH = S747 * 0.84;
        const [FCA, FHA] = arcAt(CARGO_FWD_X, hy(-0.39), CHH);
        const holeT = [];
        (() => {
          const P = dBound(CARGO_FWD_X, FCA, CHX, FHA), C = fp(CARGO_FWD_X, FCA, 1, 0.005);
          for (let i = 0; i < NDR; i++) {
            const a = P[i], b = P[(i + 1) % NDR];
            const A = fp(a[0], a[1], 1, 0.005), B = fp(b[0], b[1], 1, 0.005);
            holeT.push(C.x, C.y, C.z, A.x, A.y, A.z, B.x, B.y, B.z);
          }
        })();
        roundOutline(inkT, 1, CARGO_FWD_X, FCA, CHX, FHA, 0.02, 0);

        const cdT = [], cdBackT = [], cdInkT = [];
        doorSolid(cdT, 1, CARGO_FWD_X, FCA, CHX, FHA, DTH, null, cdBackT);
        roundOutline(cdInkT, 1, CARGO_FWD_X, FCA, CHX, FHA, 0.02, DTH);
        roundOutline(cdInkT, 1, CARGO_FWD_X, FCA, CHX * 0.88, FHA * 0.88, 0.018, -0.003);
        for (const [cx, yc, hx, hh] of [[gx(-13.0), hy(-0.39), CHX, CHH]]) {
          const [ca, ha] = arcAt(cx, yc, hh);
          doorSolid(doorT, 1, cx, ca, hx, ha, DTH);
          roundOutline(inkT, 1, cx, ca, hx, ha, 0.02, DTH);
        }
        const im = new THREE.Mesh(new THREE.BufferGeometry(), INK);
        im.geometry.setAttribute('position', new THREE.Float32BufferAttribute(inkT, 3));
        im.userData.noFade = true; plane.add(im);
        const GLASS_INK = new THREE.MeshBasicMaterial({ color: GLASS, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
        const gm = new THREE.Mesh(new THREE.BufferGeometry(), GLASS_INK);
        gm.geometry.setAttribute('position', new THREE.Float32BufferAttribute(glassT, 3));
        gm.userData.noFade = true; plane.add(gm);

        const dm2 = new THREE.BufferGeometry();
        dm2.setAttribute('position', new THREE.Float32BufferAttribute(doorT, 3));
        dm2.computeVertexNormals();
        plane.add(new THREE.Mesh(dm2, new THREE.MeshLambertMaterial({ color: CREAM, side: THREE.DoubleSide })));

        const dm3 = new THREE.BufferGeometry();
        dm3.setAttribute('position', new THREE.Float32BufferAttribute(doorBackT, 3));
        dm3.computeVertexNormals();
        plane.add(new THREE.Mesh(dm3, new THREE.MeshLambertMaterial({ color: WHITE, side: THREE.DoubleSide })));

        const hg = new THREE.BufferGeometry();
        hg.setAttribute('position', new THREE.Float32BufferAttribute(holeT, 3));
        const hm = new THREE.Mesh(hg, new THREE.MeshBasicMaterial({
          color: 0x171613, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6
        }));
        hm.userData.noFade = true; plane.add(hm);

        {
          const R = rOfX(CARGO_FWD_X) + 0.03, aT = FCA + FHA, hY = FY + cOffX(CARGO_FWD_X) + kyX(CARGO_FWD_X) * R * Math.sin(aT), hZ = R * Math.cos(aT);
          const g = new THREE.Group(); g.position.set(0, hY, hZ);
          const mk = (tris, mat) => { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(tris, 3)); geo.translate(0, -hY, -hZ); geo.computeVertexNormals(); return new THREE.Mesh(geo, mat); };
          g.add(mk(cdT, new THREE.MeshLambertMaterial({ color: CREAM, side: THREE.DoubleSide })), mk(cdBackT, new THREE.MeshLambertMaterial({ color: WHITE, side: THREE.DoubleSide })));
          const ink = mk(cdInkT, INK); ink.userData.noFade = true; g.add(ink);
          plane.add(g);
          plane.userData.cargoDoor = { g, hole: hm, set(k) { g.rotation.x = -2.5 * k; hm.visible = k > 0.04; } };
          plane.userData.cargoDoor.set(1);
        }

        {
          const W = new THREE.Group(); W.name = 'svcDoors'; plane.add(W);
          const one = (cx, yc, hx, hh) => {
            const [ca, ha] = arcAt(cx, yc, hh), top = fp(cx, ca + ha, 1), A = [], B = [], I = [], H = [], P = dBound(cx, ca, hx, ha), c = fp(cx, ca, 1, 0.005);
            doorSolid(A, 1, cx, ca, hx, ha, DTH, null, B); roundOutline(I, 1, cx, ca, hx, ha, 0.02, DTH);
            for (let i = 0; i < NDR; i++) { const a = P[i], b = P[(i + 1) % NDR], p = fp(a[0], a[1], 1, 0.005), q = fp(b[0], b[1], 1, 0.005); H.push(c.x, c.y, c.z, p.x, p.y, p.z, q.x, q.y, q.z); }
            const mk = (T, m, o) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(T, 3)); if (o) g.translate(0, -top.y, -top.z); g.computeVertexNormals(); return new THREE.Mesh(g, m); };
            const leaf = new THREE.Group(); leaf.position.set(0, top.y, top.z); leaf.add(mk(A, new THREE.MeshLambertMaterial({ color: CREAM, side: THREE.DoubleSide }), 1), mk(B, new THREE.MeshLambertMaterial({ color: WHITE, side: THREE.DoubleSide }), 1));
            const ink = mk(I, INK, 1); ink.userData.noFade = true; leaf.add(ink); const hole = mk(H, hm.material); hole.userData.noFade = true; W.add(leaf, hole);
            return { leaf, hole, top, sill: fp(cx, ca - ha, 1), mid: fp(cx, ca, 1) };
          };
          const T5 = one(DOOR_X[4], DYC, DW, DH);
          { const [cw, hw] = arcAt(DOOR_X[4], hy(2.02), S747 * 0.14), G = [], q = (i) => { const t = i / 16 * Math.PI * 2; return fp(DOOR_X[4] + Math.cos(t) * S747 * 0.1, cw + Math.sin(t) * hw, 1, DTH + 0.03); }, c = fp(DOOR_X[4], cw, 1, DTH + 0.03); for (let i = 0; i < 16; i++) for (const p of [c, q(i), q(i + 1)]) G.push(p.x, p.y - T5.top.y, p.z - T5.top.z);
            const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(G, 3)); g.computeVertexNormals(); T5.leaf.add(new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: 0x3f5060, side: THREE.DoubleSide }))); }
          const BK = one(gx(-19.5), hy(-0.35), S747 * 0.56, S747 * 0.6), sm = (k, a, b) => { k = Math.min(1, Math.max(0, (k - a) / (b - a))); return k * k * (3 - 2 * k); };
          plane.userData.svcDoor = { set(t, b) {
            T5.leaf.position.set(S747 * 1.28 * sm(t, 0.3, 1), T5.top.y, T5.top.z + S747 * 0.34 * sm(t, 0, 0.35)); T5.hole.visible = t > 0.02;
            BK.leaf.rotation.x = 1.25 * sm(b, 0, 1); BK.leaf.visible = b < 0.55; BK.hole.visible = b > 0.02; } };
          plane.userData.svcAt = { tail: T5, bulk: BK, water: fp(gx(-17), -1.02, -1), waste: fp(gx(-28), -1.05, -1) }; plane.userData.svcDoor.set(1, 1);
        }
      })();
