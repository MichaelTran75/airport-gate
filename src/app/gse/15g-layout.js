    const VY = 0.12;
    const beltPos = lw(CARGO_FWD_X, 0, 1.39); const NR = new THREE.Vector3(Math.sin(PROT), 0, Math.cos(PROT));
    const belt = cargoLoader();
    belt.position.copy(beltPos.clone().add(NR.clone().multiplyScalar(7.12 * LOADER_S - 0.806))); belt.position.y = VY;

    belt.rotation.y = Math.atan2(NR.z, -NR.x); belt.scale.setScalar(LOADER_S); scene.add(belt);

    const fuel = fuelTruck(); fuel.position.set(-5, VY, -16); fuel.rotation.y = PROT + Math.PI; fuel.scale.setScalar(S747 * 1.1); scene.add(fuel);

    const RF_S = S747 * 1.1, RF_ROT = PROT + Math.PI, RF_POS = new THREE.Vector3();
    plane.updateMatrixWorld(true);

    const rfTip = plane.userData.refuelAt, rfW = plane.localToWorld(new THREE.Vector3(...rfTip));
    RF_POS.copy(rfW).sub(new THREE.Vector3(-2.8 * RF_S, 0, -0.7 * RF_S).applyAxisAngle(new THREE.Vector3(0, 1, 0), RF_ROT)).setY(VY);
    const refuelVehicle = refueler((rfW.y - 0.05 - VY) / RF_S);
    refuelVehicle.position.copy(RF_POS);
    refuelVehicle.rotation.y = RF_ROT;
    refuelVehicle.scale.setScalar(RF_S);
    scene.add(refuelVehicle);

    (function fuelHose() {
      fuel.updateMatrixWorld(true); refuelVehicle.updateMatrixWorld(true);
      const A = fuel.userData.hosePath.map(p => fuel.localToWorld(p.clone()));
      const B = refuelVehicle.userData.hoseIn.map(p => refuelVehicle.localToWorld(new THREE.Vector3(p[0], p[1], p[2]))).reverse();
      const a = A[A.length - 1], c = B[0], d = c.clone().sub(a), perp = new THREE.Vector3(-d.z, 0, d.x).normalize();
      const mid = [[0.18, -0.3], [0.38, 1.2], [0.62, -0.9], [0.82, 0.6]].map(([t, o]) => a.clone().lerp(c, t).addScaledVector(perp, o));
      GSE_X.fuelHose = new THREE.Mesh(new THREE.TubeGeometry(onGround([...A, ...mid, ...B], 0.0225), 220, 0.0225, 8), M(DARK)); scene.add(GSE_X.fuelHose);
    })();

    const gp = gpu(); gp.position.set(1.5, VY, 10.5); gp.rotation.y = 2.1; gp.scale.set(0.576, 0.576, 0.576); scene.add(gp);
    (function cable() {
      gp.updateMatrixWorld(true);
      const a = gp.localToWorld(new THREE.Vector3(1.0, 1.0, 0.3)), c = lw(13.6, gy(-1.57) - 0.03, -0.3);
      const at = (t, y) => a.clone().lerp(c, t).setY(y);
      const cv = onGround([a, at(0.05, a.y * 0.45), at(0.14, VY + 0.06), at(0.5, VY + 0.06), at(0.86, VY + 0.07), at(0.95, c.y * 0.5), c], 0.055);
      GSE_X.gpuCable = new THREE.Mesh(new THREE.TubeGeometry(cv, 80, 0.055, 6), M(DARK)); scene.add(GSE_X.gpuCable);
    })();

    const cargo = ldCluster([[1, 27, 0.1, 0], [3.5, 27.5, -0.08, 0], [6, 27, 0.05, 0], [1.5, 31, 0, 1], [4.5, 31.2, 0.12, 1], [-19, 27.5, 0.3, 0], [-16.5, 28.2, 0.25, 0], [-8.5, 27.2, 0.15, 0], [-6.0, 27.8, -0.1, 0], [-11.0, 27.5, 0.05, 0]]
      .map(([x, z, ry, d]) => [x * 0.56 / CL_S, z * 0.56 / CL_S, ry, d]));
    cargo.position.y = VY; cargo.scale.set(CL_S, CL_S, CL_S); scene.add(cargo);
