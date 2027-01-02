        const first = (s) => {
          const K = Kit();
          K.add('leaF', rb(0.62, 0.19, 0.62, 0.07, [8, 2, 10], ([x, y, z]) => [x, y + (y > 0 ? 0.02 * Math.cos(z * 3.6) - 0.008 * gs(((z / 0.62 * 4 + 8) % 1 - 0.5) / 0.07) : 0), z]), -0.12, 0.42, 0);
          K.add('leaF', rb(0.15, 0.74, 0.62, 0.06, [2, 12, 12], ([x, y, z]) => { const v = (y + 0.37) / 0.74, X = x + 0.06 * Math.abs(z / 0.31) ** 3 + (x > 0 ? 0.03 * Math.sin(Math.PI * v) - 0.01 * gs(((z / 0.62 * 5 + 10) % 1 - 0.5) / 0.07) : 0), yy = y + 0.37; return [X * 0.98 - yy * 0.2, X * 0.2 + yy * 0.98, z]; }), -0.42, 0.48, 0);
          for (const q of [-1, 1]) { K.add('leaF', rb(0.58, 0.09, 0.11, 0.04, [4, 2, 2]), -0.14, 0.64, q * 0.35); K.add('wood', rb(0.56, 0.42, 0.09, 0.015, [2, 2, 1], null, 2), -0.14, 0.38, q * 0.35); }
          K.add('leaC', rb(0.1, 0.17, 0.36, 0.045, [2, 3, 6]), -0.5, 1.14, 0, 0, 0, 0.18);
          for (const [x, l, ry] of [[0, 1.86, 0]]) { K.add('wood', rb(l, 1.2, 0.035, 0.012, [6, 4, 1], ([a, b, c]) => [a, b + (b > 0 ? -0.18 * Math.max(0, a / l * 2 - 0.1) ** 2 : 0), c], 2), x - 0.02, 0.63, -s * 0.45); K.add('brass', rb(l * 0.52, 0.012, 0.045, 0.005, [1, 1, 1], null, 1), x - 0.44, 1.235, -s * 0.45); }
          K.add('wood', rb(0.035, 1.2, 0.86, 0.012, [1, 3, 3], null, 2), -0.86, 0.63, 0); K.add('leaC', rb(0.03, 0.7, 0.74, 0.012, [1, 3, 3], null, 2), -0.835, 0.78, 0);
          K.add('wood', rb(0.34, 0.6, 0.8, 0.02, [2, 2, 2], null, 2), 0.74, 0.32, 0); K.add('brass', rb(0.35, 0.01, 0.81, 0.004, [1, 1, 1], null, 1), 0.74, 0.625, 0);
          K.add('plaD', rb(0.03, 0.44, 0.74, 0.012, [1, 2, 2], null, 2), 0.86, 0.93, 0); K.add('ife', screen(0.7, 0.4), 0.843, 0.93, 0);
          K.add('leaF', rb(0.36, 0.12, 0.44, 0.05, [4, 2, 4]), 0.48, 0.42, 0); K.add('wood', rb(0.32, 0.34, 0.4, 0.02, [1, 1, 1], null, 2), 0.48, 0.19, 0);
          K.add('brass', cyl(0.045, 0.045, 0.012, 18), 0.68, 0.637, -s * 0.3); K.add('brass', cyl(0.006, 0.006, 0.16, 8), 0.68, 0.71, -s * 0.3); K.add('lampW', cyl(0.055, 0.035, 0.08, 18), 0.68, 0.82, -s * 0.3);
          K.add('pillow', rb(0.13, 0.32, 0.46, 0.06, [3, 6, 6], ([x, y, z]) => { const k = 1 - 0.4 * Math.max((y / 0.16) ** 4, (z / 0.23) ** 4); return [x * k, y, z]; }), -0.3, 0.7, 0, 0, 0, 0.3);
          K.add('blanket', rb(0.3, 0.07, 0.4, 0.03, [4, 2, 5], ([x, y, z]) => [x, y + 0.006 * Math.sin(x * 40), z]), 0.48, 0.51, 0);
          return K;
        };
        const S = { e: [], w: [], jl: [], jr: [], fl: [], fr: [] };
        for (const q of CAB.seats) { const o = { x: q.z, y: q.y, z: q.l }; if (q.k === 'e' || q.k === 'w') S[q.k].push(o); else S[q.k + (q.aisle < 0 ? 'l' : 'r')].push(o); }
        CAB.seatG = new THREE.Group(); CAB.seatG.userData.noFade = CAB.seatG.userData.noFlex = true; G.add(CAB.seatG);
        const MK = { e: [() => eco(0.46, 'fabE'), 90], w: [() => eco(0.5, 'fabW', true), 32], jl: [() => biz(-1), 40], jr: [() => biz(1), 40], fl: [() => first(-1), 8], fr: [() => first(1), 8] };
        const zero = new THREE.Matrix4().makeScale(0, 0, 0), _m = new THREE.Matrix4();
        CAB.sets = Object.entries(MK).filter(([k]) => S[k].length).map(([k, [fn, cap]]) => {
          const buf = (n) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(n * 16), 16); a.setUsage(THREE.StaticDrawUsage); return a; };
          const L = S[k], nH = Math.min(cap, L.length); const set = { L, nH, MH: buf(nH), ML: buf(L.length) };
          LO = false; set.hi = fn().inst(set.MH, nH); LO = true; set.lo = fn().inst(set.ML, L.length); LO = false;
          CAB.seatG.add(set.hi, set.lo); return set;
        });

        CAB.lod = (at, R = 4.2) => {
          for (const s of CAB.sets) {
            const L = s.L.map(q => ({ q, d: at && Math.abs(q.y - at.y) < 1.8 ? Math.abs(q.x - at.x) : 1e9 })).sort((a, b) => a.d - b.d); let i = 0, j = 0;
            for (const { q, d } of L) { _m.makeTranslation(q.x, q.y, q.z); if (d < R && i < s.nH) _m.toArray(s.MH.array, 16 * i++); else _m.toArray(s.ML.array, 16 * j++); }
            for (let k = i; k < s.nH; k++) zero.toArray(s.MH.array, 16 * k); for (let k = j; k < s.L.length; k++) zero.toArray(s.ML.array, 16 * k);
            s.MH.needsUpdate = s.ML.needsUpdate = true; s.hi.visible = i > 0; s.lo.visible = j > 0;
          }
        };
        CAB.lod(null);
        CAB.setLO = (v) => { LO = v; };
        window.__cab = CAB;
      }
