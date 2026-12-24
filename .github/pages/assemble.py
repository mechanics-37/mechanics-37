"""Project a pinned Mechanics 37 source tree into its public Pages root."""
import argparse
import hashlib
import json
from pathlib import Path, PurePosixPath
import re
import subprocess

CONTROL = Path(__file__).resolve().parent
PROJECT = '/mechanics-37/'
LEGACY_CSS = 'assets/css/style.css'
BASE = '4463f6c64e847589726fe73288e38fab506284f0'
BASE_TREE = '2b3201486736a41d98f0dfcac671f0995c03198f'
ORGANIZED_TREE = 'd1c1a4c72c5e35070a0c608d2bfd0551565e9d58'
LAYOUT_CONTROLS = {'_layout/README.md', '_layout/path-map.json', '_layout/preview.py'}

PUBLISHER_CONTROLS = {
    '.github/pages/assemble.py', '.github/pages/current-map.json', '.github/pages/current-receipt.json',
    '.github/pages/default-pages.css', '.github/pages/verify_tar.py', '.github/workflows/project-pages.yml',
}


def require(x, reason):
    if not x:
        raise ValueError(reason)


def check_path(x):
    require(re.fullmatch(r'[a-zA-Z0-9_./-]+', x) and not x.startswith('/') and all(y not in ('', '.', '..') for y in x.split('/')), 'invalid path')
    return PurePosixPath(x)


def digest(b):
    return hashlib.sha256(b).hexdigest()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--source-repo', type=Path, required=True)
    parser.add_argument('--revision', required=True)
    parser.add_argument('--phase', choices=('seed', 'organized', 'recovery', 'tidy'), required=True)
    parser.add_argument('--output', type=Path, required=True)
    a = parser.parse_args()
    src, out = a.source_repo.resolve(), a.output.resolve()
    require(not out.exists() and src not in out.parents, 'output must be a new directory outside checkout')
    require(re.fullmatch(r'[0-9a-f]{40}', a.revision), 'revision must be a full provider commit')
    def git(*s): return subprocess.check_output(['git', '-C', str(src), *s])
    if a.phase == 'tidy':
        require(git('rev-parse', 'HEAD').decode().strip() == a.revision, 'tidy must use this exact main checkout')
    else:
        expected_tree = ORGANIZED_TREE if a.phase == 'organized' else BASE_TREE
        require(git('rev-parse', a.revision + '^{tree}').decode().strip() == expected_tree, 'wrong approved tree')
        if a.phase != 'organized':
            require(a.revision == BASE, 'wrong recovery revision')
        else:
            require(git('show', '-s', '--format=%P', a.revision).decode().strip() == BASE, 'organized candidate must be the single reviewed child of the pinned baseline')
    rows = {}
    for raw in git('ls-tree', '-rz', a.revision).split(b'\x00'):
        if raw:
            ident, name = raw.split(b'\t', 1)
            mode, kind, obj = ident.decode().split()
            name = name.decode()
            check_path(name)
            require(mode == '100644' and kind == 'blob' and name not in rows, 'unexpected path, mode or object type')
            rows[name] = obj
    map_ = json.loads((CONTROL/'current-map.json').read_text())
    require(map_['base_path'] == PROJECT and map_['baseline_commit'] == BASE and map_['baseline_tree'] == BASE_TREE, 'wrong projection map')
    file_map = map_['files']
    if a.phase == 'tidy':
        require(sum('tidy_source' in f for f in file_map) == 19, 'expected 19 HTML moves')
        def source(f):
            return f.get('tidy_source', f['source'])
        extras = LAYOUT_CONTROLS | PUBLISHER_CONTROLS
    elif a.phase == 'organized':
        def source(f):
            return f['source']
        extras = LAYOUT_CONTROLS
    else:
        def source(f):
            return f['original']
        extras = set()
    require(len(file_map) == len({source(f) for f in file_map}) == len({f['original'] for f in file_map}) == 125, 'map is not one-to-one')
    require(set(rows) == {source(f) for f in file_map} | extras, 'input closure differs')
    public = {}
    for f in file_map:
        name = f['original']
        check_path(name)
        b = git('cat-file', 'blob', rows[source(f)])
        require(digest(b) == f['sha256'], 'unexpected source bytes for ' + name)
        if f['served']:
            require(not name.startswith(('.','src/','_layout/')), 'private path in publication map')
            public[name] = b
        else:
            require(name == '.github/workflows/stamp.yml', 'unexpected private source')
    require(len(public) == 124 and LEGACY_CSS not in public, 'wrong public closure')
    public[LEGACY_CSS] = (CONTROL/'default-pages.css').read_bytes()
    receipt = json.loads((CONTROL/'current-receipt.json').read_text())
    require(receipt['source'] == BASE and receipt['version'] == map_['baseline_stamp'], 'wrong backup receipt')
    require({name: digest(b) for name,b in public.items()} == {x['path']:x['sha256'] for x in receipt['liveChecks'] if x['path'] and x['status'] == 200}, 'release differs from verified production bodies')
    require(json.loads(public['version.json'])['version'] == map_['baseline_stamp'], 'incorrect visible stamp')
    out.mkdir(mode=0o700)
    for name,b in sorted(public.items()):
        f = out/check_path(name)
        f.parent.mkdir(exist_ok=True,parents=True)
        with f.open('xb') as h: h.write(b)
        f.chmod(0o644)
    print(f'{a.phase}: verified {len(public)} public files against deployment {receipt["deployment"]}, version {receipt["version"]}')


if __name__ == '__main__':
    main()
