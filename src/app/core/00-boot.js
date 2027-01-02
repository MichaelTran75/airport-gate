(function () {
  const fail = (m) => { const e = document.getElementById('err'); if (e) { e.textContent = 'Không tải được Three.js (cần mạng). ' + m; e.style.display = 'block'; } const l = document.getElementById('loading'); if (l) l.style.display = 'none'; };
  const _V = 'https://esm.sh/three@0.171.0';

  const APP_V = (() => { try { return new URL(document.currentScript.src).searchParams.get('v') || '0'; } catch (e) { return '0'; } })();

  const STEPS = [16, 23, 30, 37, 43, 51]; let pctNow = 0, stepN = 0;
  const loadPct = (p) => { p = Math.min(100, Math.round(p)); if (p <= pctNow) return; pctNow = p; const e = document.getElementById('ldPct'), b = document.getElementById('ldBar'); if (e) e.textContent = p + '%'; if (b) b.style.transform = 'scaleX(' + p / 100 + ')'; };

  const _cfm = fetch('assets/cfm56.bin?v=' + APP_V).then(r => r.ok ? new Response(r.body.pipeThrough(new DecompressionStream('deflate'))).arrayBuffer() : null).catch(() => null);
  const got = (p) => p.then(x => { loadPct(pctNow + 4); return x; });
  Promise.all([got(import(_V + '/webgpu')), got(import(_V + '/examples/jsm/utils/BufferGeometryUtils.js?external=three')), got(_cfm)])
    .then(([m, u, cfm]) => {
      const it = build(m, u.mergeGeometries, u.toCreasedNormals, cfm), go = () => { try { if (!it.next().done) { loadPct(STEPS[stepN++] || 0); rest(90).then(go); } else loadPct(58); } catch (e) { console.error(e); fail(e.message); } }; loadPct(12); rest(30).then(go); }).catch(e => { console.error(e); fail(e.message); });

  const rest = (ms) => new Promise(ok => { try { new ArrayBuffer(4e8); } catch (e) { } setTimeout(ok, ms); });

  function* build(THREE, mergeGeometries, toCreasedNormals, CFM_BUF) {
