// smoke.js: the starter's core promises, one PASS or FAIL line each. Grow this file with the page.
const D = A.docs;

// Data. Every part on the list is drawn, and values still to verify are counted out loud, never hidden.
const rows = [...document.querySelectorAll('#list [data-part]')].map((b) => b.dataset.part);
ok(rows.length === D.PARTS.length, `parts list has a row for each of ${D.PARTS.length} parts (${rows.length})`);
ok(D.PARTS.every((p) => A.piecesOf.get(p.id)?.length), 'every documented part is drawn');
if (A.toVerify) {
  warn(`values still tagged verify: ${A.toVerify}`);
  ok(!document.getElementById('banner').hidden && document.getElementById('banner').textContent.includes(String(A.toVerify)), `the banner counts the ${A.toVerify} values to verify`);
} else ok(document.getElementById('banner').hidden, 'no values to verify, and no banner');

// Home. At every scale the solid machine is inside the view; light runs out of it on purpose.
await settle();
const LIGHT = new Set(['beams', 'targetBeams']);
const partsOf = (stage) => D.PARTS.filter((p) => p.stage === stage).map((p) => p.id);
for (const stage of A.stageOrder) {
  A.setStage(stage); await settle();
  const all = partsOf(stage).filter((id) => !LIGHT.has(id)).map((id) => A.screenRectOf(id)).reduce((a, r) => ({ left: Math.min(a.left, r.left), right: Math.max(a.right, r.right), top: Math.min(a.top, r.top), bottom: Math.max(a.bottom, r.bottom) }));
  ok(inside(all, freeRect()), `${stage} home frames everything solid ${fmt(all)} in ${fmt(freeRect())}`);
}

// Picking. Sweep each view, then inspect what other parts cover: every part can be pointed at.
const c = document.querySelector('canvas').getBoundingClientRect(), seen = new Set();
const sweep = (want, step) => { for (let y = c.top + 4; y < c.bottom; y += step) for (let x = c.left + 4; x < c.right; x += step) { const h = A.pickAt(x, y); if (h) { seen.add(h.part); if (h.part === want) return; } } };
for (const stage of A.stageOrder) {
  A.setStage(stage); if (A.stages[stage].canCut) A.setMode('cut');
  await settle(); sweep(null, 8);
  ok(partsOf(stage).some((id) => seen.has(id)) && [...seen].every((id) => D.PARTS.find((p) => p.id === id)), `${stage}: ${partsOf(stage).filter((id) => seen.has(id)).length} of ${partsOf(stage).length} parts picked from home`);
}
for (const part of D.PARTS.filter((p) => !seen.has(p.id))) { A.inspect(part.id); await settle(); sweep(part.id, 6); A.endInspect(); await settle(); }
const unseen = D.PARTS.filter((p) => !seen.has(p.id)).map((p) => p.id);
ok(!unseen.length, `all ${D.PARTS.length} parts can be picked, covered ones in inspection (${unseen.join(', ') || 'none missed'})`);

// Picking lines up with the screen (no DPR drift), and a real pointer hovers what the pick says.
A.select(null); A.setStage('target'); A.setMode('cut'); await settle();
const mid = A.screenPointOf('capsule', 0), midHit = A.pickAt(mid[0], mid[1]);
ok(midHit?.part === 'capsule', `the middle of the capsule picks the capsule (${midHit?.part})`);
const canvasEl = document.querySelector('canvas');
canvasEl.dispatchEvent(new PointerEvent('pointermove', { clientX: mid[0], clientY: mid[1], bubbles: true })); await frames(4);
ok(A.state.hover?.part === 'capsule', `a pointer there hovers it (${A.state.hover?.part})`);
canvasEl.dispatchEvent(new PointerEvent('pointerleave', { bubbles: true })); await frames(2);

// Select writes the record and the address.
A.select('hohlraum'); await settle();
ok(document.querySelector('#record h2')?.textContent.includes(D.PARTS.find((p) => p.id === 'hohlraum').name), 'select shows the part record');
ok(/select=hohlraum/.test(location.hash), `select is in the address (${location.hash})`);
// A value no source gives shows "Not published" and no number.
const wait = [...document.querySelectorAll('#record td.num')].find((td) => td.querySelector('.chip.awaiting'));
ok(wait && wait.textContent.trim() === 'Not published', `an awaiting row reads "Not published" (${wait ? wait.textContent.trim() : 'none'})`);

// Inspect: the part alone, framed in the free rect below the bar, the rest a ghost.
A.inspect('foa'); await settle();
ok(A.iso.part === 'foa' && !document.getElementById('isobar').hidden, 'inspect opens the isolation bar');
ok(inside(A.screenRectOf('foa'), freeRect()), `inspect frames every assembly ${fmt(A.screenRectOf('foa'))} in ${fmt(freeRect())}`);
const readCanvas = () => {
  const cv = document.createElement('canvas'); cv.width = 160; cv.height = 100;
  const ctx = cv.getContext('2d'); ctx.drawImage(document.querySelector('canvas'), 0, 0, cv.width, cv.height);
  return ctx.getImageData(0, 0, cv.width, cv.height).data;
};
const pxGhostOn = readCanvas();
A.setGhost(false); await settle();
const pxGhostOff = readCanvas();
let ghostDiff = 0;
for (let i = 0; i < pxGhostOn.length; i += 4) if (Math.abs(pxGhostOn[i] - pxGhostOff[i]) + Math.abs(pxGhostOn[i + 1] - pxGhostOff[i + 1]) + Math.abs(pxGhostOn[i + 2] - pxGhostOff[i + 2]) > 8) ghostDiff++;
ok(ghostDiff > 50, `Ghost toggle visibly changes rendered context (${ghostDiff} sampled px differ)`);
A.setGhost(true); await settle();

