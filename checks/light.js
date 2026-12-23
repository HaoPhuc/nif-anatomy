// light.js: the beams are a switch in the chamber and target views, and look like violet light in every theme.
const lit = (id) => A.piecesOf.get(id).some((pc) => pc.userData.meshes.some((m) => m.visible));
const sw = document.getElementById('beamSwitch');
const press = (key) => document.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
await settle();
for (const [stage, id] of [['chamber', 'beams'], ['target', 'targetBeams']]) {
  A.setStage(stage); A.setMode('cut'); await settle();
  ok(!sw.hidden && sw.getAttribute('aria-checked') === 'true' && lit(id), `${stage}: beams are on in the cutaway`);
  sw.click(); await settle();
  ok(!lit(id) && location.hash.includes('beams=0'), `${stage}: the switch turns them off and the link says so`);
  press('b'); await settle();
  ok(lit(id) && !location.hash.includes('beams=0'), `${stage}: B turns them on again`);
  A.setMode('explode'); await settle();
  ok(!lit(id) && sw.hidden, `${stage}: an exploded view has no beams`);
  A.setMode('cut'); await settle();
}
A.inspect('capsule'); await settle();
ok(!lit('targetBeams'), 'inspecting another part leaves the light out');
A.endInspect(); A.select(null); A.setStage('chamber'); A.setMode('cut'); await settle();

// Read the rendered frame itself, with the beams on and off.
const frame = document.createElement('canvas'); frame.width = 320; frame.height = 200;
const ctx = frame.getContext('2d', { willReadFrequently: true });
const grab = () => { ctx.drawImage(document.getElementById('canvas'), 0, 0, 320, 200); return ctx.getImageData(0, 0, 320, 200).data; };
for (const theme of ['lab', 'greyscale', 'blueprint', 'dark']) {
  A.setTheme(theme); A.setBeams(false); await settle();
  const off = grab(); A.setBeams(true); await settle();
  const on = grab();
  let changed = 0, violet = 0, white = 0;
  for (let i = 0; i < on.length; i += 4) {
    if (Math.abs(on[i] - off[i]) + Math.abs(on[i + 1] - off[i + 1]) + Math.abs(on[i + 2] - off[i + 2]) < 24) continue;
    changed++;
    if (on[i + 2] > on[i + 1] + 12 && on[i] > on[i + 1] - 4) violet++;
    if (Math.min(on[i], on[i + 1], on[i + 2]) > 250) white++;
  }
  ok(changed > 250 && white < changed * 0.1, `${theme}: beams show and do not burn out (${changed} samples, ${white} white)`);
  if (theme === 'lab' || theme === 'greyscale') ok(violet > changed * 0.5, `${theme}: the light is violet (${violet} of ${changed})`);
}
A.setTheme('lab'); await settle();
return out;
