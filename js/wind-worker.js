'use strict';
let G = null;
let K = null;

async function loadKernel(bytes) {
  const { exports: e } = await WebAssembly.instantiate(await WebAssembly.compile(bytes), {});
  if (e.__wasm_call_ctors) e.__wasm_call_ctors();
  return e;
}
function kernel(e, NX, NR) {
  const NF = NX * (NR + 1), HN = ((NX >> 1) + 2) * (NR + 2), LN = Math.max(NX + 1, NR + 1);
  const SCR = Math.max(HN * 104, LN * 96 + NF * 16, NF * 40) + 256;
  const need = NF * 4 * 8 + NF * 10 + LN * 4 * 4 + SCR + 8192;
  let top = e.memory.grow(Math.ceil(need / 65536)) * 65536;
  const at = new Map(), S = (a) => at.get(a), B = BigInt, buf = e.memory.buffer;
  const take = (n) => { const p = top; top = (top + n + 15) & ~15; if (top > buf.byteLength) throw new Error('wasm: thiếu chỗ'); return p; };
  const alloc = (T, n) => { const p = take(n * T.BYTES_PER_ELEMENT), a = new T(buf, p, n); at.set(a, [p, n]); return a; };
  const scr = take(SCR), cut = (list) => { let p = scr; return list.flatMap(([n, size]) => { const q = p; p = (p + n * size + 15) & ~15; return [q, n]; }); };
  const n2 = [B(NX), B(NR)], rows = Array(6).fill([LN, 8]), rowx = Array(6).fill([NX, 8]);
  let A = null;
  const bind = (g) => { const v = (...k) => k.flatMap(n => S(g[n]));
    A = {
    ed: [...v('U', 'V', 'SOL', 'NUT', 'SS', 'colNu', 'colS', 'colW', 'au'), ...n2, g.X0, g.H, g.FG.xTE, 2 * g.FG.lips[0][1]],
    di: [...v('U', 'V', 'T', 'C', 'NUT', 'SU', 'SV', 'SOL', 'UP', 'INF'), ...cut([...rows, ...rowx, [NF, 8], [NF, 8]]), ...n2],
    ad: [...v('U', 'V', 'T', 'C', 'SOL'), ...cut(Array(10).fill([NF, 4])), ...n2, g.X0, g.H],
    pr: [...v('U', 'V', 'P', 'DIV', 'SU', 'SV', 'SOL', 'UP', 'INF'), ...cut([[HN, 4], [HN, 4], [HN * 6, 8], [HN * 6, 8]]), ...n2, g.H],
    pz: [B(g.iA), B(g.iB), B(g.jB)] }; };
  return { alloc, bind,
    eddy: (g, jd0, jd1) => e.b_eddy(...A.ed, g.Uinf, g.kJet, g.kML, g.nu0, g.win, jd0, jd1),
    diffuse: (g, dt) => e.b_diffuse(...A.di, dt, g.H),
    advect: (dt) => e.b_advect(...A.ad, dt),
    project: (iters) => e.b_project(...A.pr, B(iters), ...A.pz) };
}

function lerpT(t, x) {
  if (x <= t[0][0]) return t[0][1];
  for (let k = 0; k < t.length - 1; k++) if (x <= t[k + 1][0]) return t[k][1] + (t[k + 1][1] - t[k][1]) * (x - t[k][0]) / (t[k + 1][0] - t[k][0] || 1e-9);
  return t[t.length - 1][1];
}

