"""Verify a single complete Pages artifact without extracting it."""
import hashlib
import json
from pathlib import Path, PurePosixPath
import sys
import tarfile

control=Path(__file__).resolve().parent
receipt=json.loads((control/'current-receipt.json').read_text())
expected={x['path']:(x['bytes'],x['sha256']) for x in receipt['liveChecks'] if x['path'] and x['status']==200}
allowed_directories={str(p) for f in expected for p in PurePosixPath(f).parents}
assert len(expected)==125
seen=set()
with tarfile.open(sys.argv[1],'r:') as tf:
    for t in tf:
        name=t.name.removeprefix('./')
        if name == '.': name='.'
        if t.isdir():
            if name not in allowed_directories: raise SystemExit('unexpected directory')
            continue
        if t.type not in (tarfile.REGTYPE,tarfile.AREGTYPE) or name in seen or name not in expected: raise SystemExit('unexpected artifact member')
        size,sha=expected[name]
        if t.size!=size or hashlib.sha256(tf.extractfile(t).read()).hexdigest()!=sha: raise SystemExit('artifact bytes differ')
        seen.add(name)
if seen!=set(expected): raise SystemExit('public artifact closure differs')
print(f'Exact verified production bodies: {len(seen)} files')
