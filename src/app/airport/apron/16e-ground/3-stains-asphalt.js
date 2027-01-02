      {
        const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.5, 'rgba(255,255,255,0.6)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64);
        const P = [], U = [], blob = (x, z, w, d, ry) => { const Q = quadAt(x, z, w, d, ry), V = [[0, 0], [1, 0], [1, 1], [0, 1]]; for (const i of [0, 2, 1, 0, 3, 2]) { P.push(Q[i][0], 0.1248, Q[i][1]); U.push(...V[i]); } };
        for (const b of [-2.95, -2.55, -1.15, -0.75, 0.75, 1.15, 2.55, 2.95]) for (let a = -34; a < 0; a += 5) blob(...xz(a + rnd() * 3, b + (rnd() - 0.5) * 0.12), 6 + rnd() * 7, 0.22, PROT);
        for (const b of [-0.2, 0.2]) for (let a = -26; a < 14; a += 7) blob(...xz(a + rnd() * 4, b), 6 + rnd() * 5, 0.12, PROT);
        for (let i = 0; i < 26; i++) { const p = xz(-12 + rnd() * 30, (rnd() - 0.5) * 24), r = 0.2 + rnd() * 0.7; blob(...p, r * (1 + rnd()), r, rnd() * 3); blob(...p, r * 0.5, r * 0.4, rnd() * 3); }
        const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
        const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x3a2c1e, map: new THREE.CanvasTexture(c), transparent: true, opacity: 0.07, depthWrite: false, toneMapped: false })); m.renderOrder = -3; m.name = 'ground-stain'; scene.add(m);
      }

      for (const [z0, z1] of [[42, 70], [-47, -42]]) { let i = 0; for (let z = z0; z < z1; z += 2.25) { if (z > z0) seg([-60, z], [36, z], 0.0155, 'f'); for (let x = -48 + (i++ % 2) * 12; x < 36; x += 24) seg([x, z], [x, Math.min(z1, z + 2.25)], 0.0155, 'f'); } }
      A.build(0, 'ground'); B.build(2.5, 'ground2'); APX.put(K, scene, { name: 'ground-ink' }); APX.put(R, scene, { name: 'ground-ink2', min: 6 });
    })();
