// Geometry test for sphere.js: closed solids, outward faces, true hole sizes, clean meridian cuts, right volume.
import fs from 'node:fs'; import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../sphere.js', import.meta.url), 'utf8'));
const { mesh, solid, dir, inSector } = globalThis.SphereShell;
let fail = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fail++; };
const holes = [];
// Staggered azimuths, so no two holes overlap.
for (const [th, n, off] of [[23.5, 4, 0], [30, 4, 45], [44.5, 8, 0], [50, 8, 22.5]]) for (let k = 0; k < n; k++) for (const s of [th, 180 - th]) holes.push({ dir: dir(s, k * 360 / n + off), half: 5 });
for (let k = 0; k < 12; k++) holes.push({ dir: dir(90, k * 30), half: 3 });
const t0 = performance.now(), m = mesh(holes, { spacing: 5, meridians: [-130, -40] }), ms = performance.now() - t0;
ok(ms < 3000, `mesh of ${m.pts.length} points, ${m.tris.length} faces in ${ms.toFixed(0)} ms`);
function audit(s, name) {
  const P = s.position, key = (i) => [0, 1, 2].map((j) => Math.round(P[3 * i + j] * 1e6)).join(), e = new Map();
  let vol = 0, wrong = 0;
  for (let i = 0; i < s.index.length; i += 3) {
    const t = s.index.slice(i, i + 3), v = t.map((q) => P.slice(3 * q, 3 * q + 3)), k = t.map(key);
    const [a, b, c] = v, u = b.map((x, j) => x - a[j]), w = c.map((x, j) => x - a[j]);
    const n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
    vol += (a[0] * n[0] + a[1] * n[1] + a[2] * n[2]) / 6;
    const vn = s.normal.slice(3 * t[0], 3 * t[0] + 3); if (n[0] * vn[0] + n[1] * vn[1] + n[2] * vn[2] < -1e-9) wrong++;
    for (let q = 0; q < 3; q++) { const f = k[q] + '|' + k[(q + 1) % 3], r = k[(q + 1) % 3] + '|' + k[q]; if ((e.get(r) || 0) > 0) e.set(r, e.get(r) - 1); else e.set(f, (e.get(f) || 0) + 1); }
  }
  ok([...e.values()].every((x) => !x), `${name} is closed (${[...e.values()].filter(Boolean).length} open edges)`);
  ok(!wrong, `${name} normals agree with winding (${wrong} against)`);
  return vol;
}
const whole = audit(solid(m, 5, 5.1), 'whole shell');
const frac = holes.reduce((a, h) => a - (1 - Math.cos(h.half * Math.PI / 180)) / 2, 1), want = 4 / 3 * Math.PI * (5.1 ** 3 - 5 ** 3) * frac;
ok(Math.abs(whole / want - 1) < 0.02, `volume ${whole.toFixed(2)} against ${want.toFixed(2)}`);
const front = (q) => inSector(q, -130, -40);
const f = solid(m, 5, 5.1, front), b = solid(m, 5, 5.1, (q) => !front(q));
const vf = audit(f, 'front sector'), vb = audit(b, 'rest');
ok(Math.abs(vf + vb - whole) < 1e-6, 'front and rest add up to the whole');
// Clean cut: every vertex of the front sector lies in the sector or on its meridians.
let worst = 0; for (let i = 0; i < f.position.length; i += 3) { const [x, y] = f.position.slice(i, i + 2), r = Math.hypot(x, y); if (r < 0.05) continue; const a = (Math.atan2(y, x) * 180 / Math.PI + 130 + 360) % 360; const off = a <= 90 ? 0 : Math.min(a - 90, 360 - a); worst = Math.max(worst, off * Math.PI / 180 * r); }
ok(worst < 0.36, `cut edge strays at most ${worst.toFixed(3)} m from its meridians (only at ports the cut passes through)`);
// Without holes the cut lines all share one great circle: this once made the hull run for ever.
const ball = SphereShell.mesh([], { spacing: 3.2, meridians: [-130, -16] });
ok(ball.tris.length === 2 * ball.pts.length - 4, `a ball without holes closes (${ball.pts.length} points, ${ball.tris.length} faces)`);
process.exit(fail ? 1 : 0);
