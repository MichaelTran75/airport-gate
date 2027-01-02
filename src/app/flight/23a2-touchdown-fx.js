    const SMOKE = { list: [], free: [], tex: null, emit: 0 }, _sv = new THREE.Vector3();
    function smokePuff(x, y, z, s0, s1, life, op) {
      if (!SMOKE.tex) {
        const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
        for (let i = 0; i < 7; i++) { const a = i * 0.9, r = 10 + (i % 3) * 3, px = 32 + Math.cos(a) * 7, py = 32 + Math.sin(a) * 7, rg = g.createRadialGradient(px, py, 1, px, py, r + 9); rg.addColorStop(0, 'rgba(255,255,255,0.5)'); rg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = rg; g.fillRect(0, 0, 64, 64); }
        SMOKE.tex = new THREE.CanvasTexture(c); SMOKE.tex.colorSpace = THREE.SRGBColorSpace;
      }
      let p = SMOKE.free.pop();
      if (!p) { if (SMOKE.list.length >= 200) return; p = { sp: new THREE.Sprite(new THREE.SpriteMaterial({ map: SMOKE.tex, color: 0xe6e3dc, transparent: true, depthWrite: false, fog: true })) }; p.sp.renderOrder = 3; scene.add(p.sp); }
      Object.assign(p, { age: 0, life, s0, s1, op, vx: (Math.random() - 0.5) * 1.4, vy: 0.4 + Math.random() * 0.6, vz: (Math.random() - 0.5) * 1.4 });
      p.sp.position.set(x, y, z); p.sp.material.rotation = Math.random() * 6.28; p.sp.scale.set(s0, s0, 1); p.sp.material.opacity = 0; p.sp.visible = true; SMOKE.list.push(p);
    }
    function smokeStep(dt) {
      for (let i = SMOKE.list.length - 1; i >= 0; i--) {
        const p = SMOKE.list[i]; p.age += dt; const k = p.age / p.life;
        if (k >= 1 || FLT.set !== 'rwy') { p.sp.visible = false; SMOKE.list.splice(i, 1); SMOKE.free.push(p); continue; }
        const e = Math.exp(-dt / 0.9); p.vx *= e; p.vy *= e; p.vz *= e;
        p.sp.position.x += p.vx * dt; p.sp.position.y += p.vy * dt; p.sp.position.z += p.vz * dt;
        const s = p.s0 + (p.s1 - p.s0) * (1 - (1 - k) ** 2); p.sp.scale.set(s, s, 1);
        p.sp.material.opacity = p.op * Math.min(1, p.age / 0.07) * (1 - k) ** 1.6;
      }
    }

    function smokeTouch(kind, n, s1, life, op, side = 0) {
      for (const R of plane.userData.gear || []) {
        if ((kind === 'nose') !== (R.kind === 'nose')) continue;
        const ws = kind === 'nose' ? R.g.wheels : R.g.wheels.slice(0, 2);
        if (side) { plane.worldToLocal(ws[0].getWorldPosition(_sv)); if (_sv.z * side < 0) continue; }
        for (let i = 0; i < n; i++) { ws[(Math.random() * ws.length) | 0].getWorldPosition(_sv); smokePuff(_sv.x + (Math.random() - 0.5) * 0.5, 0.32, _sv.z + (Math.random() - 0.5) * 0.3, s1 * 0.22, s1 * (0.8 + Math.random() * 0.4), life * (0.85 + Math.random() * 0.3), op); }
      }
    }

    const TD = { buf: null, roll: null };
    function tdBuf(ctx) {
      if (!TD.buf) { const n = ctx.sampleRate * 2, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; TD.buf = b; }
      return TD.buf;
    }

    const TD_SOFT = (() => { const n = 1025, c = new Float32Array(n); for (let i = 0; i < n; i++) c[i] = Math.tanh(2 * (i / (n - 1) * 2 - 1)); return c; })();
    function tdBus(ctx, gain) {
      const zf = Math.max(0.5, Math.min(1, Math.pow(camera.zoom / 5, 0.3))), near = Math.min(1, Math.max(0, (camera.zoom - 0.5) / 8));
      const g = ctx.createGain(), ws = ctx.createWaveShaper(), lp = ctx.createBiquadFilter(), pn = ctx.createStereoPanner();
      g.gain.value = 0.5 * gain * zf; ws.curve = TD_SOFT; ws.oversample = '2x'; lp.type = 'lowpass'; lp.frequency.value = 5000 + 12000 * Math.pow(near, 0.8);
      plane.getWorldPosition(_aP).project(camera); pn.pan.value = Math.max(-0.75, Math.min(0.75, _aP.x));
      g.connect(ws); ws.connect(lp); lp.connect(pn); pn.connect(ctx.destination); return g;
    }
    function touchSound(kind) {
      const ctx = audioCtx; if (!ctx || soundMuted) return;
      const nose = kind === 'nose', t0 = ctx.currentTime + 0.01, out = tdBus(ctx, nose ? 0.55 : 1);
      const env = (p, peak, a, d, t = t0) => { p.setValueAtTime(0.0001, t); p.exponentialRampToValueAtTime(peak, t + a); p.exponentialRampToValueAtTime(0.0001, t + d); };
      const o = ctx.createOscillator(), og = ctx.createGain();
      o.frequency.setValueAtTime(nose ? 120 : 90, t0); o.frequency.exponentialRampToValueAtTime(nose ? 60 : 40, t0 + 0.3);
      env(og.gain, 0.3, 0.01, 0.35); o.connect(og); og.connect(out); o.start(t0); o.stop(t0 + 0.4);
      const nb = ctx.createBufferSource(), nl = ctx.createBiquadFilter(), ng = ctx.createGain();
      nb.buffer = tdBuf(ctx); nl.type = 'lowpass'; nl.frequency.value = 260; env(ng.gain, 1.2, 0.006, 0.25);
      nb.connect(nl); nl.connect(ng); ng.connect(out); nb.start(t0, Math.random()); nb.stop(t0 + 0.3);

      for (const [dl, dur, lv] of nose ? [[0, 0.09, 0.5]] : [[0, 0.24, 1], [0.03, 0.2, 0.85], [0.07, 0.22, 0.7], [0.12, 0.16, 0.5]]) {
        const t = t0 + dl, f0 = (nose ? 1900 : 1500) * (0.9 + Math.random() * 0.25);
        const s = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), g = ctx.createGain();
        s.buffer = tdBuf(ctx); bp.type = 'bandpass'; bp.Q.value = 9; bp.frequency.setValueAtTime(f0 * 1.4, t); bp.frequency.exponentialRampToValueAtTime(f0 * 0.75, t + dur);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(2.4 * lv, t + 0.012); g.gain.setValueAtTime(2.4 * lv, t + dur * 0.35); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        s.connect(bp); bp.connect(g); g.connect(out); s.start(t, Math.random()); s.stop(t + dur + 0.05);
        const q = ctx.createOscillator(), qg = ctx.createGain(); q.type = 'triangle';
        q.frequency.setValueAtTime(f0 * 0.62, t); q.frequency.exponentialRampToValueAtTime(f0 * 0.38, t + dur);
        env(qg.gain, 0.05 * lv, 0.015, dur * 0.9, t); q.connect(qg); qg.connect(out); q.start(t); q.stop(t + dur);
      }
    }
    function touchRoll(v) {
      const ctx = audioCtx; if (!ctx) { TD.roll = null; return; }
      let R = TD.roll && TD.roll.ctx === ctx ? TD.roll : null;
      if (!R) {
        if (v <= 0 || soundMuted) { TD.roll = null; return; }
        const s = ctx.createBufferSource(), lp = ctx.createBiquadFilter(), g = ctx.createGain();
        s.buffer = tdBuf(ctx); s.loop = true; s.playbackRate.value = 0.5; lp.type = 'lowpass'; lp.frequency.value = 180; g.gain.value = 0;
        s.connect(lp); lp.connect(g); g.connect(tdBus(ctx, 1)); s.start(); R = TD.roll = { s, g, lp, ctx };
      }
      const k = soundMuted ? 0 : Math.min(1, Math.max(0, v) / 75), now = ctx.currentTime;
      R.g.gain.setTargetAtTime(1.2 * k * k, now, 0.15); R.lp.frequency.setTargetAtTime(90 + 200 * k, now, 0.3);
      if (v <= 0) { R.s.stop(now + 1); TD.roll = null; }
    }
