"""Materialize the route-identical local batch site. Never publishes."""
import argparse
import hashlib
import json
from pathlib import Path, PurePosixPath
import subprocess

SOURCE = Path(__file__).resolve().parents[1]
MAP = json.loads((SOURCE / '_layout/path-map.json').read_text())
PUBLISHER_CONTROLS = {
    '.github/pages/assemble.py', '.github/pages/current-map.json', '.github/pages/current-receipt.json',
    '.github/pages/default-pages.css', '.github/pages/verify_tar.py', '.github/workflows/project-pages.yml',
}
LEGACY_CSS = 'assets/css/style.css'

def git(*args):
    return subprocess.check_output(['git', '-C', str(SOURCE), *args])

def safe(name):
    p = PurePosixPath(name)
    if not name or p.is_absolute() or '..' in p.parts or any(x in {'.git', '.github'} for x in p.parts):
        raise ValueError(f'Not a public relative path: {name}')
    return p

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--out', type=Path, required=True)
    out = p.parse_args().out.resolve()
    if out.exists() or out == SOURCE or SOURCE in out.parents:
        p.error('choose a fresh directory outside of the source checkout')
    if git('status', '--porcelain', '--untracked-files=normal'):
        p.error('choose a clean exact source checkout')
    if git('rev-parse', MAP['baseline_commit'] + '^{tree}').decode().strip() != MAP['baseline_tree']:
        p.error('publication baseline tree changed')
    modes = {row.split(b'\t')[1].decode(): row.split()[0].decode() for row in git('ls-files', '-sz').split(b'\0') if row}
    files = MAP['files']
    assert len(files) == 125 and len(set(f['source'] for f in files)) == len(set(f['original'] for f in files)) == 125
    assert {name for name in modes if not name.startswith('_layout/')} == {f['source'] for f in files} | PUBLISHER_CONTROLS, 'unreviewed source paths'
    payload = {}
    for f in files:
        src = SOURCE / f['source']
        mode = f['git_mode']
        assert modes[f['source']] == mode == '100644' and src.is_file() and not src.is_symlink(), f['source']
        raw = src.read_bytes()
        assert hashlib.sha256(raw).hexdigest() == f['sha256'], f['source']
        if f['served']:
            payload[safe(f['original'])] = raw
        else:
            assert f['original'] == f['source'] == '.github/workflows/stamp.yml'
    assert len(payload) == 124
    payload[safe(LEGACY_CSS)] = (SOURCE / '.github/pages/default-pages.css').read_bytes()
    out.mkdir(parents=True)
    for name, data in payload.items():
        dest = out / name
        dest.parent.mkdir(parents=True, exist_ok=True)
        with dest.open('xb') as handle:
            handle.write(data)
        dest.chmod(0o644)
    print(f'Source {git("rev-parse", "HEAD").decode().strip()}: 125 exact URLs; private stamp workflow excluded')

if __name__ == '__main__':
    main()
