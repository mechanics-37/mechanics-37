"""Run the production projection locally without publishing."""
import argparse
from pathlib import Path
import subprocess
import sys
ROOT=Path(__file__).resolve().parents[1]
args=argparse.ArgumentParser(description=__doc__)
args.add_argument('--out',type=Path,required=True)
a=args.parse_args()
subprocess.run([sys.executable,'-I',str(ROOT/'.github/pages/assemble.py'),'--source-repo',str(ROOT),'--output',str(a.out)],check=True)
