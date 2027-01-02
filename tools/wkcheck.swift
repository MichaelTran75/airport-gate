import Cocoa
import WebKit

var url = "", job = "", out = ".", size = NSSize(width: 1440, height: 900), limit = 240.0, loads = 1, dpr = 0.0
var ready = "(document.getElementById('loading') || { style: { display: 'none' } }).style.display === 'none'"
do {
  var a = Array(CommandLine.arguments.dropFirst()), rest: [String] = []
  while !a.isEmpty {
    let k = a.removeFirst(); func v() -> String { a.isEmpty ? "" : a.removeFirst() }
    switch k {
    case "-o": out = v()
    case "-s": let p = v().split(separator: "x").compactMap { Double($0) }; if p.count == 2 { size = NSSize(width: p[0], height: p[1]) }
    case "-t": limit = Double(v()) ?? limit
    case "-n": loads = max(1, Int(v()) ?? 1)
    case "-d": dpr = Double(v()) ?? 0
    case "-r": ready = v()
    default: rest.append(k)
    }
  }
  guard rest.count == 2, let s = try? String(contentsOfFile: rest[1], encoding: .utf8) else { print("wkcheck <url> <job.js> [-o dir] [-s WxH] [-t sec] [-n loads] [-d dpr] [-r ready]"); exit(2) }
  url = rest[0]; job = s; try? FileManager.default.createDirectory(atPath: out, withIntermediateDirectories: true)
}
func say(_ s: String) { print(s); fflush(stdout) }
let pre = """
(() => {
  const post = (k, s) => { try { window.webkit.messageHandlers.wk.postMessage({ k, s: String(s).slice(0, 900) }); } catch (e) {} };
  const str = (x) => x instanceof Error ? x.message + '\\n' + (x.stack || '').slice(0, 500) : typeof x === 'object' ? (() => { try { return JSON.stringify(x); } catch (e) { return String(x); } })() : String(x);
  for (const n of ['error', 'warn']) { const f = console[n].bind(console); console[n] = (...a) => { post(n, a.map(str).join(' ')); f(...a); }; }
  addEventListener('error', e => post('error', e.message ? e.message + ' @' + (e.filename || '').split('/').pop() + ':' + e.lineno + ' ' + str(e.error) : 'load failed ' + (e.target && (e.target.src || e.target.href))), true);
  addEventListener('unhandledrejection', e => post('error', 'rejection ' + str(e.reason)));
  if (window.GPUAdapter) { const r = GPUAdapter.prototype.requestDevice; GPUAdapter.prototype.requestDevice = async function (...a) { const d = await r.apply(this, a); d.addEventListener('uncapturederror', e => post('gpu', e.error.message)); d.lost.then(i => post('gpu', 'device lost ' + i.message)); window.__wkdev = 1; return d; }; }
  const R = window.requestAnimationFrame.bind(window), W = window.__wkf = { on: false, t: [], js: [], q: null };
  let id = 1e9; const C = window.cancelAnimationFrame.bind(window);
  window.requestAnimationFrame = (f) => { if (W.q) { W.q.push([++id, f]); return id; } return R(t => { const a = performance.now(); f(t); if (W.on) { const j = performance.now() - a, n = W.t.length - 1; if (W.t[n] === t) W.js[n] += j; else { W.t.push(t); W.js.push(j); } } }); };
  window.cancelAnimationFrame = (i) => { if (W.q) W.q = W.q.filter(e => e[0] !== i); C(i); };
  W.raf = R;
})();
"""
let lib = """
const H = window.webkit.messageHandlers, W = window.__wkf, sleep = ms => new Promise(r => setTimeout(r, ms)), raf = async (n = 1) => { while (n-- > 0) await new Promise(r => W.raf(r)); };
const shotPage = async (n) => { await raf(2); return H.wkr.postMessage({ k: 'page', n }); }, shot = async (n) => { await raf(2); return H.wkr.postMessage({ k: 'win', n }); }, say = (...a) => H.wk.postMessage({ k: 'say', s: a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' ') });
const mouse = async (k, x, y) => { await H.wkr.postMessage({ k: 'mouse', n: k, x, y }); await raf(1); };
const q = (a, p) => { const s = [...a].sort((x, y) => x - y); return s.length ? +s[Math.min(s.length - 1, Math.floor(p * s.length))].toFixed(2) : null; };
const frames = async (ms) => { W.t = []; W.js = []; W.on = true; await sleep(ms); W.on = false; const d = W.t.slice(1).map((t, i) => t - W.t[i]); return { fps: +(d.length / Math.max(1e-3, (W.t[W.t.length - 1] - W.t[0]) / 1000)).toFixed(1), med: q(d, 0.5), p95: q(d, 0.95), max: q(d, 1), slow: d.filter(v => v > 25).length + '/' + d.length, js: [q(W.js, 0.5), q(W.js, 0.95), q(W.js, 1)] }; };
const ptr = (k, x, y, o = {}) => { const el = document.elementFromPoint(x, y); if (!el) return null; const cap = el.setPointerCapture; el.setPointerCapture = () => {}; const b = { bubbles: true, cancelable: true, clientX: x, clientY: y, view: window, ...o }, P = { pointerId: 1, pointerType: 'mouse', isPrimary: true, ...b };
  try { if (k === 'click') { el.dispatchEvent(new PointerEvent('pointerdown', { ...P, button: 0, buttons: 1 })); el.dispatchEvent(new PointerEvent('pointerup', P)); el.dispatchEvent(new MouseEvent('click', b)); } else el.dispatchEvent(new PointerEvent('pointer' + k, { ...P, button: k === 'move' ? -1 : 0, buttons: k === 'down' ? 1 : 0 })); } finally { el.setPointerCapture = cap; } return el.tagName; };
const virt = async (sec, dt = 1 / 30, ok = () => false) => { let t = 0, now = performance.now(), hit = false; const real = performance.now.bind(performance); W.q = []; await raf(2); while (t < sec) { const e = real() + 12; do { if ((hit = !!ok())) break; now += dt * 1000; t += dt; const c = W.q; W.q = []; for (const [, f] of c) f(now); } while (real() < e && t < sec); if (hit) break; await raf(1); } const c = W.q; W.q = null; for (const [, f] of c) window.requestAnimationFrame(f); return hit ? +t.toFixed(1) : -1; };
"""
final class Win: NSWindow { override var isKeyWindow: Bool { true }; override var isMainWindow: Bool { true }; override var canBecomeKey: Bool { false } }

