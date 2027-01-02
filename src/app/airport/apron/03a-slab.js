    const slab = box(154.8, 4.106, 116.8, 0x8a7355, { receive: true }); slab.position.set(17.5, -2.313, 11.5); scene.add(slab);
    const top = box(155, 0.5, 117, 0xfbf9f1, { receive: true, soft: true }); top.position.set(17.5, -0.25, 11.5); scene.add(top);
    const stand = box(96, 0.12, 84, 0xF3EFE0, { receive: true, soft: true, cast: false }); stand.position.set(-12, 0.06, 0); scene.add(stand);
    const walk = box(38, 0.14, 117, 0xF3EFE0, { receive: true, soft: true, cast: false }); walk.position.set(70, 0.07, 11.5); scene.add(walk);

    { const [, yx, y0, y1] = DP.YARD, s = new THREE.Shape([[36, -47], [51, -47], [51, 70], [36, 70], [36, y1], [yx, y1], [yx, y0], [36, y0]].map(([x, z]) => new THREE.Vector2(x, -z)));
      const shoulder = edged(new THREE.ExtrudeGeometry(s, { depth: 0.13, bevelEnabled: false }).rotateX(-Math.PI / 2), 0xfbf9f1, { receive: true, soft: true, cast: false }); scene.add(shoulder);
      const pad = new THREE.Mesh(new THREE.BoxGeometry(yx - 36, 0.12, y1 - y0), new THREE.MeshLambertMaterial({ color: 0xF3EFE0 })); pad.position.set((36 + yx) / 2, 0.06, (y0 + y1) / 2); pad.receiveShadow = true; pad.name = 'depot-pad'; scene.add(pad); }

    (function joints() {
      const pts = [];
      for (let x = -56; x <= 32; x += 11) for (const [a, b] of [[x > DP.YARD[0] ? DP.YARD[3] : -42, 41.18], [41.62, 42]]) pts.push(new THREE.Vector3(x, 0.14, a), new THREE.Vector3(x, 0.14, b));
      for (let z = -42; z <= 42; z += 12) pts.push(new THREE.Vector3(-58, 0.14, z), new THREE.Vector3(z < DP.YARD[3] ? DP.YARD[0] : 34, 0.14, z));
      scene.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), LINE_FAINT));
    })();

    const PROT = -0.55, PPOS = new THREE.Vector3(-16, 0, -2);
    const PDIR = new THREE.Vector3(Math.cos(PROT), 0, -Math.sin(PROT));
    const PPERP = new THREE.Vector3(-PDIR.z, 0, PDIR.x);

    const S747 = 0.453;
    const gx = (z) => S747 * z + 0.606;
    const gy = (y) => S747 * (y + 4.09) + 0.109;
    const FY = gy(1.32);
