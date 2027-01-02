      (function linkage() {
        const C = SX.COL, { add, sub, mix, len, nrm } = SX, { yOf, LEx, TEx, hT, PT, U_RS } = WS, m = S747, M4 = THREE.Matrix4, V3 = THREE.Vector3, FMAX = 1.5, packs = [], MV = WING_MOV;
        const _x = new V3(), _y = new V3(), _z = new V3(), _r = new M4(), _p = new V3(), ap = (M, p) => _p.set(p[0], p[1], p[2]).applyMatrix4(M).toArray();

        const dirM = (o, d, spin = 0, up = [0, 1, 0]) => { _x.fromArray(d).normalize(); _z.crossVectors(_x, _y.fromArray(up)).normalize(); _y.crossVectors(_z, _x); const M = new M4().makeBasis(_x, _y, _z).setPosition(o[0], o[1], o[2]); return spin ? M.multiply(_r.makeRotationX(spin)) : M; };
        function Pack(sees) {
          const B = new Map(), P = [], box = new THREE.Group(), g = new THREE.Group(), tmp = new THREE.Group(); box.name = 'link'; box.add(g); let sig = '';
          const pk = { box, g, see: false, open: false, mats: [],
            part(draw, at) {
              const K = SX.Kit(), n0 = SX.lods.length; draw(K); const q = K.build(tmp); SX.lods.length = n0; tmp.clear(); const r = [];
              for (const o of q.children) { let b = B.get(o.material); if (!b) B.set(o.material, b = { o, pos: new Nums(3072), ix: [] }); const A = o.geometry.attributes.position.array, s = b.pos.length / 3, at = new Map(); for (let i = 0; i < A.length; i += 3) { const k = A[i] + ',' + A[i + 1] + ',' + A[i + 2]; let j = at.get(k); if (j === undefined) { at.set(k, j = s + at.size); b.pos.put3(A[i], A[i + 1], A[i + 2]); } b.ix.push(j); } r.push([b, s, at.size]); o.geometry.dispose(); }
              P.push({ r, at, last: null }); return pk;
            },
            done() {
              for (const b of B.values()) { b.P0 = b.pos.take(); const n = b.P0.length / 3, q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.BufferAttribute(b.P0.slice(), 3).setUsage(THREE.DynamicDrawUsage)); if (b.o.isMesh) { const N = new Int8Array(n * 4); for (let i = 1; i < N.length; i += 4) N[i] = 64; q.setAttribute('normal', new THREE.BufferAttribute(N, 4, true)); } q.setIndex(n < 65536 ? new THREE.BufferAttribute(Uint16Array.from(b.ix), 1, true) : new THREE.BufferAttribute(Uint32Array.from(b.ix), 1)); b.pos = b.ix = null;
                const o = b.m = b.o.isMesh ? new THREE.Mesh(q, b.o.material) : new THREE.LineSegments(q, b.o.material); o.renderOrder = b.o.renderOrder; o.frustumCulled = false; o.userData.noFade = true; if (b.o.userData.lod) { o.userData.lod = b.o.userData.lod; SX.lods.push(o); } g.add(o); b.o = null; }
              g.userData.noFade = box.userData.noFade = true; plane.add(box); pk.move(true); pk.show(); packs.push(pk); return pk;
            },
            move(force) {
              const s = sees.map(v => (v.v || 0).toFixed(4)).join(); if (!force && s === sig) return; sig = s; const hit = new Set();
              for (const p of P) { if (!p.at && p.last) continue; const e = (p.at ? p.at() : new M4()).elements, l = p.last; if (l && e.every((v, i) => Math.abs(v - l[i]) < 1e-6)) continue; p.last = e.slice();
                for (const [b, s0, n] of p.r) { hit.add(b); const A = b.m.geometry.attributes, D = A.position.array, S = b.P0; for (let i = s0 * 3, z = i + n * 3; i < z; i += 3) { const x = S[i], y = S[i + 1], w = S[i + 2]; D[i] = e[0] * x + e[4] * y + e[8] * w + e[12]; D[i + 1] = e[1] * x + e[5] * y + e[9] * w + e[13]; D[i + 2] = e[2] * x + e[6] * y + e[10] * w + e[14]; } } }
              for (const b of hit) b.m.geometry.attributes.position.needsUpdate = true;
            },

            show() { g.visible = pk.open || pk.see; for (const q of pk.mats) q[0].material = pk.open ? q[1] : q[2]; }
          };
          return pk;
        }
        const PF = Pack(MV.filter(q => q.kind === 'flap')), PK = Pack(MV.filter(q => q.kind === 'kr')), PW = Pack(MV.filter(q => q.kind === 'sp' || q.kind === 'ail')), hinge = { v: 0 }, PT_ = Pack([...MV.filter(q => q.kind === 'el' || q.kind === 'ru'), hinge]);
        const cur = (mv) => movM(mv, mv.v || 0), flapE = (sg) => MV.find(q => q.kind === 'flap' && q.sg === sg && !q.par && !q.can);

        const jack = (pk, mv, A, q0, vs, r, col, root) => {
          const Ls = vs.map(v => len(sub(ap(movM(mv, v), q0), A))), a = Math.min(...Ls), b = Math.max(...Ls), Lb = 0.62 * a, Lr = Math.min(0.96 * a, b - 0.8 * Lb); if (b - Lr > Lb) console.warn('11i: cần xi lanh hụt', mv.kind, a, b);
          const F = (M) => root ? M.premultiply(root.matrix) : M, up = mv.kind === 'ru' ? [0, 0, 1] : [0, 1, 0], q = () => ap(cur(mv), q0), k = r / (0.06 * m);
          pk.part(K => { K.rod([0, 0, 0], [Lb, 0, 0], r, C.lru, { seg: 10, ink: 's' }); for (const x of [0.02, 0.5, 0.94]) K.rod([Lb * x, 0, 0], [Lb * x + 0.045 * m, 0, 0], r * 1.18, C.mech, { seg: 10, ink: 'f' }); K.box([Lb * 0.45, r * 1.45, 0], [Lb * 0.5, r * 0.9, r * 1.5], C.mech, { ink: 'f' }); for (const z of [-0.5, 0.5]) K.rod([Lb * 0.24, r * 1.9, z * r], [Lb * 0.24, r * 2.3, z * r], r * 0.28, C.hyd, { seg: 6 }); K.box([0, 0, 0], [0.09 * m * k, 0.07 * m * k, 0.05 * m * k], C.steel, { ink: 'f' }); }, () => F(dirM(A, sub(q(), A), 0, up)));
          pk.part(K => { K.rod([0, 0, 0], [Lr, 0, 0], r * 0.5, C.steel, { seg: 9, ink: 'f' }); K.rod([0, 0, -0.045 * m * k], [0, 0, 0.045 * m * k], r * 0.72, C.steel, { seg: 9, ink: 's' }); }, () => { const e = q(); return F(dirM(e, sub(A, e), 0, up)); });
          pk.part(K => { for (const z of [-0.055, 0.055]) K.box(add(A, mv.kind === 'ru' ? [-0.0, z * m * k, 0] : [0, 0, z * m * k]), [0.13 * m * k, (mv.kind === 'ru' ? 0.02 : 0.15) * m * k, (mv.kind === 'ru' ? 0.15 : 0.02) * m * k], C.beam, { ink: 'f' }); }, root ? () => root.matrix.clone() : null);
          pk.part(K => { for (const z of [-0.055, 0.055]) K.box(add(q0, mv.kind === 'ru' ? [-0.03 * m, z * m * k, 0] : [-0.03 * m, 0, z * m * k]), [0.14 * m * k, (mv.kind === 'ru' ? 0.02 : 0.1) * m * k, (mv.kind === 'ru' ? 0.1 : 0.02) * m * k], C.steel, { ink: 'f' }); }, () => F(cur(mv)));
        };

        const rail = (K, P, o, h, t, col, ink = 's') => { const N = P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)]; return nrm([-(b[1] - a[1]), b[0] - a[0], 0]); }), c = (s, z) => P.map((p, i) => add(add(p, N[i], s * h / 2), [0, 0, o + z * t / 2])), [a, b, d, e] = [c(1, 1), c(1, -1), c(-1, -1), c(-1, 1)];
          K.strip(a, b, col); K.strip(b, d, col); K.strip(d, e, col); K.strip(e, a, col); for (const i of [0, P.length - 1]) { K.quad(a[i], b[i], d[i], e[i], col); K.poly([a[i], b[i], d[i], e[i]], ink, true); } for (const q of [a, b, d, e]) K.poly(q, ink); };
        const plate = (K, P, z, t, col) => { const a = P.map(p => add(p, [0, 0, z + t / 2])), b = P.map(p => add(p, [0, 0, z - t / 2])); K.fan(a, col); K.fan(b.slice().reverse(), col); for (let i = 0; i < P.length; i++) { const j = (i + 1) % P.length; K.quad(a[i], b[i], b[j], a[j], col); } K.poly(a, 's', true); K.poly(b, 'f', true); };
        const TRN = 2 * Math.PI / (0.055 * m);
