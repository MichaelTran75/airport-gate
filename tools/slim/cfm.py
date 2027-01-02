import math, os, struct, subprocess, sys, tempfile, zlib
ROT = {0, 3, 5, 16, 17, 21, 22, 23, 27, 28, 29, 35, 38, 40}; EXT = {4, 6, 7, 8, 9, 10, 11, 13, 30, 31, 32, 33, 34, 43, 46, 48, 50, 51}
src, dst = sys.argv[1:3]; tol = sys.argv[3] if len(sys.argv) > 3 else '0.011'; rel = sys.argv[4] if len(sys.argv) > 4 else '0.13'; thin = sys.argv[5] if len(sys.argv) > 5 else '0.016'
def cls(i, x, y):
    c = 0
    if i not in ROT and i not in EXT:
        for k, CR in enumerate((0, -2.5278)):
            q = (math.atan2(-x, y) - CR - math.pi / 2) % (2 * math.pi); c |= (q < 0.4 or q > 0.4 + math.pi * 1.55) << k
    if i == 39: c |= (math.hypot(x, y) > 0.4) << 2
    return c
d = zlib.decompress(open(src, 'rb').read()); nM, nP = struct.unpack_from('<HB', d, 0); p = 3 + nP * 3; head = d[:p]; out = [struct.pack('<i', nM)]
for _ in range(nM):
    i, nv = struct.unpack_from('<BI', d, p); p += 5; ax = []
    for c in range(3):
        a, r = 0, []
        for v in struct.unpack_from('<%dH' % nv, d, p): a = (a + v) & 0xffff; r.append((a ^ 0x8000) - 0x8000)
        p += nv * 2; ax.append(r)
    nG, = struct.unpack_from('<H', d, p); p += 2; T = []
    for g in range(nG):
        pi, ni, nb = struct.unpack_from('<BII', d, p); p += 9; a, q, ix = 0, p, []
        for _k in range(ni):
            v = sh = 0
            while True:
                b = d[q]; q += 1; v |= (b & 127) << sh; sh += 7
                if not b & 128: break
            a += (v >> 1) ^ -(v & 1); ix.append(a)
        p += nb; T += [x for k in range(0, ni, 3) for x in (ix[k], ix[k + 1], ix[k + 2], pi)]
    P = [v / 8000 for t in zip(*ax) for v in t]
    out += [struct.pack('<3i', i, nv, len(T) // 4), struct.pack('<%df' % len(P), *P), struct.pack('<%di' % nv, *[cls(i, P[k * 3], P[k * 3 + 1]) for k in range(nv)]), struct.pack('<%di' % len(T), *T)]
here = os.path.dirname(os.path.abspath(__file__))
with tempfile.TemporaryDirectory() as t:
    open(t + '/a', 'wb').write(b''.join(out)); subprocess.check_call(['clang++', '-O2', '-std=c++17', '-o', t + '/slim', here + '/slim.cpp']); subprocess.check_call([t + '/slim', t + '/a', t + '/b', tol, rel, thin] + sys.argv[6:7]); b = open(t + '/b', 'rb').read()
q = 4; res = [head]
for _ in range(nM):
    i, nv, nt = struct.unpack_from('<3i', b, q); q += 12; P = struct.unpack_from('<%df' % (nv * 3), b, q); q += nv * 12; I = struct.unpack_from('<%di' % (nt * 4), b, q); q += nt * 16
    by = {}
    for k in range(0, nt * 4, 4): by.setdefault(I[k + 3], []).extend(I[k:k + 3])
    new, order = {}, []
    for c in by:
        for v in by[c]:
            if v not in new: new[v] = len(order); order.append(v)
    res.append(struct.pack('<BI', i, nv))
    for c in range(3):
        a = 0; r = []
        for v in order: x = round(P[v * 3 + c] * 8000); r.append((x - a) & 0xffff); a = x
        res.append(struct.pack('<%dH' % nv, *r))
    res.append(struct.pack('<H', len(by)))
    for c, L in by.items():
        a = 0; s = bytearray()
        for v in L:
            x = new[v] - a; a = new[v]; x = (x << 1) ^ (x >> 31)
            while x > 127: s.append(x & 127 | 128); x >>= 7
            s.append(x)
        res += [struct.pack('<BII', c, len(L), len(s)), bytes(s)]
z = zlib.compress(b''.join(res), 9); open(dst, 'wb').write(z); print('%s: %d → %d KB' % (os.path.basename(dst), os.path.getsize(src) // 1024, len(z) // 1024))
