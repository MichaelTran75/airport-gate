    const backdrop = (() => {
      const T = THREE.TSL, BASE = '#E2D6C0', C = [0, 1, 2].map(() => T.uniform(new THREE.Vector3())), mid = T.uniform(0.55); let mesh = null;
      const set = (name) => {
        const s = lookBg(name), hex = s.match(/#[0-9a-f]{6}/gi) || [BASE], pc = s.match(/[\d.]+(?=%)/g) || [], n = hex.length;
        C.forEach((u, i) => { const h = parseInt(hex[Math.min(i, n - 1)].slice(1), 16); u.value.set((h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255); }); mid.value = n === 3 ? +pc[1] / 100 : 0.55;
      };
      const install = () => {
        const g = new THREE.BufferGeometry(), m = new THREE.MeshBasicNodeMaterial(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); g.userData.keep = true;
        const y = T.positionGeometry.y.mul(-0.5).add(0.5), c = T.mix(T.mix(C[0], C[1], y.div(mid).clamp(0, 1)), C[2], y.sub(mid).div(mid.oneMinus()).clamp(0, 1));
        const lin = c.add(0.055).div(1.055).pow(T.vec3(2.4));
        m.vertexNode = T.vec4(T.positionGeometry.xy, 1, 1); m.colorNode = T.vec4(lin, 1); m.depthTest = m.depthWrite = m.fog = false; m.side = THREE.DoubleSide; m.userData.raw = true;
        mesh = new THREE.Mesh(g, m); mesh.name = 'backdrop'; mesh.frustumCulled = false; mesh.renderOrder = -1e6; mesh.raycast = () => {}; scene.add(mesh); set(FLT.set);
      };
      return { set, install, get mesh() { return mesh; } };
    })();
