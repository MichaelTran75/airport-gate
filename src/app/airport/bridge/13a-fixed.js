    const D = lw(L1_X, gy(1.725), -(L1_HALFW + 0.03));
    const NOUT = new THREE.Vector3(-Math.sin(PROT), 0, -Math.cos(PROT));
    const R0 = new THREE.Vector3(20, 0, -14);
    const FLR = 2.3, FLC = gy(0.75) * 1.1 - 0.02;

    let telGroup, cabGroup, bellowsMeshes = [];
    const BRIDGE = {};
    let lenConnected = 0;

    (function jetBridge() {
      const g = new THREE.Group(); scene.add(g);

      const T = D.clone().add(NOUT.clone().multiplyScalar(2.1));
      const dx = T.x - R0.x, dz = T.z - R0.z, len = Math.hypot(dx, dz);
      const lenS = Math.hypot(len, FLC - FLR), hd = Math.atan2(-dz, dx);
      lenConnected = len;
      const CUR = [0.66, 1.05];

      const VCB = new THREE.MeshLambertMaterial({ vertexColors: true });
      function tint(q, hex) { const c = new THREE.Color(hex), n = q.attributes.position.count, A = new Float32Array(n * 3); for (let i = 0; i < n; i++) { A[i * 3] = c.r; A[i * 3 + 1] = c.g; A[i * 3 + 2] = c.b; } q.setAttribute('color', new THREE.BufferAttribute(A, 3)); return q; }
      function fuse(gr, mat = VCB) {
        const ms = gr.children.filter(m => m.isMesh); if (!ms.length) return gr;
        const m = new THREE.Mesh(mergeGeometries(ms.map(q => tint(q.geometry, q.material.color.getHex()))), mat); m.castShadow = ms[0].castShadow; m.receiveShadow = ms[0].receiveShadow; m.userData.noFade = !!ms[0].userData.noFade;
        for (const q of ms) { gr.remove(q); q.geometry.dispose(); } gr.add(m); return gr;
      }

      const rb = Bag();
      rb.C(0.6, 0.2, R0.x, 0.1, R0.z, CREAM, { seg: 16 });
      rb.C(0.38, FLR - 0.3, R0.x, 0.2 + (FLR - 0.3) / 2, R0.z, MID, { seg: 16 });
      rb.C(1.31, 0.14, R0.x, FLR - 0.05, R0.z, MID, { seg: 24 });
      rb.C(1.25, 1.72, R0.x, FLR + 0.94, R0.z, CREAM, { seg: 24 });
      rb.C(1.265, 0.5, R0.x, FLR + 1.07, R0.z, GLASS, { seg: 24, noEdge: true });
      for (let i = 0; i < 16; i++) {
        const a = (i + 0.5) / 16 * Math.PI * 2, da = Math.abs(Math.atan2(Math.sin(a + hd), Math.cos(a + hd)));
        if (da > CUR[0] - 0.05 && da < CUR[1] + 0.05) continue;
        rb.P(0.04, 0.52, 0.05, R0.x + 1.275 * Math.cos(a), FLR + 1.07, R0.z + 1.275 * Math.sin(a), WHITE, { ry: -a, soft: true });
      }
      for (const s of [-1, 1]) {
        const a0 = -hd + (s > 0 ? CUR[0] : -CUR[1]), a1 = a0 + CUR[1] - CUR[0];
        rb.add(new THREE.CylinderGeometry(1.303, 1.303, 1.68, 12, 1, true, Math.PI / 2 - a1, a1 - a0).translate(R0.x, FLR + 0.92, R0.z), CREAM, { noEdge: true });
        for (const a of [a0, a1]) rb.P(0.06, 1.7, 0.05, R0.x + 1.285 * Math.cos(a), FLR + 0.93, R0.z + 1.285 * Math.sin(a), WHITE, { ry: -a, soft: true });
      }
      rb.C(1.38, 0.16, R0.x, FLR + 1.87, R0.z, WHITE, { seg: 24 });
      rb.C(0.68, 0.18, R0.x, FLR + 2.04, R0.z, MID, { seg: 16 });
      rb.C(0.07, 0.12, R0.x, FLR + 2.19, R0.z, ORANGE_GLOW, { seg: 8 });
      g.add(fuse(rb.build()));

      const fx0 = R0.x + 1.1, fx1 = 56.3, fL = fx1 - fx0, fcx = (fx0 + fx1) / 2, FZ = R0.z;
      const fb = Bag(), ribPts = [];
      fb.P(fL, 1.66, 1.56, fcx, FLR + 0.83, FZ, CREAM, {});
      fb.P(fL, 0.12, 1.69, fcx, FLR + 1.72, FZ, WHITE, { soft: true });
      fb.P(fL, 0.16, 1.61, fcx, FLR - 0.05, FZ, MID, { soft: true });
      for (const s of [-1, 1]) {
        fb.P(fL - 0.6, 0.57, 0.04, fcx, FLR + 1.09, FZ + s * 0.79, GLASS, { noEdge: true });
        for (let x = fx0 + 0.3; x <= fx1 - 0.3 + 1e-6; x += 1.1) fb.P(0.05, 0.6, 0.05, x, FLR + 1.09, FZ + s * 0.8, WHITE, { soft: true });
        for (let x = fx0 + 0.3; x < fx1 - 0.3; x += 1.1 / 3) ribPts.push(new THREE.Vector3(x, FLR + 0.07, FZ + s * 0.79), new THREE.Vector3(x, FLR + 0.78, FZ + s * 0.79));
      }
      for (const cx of [28, 36, 43.6]) {
        fb.C(0.28, 0.1, cx, 0.17, FZ, CREAM, { seg: 12 });
        fb.C(0.17, FLR - 0.32, cx, 0.12 + (FLR - 0.32) / 2, FZ, MID, { seg: 12 });
        fb.P(0.78, 0.05, 0.78, cx, 0.145, FZ, CREAM, { soft: true });
        fb.P(0.5, 0.14, 1.3, cx, FLR - 0.24, FZ, MID, { soft: true });
      }
      g.add(fuse(fb.build()));
      g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(ribPts), LINE_FAINT));
