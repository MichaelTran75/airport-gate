import fcntl, hashlib, json, pathlib, shutil, subprocess, sys, tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
MAN = 'src/app/manifest.txt'
A = 'src/app/'
AREAS = {
    'hull': [A + 'aircraft/hull/'], 'wing': [A + 'aircraft/wing/'], 'gear': [A + 'aircraft/gear/'], 'engine': [A + 'aircraft/engine/'],
    'cabin': [A + 'aircraft/cabin/'], 'structure': [A + 'aircraft/structure/'], 'aircraft-shared': [A + 'aircraft/04-dims.js', A + 'aircraft/12-lights-close.js'],
    'terminal': [A + 'airport/terminal/'], 'bridge': [A + 'airport/bridge/'], 'apron': [A + 'airport/apron/'], 'runway': [A + 'airport/runway/'], 'depot': [A + 'airport/depot/'], 'tower': [A + 'airport/tower/'], 'pax': [A + 'airport/pax/', 'src/pax/', 'js/pax.wasm', 'assets/pax-grid.bin', 'tools/pax-bake.mjs'],
    'gse': [A + 'gse/'], 'ops': [A + 'ops/'], 'ui': [A + 'ui/', 'css/', 'index.html'], 'flight': [A + 'flight/'], 'perf': [A + 'core/perf/'], 'core': [A + 'core/'],
    'workers': ['js/wind-worker.js', 'js/engine-audio.js', 'assets/'],
}
SKIP = {'.git', '__pycache__', '.area.json', '.DS_Store', 'node_modules'}
IGN = {'js/app.js'}

def die(m): sys.exit('area.py: ' + m)
def files(d): return sorted(str(p.relative_to(d)) for p in d.rglob('*') if p.is_file() and not (set(p.relative_to(d).parts) & SKIP) and str(p.relative_to(d)) not in IGN)
def sha(p): return hashlib.sha1(p.read_bytes()).hexdigest()
def owned(rel, areas): return any(rel == q or (q.endswith('/') and rel.startswith(q)) or (q.endswith('*') and rel.startswith(q[:-1])) for a in areas for q in AREAS.get(a, [a]))
def area_of(rel): return next((k for k, v in AREAS.items() if owned(rel, [k])), '-')
def entries(t): return [l.split('#', 1)[0].strip() for l in t.splitlines()]

def changes(d):
    st = json.loads((d / '.area.json').read_text()); base = st['base']; now = {f: sha(d / f) for f in files(d)}
    return st, sorted(f for f in now if base.get(f) != now[f]), sorted(f for f in base if f not in now)

def main():
    a = sys.argv[1:]
    if not a or a[0] not in ('list', 'take', 'diff', 'land'): sys.exit(__doc__)
    if a[0] == 'list':
        for k in AREAS:
            fs = [f for f in files(ROOT) if owned(f, [k])]
            print('\n%s  (%d dòng)' % (k, sum((ROOT / f).read_bytes().count(b'\n') for f in fs)))
            for f in fs: print('   ', f)
        return
    if a[0] == 'take':
        areas, d = a[1].split(','), pathlib.Path(a[2]).resolve()
        for x in areas:
            if x not in AREAS and not x.endswith('*') and not (ROOT / x).exists(): die('không có khu ' + x)
        if d.exists() and any(d.iterdir()): die(str(d) + ' không trống')
        shutil.copytree(ROOT, d, ignore=shutil.ignore_patterns(*SKIP), dirs_exist_ok=True)
        (d / '.area.json').write_text(json.dumps({'areas': areas, 'base': {f: sha(d / f) for f in files(d)}}, ensure_ascii=False))
        print('đã nhận', ', '.join(areas), '→', d); return
    lk = open(__file__)
    if a[0] == 'land': fcntl.flock(lk, fcntl.LOCK_EX)
    d = pathlib.Path(a[1]).resolve(); st, ch, gone = changes(d)
    if a[0] == 'diff':
        for f in ch: print('sửa / mới', '%-16s' % area_of(f), f)
        for f in gone: print('xoá      ', '%-16s' % area_of(f), f)
        return
    ch = [f for f in ch if f != MAN]
    out = [f for f in ch + gone if not owned(f, st['areas'])]
    if out: die('ngoài khu đã nhận (%s): %s' % (', '.join(st['areas']), ', '.join(out)))
    clash = [f for f in ch + gone if (sha(ROOT / f) if (ROOT / f).exists() else None) != st['base'].get(f)]
    if clash: die('đã bị đổi từ lúc nhận, gộp tay: ' + ', '.join(clash))
    mine = (d / MAN).read_text(encoding='utf-8').splitlines(); cur = (ROOT / MAN).read_text(encoding='utf-8').splitlines()
    have = entries('\n'.join(cur)); prev = None
    for l in mine:
        n = l.split('#', 1)[0].strip()
        if not n: continue
        if n not in have:
            if not owned(A + n, st['areas']): die('mảnh mới ngoài khu: ' + n)
            at = have.index(prev) + 1 if prev in have else die('không thấy mảnh đứng trước ' + n); cur.insert(at, l); have.insert(at, n)
        prev = n
    name = lambda l: l.split('#', 1)[0].strip()
    both = lambda M, O: [n for n in map(name, M) if n and n in set(map(name, O))]
    if both(mine, cur) != both(cur, mine): die('manifest khác thứ tự với dự án: đổi thứ tự thì sửa thẳng manifest của dự án')
    new = {name(l): l for l in mine if name(l) and owned(A + name(l), st['areas'])}; cur = [new.get(name(l), l) if name(l) else l for l in cur]
    dead = {f[len(A):] for f in gone}; cur = [l for l in cur if l.split('#', 1)[0].strip() not in dead or not l.split('#', 1)[0].strip()]
    def put(R):
        for f in ch: (R / f).parent.mkdir(parents=True, exist_ok=True); shutil.copy2(d / f, R / f)
        for f in gone: (R / f).unlink(missing_ok=True)
        (R / MAN).write_text('\n'.join(cur) + '\n', encoding='utf-8')
    with tempfile.TemporaryDirectory() as td:
        R = pathlib.Path(td) / 'p'; shutil.copytree(ROOT, R, ignore=shutil.ignore_patterns(*SKIP)); put(R)
        if subprocess.run([sys.executable, str(R / 'build.py'), '--check']).returncode: die('bản gộp không dựng được, chưa trả gì')
    put(ROOT); print('đã trả %d tệp, xoá %d' % (len(ch), len(gone)))
    st['base'] = {**{f: h for f, h in st['base'].items() if f not in gone}, **{f: sha(d / f) for f in ch}}; (d / '.area.json').write_text(json.dumps(st, ensure_ascii=False))
    sys.exit(subprocess.run([sys.executable, str(ROOT / 'build.py'), '--check']).returncode)

main()