function init(m, wasm = null) {
  const FG = m.fg, D = m.dom, H = D.H, X0 = D.X0, X1 = D.X1, R1 = D.R1;
  const NX = Math.round((X1 - X0) / H), NR = Math.round(R1 / H), NC = NX * NR;
  const NU = (NX + 1) * NR, NVF = NX * (NR + 1);
  K = wasm ? kernel(wasm, NX, NR) : null;
  const F32 = (n) => K ? K.alloc(Float32Array, n) : new Float32Array(n), U8 = (n) => K ? K.alloc(Uint8Array, n) : new Uint8Array(n), JS32 = (n) => K ? null : new Float32Array(n);
  const g = G = {
    FG, H, X0, X1, R1, NX, NR, NC, NU, NVF, kMix: m.kMix ?? 0.0068, kML: m.kML ?? 0.0125, kJet: m.kJet ?? 0.028, jetD0: m.jetD0 ?? 2, jetD1: m.jetD1 ?? 5.2, win: m.win ?? 0.1, nu0: 2e-4, ES: m.ES, ENG: m.eng, TOPA: 0.42,
    U: F32(NU), V: F32(NVF), T: F32(NC), C: F32(NC), P: F32(NC),
    U1: JS32(NU), V1: JS32(NVF), T1: JS32(NC), C1: JS32(NC),
    U2: JS32(NU), V2: JS32(NVF), T2: JS32(NC), C2: JS32(NC),
    UL: JS32(NU), UH: JS32(NU), VL: JS32(NVF), VH: JS32(NVF),
    TL: JS32(NC), TH: JS32(NC), CL: JS32(NC), CH: JS32(NC),
    DIV: F32(NC), NUT: F32(NC), SS: F32(NC),
    SOL: U8(NC), FAN: new Uint8Array(NC), CORE: new Uint8Array(NC),
    SU: U8(NU), SV: U8(NVF), FU: new Uint8Array(NU), INF: U8(NU), Uinf: 0, CIN: new Uint8Array(NU), COUT: new Uint8Array(NU), UP: F32(NU),
    BXu: JS32(NU), BRu: JS32(NU), BXv: JS32(NVF), BRv: JS32(NVF),
    BXc: JS32(NC), BRc: JS32(NC),
    colNu: F32(NX), colS: F32(NX), colW: F32(NX), au: F32(NR)
  };
  const xc = (i) => X0 + (i + 0.5) * H, rc = (j) => (j + 0.5) * H;
  for (let j = 0; j < NR; j++) for (let i = 0; i < NX; i++) {
    const x = xc(i), r = rc(j), k = j * NX + i;
    if (x >= FG.xTE && x <= FG.xLip) { const ri = lerpT(FG.wallIn, x) - 0.5 * H; if (r >= ri && r <= Math.max(lerpT(FG.wallOut, x), ri + 1.1 * H)) g.SOL[k] = 1; }
    if (x >= FG.xPlug && x <= FG.xSpin && r <= lerpT(FG.body, x)) g.SOL[k] = 1;
    if (g.SOL[k]) continue;
    if (x >= FG.fan[0] && x <= FG.fan[1] && r >= FG.fan[2] && r <= FG.fan[3]) g.FAN[k] = 1;
    if (x <= FG.xCore && x >= FG.xCore - 3 * H && r >= FG.rPlugC - 0.5 * H && r <= FG.rCowlC + 0.25 * H) g.CORE[k] = 1;
  }

  for (let j = 0; j < NR; j++) for (let i = 0; i <= NX; i++) {
    const f = j * (NX + 1) + i, a = i > 0 ? j * NX + i - 1 : -1, b = i < NX ? j * NX + i : -1;
    if ((a >= 0 && g.SOL[a]) || (b >= 0 && g.SOL[b])) g.SU[f] = 1;
    if ((a >= 0 && g.FAN[a]) || (b >= 0 && g.FAN[b])) g.FU[f] = 1;

    const xf = X0 + i * H, rf = (j + 0.5) * H;
    if (a >= 0 && b >= 0 && g.SOL[a] && !g.SOL[b] && Math.abs(xf - FG.xSplit) < 2.5 * H && rf > FG.rHub && rf < FG.rSplit) g.CIN[f] = 1;
    if (a >= 0 && b >= 0 && !g.SOL[a] && g.SOL[b] && Math.abs(xf - FG.xCore) < 2.5 * H && rf > FG.rPlugC && rf < FG.rCowlC) g.COUT[f] = 1;
  }
  for (let j = 0; j <= NR; j++) for (let i = 0; i < NX; i++) {
    const f = j * NX + i, a = j > 0 ? (j - 1) * NX + i : -1, b = j < NR ? j * NX + i : -1;
    if (j === 0 || j === NR || (a >= 0 && g.SOL[a]) || (b >= 0 && g.SOL[b])) g.SV[f] = 1;
  }
  for (let j = 0; j < NR; j++) g.INF[j * (NX + 1) + NX] = 1;

  g.GHOT = []; g.GH1 = []; g.GH2 = [];
  for (let j = 0; j < NR; j++) for (let i = 0; i < NX; i++) {
    const k = j * NX + i, x = xc(i), r = rc(j); if (!g.SOL[k] || x < FG.xPlug - 2 * H || x > FG.xCore + 0.6 || r > FG.rCowlC + 2 * H) continue;
    if (x > FG.xCore && r >= FG.rPlugC - H && r <= FG.rCowlC) { g.GHOT.push(k); continue; }
    const nb = [i > 0 ? k - 1 : -1, i < NX - 1 ? k + 1 : -1, j > 0 ? k - NX : -1, j < NR - 1 ? k + NX : -1];
    if (nb.some(q => q >= 0 && !g.SOL[q])) g.GH1.push(k);
  }
  const in1 = g.GMK = new Uint8Array(NC); for (const k of g.GH1) in1[k] = 1; for (const k of g.GHOT) in1[k] = 2;
  for (let j = 0; j < NR; j++) for (let i = 0; i < NX; i++) {
    const k = j * NX + i, x = xc(i), r = rc(j); if (!g.SOL[k] || in1[k] || x < FG.xPlug - 2 * H || x > FG.xCore + 0.6 || r > FG.rCowlC + 2 * H) continue;
    if ([k - 1, k + 1, k - NX, k + NX].some(q => q >= 0 && q < NC && in1[q] === 1)) g.GH2.push(k);
  }
  g.aIn = 0; g.aOut = 0; for (let f = 0; f < NU; f++) { const r = ((f / (NX + 1) | 0) + 0.5) * H; if (g.CIN[f]) g.aIn += r * H; if (g.COUT[f]) g.aOut += r * H; }
  g.iFan = Math.round((0.5 * (FG.fan[0] + FG.fan[1]) - X0) / H); g.iBx = Math.round((FG.xTE - X0) / H) - 1;
  g.vBx = 0; g.qFan = 0; g.qByp = 0;
  g.iA = Math.max(0, Math.floor((FG.xPlug - 0.1 - X0) / H)); g.iB = Math.min(NX, Math.ceil((FG.xLip + 0.1 - X0) / H)); g.jB = Math.min(NR, Math.ceil((lerpT(FG.wallOut, 0) + 0.15) / H));
  initParticles(m);
  if (K) K.bind(g);
  return g;
}