final class D: NSObject, NSApplicationDelegate, WKNavigationDelegate, WKScriptMessageHandler, WKScriptMessageHandlerWithReply {
  var w: WKWebView!, win: NSWindow!, n = 0, t0 = Date(), errs: [String: Int] = [:]
  func applicationDidFinishLaunching(_ note: Notification) {
    let cfg = WKWebViewConfiguration(), uc = cfg.userContentController
    cfg.websiteDataStore = .nonPersistent(); cfg.mediaTypesRequiringUserActionForPlayback = .all
    uc.addUserScript(WKUserScript(source: pre, injectionTime: .atDocumentStart, forMainFrameOnly: true))
    uc.add(self, name: "wk"); uc.addScriptMessageHandler(self, contentWorld: .page, name: "wkr")
    let screen = NSScreen.screens[0], sc = screen.frame
    win = Win(contentRect: NSRect(x: sc.minX, y: sc.maxY - size.height, width: size.width, height: size.height), styleMask: [.borderless], backing: .buffered, defer: false)
    win.level = NSWindow.Level(Int(CGWindowLevelForKey(.desktopWindow)) - 1); win.ignoresMouseEvents = true; win.hasShadow = false; win.collectionBehavior = [.canJoinAllSpaces, .stationary, .ignoresCycle]
    w = WKWebView(frame: NSRect(origin: .zero, size: size), configuration: cfg); w.navigationDelegate = self; win.contentView = w; win.orderBack(nil); for n in [NSWindow.didBecomeKeyNotification, NSWindow.didBecomeMainNotification] { NotificationCenter.default.post(name: n, object: win) }
    typealias SetB = @convention(c) (AnyObject, Selector, Bool) -> Void
    for (o, name) in [(w as AnyObject, "_setWindowOcclusionDetectionEnabled:"), (cfg.preferences, "_setHiddenPageDOMTimerThrottlingEnabled:"), (cfg.preferences, "_setPageVisibilityBasedProcessSuppressionEnabled:")] {
      let s = NSSelectorFromString(name); if let m = class_getInstanceMethod(type(of: o), s) { unsafeBitCast(method_getImplementation(m), to: SetB.self)(o, s, false) } else { say("missing " + name) }
    }
    if dpr > 0 { let s = NSSelectorFromString("_setOverrideDeviceScaleFactor:"); if let m = class_getInstanceMethod(type(of: w!), s) { unsafeBitCast(method_getImplementation(m), to: (@convention(c) (AnyObject, Selector, CGFloat) -> Void).self)(w, s, CGFloat(dpr)) } else { say("missing -d") } }
    let lock = (CGSessionCopyCurrentDictionary() as? [String: Any])?["CGSSessionScreenIsLocked"] as? Bool ?? false
    var la = [0.0, 0, 0]; getloadavg(&la, 3)
    say("screenLocked \(lock) · tải máy \(Int(la[0])) · màn hình x\(screen.backingScaleFactor) \(screen.maximumFramesPerSecond) Hz · khung \(Int(size.width))x\(Int(size.height))"); go()
  }
  func go() { n += 1; t0 = Date(); w.load(URLRequest(url: URL(string: url)!, cachePolicy: n == 1 ? .reloadIgnoringLocalCacheData : .useProtocolCachePolicy)) }
  func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) {
    guard let b = m.body as? [String: Any], let k = b["k"] as? String, let s = b["s"] as? String else { return }
    if k == "say" { return say(s) }; let key = k + ": " + s; errs[key, default: 0] += 1; if errs[key] == 1 { say("[" + k + "] " + s) }
  }
  func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage, replyHandler r: @escaping (Any?, String?) -> Void) {
    guard let b = m.body as? [String: Any], let k = b["k"] as? String, let name = b["n"] as? String else { return r(nil, "bad") }
    if k == "mouse" {
      let p = NSPoint(x: b["x"] as? Double ?? 0, y: Double(size.height) - (b["y"] as? Double ?? 0)), t = ProcessInfo.processInfo.systemUptime
      func e(_ ty: NSEvent.EventType, _ press: Float) -> NSEvent { NSEvent.mouseEvent(with: ty, location: p, modifierFlags: [], timestamp: t, windowNumber: win.windowNumber, context: nil, eventNumber: 0, clickCount: 1, pressure: press)! }
      switch name { case "drag": w.mouseDragged(with: e(.leftMouseDragged, 1)); case "down": w.mouseDown(with: e(.leftMouseDown, 1)); case "up": w.mouseUp(with: e(.leftMouseUp, 0)); default: w.mouseDown(with: e(.leftMouseDown, 1)); w.mouseUp(with: e(.leftMouseUp, 0)) }
      return r(name, nil)
    }
    if k == "win" {
      guard let g = CGWindowListCreateImage(.null, .optionIncludingWindow, CGWindowID(win.windowNumber), [.boundsIgnoreFraming, .bestResolution]), let png = NSBitmapImageRep(cgImage: g).representation(using: .png, properties: [:]) else { return r(nil, "no window image") }
      let f = out + "/" + name + ".png"; try? png.write(to: URL(fileURLWithPath: f)); say("shot " + f); return r(name, nil)
    }
    w.takeSnapshot(with: nil) { img, err in
      guard let t = img?.tiffRepresentation, let png = NSBitmapImageRep(data: t)?.representation(using: .png, properties: [:]) else { return r(nil, "no image \(String(describing: err))") }
      let f = out + "/" + name + ".png"; try? png.write(to: URL(fileURLWithPath: f)); say("shot " + f); r(name, nil)
    }
  }
  func webView(_ v: WKWebView, didFail x: WKNavigation!, withError e: Error) { say("nav fail \(e)"); exit(1) }
  func webView(_ v: WKWebView, didFailProvisionalNavigation x: WKNavigation!, withError e: Error) { say("nav fail \(e)"); exit(1) }
  func webViewWebContentProcessDidTerminate(_ v: WKWebView) { say("WEB PROCESS DIED"); exit(1) }
  func webView(_ v: WKWebView, didFinish x: WKNavigation!) {
    let js = lib + "for (let i = 0; i < 1200 && !(\(ready)); i++) await sleep(50);\nconst ok = !!(\(ready)), t = Math.round(performance.now()), net = performance.getEntriesByType('resource').filter(e => /esm\\.sh|jsdelivr/.test(e.name)).reduce((m, e) => Math.max(m, e.responseEnd), 0);\nlet k = 0, go = true; const c = () => { k++; if (go) W.raf(c); }; W.raf(c); await sleep(1000); go = false;\nreturn 'ready ' + ok + ' ' + t + ' ms (thư viện mạng xong ' + Math.round(net) + ') · rAF/s ' + k + ' · navigator.gpu ' + !!navigator.gpu + ' · thiết bị WebGPU ' + !!window.__wkdev + ' · dpr ' + devicePixelRatio + ' · ' + document.visibilityState + ' · focus ' + document.hasFocus();"
    v.callAsyncJavaScript(js, arguments: [:], in: nil, in: .page) { [self] r in
      switch r { case .success(let x): say("tải \(n): \(x)"); case .failure(let e): say("err \(e)"); exit(1) }
      if n < loads { return go() }
      v.callAsyncJavaScript(lib + "const ret = await (async () => {\n" + job + "\n})(); return typeof ret === 'string' ? ret : JSON.stringify(ret, null, 1);", arguments: [:], in: nil, in: .page) { r in
        switch r { case .success(let x): say("\(x)"); case .failure(let e): say("job err \((e as NSError).userInfo)") }
        say("lỗi: " + (self.errs.isEmpty ? "không" : "\n" + self.errs.map { "  ×\($0.value) \($0.key.prefix(220))" }.joined(separator: "\n"))); self.win.close(); exit(0)
      }
    }
  }
}
let app = NSApplication.shared, d = D(); app.delegate = d; app.setActivationPolicy(.prohibited)
DispatchQueue.main.asyncAfter(deadline: .now() + limit) { say("timeout \(limit)s"); exit(1) }
app.run()
