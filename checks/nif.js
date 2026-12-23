// nif.js: the four scales, the published counts, the optics train and the target.
await settle();
const D = A.docs, pieces = (id) => A.piecesOf.get(id), meshesOf = (id) => pieces(id).flatMap((pc) => pc.userData.meshes);
const drawn = () => A.solids.filter((m) => m.visible), $ = (id) => document.getElementById(id);
const boxOf = (list) => { const b = A.boxOfPart(list), s = b.max.clone().sub(b.min); return [s.x, s.y, s.z]; };

// Counts from the public port tables.
ok(new Set(pieces('foa').map((p) => p.userData.label)).size === 48 && pieces('beams').length === 48, '48 final optics assemblies and 48 quads of light');
ok(window.NIF_PORTS.QUADS.reduce((n, q) => n + q[4].length, 0) === 192, '192 beams in the port table');
ok(pieces('beamPorts').length === 72 && pieces('diagPorts').length === 110, '72 beam ports and 110 diagnostic ports');
const art = document.querySelector('#inspBody .chamber-art');
ok(art?.querySelectorAll('.quad').length === 48 && art.querySelectorAll('.beam').length === 48, 'the overview drawing shows the 48 quads');

// One scale at a time, each with its own badge, note, scale bar and tools.
ok(A.state.stage === 'chamber' && !A.state.cut, 'the page opens on the assembled chamber');
const units = { facility: / m$/, path: /^Not to scale$/, chamber: / (m|cm)$/, target: / (mm|µm)$/ };
for (const b of document.querySelectorAll('#stageBar button')) {
  b.click(); await settle();
  const id = b.dataset.stage, st = A.stages[id], vis = drawn();
  ok(A.state.stage === id && b.getAttribute('aria-pressed') === 'true' && document.querySelectorAll('#stageBar [aria-pressed=true]').length === 1, `${id}: its button is the pressed one`);
  ok(vis.length > 0 && vis.every((m) => A.stageOf(m.userData.part) === id), `${id}: only its own parts are drawn (${vis.length} meshes)`);
  ok(units[id].test(A.scaleText()), `${id}: scale bar reads "${A.scaleText()}"`);
  ok($('stageBadge').textContent.includes(st.name) && (id === 'path' ? /not to scale/i : new RegExp(st.size)).test($('badgeName').textContent) && st.note.length > 0, `${id}: badge "${$('badgeName').textContent}"`);
  ok(location.hash.includes('stage=' + id), `${id}: is in the address`);
  ok($('bExplode').hidden === !st.canExplode && $('bCut').hidden === !st.canCut && $('beamSwitch').hidden === !['chamber', 'target'].includes(id) && $('bOuterVessel').hidden === (id !== 'chamber'), `${id}: shows only the tools that work there`);
  ok(document.querySelector('#list .tg').dataset.stage === id, `${id}: its components come first in the list`);
  const link = location.hash; A.setStage(id === 'path' ? 'chamber' : 'path'); await settle(); A.applyLink(link); await settle();
  ok(A.state.stage === id && location.hash === link, `${id}: the link restores it`);
}
document.dispatchEvent(new KeyboardEvent('keydown', { key: 's', bubbles: true })); await settle();
ok(A.state.stage === A.stageOrder[0], 'S goes on to the next scale and round again');

// The target at both scales: the same height, once in metres and once in millimetres.
const tall = boxOf('hohlraum')[2], speck = boxOf('target')[2];
ok(Math.abs(speck * 1000 / tall - 1) < 0.02, `the speck in the chamber is 1/1000 of the target view (${(speck * 1000).toFixed(2)} mm, ${tall.toFixed(2)} mm)`);

// A part of another scale brings its scale along.
A.setStage('facility'); A.select('capsule'); await settle();
ok(A.state.stage === 'target' && A.state.select === 'capsule', 'choosing the capsule in the facility opens the target view');
A.inspect('powerAmp'); await settle();
ok(A.state.stage === 'path' && A.iso.part === 'powerAmp', 'inspecting the amplifier opens the beam path');
A.endInspect(); A.select(null); await settle();
ok(A.state.stage === 'path', 'leaving the part stays at its scale');

// The label at the chamber centre.
A.setStage('chamber'); await settle();
ok($('targetCall').hidden, 'a closed chamber shows no target label');
A.setMode('cut'); await settle();
const call = $('targetCall'), r = call.getBoundingClientRect();
ok(!call.hidden && inside(r, freeRect()) && call.contains(document.elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2)), `the open chamber labels the target ${fmt(r)}`);
ok(r.height >= 44 && !['rowExplore', 'navCluster', 'triad', 'stageBadge'].some((id) => meets($(id).getBoundingClientRect(), r)), 'the label is big enough and clear of the controls');
call.click(); await settle();
ok(A.state.stage === 'target' && call.hidden, 'the label opens the target view');

// The optics: drawn only in the assembly in focus, in the order the light meets them.
const train = ['4 vacuum windows', '2 polarisation rotators', '4 doubler crystals', '4 phase plates', '4 tripler crystals', '4 focus lenses', '4 main debris shields', '4 disposable shields'];
const optics = () => A.solids.filter((m) => m.visible && train.includes(m.userData.sub));
A.inspect('foa'); await settle();
ok(!optics().length, 'all 48 assemblies together leave their optics out');
A.setFocus(pieces('foa')[22]); A.setApart(true); await settle();
ok(new Set(optics().map((m) => m.userData.sub)).size === 8 && optics().every((m) => m.userData.piece === A.iso.focus), `one assembly shows its eight kinds of optic (${A.iso.focus?.userData.label})`);
const reach = (sub, apart) => {
  const m = pieces('foa')[22].userData.meshes.find((x) => x.userData.sub === sub), e = m.instanceMatrix.array;
  let sum = 0; for (let i = 0; i < m.count; i++) sum += Math.hypot(...[12, 13, 14].map((k, a) => e[16 * i + k] + (apart ? m.position.getComponent(a) : 0)));
  return sum / m.count;
};
const falls = (l) => l.every((v, i) => !i || v < l[i - 1]);
ok(falls(train.map((s) => reach(s, false))) && falls(train.map((s) => reach(s, true))), 'window, rotator, doubler, phase plate, tripler, lens and shields follow the light, together and apart');
ok(inside(A.screenRectOf('foa'), freeRect()), 'the separated assembly fits the free view');
const url = A.linkOf(), label = A.iso.focus.userData.label;
A.endInspect(); await settle(); A.applyLink(url); await settle();
ok(A.iso.part === 'foa' && A.iso.apart && A.iso.focus?.userData.label === label, 'the link restores the assembly taken apart');

// The capsule.
A.inspect('capsule'); A.setApart(true); await settle();
const at = Object.fromEntries(meshesOf('capsule').map((m) => [m.userData.sub, m.position.length()]));
ok(new Set(Object.values(at).map((v) => v.toFixed(2))).size >= 4 && inside(A.screenRectOf('capsule'), freeRect()), 'the capsule layers stand side by side in view');
A.endInspect(); A.inspect('foa'); A.setFocus(pieces('foa')[22]); A.setApart(true); await settle();
return out;
