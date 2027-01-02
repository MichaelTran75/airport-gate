import fs from 'fs'; import os from 'os'; import path from 'path'; import { spawnSync } from 'child_process'; import { fileURLToPath } from 'url';
const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.join(HERE, '..');
if (process.env.PAX_BAKE) throw new Error('chạy bằng node, không nạp');
const SCAN = String.raw`window.__paxRaster = (() => {
  const X = 56.4, Z = -44, C = 0.2, NX = 166, NZ = 412, out = [], lv = [[0.14, 0.07, 0.8], [2.3, 0.07, 0.8]];
  scene.updateMatrixWorld(true);
  lv.forEach(([y, a, b], L) => {
    const lo = y + a, hi = y + b, G = new Uint8Array(NX * NZ);
    const mark = (x, z) => { const i = Math.floor((x - X) / C), j = Math.floor((z - Z) / C); if (i >= 0 && j >= 0 && i < NX && j < NZ) { G[j * NX + i] = 1; } };
    const clip = (P, k, s) => { const o = []; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length], dp = s * (p[1] - k), dq = s * (q[1] - k); if (dp >= 0) o.push(p); if (dp >= 0 !== dq >= 0) { const t = dp / (dp - dq); o.push([p[0] + (q[0] - p[0]) * t, k, p[2] + (q[2] - p[2]) * t]); } } return o; };
    const tri = (a, b2, c) => { if (Math.max(a[1], b2[1], c[1]) < lo || Math.min(a[1], b2[1], c[1]) > hi) return; if (Math.max(a[0], b2[0], c[0]) < X || Math.min(a[0], b2[0], c[0]) > X + NX * C) return; const P = clip(clip([a, b2, c], lo, 1), hi, -1); for (let i = 1; i < P.length - 1; i++) { const A = P[0], B = P[i], D = P[i + 1], d = (u, v) => Math.hypot(u[0] - v[0], u[2] - v[2]), n = Math.min(2000, Math.ceil(Math.max(d(A, B), d(A, D), d(B, D)) / 0.06) || 1); for (let u = 0; u <= n; u++) for (let v = 0; v <= n - u; v++) { const s = u / n, t = v / n, r = 1 - s - t; mark(A[0] * r + B[0] * s + D[0] * t, A[2] * r + B[2] * s + D[2] * t); } } };
    const v = new THREE.Vector3(), M = new THREE.Matrix4();
    scene.traverse(o => {
      if (!o.isMesh || !o.geometry || !o.geometry.attributes.position) return; let p = o, nm = ''; while (p && !nm) { nm = p.name; p = p.parent; } if (/^flow/.test(nm)) return;
      const A = o.geometry.attributes.position, I = o.geometry.index, n = I ? I.count : A.count, K = o.isInstancedMesh ? o.count : 1;
      for (let k = 0; k < K; k++) { M.copy(o.matrixWorld); if (o.isInstancedMesh) { const m = new THREE.Matrix4(); o.getMatrixAt(k, m); M.multiply(m); } const g = (i) => { v.fromBufferAttribute(A, I ? I.getX(i) : i).applyMatrix4(M); return [v.x, v.y, v.z]; }; for (let i = 0; i + 2 < n; i += 3) tri(g(i), g(i + 1), g(i + 2)); }
    });
    out.push(Array.from(G).join(''));
  });
  return out.join('');
})();
`;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pax-bake-')); for (const f of ['index.html', 'css', 'js', 'assets']) fs.cpSync(path.join(ROOT, f), path.join(tmp, f), { recursive: true });
const app = path.join(tmp, 'js', 'app.js'), src = fs.readFileSync(app, 'utf8'), at = src.indexOf('const paxPlan = '); if (at < 0) throw new Error('không thấy mảnh 27a trong js/app.js: chạy build.py trước'); fs.writeFileSync(app, src.slice(0, at) + SCAN + src.slice(at));
const job = path.join(tmp, 'job.mjs'), got = path.join(tmp, 'grid.txt'); fs.writeFileSync(job, `import fs from 'fs'; export default async (p, a) => fs.writeFileSync(${JSON.stringify(got)}, await a.ev(() => window.__paxRaster));`);
spawnSync('node', [path.join(HERE, 'look.mjs'), job], { stdio: 'inherit', env: { ...process.env, DIR: tmp, OUT: tmp } });
const bits = fs.readFileSync(got, 'utf8'), out = new Uint8Array(Math.ceil(bits.length / 8)); if (bits.length !== 166 * 412 * 2) throw new Error('lưới sai cỡ ' + bits.length); for (let i = 0; i < bits.length; i++) if (bits[i] === '1') out[i >> 3] |= 1 << (i & 7);
const dst = path.join(ROOT, 'assets', 'pax-grid.bin'), old = fs.existsSync(dst) ? fs.readFileSync(dst) : null; let diff = 0; if (old) for (let i = 0; i < out.length; i++) for (let b = out[i] ^ old[i]; b; b &= b - 1) diff++; fs.writeFileSync(dst, out); fs.rmSync(tmp, { recursive: true }); console.log('assets/pax-grid.bin', out.length, 'byte ·', old ? diff + ' ô đổi so với bản cũ' : 'mới');
