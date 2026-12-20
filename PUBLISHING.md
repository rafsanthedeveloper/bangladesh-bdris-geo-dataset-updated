# Publishing checklist

Repository name: `bangladesh-bdris-geo-dataset`

Description: Bangladesh administrative location JSON with 50,515 BDRIS-sourced records, bilingual names, location IDs, geo codes, and parent-child relationships. Unofficial reference dataset.

Topics: `bangladesh`, `bangladesh-location`, `bdris`, `bangladesh-geocode`, `geolocation`, `json`, `district`, `upazila`, `union`, `ward`, `bangla`, `address-data`, `administrative-divisions`, `dataset`, `bangladesh-dataset`.

## Before publishing

- Verify exact government source, collection date, collection method and redistribution permission. If unclear, keep the dataset private until resolved.
- Author, source URL and reported timestamp are already filled in. Collection method and redistribution permission remain unverified.
- Put the original JSON in `data/bdris_geo_scoped.json` without changing identifiers.
- Keep README.md and CITATION.cff in the repository root.
- Do not choose a blanket repository license for third-party data. License your original code/docs separately if desired.
- Create a public repository only after permission is established. Use a descriptive About section and topics.
- Create release `v1.0.0` with collection date, validation summary and downloadable JSON or ZIP. Use later releases for verified updates.
- Add an original social preview (1280 × 640 recommended) under Settings; avoid government logos or official-looking seals.
- Link your GitHub profile, portfolio and relevant developer community posts. Search ranking and popularity are not guaranteed.

The supplied JSON is 23.3 MB, below GitHub's usual 25 MiB browser upload limit; if upload fails use Git CLI. GitHub may not render the full file in its preview; provide a small sample in README and a release download.
