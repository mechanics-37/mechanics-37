"""Require this release to drop exactly eight approved URLs without touching any other public body."""
import json
from pathlib import Path
import sys

old, new = (json.loads(Path(arg).read_text()) for arg in sys.argv[1:])
remove = {
    'data/subjects/heat-mass-transfer.js',
    'data/subjects/heat-mass-transfer/module1.js',
    'identity.js', 'heat-exam-data.js', 'heat-exam.css', 'heat-exam.js',
    'lecture-2-lesson.css', 'lecture-2.js',
}
old_paths = {row['path'] for row in old['files']}
removed_bytes = sum(row['bytes'] for row in old['files'] if row['path'] in remove)
assert len(old['files']) == len(old_paths) == 125 and remove <= old_paths
assert removed_bytes == 285122
assert new == {**old, 'files': [row for row in old['files'] if row['path'] not in remove]}
print('Exact Heat retirement: 8 named URLs removed, 117 bodies and published version unchanged')