let sMin = 0, sMax = 0;
function sampleGrid(F, W, NH, fi, fj, mm) {
  if (fi < 0) fi = 0; else if (fi > W - 1.0001) fi = W - 1.0001;
  if (fj < 0) fj = 0; else if (fj > NH - 1.0001) fj = NH - 1.0001;
  const i = fi | 0, j = fj | 0, a = fi - i, b = fj - j, k = j * W + i;
  const f00 = F[k], f10 = F[k + 1], f01 = F[k + W], f11 = F[k + W + 1];
  if (mm) { sMin = Math.min(f00, f10, f01, f11); sMax = Math.max(f00, f10, f01, f11); }
  return (f00 * (1 - a) + f10 * a) * (1 - b) + (f01 * (1 - a) + f11 * a) * b;
}
const sU = (F, x, r, mm) => sampleGrid(F, G.NX + 1, G.NR, (x - G.X0) / G.H, Math.abs(r) / G.H - 0.5, mm);
function sV(F, x, r, mm) {
  const s = r < 0 ? -1 : 1, v = sampleGrid(F, G.NX, G.NR + 1, (x - G.X0) / G.H - 0.5, Math.abs(r) / G.H, mm);
  if (s < 0 && mm) { const t = sMin; sMin = -sMax; sMax = -t; }
  return s * v;
}
const sC = (F, x, r, mm) => sampleGrid(F, G.NX, G.NR, (x - G.X0) / G.H - 0.5, Math.abs(r) / G.H - 0.5, mm);

function trace(dt) {
  const g = G, { NX, NR, H, X0, U, V } = g;
  for (let j = 0; j < NR; j++) for (let i = 0; i <= NX; i++) {
    const f = j * (NX + 1) + i, x = X0 + i * H, r = (j + 0.5) * H, u = U[f], v = sV(V, x, r);
    g.BXu[f] = x - u * dt; g.BRu[f] = r - v * dt;
  }
  for (let j = 0; j <= NR; j++) for (let i = 0; i < NX; i++) {
    const f = j * NX + i, x = X0 + (i + 0.5) * H, r = j * H, u = sU(U, x, r), v = V[f];
    g.BXv[f] = x - u * dt; g.BRv[f] = r - v * dt;
  }
  for (let j = 0; j < NR; j++) for (let i = 0; i < NX; i++) {
    const k = j * NX + i, x = X0 + (i + 0.5) * H, r = (j + 0.5) * H, u = sU(U, x, r), v = sV(V, x, r);
    g.BXc[k] = x - u * dt; g.BRc[k] = r - v * dt;
  }
}

function maccormack(src, out, tmp, lo, hi, samp, BX, BR, N, nodeX, nodeR) {
  for (let k = 0; k < N; k++) { out[k] = samp(src, BX[k], BR[k], true); lo[k] = sMin; hi[k] = sMax; }
  for (let k = 0; k < N; k++) {
    const x = nodeX(k), r = nodeR(k);
    tmp[k] = samp(out, 2 * x - BX[k], 2 * r - BR[k], false);
  }
  for (let k = 0; k < N; k++) { let v = out[k] + 0.5 * (src[k] - tmp[k]); if (v < lo[k]) v = lo[k]; else if (v > hi[k]) v = hi[k]; out[k] = v; }
}

function eddyViscosity() {
  const g = G, { NX, NR, H, X0, U, V, SOL, NUT, SS, FG } = g, W = NX + 1, Dn = 2 * FG.lips[0][1];

  const lam = g.vBx > 0.2 ? Math.min(0.8, g.Uinf / g.vBx) : 0, Fl = (1 + lam) / (1 - lam), jd0 = g.jetD0 * Fl, jd1 = g.jetD1 * Fl;
  if (K) { K.eddy(g, jd0, jd1); return; }
  const col = g.colNu, cs = g.colS, cw = g.colW, au = g.au;
  for (let i = 0; i < NX; i++) {
    const x = X0 + (i + 0.5) * H; col[i] = 0; cs[i] = 0; cw[i] = 0;
    if (x > FG.xTE + 0.02) continue;
    let um = 0, jm = 0;
    for (let j = 0; j < NR; j++) { const k = j * NX + i; au[j] = SOL[k] ? 0 : Math.max(0, Math.abs(0.5 * (U[j * W + i] + U[j * W + i + 1])) - g.Uinf); if (au[j] > um) { um = au[j]; jm = j; } }
    if (um < 0.05) continue;
    let gm = 0, rh = (jm + 0.5) * H;
    for (let j = jm; j < NR - 1; j++) { const s = (au[j] - au[j + 1]) / H; if (s > gm) gm = s; }
    for (let j = jm; j < NR - 1; j++) if (au[j] >= um / 2 && au[j + 1] < um / 2) { rh = (j + 0.5) * H + H * (au[j] - um / 2) / (au[j] - au[j + 1]); break; }
    const dw = gm > 0 ? um / gm : H, d = (FG.xTE - x) / Dn, t = Math.min(1, Math.max(0, (d - jd0) / (jd1 - jd0))), w = t * t * (3 - 2 * t);
    col[i] = g.kJet * um * rh * w;
    cs[i] = um; cw[i] = dw;
  }
  for (let j = 0; j < NR; j++) for (let i = 0; i < NX; i++) {
    const k = j * NX + i; if (SOL[k]) { NUT[k] = 0; SS[k] = 0; continue; }
    const r = (j + 0.5) * H, fu = j * W + i, fv = j * NX + i;
    const uc = Math.max(0, Math.abs(0.5 * (U[fu] + U[fu + 1])) - g.Uinf), wr = cs[i] > 0 ? (g.win > 0 ? Math.min(1, uc / (g.win * cs[i])) : 1) : 0;
    const nb = (col[Math.max(0, i - 1)] + 2 * col[i] + col[Math.min(NX - 1, i + 1)]) / 4;
    const ux = (U[fu + 1] - U[fu]) / H, vr = (V[fv + NX] - V[fv]) / H, vor = 0.5 * (V[fv + NX] + V[fv]) / r;
    const jn = Math.min(NR - 1, j + 1), js = Math.max(0, j - 1), ie = Math.min(NX - 1, i + 1), iw = Math.max(0, i - 1);
    const ur = (0.5 * (U[jn * W + i] + U[jn * W + i + 1]) - 0.5 * (U[js * W + i] + U[js * W + i + 1])) / ((jn - js) * H || H);
    const vx = (0.5 * (V[j * NX + ie] + V[(j + 1) * NX + ie]) - 0.5 * (V[j * NX + iw] + V[(j + 1) * NX + iw])) / ((ie - iw) * H || H);
    const sraw = Math.sqrt(2 * (ux * ux + vr * vr + vor * vor) + (ur + vx) * (ur + vx));
    const sc = cs[i] > 0 ? Math.min(sraw, 1.5 * cs[i] / Math.max(cw[i], 2 * H)) : sraw;
    SS[k] = sc;

    NUT[k] = g.nu0 + (cs[i] > 0 ? Math.max(g.kML * Math.pow(Math.max(cw[i], 2 * H), 2) * sc, nb * wr) : 0);
  }
}

