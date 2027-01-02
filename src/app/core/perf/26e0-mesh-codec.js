    const meshCodec = (() => {
      const snap = (g) => {
        const a = g.attributes.position, s = a.array; if (s.constructor !== Float32Array || g.userData.q) return; if (!g.boundingSphere) g.computeBoundingSphere(); const r = g.boundingSphere.radius; if (!(r > 1e-6 && r < 1e6)) return;
        const q = Math.min(1 / 8192, 2 ** (Math.floor(Math.log2(r)) - 15)), k = 1 / q; for (let i = 0; i < s.length; i++) s[i] = Math.round(s[i] * k) * q; g.userData.q = q;
      };
      const grid = (s, q) => { const k = 1 / q; for (let i = 0; i < s.length; i++) { const v = s[i] * k; if (v !== Math.round(v) || Math.abs(v) > 1e9) return false; } return true; };
      const enc = (L, g) => {
        const n = L.reduce((s, a) => s + a.array.byteLength, 0), u = new Uint8Array(n); let at = 0;
        const part = L.map(a => {
          const s = a.array, C = s.constructor, B = C.BYTES_PER_ELEMENT, N = s.length, z = a === g.index ? 1 : a.itemSize, q = C === Float32Array && a === g.attributes.position && g.userData.q && grid(s, g.userData.q) ? g.userData.q : 0, p = [a, C, at, N, z, q];
          const v = q ? null : C === Float32Array ? new Int32Array(s.buffer, s.byteOffset, N) : s, k = 1 / (q || 1);
          for (let c = 0, o = 0; c < z; c++) { let pre = 0; for (let i = c; i < N; i += z, o++) { const x = v ? v[i] : Math.round(s[i] * k), d = (x - pre) | 0, e = B === 4 ? (d << 1) ^ (d >> 31) : B === 2 ? ((d << 17 >> 16) ^ (d << 16 >> 31)) & 65535 : d & 255; pre = x; for (let b = 0; b < B; b++) u[at + b * N + o] = e >>> b * 8; } }
          at += N * B; return p;
        }); return { u, n, part };
      };
      const dec = (bytes, [, C, at, N, z, q]) => {
        const u = new Uint8Array(bytes), B = C.BYTES_PER_ELEMENT, out = new C(N), v = q || C !== Float32Array ? out : new Int32Array(out.buffer);
        for (let c = 0, o = 0; c < z; c++) { let pre = 0; for (let i = c; i < N; i += z, o++) { let e = 0; for (let b = 0; b < B; b++) e |= u[at + b * N + o] << b * 8; pre = (pre + (B === 1 ? e : (e >>> 1) ^ -(e & 1))) | 0; if (q) out[i] = pre * q; else { v[i] = pre; if (B < 4) pre = v[i]; } } } return out;
      };
      return { snap, enc, dec };
    })();
