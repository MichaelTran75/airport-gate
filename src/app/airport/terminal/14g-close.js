      const ghost = (o, op) => o.traverse(m => {
        if (!m.material) return;
        const k = m.isLineSegments ? m.material.opacity * 0.85 : op;
        m.material = m.material.clone(); Object.assign(m.material, { transparent: true, opacity: k, depthWrite: false });
      });
      const TG = tb.build({ receive: true }); ghost(TG, 0.55);

      const SG = sb.build({ receive: true }); ghost(SG, 0.6); SG.renderOrder = 4;
      const FG = fb.build({ receive: true }); ghost(FG, 0.3);

      const RG = rf.build({ receive: true }); ghost(RG, 0.74);
      const rbG = new THREE.BufferGeometry(); rbG.setAttribute('position', new THREE.Float32BufferAttribute(ribs, 3)); rbG.computeVertexNormals();
      RG.add(new THREE.Mesh(rbG, new THREE.MeshBasicMaterial({ color: 0x4a3728, transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide })));

      for (const m of RG.children) if (m.isLineSegments || m.material.isMeshBasicMaterial) m.renderOrder = 1;
      RG.renderOrder = 3;
      const GL = new THREE.Mesh(mergeGeometries(glG), new THREE.MeshLambertMaterial({ color: 0x9fb4be, transparent: true, opacity: 0.26, depthWrite: false, side: THREE.DoubleSide }));
      GL.renderOrder = 1;
      scene.add(TG, SG, FG, RG, GL);

      const PG = pb.build({ receive: true }), PS = new THREE.Group(); ghost(PG, 0.6); PG.renderOrder = 4;
      PG.traverse(m => { if (!m.isMesh) return; m.castShadow = false; const q = new THREE.Mesh(m.geometry, new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); q.castShadow = true; PS.add(q); }); scene.add(PG, PS);
      AP.view.push(() => { const k = Math.sin(theta) > 0 ? 7 : 0; PG.position.set(Math.sin(phi) * Math.sin(theta) * k, Math.cos(phi) * k, Math.sin(phi) * Math.cos(theta) * k); });

      {
        const c = document.createElement('canvas'); c.width = 256; c.height = 112;
        const x = c.getContext('2d');
        x.fillStyle = '#3a342c'; x.fillRect(0, 0, 256, 112);
        x.fillStyle = '#f3efe0'; x.font = '800 80px "Helvetica Neue", Arial, sans-serif';
        x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('A1', 128, 60);
        const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.14), new THREE.MeshBasicMaterial({ map: t }));
        m.rotation.y = -Math.PI / 2; m.position.set(X0 - 0.22, 6.6, R0.z); scene.add(m);
      }
    })();

    yield;