const TA = new Float64Array(1024), TB = new Float64Array(1024), TCc = new Float64Array(1024), TD = new Float64Array(1024), TCp = new Float64Array(1024), TDp = new Float64Array(1024);
function thomas(n, out, idx) {
  TCp[0] = TCc[0] / TB[0]; TDp[0] = TD[0] / TB[0];
  for (let i = 1; i < n; i++) { const m = TB[i] - TA[i] * TCp[i - 1]; TCp[i] = TCc[i] / m; TDp[i] = (TD[i] - TA[i] * TDp[i - 1]) / m; }
  let x = TDp[n - 1]; out[idx(n - 1)] = x;
  for (let i = n - 2; i >= 0; i--) { x = TDp[i] - TCp[i] * x; out[idx(i)] = x; }
}

function diffuse(dt) {
  const g = G, { NX, NR, H, U, V, T, C, NUT, SU, SV, SOL } = g, W = NX + 1, h2 = H * H;
  const nuC = (i, j) => (i < 0 || i >= NX || j < 0 || j >= NR) ? 0 : NUT[j * NX + i];

  for (const F of [T, C]) {
    for (let j = 0; j < NR; j++) {
      for (let i = 0; i < NX; i++) {
        const k = j * NX + i;
        if (SOL[k]) { TA[i] = 0; TB[i] = 1; TCc[i] = 0; TD[i] = 0; continue; }
        const e = i < NX - 1 && !SOL[k + 1] ? dt * 0.5 * (NUT[k] + NUT[k + 1]) / 0.9 / h2 : 0, w = i > 0 && !SOL[k - 1] ? dt * 0.5 * (NUT[k] + NUT[k - 1]) / 0.9 / h2 : 0;
        TA[i] = -w; TB[i] = 1 + e + w; TCc[i] = -e; TD[i] = F[k];
      }
      thomas(NX, F, (i) => j * NX + i);
    }
    for (let i = 0; i < NX; i++) {
      for (let j = 0; j < NR; j++) {
        const k = j * NX + i, rc = (j + 0.5) * H;
        if (SOL[k]) { TA[j] = 0; TB[j] = 1; TCc[j] = 0; TD[j] = 0; continue; }
        const n = j < NR - 1 && !SOL[k + NX] ? dt * (j + 1) * H * 0.5 * (NUT[k] + NUT[k + NX]) / 0.9 / (rc * h2) : 0;
        const s = j > 0 && !SOL[k - NX] ? dt * j * H * 0.5 * (NUT[k] + NUT[k - NX]) / 0.9 / (rc * h2) : 0;
        TA[j] = -s; TB[j] = 1 + n + s; TCc[j] = -n; TD[j] = F[k];
      }
      thomas(NR, F, (j) => j * NX + i);
    }
  }

  for (let j = 0; j < NR; j++) {
    for (let i = 0; i <= NX; i++) {
      const f = j * W + i;
      if (SU[f] || i === 0 || i === NX) { TA[i] = 0; TB[i] = 1; TCc[i] = 0; TD[i] = (SU[f] || g.INF[f]) ? g.UP[f] : U[f]; continue; }
      const e = dt * nuC(i, j) / h2, w = dt * nuC(i - 1, j) / h2;
      TA[i] = -w; TB[i] = 1 + e + w; TCc[i] = -e; TD[i] = U[f];
    }
    thomas(NX + 1, U, (i) => j * W + i);
  }
  for (let i = 1; i < NX; i++) {
    for (let j = 0; j < NR; j++) {
      const f = j * W + i, rc = (j + 0.5) * H;
      if (SU[f]) { TA[j] = 0; TB[j] = 1; TCc[j] = 0; TD[j] = g.UP[f]; continue; }
      const nn = j < NR - 1 ? 0.25 * (nuC(i - 1, j) + nuC(i, j) + nuC(i - 1, j + 1) + nuC(i, j + 1)) : 0, ns = j > 0 ? 0.25 * (nuC(i - 1, j) + nuC(i, j) + nuC(i - 1, j - 1) + nuC(i, j - 1)) : 0;
      const n = j < NR - 1 && !SU[f + W] ? dt * (j + 1) * H * nn / (rc * h2) : 0, s = j > 0 && !SU[f - W] ? dt * j * H * ns / (rc * h2) : 0;
      TA[j] = -s; TB[j] = 1 + n + s; TCc[j] = -n; TD[j] = U[f];
    }
    thomas(NR, U, (j) => j * W + i);
  }

  for (let j = 1; j < NR; j++) {
    for (let i = 0; i < NX; i++) {
      const f = j * NX + i;
      if (SV[f]) { TA[i] = 0; TB[i] = 1; TCc[i] = 0; TD[i] = 0; continue; }
      const nE = i < NX - 1 && !SV[f + 1] ? dt * 0.25 * (nuC(i, j - 1) + nuC(i, j) + nuC(i + 1, j - 1) + nuC(i + 1, j)) / h2 : 0;
      const nW = i > 0 && !SV[f - 1] ? dt * 0.25 * (nuC(i, j - 1) + nuC(i, j) + nuC(i - 1, j - 1) + nuC(i - 1, j)) / h2 : 0;
      TA[i] = -nW; TB[i] = 1 + nE + nW; TCc[i] = -nE; TD[i] = V[f];
    }
    thomas(NX, V, (i) => j * NX + i);
  }
  for (let i = 0; i < NX; i++) {
    for (let j = 0; j <= NR; j++) {
      const f = j * NX + i;
      if (j === 0 || j === NR || SV[f]) { TA[j] = 0; TB[j] = 1; TCc[j] = 0; TD[j] = SV[f] ? 0 : V[f]; continue; }
      const rj = j * H, nuj = 0.5 * (nuC(i, j - 1) + nuC(i, j));
      const n = !SV[f + NX] ? dt * (j + 0.5) * H * nuC(i, j) / (rj * h2) : 0, s = !SV[f - NX] ? dt * (j - 0.5) * H * nuC(i, j - 1) / (rj * h2) : 0;
      TA[j] = -s; TB[j] = 1 + n + s + dt * nuj / (rj * rj); TCc[j] = -n; TD[j] = V[f];
    }
    thomas(NR + 1, V, (j) => j * NX + i);
  }
}

