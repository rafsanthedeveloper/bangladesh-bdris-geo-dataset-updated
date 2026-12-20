const fs = require('node:fs');
const path = require('node:path');
const locations = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/bdris_geo_scoped.json'), 'utf8'));
const divisions = locations.filter(x => x.level === 1);
const children = parent => locations.filter(x => x.level === parent.level + 1 && x.parentId === parent.id && x.parentNameEn === parent.nameEn && x.parentNameBn === parent.nameBn);
console.log(divisions.map(x => x.nameBn));
console.log(children(divisions[0]));
