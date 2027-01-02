      {
        const { rb, bg, tube, cyl, Kit, mk, mat, tex, cv, skinHW, rnd } = CAB, UD = CAB.UD, K = Kit(), GR = 'ckG';
        CAB.cockpit = new THREE.Group(); CAB.cockpit.visible = false; CAB.root.add(CAB.cockpit);
        mk('ckG', { color: 0x6d6a63, normalMap: mat('plaW').normalMap, ns: 0.3, roughness: 0.75, side: THREE.DoubleSide }); mk('ckD', { color: 0x34343a, normalMap: mat('plaW').normalMap, ns: 0.4, roughness: 0.85, side: THREE.DoubleSide }); mk('ckL', { color: 0x9b968a, normalMap: mat('plaW').normalMap, ns: 0.25, roughness: 0.8, side: THREE.DoubleSide });
        mk('sheep', { color: 0xb9ab93, normalMap: mat('carpet').normalMap, ns: 2.2, roughness: 1, envMapIntensity: 0.3 });

        K.add('ckD', rb(4.0, 0.03, 3.0, 0.01, [1, 1, 1], ([x, y, z]) => { const X = 29.35 + x; return [X, UD + y, z / 1.5 * (skinHW(X, UD + 0.05) - 0.06)]; }, 1));
{ const G = [], U = [], Q = [], n = 40; for (let j = 0; j <= n; j++) { const y = UD + 2.05 * j / n, h = Math.max(0.005, skinHW(27.42, y) + 0.03); G.push(27.42, y, -h, 27.42, y, h); U.push(-h, y, h, y); if (j) { const a = 2 * j - 2; Q.push(a, a + 1, a + 3, a, a + 3, a + 2); } } K.add('ckL', bg(G, null, U, Q)); } K.add('ckG', rb(0.05, 1.85, 0.66, 0.02, [1, 2, 1], null, 2), 27.47, UD + 0.95, 0); K.add('metal', rb(0.05, 0.03, 0.12, 0.01, [1, 1, 1], null, 2), 27.52, UD + 1.0, 0.24);

        const shW = (x) => Math.min(1.42, skinHW(x, 4.12) - 0.05);
        K.add('ckD', rb(1.15, 0.07, 2.6, 0.032, [6, 1, 12], ([x, y, z]) => { const X = 31.02 + x, u = z / 1.3; return [X - 0.13 * u * u * (x < 0 ? 1 : 0), 4.135 + y + 0.05 * (1 - u * u) - 0.03 * Math.max(0, x), u * shW(Math.min(31.6, X))]; }));
        K.add('ckG', rb(0.1, 0.125, 1.5, 0.018, [1, 1, 3], null, 2), 30.5, 4.085, 0);
        const mcp = tex(cv(1024, 96, (g, w, h) => { g.fillStyle = '#5f5c56'; g.fillRect(0, 0, w, h); g.font = '600 13px Helvetica, Arial'; g.textAlign = 'center'; ['IAS / MACH', 'LNAV', 'HDG', 'V / S', 'VNAV', 'ALTITUDE'].forEach((t, i) => { const x = 95 + i * 167; g.fillStyle = '#e9e6dc'; g.fillText(t, x, 18); g.fillStyle = '#0a0b0c'; g.fillRect(x - 46, 25, 92, 30); g.fillStyle = '#ffd9a0'; g.font = '700 24px Menlo, monospace'; g.fillText(['250', '', '360', '0000', '', '35000'][i], x, 49); g.font = '600 13px Helvetica, Arial'; for (let k = 0; k < 3; k++) { g.fillStyle = '#2b2c30'; g.fillRect(x - 58 + k * 40, 62, 34, 22); g.fillStyle = k === 0 && i % 2 === 0 ? '#7dffa0' : '#55564f'; g.fillRect(x - 54 + k * 40, 66, 26, 3); } }); }), 0);
        mk('mcp', { map: mcp, emissiveMap: mcp, emissive: 0xffffff, emissiveIntensity: 0.35, roughness: 0.7 });
        const back = (w, h) => { const g = new THREE.PlaneGeometry(w, h); g.rotateY(-Math.PI / 2); return g; };
        K.add('mcp', back(1.46, 0.112), 30.447, 4.085, 0); for (let i = 0; i < 6; i++) K.add('plaD', cyl(0.016, 0.014, 0.03, 16), 30.432, 4.062, -0.73 + 0.133 + i * 0.2385 + 0.05, 0, 0, Math.PI / 2);

        CAB.eis = cv(1536, 1024, () => { }); CAB.eisT = tex(CAB.eis, 0); CAB.eisT.userData.keep = true; CAB.eisT.wrapS = CAB.eisT.wrapT = THREE.ClampToEdgeWrapping; mk('eis', { basic: true, map: CAB.eisT });
        const tilt = -0.2, onP = (u, v, o = 0) => [30.62 - o * Math.cos(tilt) + v * Math.sin(-tilt), 3.8 + v * Math.cos(tilt) , u];
        K.add('ckG', rb(0.1, 0.52, 2.5, 0.02, [1, 3, 8], ([x, y, z]) => { const u = z / 1.25; return [x - 0.1 * Math.max(0, Math.abs(u) - 0.62) * 2, y, u * Math.min(1.25, skinHW(30.6, 3.8 + y) - 0.08)]; }, 2), 30.68, 3.79, 0, 0, 0, tilt);
        const disp = (u, v, i, w = 0.235, h = 0.235) => { const g = back(w, h), t = g.attributes.uv, c = i % 3, r = Math.floor(i / 3); for (let k = 0; k < t.count; k++) t.setXY(k, (t.getX(k) + c) / 3, 1 - (1 - t.getY(k) + r) / 2); K.add('black', rb(0.02, h + 0.035, w + 0.035, 0.008, [1, 1, 1], null, 2), ...onP(u, v, 0.02), 0, 0, tilt); K.add('eis', g, ...onP(u, v, 0.0325), 0, 0, tilt); };
        disp(-0.93, 0.06, 0); disp(-0.64, 0.06, 1); disp(-0.14, 0.09, 2); disp(-0.14, -0.2, 3); disp(0.64, 0.06, 1); disp(0.93, 0.06, 0);
        disp(-0.385, 0.1, 4, 0.12, 0.12); K.add('plaG', cyl(0.02, 0.02, 0.05, 14), ...onP(0.3, 0.02, 0.06), 0, 0, Math.PI / 2 + tilt); K.add('pillow', new THREE.TorusGeometry(0.028, 0.011, 8, 20), ...onP(0.3, 0.02, 0.085), 0, Math.PI / 2);

        K.add('ckG', rb(1.35, 0.5, 0.52, 0.03, [6, 2, 2], ([x, y, z]) => [x, y + (y > 0 ? 0.1 * Math.max(0, x / 0.675) : 0), z]), 29.98, UD + 0.27, 0);
        const cdu = tex(cv(256, 384, (g) => { g.fillStyle = '#4c4a46'; g.fillRect(0, 0, 256, 384); g.fillStyle = '#04120a'; g.fillRect(34, 14, 188, 138); g.fillStyle = '#6dff9c'; g.font = '700 15px Menlo, monospace'; ['  RTE 1   1/3', 'KGTE    WSSS', 'RWY09  FLT 747', 'A1  DCT  ILS09', '--------------', '<INDEX  EXEC>'].forEach((t, i) => g.fillText(t, 42, 36 + i * 21)); g.font = '600 11px Helvetica'; for (let r = 0; r < 8; r++) for (let c = 0; c < 7; c++) { g.fillStyle = '#26272b'; g.fillRect(16 + c * 33, 164 + r * 26, 27, 20); g.fillStyle = '#d8d6cc'; g.fillText(String.fromCharCode(65 + (r * 7 + c) % 26), 26 + c * 33, 179 + r * 26); } }), 0);
        mk('cdu', { map: cdu, emissiveMap: cdu, emissive: 0xffffff, emissiveIntensity: 0.4, roughness: 0.7 });
        for (const [x, z] of [[30.42, -0.15], [30.42, 0.15], [29.62, 0]]) { const g = new THREE.PlaneGeometry(0.2, 0.28); g.rotateX(-Math.PI / 2); g.rotateY(-Math.PI / 2); K.add('cdu', g, x, UD + 0.535 + 0.1 * Math.max(0, (x - 29.98) / 0.675), z, 0, 0, 0.148 * (x > 30 ? 1 : 0)); }
        K.add('ckD', rb(0.3, 0.03, 0.3, 0.01, [1, 1, 1], null, 2), 30.02, UD + 0.53, 0);
        CAB.thr = new THREE.Group(); { const KT = Kit(); for (const z of [-0.09, -0.03, 0.03, 0.09]) { KT.add('metal', rb(0.02, 0.19, 0.014, 0.005, [1, 2, 1], null, 1), 0, 0.12, z); KT.add('plaL', rb(0.055, 0.05, 0.05, 0.016, [1, 1, 1], null, 2), 0, 0.23, z); KT.add('plaD', rb(0.02, 0.09, 0.02, 0.006, [1, 1, 1], null, 1), 0.035, 0.2, z); } CAB.thr.add(KT.build()); CAB.thr.position.set(30.02, UD + 0.5, 0); CAB.cockpit.add(CAB.thr); }
        K.add('metal', rb(0.02, 0.15, 0.02, 0.006, [1, 1, 1], null, 1), 30.0, UD + 0.62, -0.19, 0, 0, 0.5); K.add('plaL', rb(0.05, 0.03, 0.07, 0.01, [1, 1, 1], null, 2), 29.96, UD + 0.7, -0.19); K.add('metal', rb(0.02, 0.15, 0.02, 0.006, [1, 1, 1], null, 1), 29.98, UD + 0.62, 0.19, 0, 0, 0.3); K.add('plaL', rb(0.07, 0.03, 0.05, 0.01, [1, 1, 1], null, 2), 29.95, UD + 0.7, 0.19);
        for (let i = 0; i < 24; i++) K.add(i % 5 ? 'plaD' : 'plaL', cyl(0.011, 0.009, 0.022, 12), 29.42 + (i % 3) * 0.05 - 0.02, UD + 0.53, -0.2 + Math.floor(i / 3) * 0.057);

        const oh = tex(cv(1024, 1024, (g, w, h) => { g.fillStyle = '#5b5852'; g.fillRect(0, 0, w, h); g.strokeStyle = '#cfcabd'; g.lineWidth = 1.5; g.font = '600 13px Helvetica, Arial'; g.textAlign = 'center'; const N = ['IRS', 'ELEC', 'APU GEN', 'BUS TIE', 'HYD DEMAND', 'ENG START', 'FIRE', 'FUEL JETT', 'FUEL', 'ANTI-ICE', 'WIPER', 'PACKS', 'BLEED', 'LANDING', 'STROBE', 'CABIN ALT']; N.forEach((t, i) => { const x = 16 + (i % 4) * 252, y = 16 + Math.floor(i / 4) * 252; g.strokeRect(x, y, 236, 236); g.fillStyle = '#e8e4d8'; g.fillText(t, x + 118, y + 20); for (let k = 0; k < 8; k++) { const X = x + 24 + (k % 4) * 52, Y = y + 44 + Math.floor(k / 4) * 98; g.fillStyle = '#17181b'; g.fillRect(X, Y, 34, 26); g.fillStyle = (i * 5 + k * 3) % 7 === 0 ? '#ffb347' : (i + k) % 3 === 0 ? '#8fd6ff' : '#3a3b3a'; g.fillRect(X + 4, Y + 5, 26, 5); g.fillStyle = '#d6d2c6'; g.fillText(['OFF', 'ON', 'AUTO', 'NORM'][(i + k) % 4], X + 17, Y + 78); } }); }), 0);
        mk('ohp', { map: oh, emissiveMap: oh, emissive: 0xffffff, emissiveIntensity: 0.3, roughness: 0.75 });
        { const O = new THREE.Matrix4().makeRotationZ(-0.24).setPosition(29.45, 5.02, 0), at = (key, g) => { if (g) { g.applyMatrix4(O); K.add(key, g); } };
          at('ckG', rb(1.05, 0.08, 0.86, 0.02, [1, 1, 1], null, 2)); { const g = new THREE.PlaneGeometry(0.8, 0.98); { const t = g.attributes.uv; for (let i = 0; i < t.count; i++) t.setXY(i, 1 - t.getX(i), 1 - t.getY(i)); } g.rotateX(Math.PI / 2); g.rotateY(Math.PI / 2); g.translate(0, -0.0415, 0); at('ohp', g); }
          for (let i = 0; i < 64; i++) { const a = Math.floor(i / 8), b = i % 8, x = -0.41 + a * 0.12 + 0.012, z = -0.35 + b * 0.1 + (rnd() - 0.5) * 0.01; const t = (i * 7) % 5; at(t < 3 ? 'metal' : 'plaL', (t < 3 ? cyl(0.004, 0.006, 0.026, 8) : cyl(0.012, 0.014, 0.018, 14)).translate(x, -0.054, z)); } }

        for (const s of [-1, 1]) {
          const z = s * 0.62; K.add('ckD', tube([[30.42, UD + 0.02, z], [30.4, UD + 0.35, z], [30.3, UD + 0.58, z]], 0.032, 16, 12)); K.add('ckD', rb(0.05, 0.09, 0.12, 0.02, [1, 1, 1], null, 2), 30.27, UD + 0.62, z, 0, 0, 0.35);
          K.add('ckD', tube([[30.24, UD + 0.79, z - 0.17], [30.25, UD + 0.7, z - 0.19], [30.27, UD + 0.61, z - 0.13], [30.265, UD + 0.62, z], [30.27, UD + 0.61, z + 0.13], [30.25, UD + 0.7, z + 0.19], [30.24, UD + 0.79, z + 0.17]], 0.017, 48, 12));
          K.add('pillow', rb(0.012, 0.075, 0.1, 0.004, [1, 1, 1], null, 1), 30.235, UD + 0.65, z, 0, 0, 0.35);
          for (const q of [-0.09, 0.09]) K.add('plaD', rb(0.05, 0.16, 0.09, 0.012, [1, 1, 1], null, 2), 30.72, UD + 0.14, z + q, 0, 0, 0.5);

          const x = 29.42, S = (key, g, dx, y, dz = 0, rz = 0) => K.add(key, g, x + dx, UD + y, z + dz, 0, 0, rz);
          S('sheep', rb(0.48, 0.11, 0.48, 0.045, [6, 2, 6], ([a, b, c]) => [a, b + (b > 0 ? 0.02 * (Math.abs(c) / 0.24) ** 2 : 0), c]), 0, 0.42); S('ckD', rb(0.46, 0.1, 0.5, 0.03, [1, 1, 1], null, 2), 0, 0.33); S('ckD', rb(0.3, 0.28, 0.26, 0.03, [1, 1, 1], null, 2), 0, 0.15);
          S('sheep', rb(0.1, 0.62, 0.46, 0.045, [2, 8, 6], ([a, b, c]) => [a + 0.05 * (Math.abs(c) / 0.23) ** 2.5, b, c * (1 - 0.12 * Math.max(0, b / 0.31))]), -0.27, 0.79, 0, 0.13); S('ckD', rb(0.05, 0.64, 0.48, 0.02, [1, 3, 3], null, 2), -0.33, 0.78, 0, 0.13); S('leaD', rb(0.09, 0.17, 0.28, 0.035, [2, 2, 3]), -0.35, 1.2, 0, 0.13);
          for (const q of [-0.28, 0.28]) S('leaD', rb(0.32, 0.04, 0.05, 0.017, [2, 1, 1]), -0.04, 0.66, q); for (const q of [-0.09, 0.09]) S('seam', rb(0.012, 0.5, 0.045, 0.004, [1, 4, 1], ([a, b, c]) => [a, b, c], 1), -0.2, 0.82, q, 0.13);

          K.add('ckG', rb(1.1, 0.5, 0.16, 0.03, [4, 1, 1], ([a, b, c]) => { const X = 29.75 + a; return [X, UD + 0.28 + b, s * (skinHW(X, UD + 0.3) - 0.16) + c]; }, 2));
          K.add('leaD', rb(0.42, 0.09, 0.44, 0.035, [2, 1, 2]), 28.25, UD + 0.45, s * 0.62); K.add('leaD', rb(0.09, 0.6, 0.42, 0.035, [1, 4, 3]), 28.02, UD + 0.78, s * 0.62, 0, 0, 0.1); K.add('ckD', cyl(0.05, 0.05, 0.42, 14), 28.25, UD + 0.21, s * 0.62);
        }
        CAB.cockpit.add(K.build()); CAB.cockpit.traverse(o => { o.userData.noFade = o.userData.noFlex = true; });