function sor(iters, ia, ib, jb) {
  const g = G, { NX, NR, H, P, DIV, SOL } = g, h2 = H * H;
  for (let it = 0; it < iters; it++) for (let col = 0; col < 2; col++) for (let j = 0; j < jb; j++) {
    const rc = (j + 0.5) * H, aN0 = (j + 1) * H / rc, aS0 = j * H / rc;
    for (let i = ia + ((j + col + ia) & 1); i < ib; i += 2) {
      const k = j * NX + i; if (SOL[k]) continue;
      let s = 0, a = 0;
      if (i < NX - 1) { if (!SOL[k + 1]) { s += P[k + 1]; a += 1; } }
      if (i > 0) { if (!SOL[k - 1]) { s += P[k - 1]; a += 1; } } else a += 1;
      if (j < NR - 1) { if (!SOL[k + NX]) { s += aN0 * P[k + NX]; a += aN0; } }
      if (j > 0 && !SOL[k - NX]) { s += aS0 * P[k - NX]; a += aS0; }
      P[k] += 1.9 * ((s - h2 * DIV[k]) / a - P[k]);
    }
  }
}

function project(iters) {
  const g = G, { NX, NR, H, U, V, P, DIV, SOL } = g, W = NX + 1;

  for (let f = 0; f < g.NU; f++) if (g.SU[f] || g.INF[f]) U[f] = g.UP[f];
  for (let f = 0; f < g.NVF; f++) if (g.SV[f]) V[f] = 0;
  for (let j = 0; j < NR; j++) {
    const rc = (j + 0.5) * H, rn = (j + 1) * H, rs = j * H;
    for (let i = 0; i < NX; i++) {
      const k = j * NX + i; if (SOL[k]) { DIV[k] = 0; continue; }
      DIV[k] = (U[j * W + i + 1] - U[j * W + i]) / H + (rn * V[(j + 1) * NX + i] - rs * V[j * NX + i]) / (rc * H);
    }
  }
  sor(iters, 0, NX, NR);
  sor(60, g.iA, g.iB, g.jB);
  for (let j = 0; j < NR; j++) for (let i = 0; i <= NX; i++) {
    const f = j * W + i; if (g.SU[f] || g.INF[f]) { U[f] = g.UP[f]; continue; }
    const pe = i < NX ? P[j * NX + i] : 0, pw = i > 0 ? P[j * NX + i - 1] : 0;
    U[f] -= (pe - pw) / H;
  }
  for (let j = 0; j <= NR; j++) for (let i = 0; i < NX; i++) {
    const f = j * NX + i; if (g.SV[f]) { V[f] = 0; continue; }
    const pn = j < NR ? P[j * NX + i] : 0, ps = P[(j - 1) * NX + i];
    V[f] -= (pn - ps) / H;
  }
}

