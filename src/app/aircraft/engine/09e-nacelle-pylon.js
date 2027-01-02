          const chevF = (skip) => T(GX_CHEV(18, TE[0], 0.30 * S747 / Sa, TE[1] - 0.001, 0.2 * Sa / Sr, 0.02 * S747 / Sr, skip));
          const chevC = (skip) => T(GX_CHEV(14, GX_AM(1.08), 0.22 * S747 / Sa, 0.357, 0.27, 0.008, skip));

          const strake = () => {
            const outR = (a) => { const t = CFM_NAC.out; for (let i = 0; i < t.length - 1; i++) if (a <= t[i + 1][0]) return t[i][1] + (t[i + 1][1] - t[i][1]) * (a - t[i][0]) / (t[i + 1][0] - t[i][0]); return t[t.length - 1][1]; };
            const prof = [[0.84, 0], [1.05, 0.20], [1.31, 0.33], [1.65, 0.37], [2.27, 0.345]], sh = new THREE.Shape(), th = 0.03 * S747 / Sr;
            const P2 = ([dz, h]) => { const a = GX_ALIP + dz * S747 / Sa; return [-a, outR(a) - 0.006 + h * S747 / Sr]; };
            prof.forEach((q, i) => { const [x, y] = P2(q); i ? sh.lineTo(x, y) : sh.moveTo(x, y); });
            for (const dz of [2.27, 1.8, 1.3, 0.84]) { const [x, y] = P2([dz, -0.01]); sh.lineTo(x, y); }
            const g = new THREE.ExtrudeGeometry(sh, { depth: th, bevelEnabled: false }).translate(0, 0, -th / 2);
            return T(g.rotateX(-sgn * 42 * Math.PI / 180));
          };

          const A_SPL = GX_ALIP + 2.726 * S747 / Sa;
          const cutAt = (t, a0) => {
            for (let i = 0; i < t.length - 1; i++) if (t[i][0] <= a0 && t[i + 1][0] >= a0) {
              const [a1, r1] = t[i], [a2, r2] = t[i + 1], r = r1 + (r2 - r1) * (a0 - a1) / ((a2 - a1) || 1);
              return [[...t.slice(0, i + 1), [a0, r]], [[a0, r], ...t.slice(i + 1)]];
            }
            return [t, []];
          };
          const [outF, outS] = cutAt(CFM_NAC.out, A_SPL), rC = outS[0][1] * 0.94, A_CE = A_SPL + REV_STROKE / Sa;
          const slv = new THREE.Group(); plane.add(slv);
          let casc;
          if (ghost || core) {
            const N = CFM_NAC, gl = (t, c, seg = 48, par = plane) => {
              const geo = lathM(t, false, seg), mesh = new THREE.Mesh(geo, GHOST(c)); mesh.userData.noFade = true; mesh.renderOrder = 2;
              const ln = new THREE.LineSegments(fastEdges(geo, 20), LINE); ln.userData.noFade = true; mesh.add(ln); par.add(mesh);
            };
            gl(outF, 0xe6e6e4); gl(outS, 0xe6e6e4, 48, slv); gl(N.lip, 0xc9ccd0); gl(N.barrel, 0xd9d9d6); gl(N.duct, 0xc9cac7, 48, slv); gl(N.cowl, 0xa9acaf, 40);
            if (core) { const pg = edged(lathM(N.plug, false, 40), 0x9a9990, { thresh: 30 }); pg.userData.noFade = true; pg.children[0].userData.noFade = true; plane.add(pg); }
            else gl(N.plug, 0x9a9990, 40);
            for (const [geo, c, par] of [[chevF(), 0xe6e6e4, slv], [chevC(), 0xa9acaf, plane], [strake(), 0xe6e6e4, plane]]) {
              const mesh = new THREE.Mesh(geo, GHOST(c)); mesh.userData.noFade = true; mesh.renderOrder = 2;
              const ln = new THREE.LineSegments(fastEdges(geo, 20), LINE); ln.userData.noFade = true; mesh.add(ln); par.add(mesh);
            }

            const lp = [], NR = 72;
            for (let i = 0; i <= 8; i++) { const a = A_SPL + (A_CE - A_SPL) * i / 8; for (let j = 0; j < NR; j++) { const q0 = 2 * Math.PI * j / NR, q1 = 2 * Math.PI * (j + 1) / NR; lp.push(-a, rC * Math.cos(q0), rC * Math.sin(q0), -a, rC * Math.cos(q1), rC * Math.sin(q1)); } }
            for (let j = 0; j < 36; j++) { const q = 2 * Math.PI * j / 36; lp.push(-A_SPL, rC * Math.cos(q), rC * Math.sin(q), -A_CE, rC * Math.cos(q), rC * Math.sin(q)); }
            const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3));
            casc = new THREE.Mesh(lathM([[A_CE, rC], [A_SPL, rC]], false, 48), GHOST(0x3a3f45)); casc.renderOrder = 2;
            const cl = new THREE.LineSegments(T(lg), LINE); casc.add(cl);
            casc.traverse((o) => { o.userData.noFade = true; });
          } else if (mode === 'full') {
            const N = CFM_NAC;
            pb.add(lathM(outF, true, 48), 0xe6e6e4, { thresh: 15, tag: 'eng' });
            plane.add(edged(lathM(N.lip, true, 48), 0xc9ccd0, { mat: DS(0xc9ccd0), thresh: 40 }));
            eb.add(lathM(N.barrel, true, 48), 0xd9d9d6, { thresh: 20 });
            pb.add(lathM(N.cowl, true, 40), 0xa9acaf, { thresh: 20, tag: 'eng' });
            eb.add(lathM(N.nozIn, true, 40), 0x1c1d1e, { noEdge: true });
            pb.add(lathM(N.plug, false, 40), 0x9a9990, { thresh: 30, tag: 'eng' });
            pb.add(chevC(inCut), 0xa9acaf, { thresh: 30, tag: 'eng' }); pb.add(strake(), 0xe6e6e4, { thresh: 30, tag: 'eng' });
            const PHI = [P0, P0 + Math.PI * 1.55];
            const atPhi = (g, phi) => {
              const q = g.attributes.position;
              for (let i = 0; i < q.count; i++) { const x = q.getX(i), r = q.getY(i), z = q.getZ(i); q.setXYZ(i, x, -r * Math.sin(phi) - z * Math.cos(phi), r * Math.cos(phi) - z * Math.sin(phi)); }
              g.computeVertexNormals(); return g;
            };
            const faces = (t) => {
              const base = new THREE.ShapeGeometry(new THREE.Shape([...t, ...t.slice().reverse().map(([a, r]) => [a, r - (a > TE[0] - 0.2 ? 0.011 : 0.03)])].map(([a, r]) => new THREE.Vector2(-a, r)))), gs = [];
              for (const phi of PHI) for (const flip of [0, 1]) {
                const g = atPhi(base.clone(), phi);
                if (flip) { g.setIndex(Array.from(g.index.array).reverse()); g.computeVertexNormals(); }
                gs.push(stripUV(g));
              }
              return T(mergeGeometries(gs));
            };
            eb.add(faces(outF), 0x8a8a88, { noEdge: true });
            const sb = Bag();
            sb.add(lathM(outS, true, 48), 0xe6e6e4, { thresh: 15 }); sb.add(lathM(N.duct, true, 48), 0xc9cac7, { thresh: 25 });
            sb.add(chevF(inCut), 0xe6e6e4, { thresh: 30 }); sb.add(faces(outS), 0x8a8a88, { noEdge: true });
            slv.add(sb.build());
            casc = new THREE.Mesh(lathM([[A_CE, rC], [A_SPL, rC]], true, 48), new THREE.MeshLambertMaterial({ map: CASC_TEX, side: THREE.DoubleSide }));
          }
          if (casc) { casc.visible = false; plane.add(casc); revSleeves.push({ g: slv, c: casc }); }

          {
            const L = (a) => X0 - a * Sa, Yr = (r) => EY + r * Sr;
            const tipA = GX_ALIP + (spanVal < 7 ? 12.22 : 10.8) * S747 / Sa;

            const PYL_AFT = spanVal < 7
              ? [[5.31, 0.86], [5.5, 0.72], [6.0, 0.56], [6.5, 0.45], [7.0, 0.34], [7.5, 0.33], [8.0, 0.34], [8.5, 0.57], [9.0, 0.83], [9.5, 1.07], [10.0, 1.31], [10.5, 1.55], [11.0, 1.68], [11.5, 1.82]]
              : [[5.31, 0.86], [5.5, 0.72], [6.0, 0.56], [6.5, 0.45], [7.0, 0.34], [7.5, 0.33], [8.0, 0.34], [8.5, 0.61], [9.0, 0.87], [9.5, 1.13], [10.0, 1.42]];
            const outTop = CFM_NAC.out.filter(([a]) => a >= GX_ALIP + 0.30).map(([a, r]) => [a, r - 0.004]);
            const lowAR = cased || core
              ? [...outTop, [CFM_NAC.out[CFM_NAC.out.length - 1][0] + 0.03, 0.41],
                ...PYL_AFT.map(([dz, dy]) => [GX_ALIP + dz * S747 / Sa, dy * S747 / Sr])]
              : core
              ? [[-0.55, 0.385], [-0.35, 0.385], [-0.10, 0.372], [0.35, 0.345], [0.60, 0.345], [0.80, 0.40], [1.05, 0.40]]
              : [[-0.82, 0.655], [-0.40, 0.655], [-0.06, 0.655], [0.0, 0.52], [0.30, 0.49], [0.80, 0.50], [0.98, 0.50], [1.10, 0.52]].map(([a, r]) => [GX_AM(a), r]);
            const lower = lowAR.map(([a, r]) => [L(a), Yr(r)]);
            const s = spanVal, yT = wingBotY(L(tipA), s) - 0.04, y0 = lower[lower.length - 1][1];
            const aR = lowAR[lowAR.length - 1][0];
            for (const f of (cased || core) ? [1.0] : [0.25, 0.45, 0.7, 1.0]) lower.push([L(aR + (tipA - aR) * f), y0 + (yT - y0) * Math.pow(f, 1.6)]);
            const xLE = wingAt(WING_LE, s - WROOT), tipX = lower[lower.length - 1][0];
            const upper = [];
            for (let i = 0; i <= 16; i++) { const x = tipX + (xLE - 0.03 - tipX) * i / 16; upper.push([x, wingBotY(x, s) + 0.03]); }
            upper[0][1] = Math.max(upper[0][1], lower[lower.length - 1][1] + 0.02);
            const shp = new THREE.Shape();
            [...lower, ...upper].forEach(([x, y], i) => i ? shp.lineTo(x, y) : shp.moveTo(x, y));
            PYLS.push({ s, ez, sg: Math.sign(ez), lower: lower.map(q => q.slice()), upper: upper.map(q => q.slice()) });
            const PW = 0.36, pyG = new THREE.ExtrudeGeometry(shp, { depth: PW, bevelEnabled: false, curveSegments: 1 });
            pyG.translate(0, 0, -PW / 2);
            {
              const p = pyG.attributes.position, xF = lower[0][0];
              for (let i = 0; i < p.count; i++) {
                const x = p.getX(i), tA = Math.min(1, (x - tipX) / 1.2), tF = Math.min(1, (xF - x) / 0.6);
                p.setZ(i, p.getZ(i) * (0.35 + 0.65 * Math.max(0, Math.min(tA, tF))));
              }
            }
            pyG.translate(0, 0, ez);
            pb.add(pyG, WHITE, { thresh: 25, tag: 'pyl' });
            const i0 = (cased || core) ? outTop.length : lowAR.length - 2, hs0 = lower.slice(i0, i0 + ((cased || core) ? 7 : 4)), HSH = 0.13, hsS = new THREE.Shape();
            [...hs0.map(([x, y]) => [x, y - 0.006]), ...hs0.slice().reverse().map(([x, y]) => [x, y + HSH])].forEach(([x, y], i) => i ? hsS.lineTo(x, y) : hsS.moveTo(x, y));
            const hsG = new THREE.ExtrudeGeometry(hsS, { depth: PW + 0.016, bevelEnabled: false, curveSegments: 1 });
            hsG.translate(0, 0, ez - (PW + 0.016) / 2);
            pb.add(hsG, DARK_NAVY, { thresh: 25, tag: 'pyl' });
          }
        };

        eb.tag = 'eng'; const nEng = plane.children.length;
        for (const spanVal of ENG_SPANS) {
          const outb = spanVal === Math.max(...ENG_SPANS);
          if (sgn < 0) { cfm56(spanVal, outb ? 'ghost' : 'full', 'spin'); continue; }
          if (outb) { cfm56(spanVal, 'full', true); continue; }
          cfm56(spanVal, 'core', true);
        }
        for (const o of plane.children.slice(nEng)) o.userData.tag = 'eng';
      }
