<div align="center">

# 🇧🇩 Bangladesh BDRIS Geo Dataset

![Bangladesh BDRIS Geo Dataset banner](assets/social-preview.png)

**Bangladesh administrative location data in JSON — divisions, districts, upazilas, unions, municipalities and wards.**

![Records](https://img.shields.io/badge/records-50%2C515-006a4e)
![Format](https://img.shields.io/badge/format-JSON-blue)
![Languages](https://img.shields.io/badge/languages-Bangla%20%7C%20English-orange)
![Status](https://img.shields.io/badge/status-unofficial-lightgrey)

বাংলাদেশের জন্ম ও মৃত্যু নিবন্ধন ব্যবস্থার ভৌগোলিক তথ্যের একটি স্বাধীনভাবে সংগঠিত ডেটাসেট।

[Dataset](data/bdris_geo_scoped.json) · [Source & attribution](#source-and-attribution) · [Quick start](#quick-start) · [Disclaimer](#disclaimer)

</div>

> [!IMPORTANT]
> This is an independent, unofficial reference dataset, not a government service or an official BDRIS API. Confirm redistribution rights before publishing or reusing the source data.

## Overview

This repository organizes Bangladesh location records for bilingual address forms, cascading dropdowns, offline reference lookups and research. The contributor identifies the source as the Bangladesh Birth and Death Registration Information System (BDRIS), including location identifiers used in its registration workflow. These identifiers are preserved as supplied; their official status, current validity and source provenance have not been independently verified.

## Dataset coverage

| Category | Records |
|---|---:|
| Divisions | 8 |
| Districts | 64 |
| Upazila category (`geoLevelId: 3`) | 503 |
| Cantonment category (`7`) | 15 |
| City corporation category (`8`) | 13 |
| Union category (`5`) | 4,600 |
| Municipality category (`4`) | 330 |
| Zone category (`6`, level 4) | 36 |
| Wards (all subtypes) | 44,946 |
| **Total** | **50,515** |

Ward subtype counts: `geoLevelId` 13: 44,700; 6: 222; 16: 21; 15: 3. These are observed source categories, not certified administrative totals. The file is 23,304,407 bytes and contains 15 fields per record. Counts describe this snapshot, not live government coverage.

## Data structure

```text
Bangladesh (root ID: 1; not included as a record)
└── Division (level 1)
    └── District (level 2)
        └── Upazila / City Corporation / Cantonment (level 3)
            └── Union / Municipality / Zone (level 4)
                └── Ward (level 5)
```

## Schema

| Field | Meaning |
|---|---|
| `id` | Source location identifier (string; not globally unique) |
| `nameBn`, `nameEn` | Bangla and English names |
| `parentId` | Source parent identifier |
| `parentNameBn`, `parentNameEn` | Parent names |
| `level`, `levelName` | Normalized hierarchy depth and label |
| `geoOrder`, `geoType`, `geoLevelId` | Source classification values; official semantics not verified |
| `geoCode` | Source geographic code; may be empty |
| `rmoCode` | Source RMO value; may be empty or numeric |
| `wardNumber` | Source ward-number field; may be empty |
| `isWard` | Boolean ward indicator |

### Example record

```json
{"id":"2","nameBn":"বরিশাল বিভাগ","nameEn":"BARISHAL DIVISION","parentId":"1","parentNameBn":"বাংলাদেশ","parentNameEn":"Bangladesh","level":1,"levelName":"division","geoOrder":1,"geoType":1,"geoLevelId":1,"geoCode":"10","rmoCode":"","wardNumber":"","isWard":false}
```

## Data integrity and limitations

- 50,515 records; 44,927 distinct `id` values; 5,588 ID values occur more than once.
- All 50,515 `(parentId, id)` pairs are distinct in this snapshot. Use that pair as a record key, not `id` alone.
- Every parent ID occurs somewhere in the dataset except root ID `1` (referenced by eight divisions). This does not prove that every parent relationship is unambiguous.
- Because parent IDs can also repeat, filter by level and parent names and validate ancestry; do not assume a composite record key resolves all hierarchy ambiguity.
- Preserve identifiers and geographic codes as strings, including leading zeros. Do not invent missing ward numbers or codes.
- Original spellings and classifications may contain inconsistencies. This is not a live or certified complete dataset.

## Quick start

Ready-to-run examples: [JavaScript](examples/javascript.js) and [Python](examples/python.py). From the repository root, run `node examples/javascript.js` or `python examples/python.py`.

Snapshot SHA-256: `781c338547a126059318090e305ede772fe0ee2bd5ef2a84148fdc1e7fad5b9a`.

Download [the JSON file](data/bdris_geo_scoped.json) using GitHub's Raw or Download option. No API key is required for local file processing.

### JavaScript / Node.js

```js
const fs = require('node:fs');
const locations = JSON.parse(fs.readFileSync('data/bdris_geo_scoped.json', 'utf8'));
const divisions = locations.filter(x => x.level === 1);
const byKey = new Map(locations.map(x => [JSON.stringify([x.parentId, x.id]), x]));
const barishal = byKey.get(JSON.stringify(['1', '2']));
const districts = locations.filter(x => x.level === 2 &&
  x.parentId === barishal.id && x.parentNameEn === barishal.nameEn);
console.log(districts);
```

### Python

```python
import json
from pathlib import Path
locations = json.loads(Path('data/bdris_geo_scoped.json').read_text(encoding='utf-8'))
wards = [x for x in locations if x['isWard']]
by_key = {(x['parentId'], x['id']): x for x in locations}
print(len(wards))  # 44946
```

### SQL storage

Use text columns for `id`, `parentId`, and `geoCode`, and a composite unique constraint on `(parentId, id)`. Do not define a foreign key referencing `id` alone. For production applications, validate parent relationships and build a resolved hierarchy before exposing cascading address selectors.

## Source and attribution

- Reported source: [Birth and Death Registration Information System (BDRIS)](https://bdris.gov.bd/), Government of Bangladesh.
- Related authority: [Office of the Registrar General, Birth and Death Registration](https://orgbdr.gov.bd/).
- Exact source page / endpoint: [BDRIS birth registration application](https://bdris.gov.bd/br/application).
- Collection date and method: 20 December 2026, 04:13:04 AM (Asia/Dhaka, assumed UTC+06:00), as reported by the maintainer. Collection method not documented..
- Redistribution permission / source terms: Not yet verified; public redistribution must await confirmation..
- Repository maintainer: [Rafsan the developer (@rafsanthedeveloper)](https://github.com/rafsanthedeveloper).

Credit for original government data belongs to its respective source and rights holders. The maintainer's contribution is dataset organization, documentation and validation, not ownership of the government records. No affiliation, endorsement or authorization is implied.

## Versioning and contributions

Record the actual collection date, source changes and validation results in each release. Report incorrect locations or classifications through GitHub Issues with a public source reference. Do not submit personal registration records, credentials or private information. Pull requests for documentation and reproducible validation are welcome.

## Citation

When using this repository, cite the original government source and this repository separately, including the release version and access date. See [CITATION.cff](CITATION.cff) for repository citation metadata.

## License and data rights

Repository documentation and original code may be licensed separately by their author. No license is granted over third-party government data by this README. Public accessibility does not automatically establish redistribution rights. Confirm the applicable source terms or obtain permission before public distribution. Do not apply an MIT or Creative Commons license to the source dataset unless authorized.

## Disclaimer

Provided as an unofficial reference, without guarantees of accuracy, completeness, timeliness or fitness for a particular purpose, to the extent permitted by law. Verify information against the official authority before legal, registration or administrative use. This repository does not provide birth certificate verification, issuance or access to individual registration records. Do not use it to impersonate government services or bypass access controls. The maintainer does not claim government endorsement. Nothing here overrides applicable law or source terms.

## Support

If this work helps your project, consider starring the repository, citing the source and maintainer, and contributing verified corrections.

**বাংলাদেশের ডেভেলপারদের জন্য — community-maintained, source-attributed location data.**