function forces(dt, spool) {
  const g = G, { NU, NC, NX, NR, H, X0, U, V, T, C, FU, CORE, FAN, UP } = g, W = NX + 1;
  const UF = (g.UFan ?? 5.9) * spool, kr = Math.min(1, 10 * dt);
  g.Uinf = (g.uInfK ?? 0.75) * spool;
  for (let f = 0; f < g.NU; f++) if (g.INF[f]) g.UP[f] = -g.Uinf;
  for (let j = 0; j < NR; j++) { T[j * NX + NX - 1] = 0; C[j * NX + NX - 1] = 0; }
  for (let f = 0; f < NU; f++) if (FU[f]) U[f] += (-UF - U[f]) * kr;
  let qf = 0, qb = 0, ab = 0, vmx = 0;
  for (let j = 0; j < NR; j++) {
    const r = (j + 0.5) * H, ff = j * W + g.iFan, fb = j * W + g.iBx;
    if (!g.SU[ff] && FAN[j * NX + Math.min(NX - 1, g.iFan)]) qf += -U[ff] * r * H;
    if (!g.SU[fb] && r > g.FG.rCowlC && r < g.FG.lips[0][1]) { qb += -U[fb] * r * H; ab += r * H; vmx = Math.max(vmx, -U[fb]); }
  }
  g.qFan = qf; g.qByp = qb;
  g.vBx += (vmx - g.vBx) * Math.min(1, 3 * dt);

  const uIn = g.aIn > 0 ? Math.max(0, qf) / 9 / g.aIn : 0, uOut = 1.65 * Math.max(0, g.vBx);
  for (let f = 0; f < NU; f++) { if (g.CIN[f]) UP[f] = -uIn; else if (g.COUT[f]) UP[f] = -uOut; }
  for (let k = 0; k < NC; k++) {
    if (CORE[k]) { T[k] = spool; C[k] = 1; }
    else if (FAN[k] && spool > 0.05) C[k] = 1;
  }
}

function ghostTC(spool) {
  const g = G, { T, C, SOL, NX, NC, GMK } = g;
  for (const k of g.GHOT) { T[k] = spool; C[k] = 1; }
  for (const L of [g.GH1, g.GH2]) for (const k of L) {
    let t = 0, c = 0, n = 0;
    for (const q of [k - 1, k + 1, k - NX, k + NX]) if (q >= 0 && q < NC && (L === g.GH1 ? !SOL[q] : GMK[q] === 1)) { t += T[q]; c += C[q]; n++; }
    if (n) { T[k] = t / n; C[k] = c / n; }
  }
}

function step(dt, spool) {
  const g = G;
  forces(dt, spool);
  eddyViscosity();
  if (K) { K.diffuse(g, dt); ghostTC(spool); K.advect(dt); ghostTC(spool); K.project(36); return; }
  diffuse(dt);
  trace(dt);
  ghostTC(spool);
  const { NX, NR, H, X0 } = g, W = NX + 1;
  maccormack(g.U, g.U2, g.U1, g.UL, g.UH, sU, g.BXu, g.BRu, g.NU, f => X0 + (f % W) * H, f => ((f / W | 0) + 0.5) * H);
  maccormack(g.V, g.V2, g.V1, g.VL, g.VH, sV, g.BXv, g.BRv, g.NVF, f => X0 + (f % NX + 0.5) * H, f => (f / NX | 0) * H);
  maccormack(g.T, g.T2, g.T1, g.TL, g.TH, sC, g.BXc, g.BRc, g.NC, k => X0 + (k % NX + 0.5) * H, k => ((k / NX | 0) + 0.5) * H);
  maccormack(g.C, g.C2, g.C1, g.CL, g.CH, sC, g.BXc, g.BRc, g.NC, k => X0 + (k % NX + 0.5) * H, k => ((k / NX | 0) + 0.5) * H);
  g.U.set(g.U2); g.V.set(g.V2); g.T.set(g.T2); g.C.set(g.C2);
  for (let k = 0; k < g.NC; k++) if (g.SOL[k]) { g.T[k] = 0; g.C[k] = 0; }
  ghostTC(spool);
  project(36);
}

function reset() { const g = G; for (const F of [g.U, g.V, g.T, g.C, g.P]) F.fill(0); for (let n = 0; n < g.NP; n++) spawn(n, true); }

let gSpare = null;
function gauss() { if (gSpare !== null) { const v = gSpare; gSpare = null; return v; } let u = 0, v = 0; while (u < 1e-12) u = Math.random(); v = Math.random(); const m = Math.sqrt(-2 * Math.log(u)); gSpare = m * Math.sin(6.283185307 * v); return m * Math.cos(6.283185307 * v); }

