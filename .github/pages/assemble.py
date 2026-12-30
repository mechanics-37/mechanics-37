"""Build the exact approved Mechanics 37 public tree from one source map."""
import argparse
import hashlib
import json
from pathlib import Path, PurePosixPath
import re
import subprocess

ROOT = Path(__file__).resolve().parents[2]
CONTROL = ROOT / '.github/pages'
PROJECT = '/mechanics-37/'
REDIRECT = 'src/shared/redirects/heat-redirect.html.tmpl'
CLOCK_FILES = {'index.html', '404.html', 'manifest.json', 'version.json'}
VERSION = re.compile(r'\d{14}-[0-9a-f]{7}')


def need(ok, what):
    if not ok:
        raise ValueError(what)


def path_for(name):
    need(re.fullmatch(r'[A-Za-z0-9_./-]+', name) and all(bit not in ('', '.', '..') for bit in name.split('/')), 'invalid relative path: ' + name)
    return PurePosixPath(name)


def build(source):
    mapping = json.loads((CONTROL/'current-map.json').read_text())
    need(mapping['base_path']==PROJECT, 'wrong project scope')
    rows = mapping['files']
    need(len(rows)==len({x['path'] for x in rows})==163, 'expected 163 unique public paths')
    modes = {}
    for row in subprocess.check_output(['git','-C',str(source),'ls-files','-sz']).split(b'\0'):
        if row:
            meta, name = row.split(b'\t', 1)
            mode, _, stage = meta.split()
            need(stage==b'0', 'source has unresolved paths')
            modes[name.decode()] = mode
    def read(name):
        file = source/path_for(name)
        need(modes.get(name)==b'100644' and file.is_file() and not file.is_symlink() and file.resolve().is_relative_to(source), 'expected a regular tracked source: '+name)
        return file.read_bytes()
    template = read(REDIRECT)
    need(template.count(b'@HEAT_ROUTE@')==2, 'wrong redirect template')
    declared = [row['source'] for row in rows if 'source' in row] + [REDIRECT]
    need(len(declared)==len(set(declared)), 'duplicate source input')
    editable = {n for n in modes if not n.startswith(('.github/','_layout/'))}
    need(editable=={n for n in declared if not n.startswith(('.github/','_layout/'))}, 'unmapped editable source, or missing source')
    version = json.loads(read('version.json'))['version']
    need(VERSION.fullmatch(version), 'invalid release version')
    outputs = {}
    for row in rows:
        name = row['path']; path_for(name)
        need(not name.startswith(('.','src/','_layout/')) and not name.endswith('.tmpl'), 'private path in public map: '+name)
        need(('source' in row) != ('heat_redirect' in row), 'choose one input for '+name)
        if 'source' in row:
            data = read(row['source'])
        else:
            route = row['heat_redirect']
            need(route in ('','/module/1','/module/2'), 'invalid Heat redirect route')
            data = template.replace(b'@HEAT_ROUTE@',route.encode())
        if name in CLOCK_FILES:
            if name in ('index.html','404.html'):
                text, n = re.subn(r'\?v=[A-Za-z0-9._-]+','?v='+version,data.decode())
                need(n>0, 'versioned assets missing in '+name)
                if name=='index.html':
                    text,n=re.subn(r'window\.M37_VERSION="[^"\n]+"','window.M37_VERSION="'+version+'"',text)
                    need(n==1, 'expected one app version')
                data=text.encode()
            elif name=='manifest.json':
                text,n=re.subn(r'"(icon[-a-z0-9]*\.(?:svg|png))(?:\?v=[A-Za-z0-9._-]+)?"',lambda m:'"'+m[1]+'?v='+version+'"',data.decode())
                need(n==4,'expected four versioned manifest icons')
                data=text.encode()
        outputs[name] = (data, row['mime'])
    need(sum('heat_redirect' in x for x in rows)==16, 'wrong Heat redirect count')
    # The site worker carries the exact list of public files it fills in for offline use,
    # taken from this map so it can never drift from what is published.
    offline_mark=b'/*@OFFLINE_CONTENT@*/'
    data,mime=outputs['sw.js']
    need(data.count(offline_mark)==1, 'expected one offline content marker in sw.js')
    offline=[n for n in sorted(outputs) if n not in ('sw.js','version.json') and not n.startswith('data/subjects/vibrations/audio/')]
    need(len(offline)==len(outputs)-8, 'unexpected offline list length')
    outputs['sw.js']=(data.replace(offline_mark, ','.join(json.dumps(n) for n in offline).encode()), mime)
    need(CLOCK_FILES <= set(outputs), 'missing release metadata')
    receipt = {'version':version,'files':[{'path':name,'bytes':len(data),'sha256':hashlib.sha256(data).hexdigest(),'mime':mime} for name,(data,mime) in sorted(outputs.items())]}
    return outputs, receipt


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--source-repo',type=Path,default=ROOT)
    p.add_argument('--output',type=Path,required=True)
    p.add_argument('--record',type=Path,help='write a new review receipt, without publishing')
    a=p.parse_args(); source=a.source_repo.resolve(); out=a.output.resolve()
    need(source==ROOT, 'run the projector that belongs to the source checkout')
    need(not out.exists() and not out.is_relative_to(source), 'use a fresh output dir outside the checkout')
    if a.record:
        dest=a.record.resolve()
        need(not dest.exists() and not dest.is_relative_to(source) and not dest.is_relative_to(out), 'use a fresh receipt path outside source and output')
    else:
        need(not subprocess.check_output(['git','-C',str(source),'status','--porcelain','--untracked-files=normal']), 'use a clean reviewed checkout')
    outputs,receipt=build(source)
    if not a.record:
        need(receipt==json.loads((CONTROL/'current-receipt.json').read_text()), 'public bytes differ from the reviewed release receipt')
    out.mkdir(mode=0o700)
    for name,(data,_) in outputs.items():
        path=out/path_for(name); path.parent.mkdir(parents=True,exist_ok=True)
        with path.open('xb') as f:f.write(data)
        path.chmod(0o644)
    if a.record:
        with dest.open('x',encoding='utf-8') as f:json.dump(receipt,f,ensure_ascii=False,indent=2);f.write('\n')
    print(f"{receipt['version']}: {len(outputs)} exact public files")


if __name__=='__main__':main()
