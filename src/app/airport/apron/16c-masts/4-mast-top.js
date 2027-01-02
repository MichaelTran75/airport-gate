      {
        const K = M2, Q = M4;
        for (const y of ROWS) {
          K.box([0.262, y, 0], [0.018, 0.2, 0.46], C.white, { ink: 'f' });
          for (const dy of [-0.075, 0.075]) { Q.tube([[0.29, y + dy, -0.185], [0, y + dy, -0.185], ...APX.arc(0.185, -PI / 2, -PI * 1.5, 8, y + dy).slice(1, 8), [0, y + dy, 0.185], [0.29, y + dy, 0.185]], 0.011, C.steel, { seg: 5 }); for (const s of [-1, 1]) Q.rod([0.27, y + dy, s * 0.185], [0.285, y + dy, s * 0.185], 0.022, C.dsteel, { seg: 6 }); }
          Q.box([0.125, y - 0.02, 0], [0.05, 0.03, 3.3], C.steel, { ink: 'r' });
        }
        for (const s of [-1, 1]) {
          for (const z of [0.84, 1.66]) K.box([RX, 16.73, s * z], [0.06, 0.56, 0.05], C.white, { ink: 's' });
          K.rod([0.12, 15.78, s * 0.1], [RX, 16.36, s * 1.1], 0.022, C.white, { seg: 6 }); K.line([0.12, 15.805, s * 0.1], [RX, 16.385, s * 1.1], 'f');
        }
        K.box([0, 15.95, 0.215], [0.2, 0.26, 0.13], C.wall, { ink: 's' }); Q.poly([[-0.08, 15.84, 0.281], [0.08, 15.84, 0.281], [0.08, 16.06, 0.281], [-0.08, 16.06, 0.281]], 'f', true);
        for (let i = 0; i < 4; i++) { const x = -0.06 + i * 0.04; Q.tube([[x, 15.82, 0.21], [x, 15.72, 0.22], [x + 0.05, 15.66, 0.24 + i * 0.012], [0.13, 15.78, 0.27 + i * 0.012], [0.135, 16.2, 0.28 + i * 0.012], [0.14, 16.35, 0.3 + i * 0.05]], 0.009, C.black, { seg: 5 }); }
        Q.tube([[0.13, 16.35, 0.36], [0.12, 16.6, 0.37], [0.12, 16.95, 0.36], [0.125, 17.03, 0.35]], 0.012, C.black, { seg: 5 });

        K.tube([[-0.18, 16.9, 0], [-0.18, 17.95, 0], [-0.18, 18.35, 0]], [0.014, 0.011, 0.003], C.steel, { seg: 6 }); K.line([-0.18, 17.3, 0], [-0.18, 18.35, 0], 's'); for (const y of [16.98, 17.14]) K.box([-0.165, y, 0], [0.05, 0.03, 0.06], C.dsteel, { ink: 'r' });
        { const P = [[-0.18, 16.95, 0.01]]; for (let y = 16.7; y > 0.7; y -= 0.8) P.push([Math.cos(2.75) * (RS(y) + 0.026), y, Math.sin(2.75) * (RS(y) + 0.026)]); P.push([Math.cos(2.75) * 0.36, 0.42, Math.sin(2.75) * 0.36]); Q.tube(P, 0.007, C.steel, { seg: 4 }); }

        { const y = 12.4, r = RS(y), x = r + 0.4; K.rod([r * 0.9, y, 0], [r + 0.42, y, 0], 0.018, C.white, { seg: 6 }); K.rod([r * 0.95, y - 0.26, 0], [r + 0.3, y, 0], 0.012, C.white, { seg: 5 }); APX.lathe(K, [[y - 0.13, 0.03], [y - 0.13, 0.07], [y - 0.02, 0.075], [y + 0.02, 0.03]], 12, C.wall, { x, ink: { 1: 'f', 2: 'f' } }); APX.lathe(K, [[y - 0.21, 0.01], [y - 0.19, 0.045], [y - 0.13, 0.064]], 12, C.glass, { x, ink: { 2: 'f' } }); K.box([r + 0.005, y - 0.1, 0], [0.03, 0.42, 0.1], C.white, { ink: 'f' }); }
        for (const s of [-1, 1]) { const y = 7.2, r = RS(y), d = AP.nrm([1, -0.28, s * 0.75]), o = [r * 0.9, y, s * 0.06], P = (t) => AP.add(o, d, t); K.tube([P(0), P(0.14)], 0.015, C.white, { seg: 5 }); K.tube([P(0.14), P(0.22), P(0.24), P(0.32), P(0.42)], [0.045, 0.045, 0.03, 0.06, 0.13], C.wall, { seg: 12, ink: 'f', cap: false }); K.tube([P(0.32), P(0.321)], [0.055, 0.001], C.dsteel, { seg: 12, cap: false }); }

        for (const y of [J1, J2]) for (const s of [-1, 1]) { K.box([0, y + 0.09, s * (RS(y) + 0.025)], [0.05, 0.1, 0.03], C.white, { ink: 'f' }); K.box([0, y - 0.09, s * (RS(y) + 0.012)], [0.05, 0.1, 0.03], C.white, { ink: 'f' }); }
      }
      APX.put(M2, scene, { mats: MATS, name: 'mast2', min: 1.7, cast: true }); APX.put(M3, scene, { mats: MATS, name: 'mast3', min: 3 }); APX.put(M4, scene, { mats: MATS, name: 'mast4', min: 5 });

      MATS.forEach((M, i) => { const g = new THREE.Group(), w = new THREE.Group(), s = AP.sign('M' + (i + 1), 0.22, 0.16, { bg: AP.BE, fg: '#4a3728', px: 128 }); s.rotation.y = PI / 2; s.position.set(RS(1.6) + 0.009, 1.6, 0); w.add(s); g.add(w); g.applyMatrix4(M); scene.add(g); AP.tiers.push([w, 3]); });
    })();