function initParticles(m) {
  const g = G, NP = m.NP, F32 = (n) => new Float32Array(n);
  Object.assign(g, { NP, px: F32(NP), pr: F32(NP), pth: F32(NP), pu: F32(NP), pv: F32(NP), pw: F32(NP), page: F32(NP), pe: new Uint8Array(NP), psp: F32(NP), pwid: F32(NP), pk: F32(NP), pb: new Float64Array(NP), sn: g.sn || 1 });
  for (let n = 0; n < NP; n++) { g.pe[n] = n % g.ENG.length; spawn(n, true); }
}
const solidAt = (x, r) => { const g = G, i = Math.floor((x - g.X0) / g.H), j = Math.floor(r / g.H); return i >= 0 && i < g.NX && j >= 0 && j < g.NR && g.SOL[j * g.NX + i] === 1; };
function rmaxOf(n) { const g = G, ca = Math.cos(g.pth[n]); return -ca > 0.05 ? (g.ENG[g.pe[n]].axisH - 0.05) / -ca : 99; }
function spawn(n, fresh) {
  const g = G, FG = g.FG;
  let a = 0; do { a = Math.random() * Math.PI * 2; } while (Math.cos(a) > Math.cos(g.TOPA));
  g.pth[n] = a;
  const z = Math.random(); let x, r;
  if (fresh) { x = g.X0 + 0.2 + Math.random() * (g.X1 - g.X0 - 0.4); r = 1.9 * Math.sqrt(Math.random()); }
  else if (z < 0.15) { x = FG.xLip + 0.1 + Math.random() * 1.8; r = Math.sqrt(Math.random()) * (0.45 + 0.35 * (x - FG.xLip)); }
  else if (z < 0.30) { x = FG.xTE - 0.03; const rb = lerpT(FG.body, x), rw = lerpT(FG.wallIn, x); r = rb + (0.08 + 0.84 * Math.random()) * (rw - rb); }
  else if (z < 0.84) { x = FG.xCore - 0.04; r = FG.rPlugC + 0.02 + Math.random() * (FG.rCowlC - FG.rPlugC - 0.04); }
  else { x = g.X1 - 0.15 - 0.6 * Math.random(); r = Math.sqrt(0.5 + (Math.pow(g.R1 - 0.12, 2) - 0.5) * Math.random()); }
  const rm = rmaxOf(n); if (r > rm) r = rm * Math.random();
  if (solidAt(x, r)) r = Math.min(g.R1 - 0.1, lerpT(FG.wallOut, x) + 0.05);
  g.px[n] = x; g.pr[n] = r; g.pu[n] = g.pv[n] = g.pw[n] = 0; g.page[n] = 0;
  g.pwid[n] = 0.7 + 0.6 * Math.random(); g.pk[n] = 0.64 + 0.42 * Math.random();
  g.pb[n] = g.sn;
}

function moveParticles(dt, out) {
  const g = G, FG = g.FG, { NP, ES } = g, put = (n) => { const w = g.ENG[g.pe[n]], r = g.pr[n] * ES, o = n * 4; out[o] = w.ex + g.px[n] * ES; out[o + 1] = w.ey + r * Math.cos(g.pth[n]); out[o + 2] = w.ez + r * Math.sin(g.pth[n]); out[o + 3] = g.pb[n]; };
  for (let n = 0; n < NP; n++) {
    const x = g.px[n], r = g.pr[n];
    const u = sU(g.U, x, r), v = sV(g.V, x, r), S = sC(g.SS, x, r);
    const sp = Math.hypot(u, v);

    const ic = Math.min(g.NX - 1, Math.max(0, Math.floor((x - g.X0) / g.H))), umc = g.colS ? g.colS[ic] : 0;
    const nt = sC(g.NUT, x, r), sig = Math.min(0.2 * umc, 1.49 * Math.sqrt(Math.max(0, nt - g.nu0) * S)), TLi = S + 0.5, a = Math.exp(-dt * TLi), b = sig * Math.sqrt(1 - a * a);
    g.pu[n] = g.pu[n] * a + b * gauss(); g.pv[n] = g.pv[n] * a + b * gauss(); g.pw[n] = g.pw[n] * a + b * gauss();
    let nx = x + (u + g.pu[n]) * dt, nr = r + (v + g.pv[n]) * dt, th = g.pth[n] + g.pw[n] * dt / Math.max(r, 0.06);
    if (nr < 0) { nr = -nr; th += Math.PI; }
    const ct = Math.cos(th);
    if (ct > Math.cos(g.TOPA)) { const s = Math.sin(th) >= 0 ? 1 : -1; th = s * g.TOPA; g.pw[n] = -g.pw[n]; }
    g.pth[n] = th;
    if (solidAt(nx, nr)) { if (!solidAt(nx, r)) nr = r; else if (!solidAt(x, nr)) nx = x; else { nx = x; nr = r; } g.pu[n] *= -0.3; g.pv[n] *= -0.3; }
    let jump = false;
    if (x > FG.xSplit && nx <= FG.xSplit + 0.02 && nr < FG.rSplit && nr > FG.rHub - 0.03) {
      const f = Math.min(1, Math.max(0, (nr - FG.rHub) / (FG.rSplit - FG.rHub)));
      nx = FG.xCore - 0.05; nr = FG.rPlugC + 0.02 + f * (FG.rCowlC - FG.rPlugC - 0.04); jump = true;
    }
    const rm = rmaxOf(n); if (nr > rm) { nr = rm; g.pv[n] = -Math.abs(g.pv[n]) * 0.3; }
    g.px[n] = nx; g.pr[n] = nr; g.page[n] += dt;
    if (nx < g.X0 + 0.1 || nx > g.X1 - 0.02 || nr > g.R1 - 0.05 || g.page[n] > 9 || (g.page[n] > 1.2 && sp < 0.06)) { spawn(n, false); put(n); continue; }
    if (jump) g.pb[n] = g.sn; put(n);
    g.psp[n] = sp;
  }
  g.sn++;
}

