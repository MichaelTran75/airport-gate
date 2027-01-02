    const LINE = new THREE.LineBasicMaterial({ color: 0x4a3728, transparent: true, opacity: 0.5, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 });
    const LINE_SOFT = new THREE.LineBasicMaterial({ color: 0x4a3728, transparent: true, opacity: 0.26, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 });
    const LINE_FAINT = new THREE.LineBasicMaterial({ color: 0x4a3728, transparent: true, opacity: 0.12, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 });
    const WHITE = 0xfffcf5, CREAM = 0xF3EFE0, MID = 0xfffcf5, GLASS = 0x3a4b5c, DARK = 0x4a3728, PAINT = 0x8a7355, CYAN_GLOW = 0x4cd3e6, ORANGE_GLOW = 0xdf9e51, BRIGHT_ORANGE = 0xdf9e51, GOLDEN_TURBINE = 0xfffcf5, DARK_NAVY = 0x1c2b3a, SILVER = 0xd5dce4;
    const materialCache = new Map();
    const M = (c) => {
      if (!materialCache.has(c)) {
        materialCache.set(c, new THREE.MeshLambertMaterial({
          color: c,
          polygonOffset: c === PAINT,
          polygonOffsetFactor: -2,
          polygonOffsetUnits: -4
        }));
      }
      return materialCache.get(c);
    };
    const stripUV = (g) => { if (g.attributes.uv) g.deleteAttribute('uv'); if (g.attributes.uv1) g.deleteAttribute('uv1'); return g; };
    function edged(geo, matColor, opt = {}) {
      stripUV(geo);
      const mesh = new THREE.Mesh(geo, opt.mat || M(matColor));
      mesh.castShadow = opt.cast !== false; mesh.receiveShadow = !!opt.receive;
      let edgesGeo = fastEdges(geo, opt.thresh || 1);
      if (opt.keep) {
        const p = edgesGeo.attributes.position, v = [];
        for (let i = 0; i < p.count; i += 2) { const a = [p.getX(i), p.getY(i), p.getZ(i)], b = [p.getX(i + 1), p.getY(i + 1), p.getZ(i + 1)]; if (opt.keep(a, b)) v.push(...a, ...b); }
        edgesGeo = new THREE.BufferGeometry(); edgesGeo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
      }
      const eg = new THREE.LineSegments(edgesGeo, opt.soft ? LINE_SOFT : LINE);
      mesh.add(eg); return mesh;
    }
    const box = (w, h, d, c, opt) => edged(new THREE.BoxGeometry(w, h, d), c, opt);
    const cyl = (r, h, c, seg = 20, opt = {}) => edged(new THREE.CylinderGeometry(r, r, h, seg), c, Object.assign({ thresh: 30 }, opt));
    function makeTransparent(obj, opacity = 0.55) {
      const variants = new WeakMap();
      const transparentVariant = (material, targetOpacity) => {
        let byOpacity = variants.get(material);
        if (!byOpacity) { byOpacity = new Map(); variants.set(material, byOpacity); }
        if (!byOpacity.has(targetOpacity)) {
          const variant = material.clone();
          variant.transparent = true;
          variant.opacity = targetOpacity;
          byOpacity.set(targetOpacity, variant);
        }
        return byOpacity.get(targetOpacity);
      };
      obj.traverse(child => {
        if (child.userData && child.userData.noFade) return;
        if (child.material) {
          let targetOpacity = opacity;
          let p = child;
          while (p) {
            if (p.userData && p.userData.isWing) { targetOpacity = 0.55; break; }
            p = p.parent;
          }
          const finalOpacity = child.isLine || child.isLineSegments || child.isLineLoop ? targetOpacity * 0.6 : targetOpacity;
          child.material = transparentVariant(child.material, finalOpacity);
        }
      });
      return obj;
    }

    function Bag() {
      const parts = [];
      const bag = {
        add(geo, color, opt = {}) {
          if (geo.index) geo = geo.toNonIndexed();
          stripUV(geo);
          parts.push({ geo, color, thresh: opt.thresh || 1, soft: !!opt.soft, noEdge: !!opt.noEdge, tag: opt.tag || bag.tag || '' }); return bag;
        },
        P(w, h, d, x, y, z, color, opt = {}) {
          const g = new THREE.BoxGeometry(w, h, d);
          if (opt.rz) g.rotateZ(opt.rz); if (opt.rx) g.rotateX(opt.rx); if (opt.ry) g.rotateY(opt.ry);
          g.translate(x, y, z); bag.add(g, color, opt); return bag;
        },
        C(r, h, x, y, z, color, opt = {}) {
          const g = new THREE.CylinderGeometry(opt.r2 !== undefined ? opt.r2 : r, r, h, opt.seg || 16);
          if (opt.axis === 'x') g.rotateZ(Math.PI / 2); if (opt.axis === 'z') g.rotateX(Math.PI / 2);
          g.translate(x, y, z); bag.add(g, color, Object.assign({ thresh: 30 }, opt)); return bag;
        },
        build(opt = {}) {
          const g = new THREE.Group(); const byColor = new Map(); if (bag.spin) g.userData.wheels = bag.spin;
          const put = (o, tag) => { if (tag) o.userData.tag = tag; g.add(o); return o; };
          for (const p of parts) { const k = p.tag + '|' + p.color; if (!byColor.has(k)) byColor.set(k, { c: p.color, tag: p.tag, gs: [] }); byColor.get(k).gs.push(p.geo); }
          for (const { c, tag, gs } of byColor.values()) {
            const m = put(new THREE.Mesh(mergeGeometries(gs), M(c)), tag);
            m.castShadow = opt.cast !== false; m.receiveShadow = !!opt.receive;
          }
          const ink = new Map();
          for (const p of parts) { if (p.noEdge) continue; const k = (p.soft ? 1 : 0) + p.tag; if (!ink.has(k)) ink.set(k, { mat: p.soft ? LINE_SOFT : LINE, soft: p.soft, tag: p.tag, gs: [] }); ink.get(k).gs.push(fastEdges(p.geo, p.thresh)); }
          for (const I of [...ink.values()].sort((a, b) => a.soft - b.soft)) {
            put(new THREE.LineSegments(mergeGeometries(I.gs), I.mat), I.tag);
            for (const eg of I.gs) eg.dispose();
          }
          for (const p of parts) p.geo.dispose();
          parts.length = 0;
          return g;
        }
      };
      return bag;
    }