// Take apart: one piece at a time, the nearest; steps come from ORDER and carry its tag.
A.setApart(true); await settle();
ok(A.iso.apart && A.iso.focus, `take apart picks one piece (${A.iso.focus?.userData.label})`);
const N = D.ORDER.foa.steps.length;
A.setStep(2); await settle();
const cap = document.getElementById('stepCap');
ok(!cap.hidden && cap.textContent.startsWith(`Step 2 of ${N}`), `step caption reads "${cap.textContent.slice(0, 40)}"`);
ok(/Assumed/.test(cap.textContent), 'an assumed order says so');
A.keep('2 polarisation rotators'); await settle();
const ln = document.getElementById('leader');
ok(ln.getAttribute('visibility') === 'visible', 'a kept sheet gets one leader line once the view is still');
const end = [+ln.getAttribute('x2'), +ln.getAttribute('y2')], hit = A.pickAt(end[0], end[1]);
ok(hit && hit.sub === '2 polarisation rotators', `the leader ends on the sub-part itself (${hit ? hit.sub : 'nothing'})`);
// The record stays in the inspector. A kept sheet sits beside the part, on the diagram.
const pr = document.getElementById('inspBody').getBoundingClientRect(), vis = { left: pr.left, right: pr.right, top: Math.max(pr.top, 0), bottom: Math.min(pr.bottom, innerHeight) };
const h2 = document.querySelector('#record h2').getBoundingClientRect(), sh = document.querySelector('.sheet header').getBoundingClientRect();
ok(inside(h2, vis, 1) && inside(sh, document.querySelector('canvas').getBoundingClientRect(), 1) && sh.right <= pr.left, `the title ${fmt(h2)} and the sheet's header ${fmt(sh)} are in view, not under each other`);
const bare = D.PARTS.flatMap((p) => [...new Set(A.piecesOf.get(p.id).flatMap((pc) => pc.userData.meshes.map((m) => m.userData.sub)))].filter((sub) => !A.sheetKey(p.id, sub)).map((sub) => p.id + '|' + sub));
ok(!bare.length, `every drawn sub-part finds its sheet through SUBMAP (${bare.join(', ') || 'all'})`);
const rec = document.getElementById('record').textContent;
ok(/Good to know/.test(rec), 'the record explains the part');

// Links: the address holds the state; applying it again gives the same state.
const link = location.hash;
ok(/part=foa/.test(link) && /apart=1/.test(link) && /step=2/.test(link) && /sheets=2-polarisation-rotators/.test(link), `address carries part, apart, step, sheets (${link})`);
A.endInspect(); await settle();
A.applyLink(link); await settle();
ok(A.iso.part === 'foa' && A.iso.apart && A.iso.step === 2 && A.iso.pins.includes('2 polarisation rotators'), 'the link restores the same state');

// Themes: all 4 MinimaK workbench themes are shipped and reachable by link.
ok(A.shipped.length === 4 && A.shipped.join(',') === 'lab,greyscale,blueprint,dark', `4 shipped themes (${A.shipped.join(', ')})`);
A.applyLink(location.hash.replace(/theme=\w+/, 'theme=blueprint')); await settle();
ok(document.documentElement.dataset.theme === 'blueprint' && document.documentElement.classList.contains('blueprint'), 'blueprint link switches theme');
const cube=document.getElementById('bLook'),initialCamera=JSON.stringify(A.goal);
cube.click();
for (const name of ['dark','lab','greyscale','blueprint']) {
  document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true}));
  await settle();
  ok(document.activeElement.dataset.look===name && document.documentElement.dataset.theme===name && location.hash.includes('theme='+name), 'arrow key switches appearance to '+name);
  ok(JSON.stringify(A.goal)===initialCamera,name+' keeps the camera');
  ok(A.iso.part==='foa' && A.iso.step===2 && A.iso.pins.includes('2 polarisation rotators'),name+' keeps the inspected part and its sheet');
}
document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
ok(document.getElementById('looks').hidden && document.activeElement===cube,'Escape closes appearance and returns focus');
A.applyLink(location.hash.replace(/theme=\w+/, 'theme=drawing')); await settle();
ok(document.documentElement.dataset.theme==='lab','legacy drawing links restore Colour');
ok(localStorage.getItem('anatomy-theme') === 'lab', 'the selected theme is remembered');
const beside=A.screenRectOf('foa');
ok(inside(beside,freeRect(),2),'the open piece fits beside the kept sheet '+fmt(beside));
document.getElementById('bSheets').click();await settle();
ok(A.iso.pins.includes('2 polarisation rotators')&&document.getElementById('hud').hidden,'Sheets releases the drawing space and keeps the pin');
return out;