const CC = [[0.0, 0xa9cfff], [0.6, 0x5a9bff], [1.4, 0x2f6fe8], [2.1, 0x45b0ff], [2.8, 0x5fe3ff]].map(([v, c]) => [v, (c >> 16) / 255, (c >> 8 & 255) / 255, (c & 255) / 255]);
const CHT = [[0.05, 0xffe7a6], [0.3, 0xffcf63], [0.55, 0xffa63c], [0.75, 0xff7a2c], [0.88, 0xe0261a], [0.97, 0xa80e0c]].map(([v, c]) => [v, (c >> 16) / 255, (c >> 8 & 255) / 255, (c & 255) / 255]);
function ramp(R, v, out) { let k = 0; while (k < R.length - 2 && v > R[k + 1][0]) k++; const A = R[k], B = R[k + 1], t = Math.min(1, Math.max(0, (v - A[0]) / (B[0] - A[0]))); out[0] = A[1] + (B[1] - A[1]) * t; out[2] = A[3] + (B[3] - A[3]) * t; out[1] = A[2] + (B[2] - A[2]) * t; }

function shade(out) {
  const g = G, { NP } = g, cold = [0, 0, 0], hotc = [0, 0, 0], B = NP * 4, q8 = (v) => Math.round(255 * Math.min(1, Math.max(0, v)));
  for (let n = 0; n < NP; n++) {
    const x = g.px[n], r = g.pr[n], sp = g.psp[n], tmp = Math.max(0, sC(g.T, x, r)), cj = Math.min(1, Math.max(0, sC(g.C, x, r))), o = n * 4;
    ramp(CC, sp, cold);
    if (tmp > 0.05) { ramp(CHT, tmp, hotc); const m = Math.min(1, (tmp - 0.05) / 0.25); for (let c = 0; c < 3; c++) cold[c] += (hotc[c] - cold[c]) * m; }

    const warm = Math.min(1, Math.max(0, (tmp - 0.1) / 0.75)), hs = warm * warm * (3 - 2 * warm);
    const core = Math.min(1, Math.max(0, (tmp - 0.78) / 0.14)), hc = core * core * (3 - 2 * core);
    const as = sp < 0.15 ? 0.8 * sp : 0.1 + 0.05 * Math.min(1, sp / 1.5);
    const a0 = Math.min(0.95, as + 0.14 * cj * Math.min(1, sp / 1.2) + 0.32 * hs + 0.45 * hc) * g.pk[n];
    out[o] = q8(cold[0]); out[o + 1] = q8(cold[1]); out[o + 2] = q8(cold[2]); out[o + 3] = q8(a0 / 1.1);
    out[B + o] = q8(g.pwid[n] * (1 + hc) / 3); out[B + o + 1] = q8(sp / 3); out[B + o + 2] = g.pb[n] % 256;
  }
}

const STEP = 1 / 30, SUB = 2;
let solveAcc = 0, cost = 6;
function frame(m) {
  const t0 = Date.now(), R = G.NP * 4, h = cost < 16 ? 1 / 45 : cost < 26 ? 1 / 30 : Math.min(1 / 12, cost / 600);
  solveAcc = Math.min(solveAcc + STEP, 2 * h);
  while (solveAcc >= h - 1e-6) { const ts = Date.now(); step(h, m.spool); solveAcc -= h; cost += (Date.now() - ts - cost) * 0.1; }
  for (let s = 0; s < SUB; s++) moveParticles(STEP * 1.25 / SUB, m.pos.subarray(s * R, (s + 1) * R));
  shade(m.col);
  return Date.now() - t0;
}

if (typeof self !== 'undefined' && typeof self.postMessage === 'function' && typeof module === 'undefined') {
  let first = null, ready = null;

  const boot = async (m) => {
    first = m; let wasm = null;
    try { const r = await fetch(new URL('wind.wasm' + self.location.search, self.location.href)); if (!r.ok) throw new Error('HTTP ' + r.status); wasm = await loadKernel(await r.arrayBuffer()); init(m, wasm); }
    catch (e) { console.warn('Luồng gió: không dùng được wasm, chạy bằng JavaScript —', String(e)); init(m); }
    self.postMessage({ type: 'ready', NX: G.NX, NR: G.NR, kernel: K ? 'blood' : 'js' });
  };
  const handle = (m) => {
    if (m.type === 'reset') reset();
    else if (m.type === 'step') {
      const pos = new Float32Array(m.pos), col = new Uint8Array(m.col), q = { spool: m.spool, pos, col }; let at = G.sn, ms;
      try { ms = frame(q); }
      catch (e) { if (!K) throw e; console.warn('Luồng gió: wasm báo lỗi, chuyển sang JavaScript —', String(e)); const sn = G.sn; init(first); G.sn = sn; G.pb.fill(sn); at = sn; ms = frame(q); }
      self.postMessage({ type: 'frame', gen: m.gen, at, pos: pos.buffer, col: col.buffer, ms }, [pos.buffer, col.buffer]);
    }
  };
  self.onmessage = (e) => { const m = e.data; if (m.type === 'init') ready = boot(m); else if (ready) ready.then(() => handle(m)); };
}
if (typeof module !== 'undefined') module.exports = { init, loadKernel, shade, step, reset, frame, moveParticles, get G() { return G; }, get K() { return K; }, sU, sV, sC };
