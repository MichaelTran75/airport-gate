    const gpuPool = (dev) => {
      const st = { slots: 0, chunks: 0, writes: 0, sends: 0, mods: 0 }; window.__gp = st; if (/[?&]pool=off/.test(location.search)) return;
      const CH = 262144, AL = Math.max(256, dev.limits.minUniformBufferOffsetAlignment), U = GPUBufferUsage.UNIFORM, chunks = [], idle = new Map(), Q = dev.queue, wr = Q.writeBuffer.bind(Q), sub = Q.submit.bind(Q), mk = dev.createBuffer, bg = dev.createBindGroup.bind(dev);
      class Slot { constructor(c, at, size, room) { this.c = c; this.at = at; this.size = size; this.room = room; } destroy() { if (!this.c) return; (idle.get(this.room) || idle.set(this.room, []).get(this.room)).push([this.c, this.at]); this.c = null; st.slots--; } }
      dev.createBuffer = (d) => {
        if (!(d.usage & U) || (d.usage & ~(U | GPUBufferUsage.COPY_DST)) || d.size > 16384 || d.mappedAtCreation) return mk.call(dev, d);
        const room = Math.ceil(d.size / AL) * AL, f = idle.get(room); st.slots++; if (f && f.length) { const [c, at] = f.pop(); c.u8.fill(0, at, at + room); c.mark(at, room); return new Slot(c, at, d.size, room); }
        let c = chunks[chunks.length - 1]; if (!c || c.top + room > CH) { const pg = new Uint8Array(CH / 1024); c = { b: mk.call(dev, { label: 'pool', size: CH, usage: U | GPUBufferUsage.COPY_DST }), u8: new Uint8Array(CH), top: 0, pg, dirty: false, mark(at, n) { for (let i = at >> 10, e = (at + n - 1) >> 10; i <= e; i++) pg[i] = 1; c.dirty = true; } }; chunks.push(c); st.chunks++; }
        const at = c.top; c.top += room; return new Slot(c, at, d.size, room);
      };
      Q.writeBuffer = (b, o, data, s = 0, n) => {
        if (!(b instanceof Slot)) return n === undefined ? wr(b, o, data, s) : wr(b, o, data, s, n); if (!b.c) return;
        const E = data.BYTES_PER_ELEMENT || 1, u = ArrayBuffer.isView(data) ? new Uint8Array(data.buffer, data.byteOffset + s * E, (n === undefined ? data.length - s : n) * E) : new Uint8Array(data, s, n === undefined ? data.byteLength - s : n);
        b.c.u8.set(u, b.at + o); b.c.mark(b.at + o, u.length); st.writes++;
      };
      const flush = () => { for (const c of chunks) { if (!c.dirty) continue; c.dirty = false; const P = c.pg; for (let i = 0; i < P.length; i++) { if (!P[i]) continue; let e = i, gap = 0, j = i; for (; j < P.length && gap < 5; j++) if (P[j]) { P[j] = 0; e = j; gap = 0; } else gap++; wr(c.b, i << 10, c.u8, i << 10, (e - i + 1) << 10); st.sends++; i = j - 1; } } };
      Q.submit = (L) => { flush(); return sub(L); };
      dev.createBindGroup = (d) => { let E = d.entries; if (E.some(e => e.resource && e.resource.buffer instanceof Slot)) E = E.map(e => { const b = e.resource && e.resource.buffer; return b instanceof Slot ? { binding: e.binding, resource: { buffer: b.c.b, offset: b.at, size: b.size } } : e; }); return bg({ label: d.label, layout: d.layout, entries: E }); };

      const sm = dev.createShaderModule.bind(dev), live = new Set(); let tm = 0;
      const real = (s) => { if (!s || !s.__wgsl) return s; if (!s.m) { s.m = sm(s.__wgsl); st.mods++; live.add(s); } clearTimeout(tm); tm = setTimeout(() => { for (const q of live) q.m = null; live.clear(); }, 4000); return s.m; }, fix = (d) => { const r = { ...d }; for (const k of ['vertex', 'fragment', 'compute']) if (d[k]) r[k] = { ...d[k], module: real(d[k].module) }; return r; };
      dev.createShaderModule = (d) => ({ __wgsl: d, m: null });
      for (const k of ['createRenderPipeline', 'createRenderPipelineAsync', 'createComputePipeline', 'createComputePipelineAsync']) { const f = dev[k]; if (f) dev[k] = (d) => f.call(dev, fix(d)); }
    };
