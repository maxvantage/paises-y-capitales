// Rebuilds data.js (country borders) from Natural Earth via world-atlas.
// Usage: npm i world-atlas@2.0.2 topojson-client@3.1.0 topojson-simplify@3.0.3 d3-geo@3.1.1
//        node tools/build-map-data.mjs 0.5   (then copy data2.js to data.js and bump ?v= in index.html)
import fs from 'fs';
import * as tc from 'topojson-client';
import * as ts from 'topojson-simplify';
import { geoBounds } from 'd3-geo';
const p = +process.argv[2];
let t = JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));
const boxes = [[-125,-60,-25,40],[-20,-10,25,50]];
const hit = f => { if (+f.id === 840) return true; const [[x0,y0],[x1,y1]] = geoBounds(f); if (x1 - x0 > 180 || x1 < x0) return false; return boxes.some(([a,b,c,d]) => x1 > a && x0 < c && y1 > b && y0 < d); };
const feats = tc.feature(t, t.objects.countries).features;
const keep = new Set(feats.filter(hit).map(f => f.id));
t.objects.countries.geometries = t.objects.countries.geometries.filter(g => keep.has(g.id)).map(g => ({ type: g.type, arcs: g.arcs, id: String(+g.id) }));
t = ts.presimplify(t);
t = ts.simplify(t, ts.quantile(t, p));
t = ts.filter(t, ts.filterWeight(t, ts.quantile(t, p)));
t = t.transform ? t : tc.quantize(t, 1e5);
// prune unused arcs
const used = new Set(); const walk = a => Array.isArray(a) ? a.forEach(walk) : used.add(a < 0 ? ~a : a);
t.objects.countries.geometries.forEach(g => walk(g.arcs));
const map = new Map(); const arcs = [];
t.arcs.forEach((a, i) => { if (used.has(i)) { map.set(i, arcs.length); arcs.push(a.map(pt => [pt[0], pt[1]])); } });
const remap = a => Array.isArray(a) ? a.map(remap) : (a < 0 ? ~map.get(~a) : map.get(a));
t.objects.countries.geometries.forEach(g => g.arcs = remap(g.arcs));
t.arcs = arcs; delete t.bbox;
console.log('transform', !!t.transform);fs.writeFileSync('data2.js', 'const TOPO=' + JSON.stringify(t) + ';\n');
console.log(keep.size, 'countries', fs.statSync('data2.js').size, 'bytes');
