      const G0 = T.uniform(0.12), nz = (uv) => T.texture(NOISE, uv), pos = T.positionGeometry, nor = T.normalGeometry, wc = T.attribute('wc', 'vec4'), wm = T.attribute('wm', 'vec4');
      const std = (p) => { const m = new THREE.MeshStandardNodeMaterial(); Object.assign(m, { envMap: ENV, envMapIntensity: 0.8, fog: false }, p); m.positionNode = m.positionNode || FLEX_POS; m.userData.wheel = true; return m; };
      const metal = () => { const uv = T.vec2(pos.x.add(pos.z.mul(0.6)), pos.y.add(pos.z.mul(0.8))), a = nz(uv.mul(2.3)), b = nz(uv.mul(11)), dirt = T.clamp(a.b.mul(0.3).add(b.a.mul(0.5)).sub(0.22).add(T.float(1).sub(wm.z).mul(0.8)), 0, 1).mul(wm.y), col = wc.rgb.mul(wc.rgb);
        const m = std({}); m.colorNode = T.mix(col, T.vec3(0.05, 0.043, 0.036), dirt.mul(0.75)).mul(b.a.mul(0.24).add(0.88)); m.roughnessNode = T.clamp(wc.a.add(dirt.mul(0.15)).add(b.a.sub(0.5).mul(0.16)), 0.08, 1); m.metalnessNode = wm.x.mul(T.float(1).sub(dirt.mul(0.8))); m.aoNode = wm.z; return m; };

      const tyre = (R, W, S1, tex) => { const K = S747 * 1.1, tz = T.attribute('tz', 'float');
        const p0 = T.Fn(() => { const lp = T.positionLocal, w = T.modelWorldMatrix.mul(T.vec4(lp, 1)).xyz.toVar(), c = T.modelWorldMatrix.mul(T.vec4(0, 0, 0, 1)).xyz, ax = T.normalize(T.modelWorldMatrix.mul(T.vec4(0, 0, 1, 0)).xyz), rw = T.float(R * K), D = T.clamp(G0.sub(c.y.sub(rw)), 0, 0.06);
          const dn = T.clamp(c.y.sub(w.y).div(rw), 0, 1), side = T.smoothstep(0.55, 1, T.abs(lp.z).div(W)).mul(T.sign(lp.z)), g = T.smoothstep(0.45, 0.93, dn); w.addAssign(ax.mul(side).mul(g).mul(D).mul(1.1)); w.y.assign(T.max(w.y, G0.add(0.0015)));
          return T.modelWorldMatrixInverse.mul(T.vec4(w, 1)).xyz.add(FLEX_POS.sub(T.positionLocal)); })();
        const uv = T.uv(), sg = T.select(pos.z.lessThan(0), T.float(-1), T.float(1)), u = T.select(pos.z.lessThan(0), uv.x, T.float(1).sub(uv.x)), sv = uv.y, side = T.step(tz, 0.25), tread = T.step(0.75, tz);
        const ts = T.texture(tex, T.vec2(u.mul(2), sv)), A = nz(T.vec2(uv.x.mul(5), pos.z.mul(3.1).add(pos.x.mul(0)))), B = nz(T.vec2(uv.x.mul(26), T.select(tz.greaterThan(0.25), pos.z.mul(7), sv.mul(2)))), str = nz(T.vec2(uv.x.mul(3), T.select(tz.greaterThan(0.25), pos.z.mul(26), sv.mul(9))));

        const cut = T.smoothstep(0.86, 1, T.sin(uv.x.mul(TAU * 150).add(T.abs(pos.z).mul(90)).add(A.b.mul(9)))).mul(T.smoothstep(0.52, 0.74, nz(T.vec2(uv.x.mul(9), pos.z.mul(4.3))).b)).mul(tread);
        const worn = T.smoothstep(0.35, 0.75, A.b.mul(0.6).add(str.b.mul(0.4))), skid = T.vec3(0.095, 0.093, 0.09), base = T.vec3(0.031, 0.0305, 0.03);
        const tc = T.mix(base.mul(1.25), skid, worn.mul(0.75)).mul(T.float(1).sub(cut.mul(0.55))).mul(str.a.mul(0.5).add(0.75)), gc = T.mix(T.vec3(0.006, 0.006, 0.006), T.vec3(0.03, 0.028, 0.025), T.smoothstep(0.5, 0.8, A.b).mul(0.6));
        const bloom = T.smoothstep(0.3, 0.8, A.b).mul(0.6).add(T.smoothstep(0.22, 0, sv).mul(0.5)), dot = T.smoothstep(0.0022, 0.0016, T.length(T.vec2(T.fract(u.mul(28)).sub(0.5).mul(R * TAU / 28 * 0.55), sv.sub(0.655).mul(S1)))), red = T.smoothstep(0.0125, 0.0115, T.length(T.vec2(u.sub(0.31).mul(R * TAU * 0.55), sv.sub(0.655).mul(S1))));
        const sc = T.mix(T.mix(T.mix(base, T.vec3(0.062, 0.058, 0.053), bloom.mul(0.55)), T.vec3(0.17, 0.168, 0.162), ts.b.mul(0.5).mul(str.a.add(0.4))), T.vec3(0.3, 0.42, 0.28), dot.mul(0.75));
        const m = std({ envMapIntensity: 0.5 }); m.positionNode = p0; m.colorNode = T.select(tz.lessThan(0.25), T.mix(sc, T.vec3(0.42, 0.035, 0.025), red.mul(0.85)), T.select(tz.greaterThan(0.75), tc, gc)); m.roughnessNode = T.select(tz.lessThan(0.25), T.float(0.6).add(bloom.mul(0.2)).add(B.a.sub(0.5).mul(0.2)), T.float(0.9)); m.metalness = 0;
        { const c = m.colorNode, hy = T.positionWorld.y.sub(G0).div(K); m.colorNode = c.mul(T.mix(T.float(0.3), T.float(1), T.smoothstep(0, 0.42, hy))); }
        m.normalNode = T.Fn(() => { const er = T.normalize(T.vec3(pos.xy, 0)), X = T.vec3(er.y, er.x.negate(), 0).mul(sg), Y = T.cross(nor, X).negate(), d = ts.rg.sub(0.5).mul(3.4).mul(side).add(B.rg.sub(0.5).mul(tread.mul(0.55).add(0.3))); return T.transformNormalToView(T.normalize(nor.add(X.mul(d.x)).add(Y.mul(d.y)))); })();
        return m; };

      const legs = new Map(), leg = (hex) => { if (legs.has(hex)) return legs.get(hex); const q = pos.mul(2.2), a = nz(T.vec2(q.x.add(q.z), q.y)), b = nz(T.vec2(q.x.add(q.z), q.y).mul(6)), chrome = hex === SILVER, rub = hex === GEAR_C.hose || hex === GEAR_C.tire, flag = hex === GEAR_C.flag, dirt = T.smoothstep(0.35, 1, a.b.mul(0.45).add(b.b.mul(0.55))).mul(chrome ? 0.05 : rub ? 0.2 : 0.2);
        const m = std({ color: new THREE.Color(chrome ? 0xd6dadd : hex === WHITE ? 0xdfddd4 : hex === GEAR_C.paint ? 0xc3c6c4 : hex), metalness: chrome ? 1 : 0, envMapIntensity: chrome ? 1.05 : 0.7 }); m.colorNode = T.mix(T.materialColor.rgb, T.vec3(0.1, 0.085, 0.068), dirt).mul(b.a.mul(0.12).add(0.94)); m.roughnessNode = T.float(chrome ? 0.13 : rub ? 0.75 : flag ? 0.9 : 0.5).add(dirt.mul(0.5)).add(b.a.sub(0.5).mul(0.1)); legs.set(hex, m); return m; };
      return { Solid, sideTex, metal, tyre, leg, G0, MT, pics };
    })();
