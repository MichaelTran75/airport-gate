      function cutWells() {
        const box = new THREE.Box3(), skip = new Set([plane.userData.cab.box, plane.userData.cab.root, ...WING_MOV.map(q => q.g)]), IN = ['airframe', 'wing', 'systems', 'mov', 'tail', 'link', 'gearDoor', 'gearWell'];
        for (const R of plane.userData.gear) for (const k in R.g) if (R.g[k] && R.g[k].isGroup) skip.add(R.g[k]);
        const go = (o) => { if (skip.has(o) || IN.includes(o.name) || o.isSprite || o.isInstancedMesh || o.userData.tag === 'eng' || o.userData.noFlex) return; const kids = o.children.slice(); if (o.geometry) cutSkin(o); kids.forEach(go); };
        for (const c of plane.children.slice()) { if (c.isGroup && !c.name && !c.userData.isWing && c.children.length && c.children.every(o => o.userData.noFade)) { box.setFromObject(c); if (box.max.clone().sub(box.min).length() > 25) continue; } go(c); }
      }

      plane.userData.wells = { open: new Set(), lids: LIDS, groups: [], see: false, set(open) {
        const key = [...open].sort().join(); if (key === this.key) return; this.key = key; this.open = open;
        for (const L of LIDS) { const ids = Object.keys(L.runs).filter(id => !open.has(id)), k = ids.join(); if (k === L.last) continue; L.last = k; const g = L.m.geometry, I = g.index; let n = L.at; for (const id of ids) { const [a, c] = L.runs[id]; for (let i = 0; i < c; i++) I.array[n++] = L.v0 + a + i; }
          I.needsUpdate = true; g.setDrawRange(0, n); }
        for (const R of plane.userData.gear) for (const d of R.g.doors) { const on = open.has(d.id); for (const o of d.leaf || []) o.visible = on; for (const o of d.ink || []) o.position.y = on ? 0 : 0.0062; }
        this.show();
      }, show() {
        for (const W of this.groups) { const o = [...this.open].some(id => W.re.test(id)); W.g.visible = (o || this.see) && !this.open.has(W.off); for (const q of W.mats || []) q[0].material = o ? q[1] : q[2]; }
      } };
