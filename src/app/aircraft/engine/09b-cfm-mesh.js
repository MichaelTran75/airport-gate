        const dsMat = new Map();
        const DS = (c) => { if (!dsMat.has(c)) dsMat.set(c, new THREE.MeshLambertMaterial({ color: c, side: THREE.DoubleSide })); return dsMat.get(c); };
        const GX_AM = (a) => a + (a > 0.272 ? 0.0314 : 0) + (a > 0.574 ? 0.068 : 0) + (a > 0.7535 ? 0.108 : 0);

        const CFM = (() => {
          if (!CFM_BUF) return null; if (ROTOR.mesh) return ROTOR.mesh;
          const dv = new DataView(CFM_BUF), QS = 8000;
          let p = 0;
          const nM = dv.getUint16(p, true), nP = dv.getUint8(p + 2); p += 3;
          const pal = [];
          for (let i = 0; i < nP; i++, p += 3) pal.push((dv.getUint8(p) << 16) | (dv.getUint8(p + 1) << 8) | dv.getUint8(p + 2));
          const out = [];
          for (let m = 0; m < nM; m++) {
            const id = dv.getUint8(p), nv = dv.getUint32(p + 1, true); p += 5;
            const pos = new Float32Array(nv * 3);
            for (let c = 0; c < 3; c++) {
              let acc = 0;
              for (let i = 0; i < nv; i++, p += 2) { acc = (acc + dv.getUint16(p, true)) & 0xffff; pos[i * 3 + c] = ((acc << 16) >> 16) / QS; }
            }
            const nG = dv.getUint16(p, true); p += 2;
            const groups = [];
            for (let g = 0; g < nG; g++) {
              const pi = dv.getUint8(p), ni = dv.getUint32(p + 1, true), nb = dv.getUint32(p + 5, true); p += 9;
              const idx = new Uint32Array(ni);
              let acc = 0, q = p;
              for (let i = 0; i < ni; i++) {
                let v = 0, sh = 0, b;
                do { b = dv.getUint8(q++); v |= (b & 0x7f) << sh; sh += 7; } while (b & 0x80);
                acc += (v >>> 1) ^ -(v & 1); idx[i] = acc;
              }
              p += nb; groups.push({ c: pal[pi], idx });
            }
            out.push({ id, pos, groups });
          }
          return ROTOR.mesh = out;
        })();

        const CFM_ROT = new Set([0, 3, 5, 16, 17, 21, 22, 23, 27, 28, 29, 35, 38, 40]);
        const CFM_EXT = new Set([4, 6, 7, 8, 9, 10, 11, 13, 30, 31, 32, 33, 34, 43, 46, 48, 50, 51]);

        const GX_SA = 4.310 * S747 / (GX_AM(0.995) + 0.875), GX_SR = 1.3297 * S747 / 0.5645, GX_ALIP = -0.75 - 0.5 / GX_SA;
        const M2U = (t) => t.map(([z, r]) => [GX_ALIP + z * S747 / GX_SA, r * S747 / GX_SR]);
        const CFM_NAC = {
          lip: M2U([[0.30, 1.300], [0.18, 1.306], [0.09, 1.325], [0.035, 1.355], [0.008, 1.392], [0, 1.43], [0.008, 1.468], [0.035, 1.505], [0.09, 1.54], [0.18, 1.572], [0.30, 1.600]]),
          barrel: M2U([[0.30, 1.300], [0.45, 1.305], [0.62, 1.33], [0.804, 1.38]]),
          out: M2U([[0.30, 1.600], [0.55, 1.648], [0.85, 1.680], [1.20, 1.703], [1.55, 1.712], [1.95, 1.708], [2.40, 1.690], [2.85, 1.660], [3.30, 1.615],
            [3.75, 1.556], [4.20, 1.482], [4.50, 1.428], [4.676, 1.392]]),
          duct: M2U([[2.726, 1.354], [3.20, 1.370], [3.70, 1.378], [4.20, 1.374], [4.676, 1.362], [4.676, 1.392]]),
          cowl: [[1.08, 0.36], [0.95, 0.395], [0.80, 0.41], [0.60, 0.425], [0.35, 0.432], [0.15, 0.425], [0.0, 0.40], [-0.06, 0.37], [-0.13, 0.363]].map(([a, r]) => [GX_AM(a), r]),
          nozIn: [[0.96, 0.375], [1.08, 0.352]].map(([a, r]) => [GX_AM(a), r]),
          plug: [[1.62, 0], [1.55, 0.04], [1.40, 0.10], [1.25, 0.16], [1.10, 0.21], [0.99, 0.235], [0.96, 0.237], [0.96, 0]].map(([a, r]) => [GX_AM(a), r]) };
        const CFM_LP = new Set([0, 3, 5, 16, 17, 27, 28, 29, 35, 38, 40]), CFM_HP = new Set([21, 22, 23]);
        const ghostMats = new Map();
        const GHOST = (c) => { if (!ghostMats.has(c)) ghostMats.set(c, new THREE.MeshLambertMaterial({ color: c, transparent: true, opacity: 0.1, depthWrite: false, side: THREE.DoubleSide })); return ghostMats.get(c); };
