        floor(13.0, 27.4, UD, 0.25, CREAM);
        let ur = 0; for (let z = 26.0; z > 15.0 && ur < 8; z -= 1.15) { if (Math.abs(z - 20.8) < 0.6) continue; N.j += row(z, 'j', [[2, 2]], UD, 1.62); ur++; }
        B(26.95, UD + 1.0, -1.05, 0.7, 2.0, 0.9, GAL); B(26.95, UD + 0.55, 0.9, 0.7, 1.1, 1.2, GAL);
        B(27.35, UD + 1.0, 0, 0.06, 2.0, 2.8, SHELL);

        floor(27.35, 31.1, UD, 0.15, CREAM);
        B(30.92, 4.13, 0, 0.42, 0.08, 1.9, DARK);
        B(30.78, 3.8, 0, 0.26, 0.6, 1.85, SHELL);
        for (const l of [-0.75, -0.43, -0.14, 0.14, 0.43, 0.75]) B(30.64, 3.86, l, 0.02, 0.22, 0.24, SCR, { noEdge: true });
        B(30.1, 3.75, 0, 0.9, 0.62, 0.42, SHELL);
        for (const l of [-0.6, 0.6]) {
          B(29.55, UD + 0.47, l, 0.52, 0.12, 0.5, DARK); B(29.22, UD + 0.9, l, 0.1, 0.78, 0.48, DARK, { rz: 0.12 });
          B(29.55, UD + 0.22, l, 0.3, 0.38, 0.28, DARK, { noEdge: true });
          B(30.3, UD + 0.3, l, 0.08, 0.6, 0.08, SCR, { noEdge: true }); B(30.26, UD + 0.62, l, 0.06, 0.04, 0.32, SCR, { noEdge: true });
        }
        B(29.9, 5.02, 0, 0.95, 0.07, 0.95, SHELL, { rz: -0.18 });
        for (const l of [-0.5, 0.5]) { B(28.45, UD + 0.45, l, 0.45, 0.1, 0.45, DARK); B(28.25, UD + 0.8, l, 0.08, 0.6, 0.45, DARK); }

        const ld3 = (z, side, yf) => {
          const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(1.56, 0); sh.lineTo(1.56, 0.0); sh.lineTo(1.56, 0.66); sh.lineTo(2.01, 1.12); sh.lineTo(2.01, 1.63); sh.lineTo(0, 1.63); sh.lineTo(0, 0);
          const g = new THREE.ExtrudeGeometry(sh, { depth: 1.53, bevelEnabled: false });
          g.translate(0, 0, -0.765); g.rotateY(Math.PI / 2);
          if (side > 0) g.scale(1, 1, -1);
          g.scale(S747, S747, S747); g.translate(gx(z), gy(yf), side * S747 * 0.03);
          IN.add(g, ULD, { thresh: 20, soft: true });
        };
        const fitsLD3 = (zc, yf) => [zc - 0.77, zc + 0.77].every(zz => skinHW(zz, yf + 0.05) - LINING >= 1.6 && skinHW(zz, yf + 0.66) - LINING >= 1.6 && skinHW(zz, yf + 1.12) - LINING >= 2.05 && skinHW(zz, yf + 1.63) - LINING >= 2.05);
        const hold = (z0, z1) => { for (let z = z0; z > z1 + 1.55; z -= 1.6) { const yf = Bm(z - 0.8) + 0.42; if (fitsLD3(z - 0.8, yf)) for (const s of [-1, 1]) ld3(z - 0.8, s, yf); B(z - 0.8, yf - 0.03, 0, 1.6, 0.06, 2 * hwAt(z - 0.8, yf) - 0.1, CREAM, { noEdge: true }); } };
        hold(23.1, 11.8); hold(-6.4, -16.2);
        for (let i = 0; i < 26; i++) { const z = -16.6 - (i % 7) * 0.5, l = ((i * 37) % 11 - 5) * 0.16, yf = Bm(z) + 0.4; B(z, yf + 0.18 + ((i * 13) % 3) * 0.12, l, 0.55, 0.3, 0.35, PAINT); }
        const IG = IN.build({ cast: false }); IG.traverse(o => { o.userData.noFade = true; }); plane.add(IG);
        plane.userData.cab = { skinHW, hwAt, MD, UD, seats: SEATS, rows: ROWS, box: IG };

        plane.userData.hull = { at: (z, th) => { const x = gx(z); if (z > 26 && NOSE_SKIN) { const p = NOSE_SKIN(x, -th); return [x, FY + p[1], p[2]]; } const r = rOfX(x), d = hullDeform(x, r * Math.sin(th), r * Math.cos(th)); return [x, FY + d.y, d.z]; },
          hw: (z, y) => z < 25.6 ? skinLathe(z, y) : hwAt(z, y), cy: cM, tails: TAILS, canoe: WS.canoe, pyls: PYLS };
        window.__interior = { group: IG, seats: N, total: N.f + N.j + N.w + N.e };
      }
      const pMat = new THREE.MeshLambertMaterial({ color: 0x888888 });
      [-1, 1].forEach(s => {
        const rp = rOfX(15.0), dp = hullDeform(15.0, rp * Math.sin(0.25), rp * Math.cos(0.25));
        const pb = new THREE.Vector3(15.0, FY + dp.y, s * (dp.z + 0.02));
        const bg = new THREE.CylinderGeometry(0.015, 0.015, 0.06, 6); bg.rotateZ(Math.PI / 2); bg.translate(pb.x, pb.y, pb.z); plane.add(new THREE.Mesh(bg, pMat));
        const tg = new THREE.CylinderGeometry(0.008, 0.008, 0.12, 6); tg.rotateX(Math.PI / 2); tg.translate(pb.x + 0.06, pb.y, pb.z + s * 0.03); plane.add(new THREE.Mesh(tg, pMat));
      });
