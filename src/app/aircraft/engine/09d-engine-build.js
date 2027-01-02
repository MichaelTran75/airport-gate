        const CFM_CORE = new Set([0, 1, 2, 3, 5, 12, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 27, 28, 29, 35, 36, 37, 38, 39, 40, 44, 47, 49]);
        const CFM_FRAME = new Set([4, 26, 34, 41, 42, 45]);

        const cfm56 = (spanVal, mode, anim = false) => {
          const ghost = mode === 'ghost', core = mode === 'core', cased = mode === 'full' || ghost, solid = !cased, cutOn = mode === 'full' || core;
          const CR = sgn > 0 ? 0 : -2.5278, P0 = 0.4 + CR;
          const Sa = GX_SA, Sr = GX_SR;
          const ez = sgn * spanVal, lipX = engX(spanVal) + 0.84 * ES, X0 = lipX + GX_ALIP * Sa, EY = engY(spanVal);
          const T = (g) => g.scale(Sa, Sr, Sr).translate(X0, EY, ez);
          const lathM = (t, c, seg) => T(new THREE.LatheGeometry(t.map(([a, r]) => new THREE.Vector2(Math.max(0, r), -a)), seg,
            c ? P0 : 0, c ? Math.PI * 1.55 : Math.PI * 2).rotateZ(-Math.PI / 2));
          const inCut = (ang) => { const q = (((ang - CR - Math.PI / 2) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2); return q < 0.4 || q > 0.4 + Math.PI * 1.55; };

          if (CFM) {
            const byCol = new Map(), byGhost = new Map(), spin = { lp: new Map(), hp: new Map() };
            const jobs = core ? CFM.flatMap((m) => m.id === 39 ? [[m, 's'], [m, 'g']] : CFM_CORE.has(m.id) ? [[m, 's']] : CFM_FRAME.has(m.id) ? [[m, 'g']] : [])
              : CFM.map((m) => [m, 's']);
            for (const [m, part] of jobs) {
              const cut = cutOn && part === 's' && !CFM_ROT.has(m.id) && !CFM_EXT.has(m.id), P = m.pos, idx = [], counts = [];
              const sp = anim && part === 's' ? (CFM_LP.has(m.id) ? spin.lp : CFM_HP.has(m.id) ? spin.hp : null) : null; if (sp && ROTOR.lp) continue;
              for (const g of m.groups) {
                let n = 0;
                for (let i = 0; i < g.idx.length; i += 3) {
                  const a = g.idx[i] * 3, b = g.idx[i + 1] * 3, c = g.idx[i + 2] * 3;
                  if (cut && inCut(Math.atan2(-(P[a] + P[b] + P[c]), P[a + 1] + P[b + 1] + P[c + 1]))) continue;
                  if (core && m.id === 39 && (Math.hypot(P[a] + P[b] + P[c], P[a + 1] + P[b + 1] + P[c + 1]) > 1.2) !== (part === 'g')) continue;
                  idx.push(g.idx[i], g.idx[i + 1], g.idx[i + 2]); n++;
                }
                counts.push(n);
              }
              if (!idx.length) continue;
              const pe = new Float32Array(P.length);
              for (let i = 0; i < P.length; i += 3) { pe[i] = P[i + 2]; pe[i + 1] = P[i + 1]; pe[i + 2] = -P[i]; }

              if (cased || core) for (let i = 0; i < pe.length; i += 3) {
                const r = Math.hypot(pe[i + 1], pe[i + 2]);
                if (r > 0.6 && pe[i] > -0.2) { const f = (0.6 + (r - 0.6) * 0.35) / r; pe[i + 1] *= f; pe[i + 2] *= f; }
              }
              const g0 = new THREE.BufferGeometry();
              g0.setAttribute('position', new THREE.BufferAttribute(pe, 3)); g0.setIndex(idx);
              const gcr = fastCreased(g0, 0.6), gc = sp ? gcr : T(gcr), pa = gc.attributes.position.array, na = gc.attributes.normal.array;
              let t0 = 0;
              m.groups.forEach((g, gi) => {
                const n = counts[gi]; if (!n) return;
                const sub = new THREE.BufferGeometry();
                sub.setAttribute('position', new THREE.BufferAttribute(pa.slice(t0 * 9, (t0 + n) * 9), 3));
                sub.setAttribute('normal', new THREE.BufferAttribute(na.slice(t0 * 9, (t0 + n) * 9), 3));
                const dst = sp || (part === 'g' ? byGhost : byCol);
                if (!dst.has(g.c)) dst.set(g.c, []);
                dst.get(g.c).push(sub); t0 += n;
              });
            }
            for (const [c, g0] of GX_FAN()) {
              const dst = anim ? spin.lp : byCol; if (anim && ROTOR.lp) break;
              if (!dst.has(c)) dst.set(c, []);
              dst.get(c).push(anim ? g0 : T(g0.clone()));
            }
            for (const [c, list] of byCol) {
              const geo = mergeGeometries(list), mesh = new THREE.Mesh(geo, ghost ? GHOST(c) : DS(c));
              mesh.castShadow = solid; mesh.receiveShadow = solid;
              if (solid) mesh.userData.noFade = true;
              if (ghost) {
                mesh.userData.noFade = true; mesh.renderOrder = 2;
                const ln = new THREE.LineSegments(fastEdges(geo, 40), LINE_SOFT); ln.userData.noFade = true; mesh.add(ln);
              }
              plane.add(mesh);
            }
            for (const [c, list] of byGhost) {
              const geo = mergeGeometries(list), mesh = new THREE.Mesh(geo, GHOST(c)); mesh.userData.noFade = true; mesh.renderOrder = 2;
              const ln = new THREE.LineSegments(fastEdges(geo, 40), LINE_SOFT); ln.userData.noFade = true; mesh.add(ln); plane.add(mesh);
            }
            if (anim && !ROTOR.lp) for (const k of ['lp', 'hp']) ROTOR[k] = [...spin[k]].map(([c, l]) => ({ c, geo: mergeGeometries(l), ln: null }));
            for (const [key, list] of [['lp', fans], ['hp', hpcs]]) {
              if (!anim) continue;
              const grp = new THREE.Group(); grp.position.set(X0, EY, ez); grp.scale.set(Sa, Sr, Sr);
              grp.userData.eng = ENG_SPOOL[list.length];
              for (const q of ROTOR[key]) {
                const { c, geo } = q, ms = new THREE.Mesh(geo, ghost ? GHOST(c) : DS(c));
                if (solid || ghost) ms.userData.noFade = true;
                if (ghost) { ms.renderOrder = 2; const ln = new THREE.LineSegments(q.ln || (q.ln = fastEdges(geo, 40)), LINE_SOFT); ln.userData.noFade = true; ms.add(ln); }
                grp.add(ms);
              }
              if (key === 'lp') {
                const blur = new THREE.Mesh(FAN_BLUR.geo, FAN_BLUR.mat.clone()); blur.userData.noFade = true; blur.renderOrder = 3; grp.add(blur); grp.userData.blur = blur;
              }
              plane.add(grp); list.push(grp);
            }
          }

          if (anim) {
            const combMat = new THREE.MeshLambertMaterial({ color: 0x757676, transparent: true, opacity: 0.7, depthWrite: false, side: THREE.DoubleSide });
            const comb = new THREE.Mesh(lathM([[0.50, 0.19], [0.50, 0.27], [0.44, 0.305], [0.36, 0.31], [0.33, 0.28], [0.34, 0.22], [0.40, 0.18], [0.50, 0.19]].map(([a, r]) => [GX_AM(a), r]), true, 40), combMat);
            comb.userData.noFade = true; comb.traverse(o => o.layers.enable(1)); plane.add(comb); allCombMats.push(combMat);
            const fuelMat = new THREE.MeshLambertMaterial({ color: 0x606060 });
            const ring = new THREE.Mesh(T(new THREE.TorusGeometry(0.335, 0.006, 6, 64).rotateY(Math.PI / 2).translate(-GX_AM(0.36), 0, 0)), fuelMat);
            ring.userData.noFade = true; plane.add(ring); allFuelRingMats.push(fuelMat);
            const pl = new THREE.PointLight(0xff5500, 0.0, 0.45); pl.layers.set(1); pl.position.set(X0 - GX_AM(0.42) * Sa, EY, ez); plane.add(pl); enginePointLights.push(pl);
            if (!core && anim === true) windSimulations.push({ ex: engX(spanVal), ey: EY, ez });
            if (!FLOW_GEO) {
              const XL = (a) => 0.84 + (GX_ALIP - a) * Sa / ES, RL = (r) => r * Sr / ES, N = CFM_NAC, asc = (t) => t.map(([a, r]) => [XL(a), RL(r)]).reverse();
              const iLip = N.lip.reduce((m, p, i) => p[0] < N.lip[m][0] ? i : m, 0);
              const inner = [...N.lip.slice(0, iLip + 1).reverse(), ...N.barrel.slice(1), [-0.86, 0.567], [-0.05, 0.567], ...N.duct.slice(0, -1)];
              const outer = [...N.lip.slice(iLip), ...N.out.slice(1)];
              const plugR = (a) => { const t = N.plug.slice(0, -1).slice().reverse(); for (let i = 0; i < t.length - 1; i++) if (a <= t[i + 1][0]) return t[i][1] + (t[i + 1][1] - t[i][1]) * (a - t[i][0]) / (t[i + 1][0] - t[i][0]); return 0; };
              const aCn = N.cowl[0][0], aTip = N.plug[0][0], body = [];
              for (let i = 0; i <= 12; i++) { const t = i / 12; body.push([-1.004 + 0.262 * t, 0.1995 * (1 - Math.pow(1 - t, 1.5))]); }
              body.push([-0.62, 0.22], [-0.601, 0.22], [-0.60, 0.36], ...N.cowl.slice().reverse().filter(([a]) => a > -0.6), [aCn + 1e-3, plugR(aCn)],
                ...N.plug.slice(0, -1).slice().reverse().filter(([a]) => a > aCn + 1e-3));
              FLOW_GEO = { wallIn: asc(inner), wallOut: asc(outer), body: asc(body), xLip: XL(N.lip[iLip][0]), xTE: XL(N.out[N.out.length - 1][0]),
                xSpin: XL(-1.004), xPlug: XL(aTip), fan: [XL(-0.62), XL(-0.78), RL(0.21), RL(0.565)], xSplit: XL(-0.60), rSplit: RL(0.36), rHub: RL(0.22),
                xCore: XL(aCn), rPlugC: RL(plugR(aCn)), rCowlC: RL(0.36), lips: [[XL(N.out[N.out.length - 1][0]), RL(N.out[N.out.length - 1][1])], [XL(aCn), RL(0.36)]] };
            }
          }

          const TE = CFM_NAC.out[CFM_NAC.out.length - 1];
