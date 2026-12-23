// Builds machine.js without a browser and measures it against the evidence. Run: node checks/geometry.mjs
import { readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
const here = path.dirname(fileURLToPath(import.meta.url)), rootDir = path.join(here, '..'), require = createRequire(import.meta.url);
const file = readdirSync(path.join(rootDir, 'vendor')).find((f) => /^three.*\.js$/.test(f));
let THREE = await import(pathToFileURL(path.join(rootDir, 'vendor', file)).href);
THREE = THREE.Vector3 ? THREE : THREE.default?.Vector3 ? THREE.default : globalThis.THREE;
for (const f of ['ports.js', 'sphere.js', 'data.js', 'machine.js']) require(path.join(rootDir, f));
const DOCS = globalThis.MACHINE_DOCS, P = globalThis.NIF_PORTS;
let bad = 0;
const ok = (name, pass, note = '') => { if (!pass) bad++; console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${note ? ' · ' + note : ''}`); };
const near = (a, b, tol) => Math.abs(a - b) <= tol;
const paint = (geometry, tone) => { const m = new THREE.Mesh(geometry); m.userData.tone = tone; return m; };
paint.instanced = (geometry, tone, list) => { const m = new THREE.InstancedMesh(geometry, undefined, list.length); list.forEach((x, i) => m.setMatrixAt(i, x)); m.userData.tone = tone; return m; };
const t0 = performance.now(), built = globalThis.MachineGeometry.build(THREE, paint), ms = performance.now() - t0;
built.root.updateMatrixWorld(true);
const of = (id) => built.pieces.filter((p) => p.userData.part === id), meshes = (pc) => pc.children.filter((m) => m.isMesh);
const all = built.pieces.flatMap((pc) => meshes(pc).map((m) => [pc, m]));
ok('builds', built.pieces.length > 0, `${built.pieces.length} pieces, ${all.length} meshes, ${Math.round(ms)} ms`);
let tris = 0; for (const [, m] of all) tris += (m.geometry.index?.count ?? m.geometry.attributes.position.count) / 3 * (m.count ?? 1);
ok('triangle budget', tris < 2.5e6, Math.round(tris / 1000) + 'k');

// Data and drawing agree.
const partOf = Object.fromEntries(DOCS.PARTS.map((p) => [p.id, p]));
ok('every part is drawn', DOCS.PARTS.every((p) => of(p.id).length), DOCS.PARTS.filter((p) => !of(p.id).length).map((p) => p.id).join());
ok('every piece has a part', built.pieces.every((p) => partOf[p.userData.part]));
const drawn = new Set(all.map(([pc, m]) => pc.userData.part + '|' + m.userData.sub));
const noSheet = [...drawn].filter((k) => !DOCS.SUBMAP[k]), noMesh = Object.keys(DOCS.SUBMAP).filter((k) => !drawn.has(k));
ok('each sub-part has a sheet and each sheet a sub-part', !noSheet.length && !noMesh.length, [...noSheet, ...noMesh].join(', '));
const count = { foa: 48, beams: 48, beamPorts: 72, diagPorts: 110, tarpos: 2, dims: 5, instruments: 8, alignment: 3, laserBays: 2, mirrors: 7, injection: 3, leh: 2, arms: 2, tent: 2, targetBeams: 2 };
for (const [id, n] of Object.entries(count)) if (of(id).length !== n || partOf[id].count !== n) ok(`count of ${id}`, false, `${of(id).length} drawn, ${partOf[id].count} in data, ${n} expected`);
ok('piece counts match the data', DOCS.PARTS.every((p) => p.countNote || p.count === 1 || of(p.id).length === p.count));
for (const p of DOCS.PARTS) if (p.pieces) ok(`piece facts of ${p.id}`, of(p.id).every((x) => p.pieces[x.userData.label]) && Object.keys(p.pieces).every((k) => of(p.id).some((x) => x.userData.label === k)));

// Solids: no bad numbers, closed, faces outward.
const nan = [], open = [], inside = [], skip = new Set();
const seen = new Map();
for (const [pc, m] of all) {
  const g = m.geometry, name = pc.userData.part + '|' + m.userData.sub;
  if (seen.has(g)) continue; seen.set(g, name);
  const p = g.attributes.position; for (let i = 0; i < p.array.length; i++) if (!Number.isFinite(p.array[i])) { nan.push(name); break; }
  g.computeBoundingSphere();
  const q = 1e5 / g.boundingSphere.radius, key = (i) => [p.getX(i), p.getY(i), p.getZ(i)].map((v) => Math.round(v * q)).join(), edges = new Map(), ix = g.index?.array ?? Uint32Array.from({ length: p.count }, (_, i) => i);
  let vol = 0; const a = new THREE.Vector3(), b = a.clone(), c = a.clone();
  for (let i = 0; i < ix.length; i += 3) {
    const k = [key(ix[i]), key(ix[i + 1]), key(ix[i + 2])];
    a.fromBufferAttribute(p, ix[i]); b.fromBufferAttribute(p, ix[i + 1]); c.fromBufferAttribute(p, ix[i + 2]); vol += a.dot(b.cross(c)) / 6;
    if (new Set(k).size < 3) continue;
    for (let e = 0; e < 3; e++) { const x = k[e], y = k[(e + 1) % 3], id = x < y ? x + '|' + y : y + '|' + x; edges.set(id, (edges.get(id) || 0) + (x < y ? 1 : -1)); }
  }
  // Open edges are harmless only where the triangulator skipped a vertex on a straight line: those loops enclose no area.
  const loose = [...edges].filter(([, n]) => n), group = new Map(), find = (x) => { while (group.has(x) && group.get(x) !== x) x = group.get(x); return x; };
  for (const [id] of loose) { const [x, y] = id.split('|').map(find); if (x !== y) group.set(x, y); }
  const area = new Map(), at = (k) => new THREE.Vector3(...k.split(',').map((t) => t / q));
  for (const [id, n] of loose) { const [x, y] = id.split('|'), r = find(x); area.set(r, (area.get(r) || new THREE.Vector3()).addScaledVector(at(x).cross(at(y)), n / 2)); }
  const gap = Math.max(0, ...[...area.values()].map((t) => t.length())) / g.boundingSphere.radius ** 2;
  if (loose.length && gap > 1e-4) open.push(`${name} (${loose.length} edges, ${gap.toExponential(1)})`);
  if (vol <= 0) inside.push(name);
}
ok('no bad coordinates', !nan.length, nan.join()); ok('solids are closed', !open.length, open.join(', ')); ok('faces point outward', !inside.length, inside.join(', '));

// Bounds of a sub-part in page axes, over all vertices and instances.
const v = new THREE.Vector3(), M = new THREE.Matrix4();
function each(list, fn) { for (const m of list) { const p = m.geometry.attributes.position, n = m.isInstancedMesh ? m.count : 1; for (let k = 0; k < n; k++) { if (m.isInstancedMesh) { m.getMatrixAt(k, M); M.premultiply(m.matrixWorld); } else M.copy(m.matrixWorld); for (let i = 0; i < p.count; i++) fn(v.fromBufferAttribute(p, i).applyMatrix4(M), k); } } }
const sub = (id, s) => of(id).flatMap(meshes).filter((m) => !s || m.userData.sub === s);
function radii(list) { let lo = Infinity, hi = 0; each(list, (q) => { const l = q.length(); lo = Math.min(lo, l); hi = Math.max(hi, l); }); return [lo, hi]; }
function size(list) { const b = new THREE.Box3(); each(list, (q) => b.expandByPoint(q)); return b; }
const R = (id, s, lo, hi, tol) => { const [a, b] = radii(sub(id, s)); ok(`${s}: ${lo} to ${hi}`, near(a, lo, tol) && near(b, hi, tol), `${a.toFixed(4)} to ${b.toFixed(4)}`); };
R('shell', 'Aluminium shell', 5, 5.1, 0.003); R('shield', 'Borated concrete', 5.1, 5.5, 0.003);
R('capsule', 'Fuel ice', 0.9855, 1.05, 1e-4); R('capsule', 'Inner diamond', 1.05, 1.0577, 1e-4); R('capsule', 'Tungsten-doped diamond', 1.0577, 1.0728, 1e-4); R('capsule', 'Outer diamond', 1.0728, 1.1354, 1e-4);
const h = size(sub('hohlraum')), ts = size(sub('target'));
ok('hohlraum 6.4 × 11.24 mm', near(h.max.x - h.min.x, 6.4, 0.02) && near(h.max.z - h.min.z, 11.24, 1e-3), `${(h.max.x - h.min.x).toFixed(3)} × ${(h.max.z - h.min.z).toFixed(3)}`);
ok('true-size target is 1000 times smaller', near((h.max.z - h.min.z) / (ts.max.z - ts.min.z), 1000, 1));
let hole = Infinity; each(sub('leh', 'Gold washer'), (q) => { hole = Math.min(hole, Math.hypot(q.x, q.y)); }); ok('entrance hole 3.1 mm', near(hole * 2, 3.1, 0.01));

// Directions: every beam ends where the published angles say.
const dir = (t, f) => { const a = t * Math.PI / 180, b = f * Math.PI / 180; return new THREE.Vector3(Math.sin(a) * Math.cos(b), Math.sin(a) * Math.sin(b), Math.cos(a)); };
let worst = 0, beams = 0;
for (const [, q, , , list] of P.QUADS) {
  const pc = of('beams').find((x) => x.userData.label === q), far = []; each(meshes(pc), (x) => { if (x.length() > 7) far.push(x.clone()); });
  for (const [t, f] of list) { const d = dir(t, f).multiplyScalar(7.7), mine = far.filter((x) => x.distanceTo(d) < 0.3), c = mine.reduce((s, x) => s.add(x), new THREE.Vector3()).divideScalar(mine.length || 1); worst = Math.max(worst, mine.length ? c.angleTo(d) * 180 / Math.PI : 180); beams++; }
}
ok('192 beams at the published angles', beams === 192 && worst < 0.02, `${beams}, worst ${worst.toFixed(4)}°`);
for (const [id, rows] of [['beamPorts', [...P.QUADS.map(([n, , t, f]) => ['Port ' + n, t, f]), ...P.DIRECT.map(([n, t, f]) => ['Port ' + n, t, f])]], ['foa', P.QUADS.map(([, q, t, f]) => [q, t, f])]]) {
  let w = 0; for (const [label, t, f] of rows) { const pc = of(id).find((x) => x.userData.label === label); w = Math.max(w, pc ? new THREE.Vector3(0, 0, 1).transformDirection(pc.matrixWorld).angleTo(dir(t, f)) * 180 / Math.PI : 180); }
  ok(`${id} point along the published angles`, w < 1e-3, `worst ${w.toExponential(1)}°`);
}
// The laser needs a free way through each port and past each optic.
let widest = 0; for (const pc of of('beams')) { const inv = pc.matrixWorld.clone().invert(); each(meshes(pc), (q) => { if (q.length() > 7) { const r = q.clone().applyMatrix4(inv); widest = Math.max(widest, Math.hypot(r.x, r.y) / r.z * 5.0); } }); }
ok('beams clear the drawn beam port', widest < 0.55, `${widest.toFixed(3)} m of 0.55 m`);
const order = ['4 vacuum windows', '2 polarisation rotators', '4 doubler crystals', '4 phase plates', '4 tripler crystals', '4 focus lenses', '4 main debris shields', '4 disposable shields'];
const one = of('foa')[0], mean = order.map((s) => { let a = 0, n = 0; each(meshes(one).filter((m) => m.userData.sub === s), (q) => { a += q.length(); n++; }); return a / n; });
ok('optics follow the published order towards the target', mean.every((x, i) => !i || x < mean[i - 1]), mean.map((x) => x.toFixed(2)).join(' > '));
const thick = { '4 vacuum windows': 0.043, '4 doubler crystals': 0.011, '4 tripler crystals': 0.009, '4 main debris shields': 0.01, '4 focus lenses': 0.045 };
ok('optic thicknesses', Object.entries(thick).every(([s, t]) => { const g = meshes(one).find((m) => m.userData.sub === s).geometry; g.computeBoundingBox(); return near(g.boundingBox.max.z - g.boundingBox.min.z, t, 1e-6); }));
// Everything of the chamber view stays out of the inside sphere unless it reaches in on purpose.
for (const id of ['foa', 'beamPorts', 'diagPorts', 'instruments']) { const [lo] = radii(sub(id)); ok(`${id} stay outside the vacuum sphere`, lo >= 5, lo.toFixed(3)); }
let slabs = 0; for (const id of ['mainAmp', 'powerAmp']) slabs += sub(id, 'Glass slabs')[0].count; ok('11 + 5 slabs', slabs === 16);
// Beam path: each flat mirror sends the drawn beam from the way it comes to the way it leaves.
const turns = { LM3: [[0, 0, 1], [1, 0, 0]], LM4: [[1, 0, 0], [0, 0, 1]], LM5: [[0, 0, 1], [1, 0, 0]], LM7: [[1, 0, 0], [0, 0, -1]], LM8: [[0, 0, -1], [-1, 0, 0]], Polariser: [[1, 0, 0], [0, 0, 1]] };
const wrong = Object.entries(turns).filter(([n, [i, o]]) => {
  const m = n === 'Polariser' ? sub('pockels', 'Polariser')[0] : meshes(of('mirrors').find((x) => x.userData.label.startsWith(n)))[0];
  const want = new THREE.Vector3(...o).sub(new THREE.Vector3(...i)).normalize(), p = m.geometry.attributes.position, nn = m.geometry.attributes.normal, w = new THREE.Vector3(), areas = new Map(), ix = m.geometry.index.array, a = w.clone(), b = w.clone();
  for (let k = 0; k < ix.length; k += 3) { w.fromBufferAttribute(p, ix[k]); a.fromBufferAttribute(p, ix[k + 1]).sub(w); b.fromBufferAttribute(p, ix[k + 2]).sub(w); const c = a.cross(b), key = c.clone().normalize().toArray().map((x) => x.toFixed(3)).join(); areas.set(key, (areas.get(key) || 0) + c.length()); }
  const best = [...areas].sort((x, y) => y[1] - x[1])[0][0].split(',').map(Number); return Math.abs(new THREE.Vector3(...best).dot(want)) < 0.999;
}).map(([n]) => n);
ok('mirrors and polariser face the right way', !wrong.length, wrong.join());
const amp = size(sub('powerAmp')), lm3 = size(meshes(of('mirrors').find((x) => x.userData.label === 'LM3')));
ok('power amplifier stands clear of LM3 and its beam', amp.min.x > Math.max(lm3.max.x, -2.4 + 0.45), `${amp.min.x.toFixed(2)} against ${Math.max(lm3.max.x, -1.95).toFixed(2)}`);
const tm = size(sub('tmp')); ok('thermal package is longer than the hohlraum', tm.max.z - tm.min.z > 11.24, (tm.max.z - tm.min.z).toFixed(2));
console.log(`\n${bad ? bad + ' FAILED' : 'All geometry checks passed'}`); process.exit(bad ? 1 : 0);
