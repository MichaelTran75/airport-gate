import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path'; import os from 'os'; import { pathToFileURL, fileURLToPath } from 'url';
const require = createRequire(import.meta.url);
const NPX = path.join(os.homedir(), '.npm', '_npx'), pw = process.env.PW || fs.readdirSync(NPX).map(d => path.join(NPX, d, 'node_modules', 'playwright-core')).find(d => fs.existsSync(path.join(d, 'package.json')));
const { chromium } = require(pw);

const SLOTS = +(process.env.SLOTS || 3), LOCK = path.join(os.tmpdir(), 'airport-look'); fs.mkdirSync(LOCK, { recursive: true }); let slot = null;
const alive = (p) => { try { process.kill(p, 0); return true; } catch { return false; } };
while (!slot) { for (let i = 0; i < SLOTS && !slot; i++) { const f = path.join(LOCK, 's' + i); try { fs.writeFileSync(f, String(process.pid), { flag: 'wx' }); slot = f; } catch { try { const p = +fs.readFileSync(f, 'utf8'); if (p && !alive(p)) fs.unlinkSync(f); } catch {} } } if (!slot) await new Promise(r => setTimeout(r, 700)); }
process.on('exit', () => { try { fs.unlinkSync(slot); } catch {} }); for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => process.exit(1));
const DIR = path.resolve(process.env.DIR || path.join(path.dirname(fileURLToPath(import.meta.url)), '..')), OUT = path.resolve(process.env.OUT || path.join(os.tmpdir(), 'airport-shots')); fs.mkdirSync(OUT, { recursive: true });
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.bin': 'application/octet-stream', '.json': 'application/json', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const f = path.join(DIR, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); if (!f.startsWith(DIR)) { r.writeHead(403); return r.end(); } fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }); r.end(d); }); });
await new Promise(ok => srv.listen(0, '127.0.0.1', ok)); const PORT = srv.address().port;
const W = +(process.env.VW || 1440), H = +(process.env.VH || 900);
const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, args: ['--headless=new', '--enable-unsafe-webgpu', '--use-angle=metal', '--mute-audio', '--autoplay-policy=no-user-gesture-required'] });
const page = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: +(process.env.DPR || 1) });
const errs = []; page.on('console', m => { if (['error', 'warning'].includes(m.type())) errs.push(m.text().slice(0, 600)); }); page.on('pageerror', e => errs.push('PAGEERR ' + (e.stack || e.message).slice(0, 900)));
if (!process.env.REAL) await page.addInitScript(() => {
  const q = []; let id = 0, vt = 1000; window.__real = performance.now.bind(performance);
  window.requestAnimationFrame = f => { q.push([++id, f]); return id; }; window.cancelAnimationFrame = i => { const k = q.findIndex(e => e[0] === i); if (k >= 0) q.splice(k, 1); };
  performance.now = () => vt;
  window.__adv = (n, dt = 1 / 60) => { for (let i = 0; i < n; i++) { vt += dt * 1000; const c = q.splice(0); for (const [, f] of c) f(vt); } };
});
const t0 = Date.now(); await page.goto(`http://127.0.0.1:${PORT}/?v=${t0}`, { waitUntil: 'load' });
const api = { OUT, errs, W, H,
  adv: async (n, dt = 1 / 60) => { while (n > 0) { const k = Math.min(15, n); await page.evaluate(([k, dt]) => window.__adv(k, dt), [k, dt]); n -= k; await page.waitForTimeout(4); } },
  until: async (cond, max = 60, dt = 1 / 30) => { let t = 0; while (t < max) { const ok = await page.evaluate(([c, dt]) => { for (let i = 0; i < 15; i++) { if ((0, eval)(c)) return true; window.__adv(1, dt); } return (0, eval)(c); }, [cond, dt]); if (ok) return t; t += 15 * dt; await page.waitForTimeout(4); } return -1; },
  ev: (f, a) => page.evaluate(f, a),
  shot: async (name, clip) => { await page.waitForTimeout(250); await page.evaluate(() => window.__adv && window.__adv(1, 1e-4)); await page.waitForTimeout(250); await page.screenshot({ path: path.join(OUT, name + '.png'), clip }); console.log('shot', path.join(OUT, name + '.png')); } };
let ready = false; for (let i = 0; i < 400; i++) { if (await page.evaluate(() => { window.__adv && window.__adv(1); const l = document.getElementById('loading'); return l && l.style.display === 'none'; })) { ready = true; break; } await page.waitForTimeout(100); }
console.log(ready ? 'loaded' : 'LOAD FAILED', Date.now() - t0, 'ms');
try { const job = (await import(pathToFileURL(path.resolve(process.argv[2])).href)).default; await job(page, api); } catch (e) { console.log('JOBERR', e.stack.slice(0, 1500)); }
console.log('errs', errs.length, [...new Set(errs)].slice(0, 6)); await b.close(); srv.close(); process.exit(0);
