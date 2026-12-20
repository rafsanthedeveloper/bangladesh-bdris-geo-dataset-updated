import json
from pathlib import Path
locations = json.loads((Path(__file__).resolve().parent.parent / 'data/bdris_geo_scoped.json').read_text(encoding='utf-8'))
print('Records:', len(locations))
print('Wards:', sum(x['isWard'] for x in locations))
print('Divisions:', [x['nameBn'] for x in locations if x['level'] == 1])
