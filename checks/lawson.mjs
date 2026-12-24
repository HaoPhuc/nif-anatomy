// The two ignition lines on the Lawson chart, calculated again from the formulas of S22.
// Reaction rate: Bosch and Hale 1992, D-T. X-ray losses: 5.34e-37 W m3 keV^-1/2, as in the paper.
import fs from 'node:fs'; import vm from 'node:vm';
const box = { window: {} }; vm.createContext(box);
for (const f of ['ports.js', 'data.js']) vm.runInContext(fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8'), box);
const L = box.window.MACHINE_DOCS.LAWSON; let bad = 0;
const ok = (name, pass, note = '') => { if (!pass) bad++; console.log(`${pass ? 'PASS' : 'FAIL'} ${name}${note ? ' · ' + note : ''}`); };
const rate = (T) => {
  const C = [1.17302e-9, 1.51361e-2, 7.51886e-2, 4.60643e-3, 1.35e-2, -1.0675e-4, 1.366e-5], G = 34.3827, M = 1124656;
  const th = T / (1 - T * (C[1] + T * (C[3] + T * C[5])) / (1 + T * (C[2] + T * (C[4] + T * C[6])))), xi = Math.cbrt(G * G / (4 * th));
  return C[0] * th * Math.sqrt(xi / (M * T ** 3)) * Math.exp(-3 * xi) * 1e-6;
};
const alpha = 3520, loss = 5.34e-37 / 1.602e-16, line = {
  inertial: (T, c) => 2 * c.phi / c.theta * 12 * T * T / (rate(T) * alpha),
  magnetic: (T) => 3 * T * T / (rate(T) * alpha / 4 - loss * Math.sqrt(T))
};
for (const c of L.curves) { const off = Math.max(...c.points.map(([t, n]) => Math.abs(n / line[c.id](t, c) - 1))); ok(`${c.id} line follows its formula`, off < 0.006, `off by ${(off * 100).toFixed(2)}% at most`); }
const own = L.points.filter((p) => p.kind === 'own'); ok('one NIF point', own.length === 1);
ok('the NIF point lies above the inertial line', own[0].n > line.inertial(own[0].t, L.curves[0]), `${own[0].n.toExponential(1)} against ${line.inertial(own[0].t, L.curves[0]).toExponential(1)}`);
ok('triple product agrees with n × time and temperature', Math.abs(own[0].t * L.nTau_m3s / own[0].n - 1) < 0.06, 'rounded values in the paper');
const n = L.nTau_m3s / L.burn_s; ok('density in the note', Math.abs(n / 1.6e31 - 1) < 0.03 && n / 4.1e19 > 3.7e11 && n / 4.1e19 < 4e11, `${n.toExponential(2)} per cubic metre, ${(n / 4.1e19).toExponential(2)} × JET`);
process.exit(bad ? 1 : 0);
