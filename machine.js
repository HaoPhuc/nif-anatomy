// National Ignition Facility: four drawings at four scales, z up. facility and chamber in metres, target in
// millimetres, path without scale. Source ids refer to data.js. Values without an id are drawing choices.
// Mesh modes: 'front' leaves in Cutaway; 'lid' leaves in Cutaway, Explode and Inspect; 'detail' shows only in the piece
// being inspected.
(function (root) {
  const D = {
    chamber: { rIn: 5, rOut: 5.1, rShield: 5.5, cut: [-130, -16] }, // S1, S6, S6
    port: { beam: 0.55, tube: 0.03, beamEnd: 5.75, diagEnd: 5.65 },
    lens: 7.7, beam: 0.37, // S2, S13
    // Rest radius of each optic, thickness (S13 where published) and radius after Take apart, in metres from the centre.
    optics: [
      ['4 disposable shields', 'glass', 7.15, 0.003, 7.24], ['4 main debris shields', 'glass', 7.25, 0.010, 7.46],
      ['4 focus lenses', 'lens', 7.70, 0.045, 7.82], ['4 tripler crystals', 'crystal2', 7.80, 0.009, 8.10],
      ['4 phase plates', 'glass', 7.86, 0.010, 8.34], ['4 doubler crystals', 'crystal', 7.92, 0.011, 8.58],
      ['2 polarisation rotators', 'crystal2', 7.98, 0.010, 8.82], ['4 vacuum windows', 'glass', 8.05, 0.043, 9.08]
    ],
    housing: { from: 7.07, len: 1.05, w: 0.5, wall: 0.012, to: 9.38 },
    target: { r: 3.2, h: 11.24, wall: 0.03, leh: 1.55, cut: [-130, -16] }, // S14, S14, S17, S14
    capsule: { gas: 0.9855, ice: 1.05, inner: 1.0577, doped: 1.0728, outer: 1.1354 }, // derived from S14, S15
    bay: { rIn: 15, rOut: 17, h: 30, length: 122 } // S8, S9, S8, S9
  };
  function build(THREE, paint) {
    const { QUADS, DIRECT, DIAG } = root.NIF_PORTS, Shell = root.SphereShell;
    const V = (x, y, z) => new THREE.Vector3(x, y, z), DEG = Math.PI / 180, Z = V(0, 0, 1);
    const seq = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
    const shift = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
    const dirOf = (t, f) => V(...Shell.dir(t, f));
    const rootGroup = new THREE.Group(), pieces = [];

    // ---------- Geometry helpers. Closed solids keep their faces outward, so a back face on screen is a cut. ----------
    function merge(list) {
      const pos = [], nor = [], idx = [];
      for (const g of list) {
        const p = g.attributes.position, n = g.attributes.normal, base = pos.length / 3;
        for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(n.getX(i), n.getY(i), n.getZ(i)); }
        if (g.index) for (let i = 0; i < g.index.count; i++) idx.push(base + g.index.getX(i));
        else for (let i = 0; i < p.count; i++) idx.push(base + i);
      }
      const out = new THREE.BufferGeometry();
      out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
      out.setIndex(idx);
      return out;
    }
    const box = (x, y, z, X = 0, Y = 0, Z0 = 0) => new THREE.BoxGeometry(x, y, z).translate(X, Y, Z0);
    const cyl = (r1, r2, len, z = 0, seg = 32) => new THREE.CylinderGeometry(r2, r1, len, seg).rotateX(Math.PI / 2).translate(0, 0, z + len / 2); // r1 at z, r2 at z + len
    function ring(rIn, rOut, depth, z = 0, seg = 32) {
      const s = new THREE.Shape(); s.absarc(0, 0, rOut, 0, Math.PI * 2, false);
      const h = new THREE.Path(); h.absarc(0, 0, rIn, 0, Math.PI * 2, true); s.holes.push(h);
      return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: seg }).translate(0, 0, z);
    }
    // A plate w × h with rectangular openings [x, y, w, h].
    function plate(w, h, depth, holes = [], z = 0) {
      const rect = (P, x, y, a, b, ccw) => { const q = [[-a, -b], [a, -b], [a, b], [-a, b]]; if (!ccw) q.reverse(); q.forEach(([i, j], k) => (k ? P.lineTo(x + i, y + j) : P.moveTo(x + i, y + j))); P.closePath(); return P; };
      const s = rect(new THREE.Shape(), 0, 0, w / 2, h / 2, true);
      for (const [x, y, a, b] of holes) s.holes.push(rect(new THREE.Path(), x, y, a / 2, b / 2, false));
      return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false }).translate(0, 0, z);
    }
    // A solid of revolution over part of a turn, from a counterclockwise [r, z] polygon.
    function arc(profile, start = 0, length = 360, steps = Math.max(2, Math.ceil(length / 5))) {
      const p = profile.map(([x, z]) => new THREE.Vector2(x, z)), n = p.length, pos = [], nor = [], ix = [];
      const put = (v, a, nr, nz, na = 0) => { const c = Math.cos(a * DEG), s = Math.sin(a * DEG); pos.push(v.x * c, v.x * s, v.y); nor.push(nr * c - na * s, nr * s + na * c, nz); };
      for (let j = 0; j < n; j++) {
        const q = p[(j + 1) % n], l = q.distanceTo(p[j]); if (l < 1e-12) continue;
        const nr = (q.y - p[j].y) / l, nz = -(q.x - p[j].x) / l, base = pos.length / 3;
        for (let k = 0; k <= steps; k++) {
          const t = start + length * k / steps, b = base + 2 * k;
          put(p[j], t, nr, nz); put(q, t, nr, nz);
          if (k < steps) { if (p[j].x > 1e-9) ix.push(b, b + 2, b + 1); if (q.x > 1e-9) ix.push(b + 1, b + 2, b + 3); }
        }
      }
      if (length < 360) for (const end of [0, 1]) {
        const base = pos.length / 3; p.forEach((v) => put(v, start + length * end, 0, 0, end ? 1 : -1));
        for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(p, [])) ix.push(base + a, base + (end ? c : b), base + (end ? b : c));
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
      g.setIndex(ix); return g;
    }
    const fromShell = (s) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(s.position, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(s.normal, 3));
      g.setIndex(s.index); return g;
    };
    // A straight-sided bar with a square section: half width a at p, b at q.
    function beamBar(p, q, a, b, u, w) {
      const at = (c, k, i) => c.clone().addScaledVector(u, [1, 1, -1, -1][i] * k).addScaledVector(w, [-1, 1, 1, -1][i] * k);
      const P = seq(4, (i) => at(p, a, i)), Q = seq(4, (i) => at(q, b, i)), pos = [], ix = [];
      const quad = (...c) => { const o = pos.length / 3; c.forEach((v) => pos.push(v.x, v.y, v.z)); ix.push(o, o + 1, o + 2, o, o + 2, o + 3); };
      for (let i = 0; i < 4; i++) quad(P[i], P[(i + 1) % 4], Q[(i + 1) % 4], Q[i]);
      quad(P[3], P[2], P[1], P[0]); quad(...Q);
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
    }

    // ---------- Pieces ----------
    // A frame whose +z points along (theta, phi), +x along growing theta and +y along growing phi.
    function frame(theta, phi, origin = V(0, 0, 0)) {
      const z = dirOf(theta, phi), y = V(-Math.sin(phi * DEG), Math.cos(phi * DEG), 0), g = new THREE.Group();
      g.applyMatrix4(new THREE.Matrix4().makeBasis(y.clone().cross(z), y, z).setPosition(origin)); rootGroup.add(g); return g;
    }
    // `apart` and `detach` are given in page axes and stored in the frame of the parent.
    function piece(part, label, parent, o = {}) {
      const g = new THREE.Group(), inv = parent.quaternion.clone().invert();
      const local = (v) => (v || V(0, 0, 0)).clone().applyQuaternion(inv);
      Object.assign(g.userData, { part, label, apart: local(o.apart), detach: local(o.detach), front: !!o.front });
      parent.add(g); pieces.push(g); return g;
    }
    const tag = (pc, m, sub, o) => { m.userData.sub = sub; m.userData.ex = (o.ex || V(0, 0, 0)).clone(); if (o.mode) m.userData.mode = o.mode; pc.add(m); return m; };
    const add = (pc, geometry, tone, sub, o = {}) => tag(pc, paint(geometry, tone, { part: pc.userData.part }), sub, o);
    const addInst = (pc, geometry, tone, matrices, sub, o = {}) => matrices.length && tag(pc, paint.instanced(geometry, tone, matrices, { part: pc.userData.part }), sub, o);
    const still = () => { const g = new THREE.Group(); rootGroup.add(g); return g; };
    const [cut0, cut1] = D.chamber.cut;
    // Whatever sits on the removed sector leaves with it. Hardware near the pole stays.
    const inCut = (theta, phi) => theta > 10 && theta < 170 && Shell.inSector(Shell.dir(theta, phi), cut0, cut1);

    // ================================================= Chamber =================================================
    {
      const C = D.chamber, P = D.port, side = (t) => (t < 89 ? 1 : t > 91 ? -1 : 0);
      const lift = (t, along, up) => dirOf(t.theta, t.phi).multiplyScalar(along).add(V(0, 0, side(t.theta) * up));
      const extra = [[90, 15, 533.4], [90, 239, 533.4], [90, 147, 533.4], [90, 60, 533.4], [90, 330, 533.4]]; // directions S5, sizes assumed
      const half = (r) => Math.asin((r + P.tube) / C.rIn) / DEG;
      const holes = [
        ...QUADS.map(([, , t, f]) => ({ dir: Shell.dir(t, f), half: half(P.beam) })), ...DIRECT.map(([, t, f]) => ({ dir: Shell.dir(t, f), half: half(P.beam) })),
        ...[...DIAG, ...extra].map(([t, f, mm]) => ({ dir: Shell.dir(t, f), half: half(mm / 2000) }))
      ];
      const m = Shell.mesh(holes, { spacing: 4.6, ringPoints: 26, meridians: [cut0, cut1], equator: true });
      const front = (q) => Shell.inSector(q, cut0, cut1);
      const layers = [['shell', 'Aluminium shell', C.rIn, C.rOut, 'alu', 3.6], ['shield', 'Borated concrete', C.rOut + 0.002, C.rShield, 'concrete', 6.4]];
      for (const [id, sub, r0, r1, tone, up] of layers) for (const s of [1, -1]) {
        const pc = piece(id, s > 0 ? 'Upper half' : 'Lower half', still(), { apart: V(0, 0, s * up) });
        add(pc, fromShell(Shell.solid(m, r0, r1, (q) => q[2] * s > 0 && !front(q))), tone, sub, { mode: 'back' });
        add(pc, fromShell(Shell.solid(m, r0, r1, (q) => q[2] * s > 0 && front(q))), tone, sub, { mode: 'front' });
      }
      // Louvred panels on rings of latitude, left out wherever a port would be covered.
      const slats = merge([box(0.5, 0.02, 0.05, 0, -0.24), box(0.5, 0.02, 0.05, 0, 0.24), ...seq(6, (i) => new THREE.BoxGeometry(0.075, 0.46, 0.012).rotateY(0.6).translate((i - 2.5) * 0.082, 0, 0))]);
      const spots = [];
      for (let t = 9; t <= 171; t += 6.35) { const n = Math.max(4, Math.floor(360 * Math.sin(t * DEG) / 6.5)); for (let k = 0; k < n; k++) spots.push([t, (k + 0.5) * 360 / n]); }
      const clear = (q) => holes.every((h) => Math.acos(Math.min(1, h.dir[0] * q[0] + h.dir[1] * q[1] + h.dir[2] * q[2])) / DEG > h.half + 3.4);
      const kept = spots.filter(([t, f]) => clear(Shell.dir(t, f)));
      const place = ([t, f]) => { const z = dirOf(t, f), y = V(-Math.sin(f * DEG), Math.cos(f * DEG), 0); return new THREE.Matrix4().makeBasis(y.clone().cross(z), y, z).setPosition(z.multiplyScalar(4.915)); };
      for (const s of [1, -1]) {
        const pc = piece('firstWall', s > 0 ? 'Upper half' : 'Lower half', still(), { apart: V(0, 0, s * 1.2) });
        for (const fr of [false, true]) addInst(pc, slats, 'dark', kept.filter(([t, f]) => (s > 0 ? t < 90 : t >= 90) && front(Shell.dir(t, f)) === fr).map(place), 'Louvred panels', { mode: fr ? 'front' : 'back' });
      }
      const top = (r) => -Math.sqrt(C.rShield ** 2 - r * r) - 0.004;
      add(piece('pedestal', 'Below the chamber', still(), { apart: V(0, 0, -8.6) }), arc([[1.1, -8.85], [1.45, -8.85], [1.45, top(1.45)], [1.1, top(1.1)]]), 'concrete', 'Concrete pedestal');

      // Beam ports: tube and flange share one geometry in the frame of each port.
      const tube = (r, end, lip) => merge([ring(r, r + P.tube, end - C.rIn - 0.02, C.rIn + 0.02, 24), ring(r, r + lip, 0.05, end - 0.05, 24)]);
      const beamTube = tube(P.beam, P.beamEnd, 0.17), cover = cyl(P.beam + 0.17, P.beam + 0.17, 0.05, P.beamEnd, 32);
      const all = [...QUADS.map(([n, , t, f]) => [n, t, f]), ...DIRECT].sort((x, y) => x[0] - y[0]);
      for (const [n, theta, phi] of all) {
        const pc = piece('beamPorts', 'Port ' + n, frame(theta, phi), { apart: lift({ theta, phi }, 1.2, 6.4), front: inCut(theta, phi) });
        add(pc, beamTube, 'steel2', 'Port tube');
        if (n > 24 && n < 49) add(pc, cover, 'steel', 'Port cover');
      }

      // Final optics. Local x follows theta and y follows phi, so the four beams of a quad fall on a 2 × 2 grid.
      const H = D.housing, HB = D.beam / 2, open = 0.43;
      for (const [, q, theta, phi, beams] of QUADS) {
        const g = frame(theta, phi), inv = g.quaternion.clone().invert(), axis = V(0, 0, 1);
        const local = beams.map(([t, f]) => dirOf(t, f).applyQuaternion(inv));
        const at = (v, r) => { const x = V(1, 0, 0), y = v.clone().cross(x).normalize(), x2 = y.clone().cross(v); return new THREE.Matrix4().makeBasis(x2, y, v).setPosition(v.clone().multiplyScalar(r)); };
        const pc = piece('foa', q, g, { apart: lift({ theta, phi }, 2.8, 6.4), front: inCut(theta, phi) });
        const mid = local.map((v) => [v.x * 7.02, v.y * 7.02, open, open]);
        add(pc, merge([ring(P.beam + 0.01, 0.74, 0.05, P.beamEnd + 0.002, 24),
          plate(1.10, 1.02, 1.19, [[0, 0, 1.02, 0.94]], P.beamEnd + 0.05), plate(1.16, 1.08, 0.05, mid, 6.99)]), 'steel2', 'Mounting frame');
        const shellBox = merge([plate(H.w, H.w, H.len, [[0, 0, H.w - 2 * H.wall, H.w - 2 * H.wall]]), ...[0.0, 0.5, H.len - 0.03].map((z) => plate(H.w + 0.008, H.w + 0.008, 0.03, [[0, 0, H.w - 0.02, H.w - 0.02]], z))]);
        addInst(pc, shellBox, 'steel', local.map((v) => at(v, H.from)), '4 module housings', { ex: axis.clone().multiplyScalar(H.to - H.from) });
        for (const [sub, tone, r, t, to] of D.optics) {
          let body;
          if (tone === 'lens') { // wedge: thick on one side
            body = box(0.42, 0.42, t).toNonIndexed(); const p = body.attributes.position;
            for (let i = 0; i < p.count; i++) if (p.getZ(i) > 0 && p.getX(i) < 0) p.setZ(i, t / 2 - 0.018);
            body.computeVertexNormals();
          } else body = box(0.42, 0.42, t);
          const list = sub.startsWith('2') ? [...local].sort((x, y) => (y.x - x.x) * (theta < 90 ? 1 : -1)).slice(0, 2) : local;
          addInst(pc, body, tone, list.map((v) => at(v, r)), sub, { ex: axis.clone().multiplyScalar(to - r), mode: 'detail' });
        }
        const bp = piece('beams', q, g, {});
        add(bp, merge(local.map((v) => {
          const y = v.clone().cross(V(1, 0, 0)).normalize(), x = y.clone().cross(v);
          return beamBar(v.clone().multiplyScalar(0.004), v.clone().multiplyScalar(D.lens), HB * 0.004 / D.lens, HB, x, y);
        })), 'uv', 'Beam');
      }

      // Diagnostic ports. One geometry per published size.
      const bySize = new Map(), sized = (mm) => { if (!bySize.has(mm)) { const r = mm / 2000; bySize.set(mm, [tube(r, P.diagEnd, 0.06), cyl(r + 0.06, r + 0.06, 0.04, P.diagEnd, 24)]); } return bySize.get(mm); };
      const inst = [['Dante 1 · 143-274', 143.25, 274, 533.4], ['Dante 2 · 064-350', 64, 350, 533.4], ['SXI upper · 018-123', 18, 123.75, 254], ['SXI lower · 161-326', 161, 326.25, 254],
        ['GRH · 064-020', 64, 20, 533.4], ['MRS · 077-324', 77.5, 324.38, 533.4], ['ARIANE · 090-089', 90, 89, 533.4], ['DIXI · 090-100', 90, 100, 533.4]];
      const arms = [['Polar DIM · 000-000', 0, 0, 1.0, 2], ['DIM · 090-078', 90, 78.75, 1.0, 2], ['DIM · 090-315', 90, 315, 1.2, 2], ['TANDM · 090-124', 90, 123.75, 1.4, 1], ['TANDM · 090-348', 90, 348.75, 1.3, 1]];
      const busy = new Set([...inst, ...arms].map(([, t, f]) => t + '/' + f)), short = (x) => (x === 120.5 ? '121' : String(Math.floor(x))); // the port table prints 121-83
      for (const [theta, phi, mm] of DIAG) {
        const [tb, cv] = sized(mm), pc = piece('diagPorts', `P ${short(theta)}-${short(phi)}`, frame(theta, phi), { apart: lift({ theta, phi }, 1.6, 6.4), front: inCut(theta, phi) });
        add(pc, tb, 'steel2', 'Port tube'); if (!busy.has(theta + '/' + phi)) add(pc, cv, 'steel', 'Port cover');
      }
      for (const [label, theta, phi, mm] of inst) {
        const r = mm / 2000, z = label.startsWith('MRS') ? P.beamEnd + 0.052 : P.diagEnd + 0.002;
        add(piece('instruments', label, frame(theta, phi), { apart: lift({ theta, phi }, 3.4, 6.4), front: inCut(theta, phi) }), merge([cyl(r, r, 0.86, z), cyl(r * 0.62, r * 0.62, 0.24, z + 0.86), ring(r, r + 0.06, 0.04, z, 32)]), 'accent', 'Instrument housing');
      }
      for (const [label, theta, phi, tip, stages] of arms) {
        const pc = piece('dims', label, frame(theta, phi), { apart: lift({ theta, phi }, 5, theta ? 0 : 6.4), front: inCut(theta, phi) });
        add(pc, merge([cyl(0.32, 0.32, 2.4, P.diagEnd + 0.002), ...[0, 1.16, 2.32].map((z) => ring(0.31, 0.38, 0.08, P.diagEnd + 0.002 + z))]), 'steel', 'Housing');
        add(pc, stages === 2 ? merge([cyl(0.15, 0.15, 3.4 - tip, tip + 0.9), cyl(0.2, 0.2, P.diagEnd - 4.3, 4.3)]) : cyl(0.15, 0.15, P.diagEnd - tip - 0.9, tip + 0.9), 'steel2', 'Extension tube');
        add(pc, merge([cyl(0.035, 0.13, 0.7, tip), cyl(0.13, 0.13, 0.198, tip + 0.7)]), 'accent', 'Instrument');
      }
      // Target positioners: the cryogenic one holds the target, the other is drawn back to the wall.
      for (const [label, phi, reach] of [['CryoTARPOS · 090-015', 15, 0.009], ['TARPOS · 090-239', 239, 3.6]]) {
        const pc = piece('tarpos', label, frame(90, phi), { apart: lift({ theta: 90, phi }, 5, 0), front: inCut(90, phi) });
        add(pc, merge([cyl(0.0012, 0.006, 0.05, reach, 20), cyl(0.006, 0.05, 0.85, reach + 0.05, 24)]), 'copper', 'Target holder');
        add(pc, cyl(0.05, 0.17, 5.8 - reach - 0.9, reach + 0.9), 'steel2', 'Boom');
        add(pc, merge([ring(0.267, 0.297, 0.68, 5.02), cyl(0.42, 0.42, 3, 5.7), ...[0, 1.46, 2.92].map((z) => ring(0.41, 0.49, 0.08, 5.7 + z))]), 'steel', 'Outer housing');
      }
      {
        const tas = piece('alignment', 'TAS · 090-147', frame(90, 147), { apart: lift({ theta: 90, phi: 147 }, 5, 0) });
        add(tas, merge([cyl(0.09, 0.09, 4, 1.9), ring(0.267, 0.297, 0.68, 5.02), cyl(0.36, 0.36, 1.5, 5.7)]), 'steel2', 'Sensor arm');
        const bars = [];
        for (const y of [-0.22, 0.22]) bars.push(box(0.5, 0.06, 0.06, 0, y, 1.33), box(0.06, 0.06, 0.52, -0.22, y, 1.62), box(0.06, 0.06, 0.52, 0.22, y, 1.62));
        add(tas, merge([...bars, box(0.5, 0.5, 0.06, 0, 0, 1.88)]), 'accent', 'Sensor head');
        for (const phi of [60, 330]) add(piece('alignment', `CCRS · 090-${String(phi).padStart(3, '0')}`, frame(90, phi), { apart: lift({ theta: 90, phi }, 4, 0), front: inCut(90, phi) }), merge([ring(0.267, 0.297, 0.68, 5.02), cyl(0.24, 0.24, 1.1, 5.7), cyl(0.3, 0.3, 0.3, 6.8), ring(0.26, 0.33, 0.05, 5.68)]), 'accent', 'Telescope');
      }
      add(piece('target', 'Chamber centre', still()), cyl(D.target.r / 1000, D.target.r / 1000, D.target.h / 1000, -D.target.h / 2000, 48), 'gold', 'Hohlraum outline');
    }

    // ================================================= Target (mm) =================================================
    {
      const T = D.target, hh = T.h / 2, [t0, t1] = T.cut, span = (t1 - t0 + 360) % 360;
      const right = V(-Math.sin(-68 * DEG), Math.cos(-68 * DEG), 0);
      const split = (pc, prof, tone, sub, o = {}) => { add(pc, arc(prof, t1, 360 - span), tone, sub, { ...o, mode: 'back' }); add(pc, arc(prof, t0, span), tone, sub, { ...o, mode: 'front' }); };
      const flip = (prof) => prof.map(([r, z]) => [r, -z]).reverse();
      const can = (rIn, rOut, zTop, cap, hole) => [[rIn, 0.003], [rOut, 0.003], [rOut, zTop], [hole, zTop], [hole, zTop - cap], [rIn, zTop - cap]];
      const ho = piece('hohlraum', 'Around the capsule', still());
      for (const s of [1, -1]) { const p = can(T.r - T.wall, T.r, hh, T.wall, T.leh); split(ho, s > 0 ? p : flip(p), 'gold', s > 0 ? 'Upper half' : 'Lower half', { ex: V(0, 0, s * 3.4) }); }

      for (const s of [1, -1]) {
        const pc = piece('leh', s > 0 ? 'Upper end' : 'Lower end', still(), { apart: V(0, 0, s * 4.6) });
        const flat = (r0, r1, z0, t) => { const p = [[r0, z0], [r1, z0], [r1, z0 + t], [r0, z0 + t]]; return s > 0 ? p : flip(p); };
        split(pc, flat(T.leh, 2.2, hh + 0.002, 0.03), 'gold', 'Gold washer', { ex: V(0, 0, s * 0.7) });
        split(pc, flat(T.leh + 0.05, 2.1, hh + 0.034, 0.12), 'alu', 'Pressure window', { ex: V(0, 0, s * 1.6) });
        split(pc, flat(0, 2.1, hh + 0.156, 0.01), 'film', 'Pressure window', { ex: V(0, 0, s * 1.6) });
        split(pc, flat(1.95, 2.25, hh + 0.72, 0.12), 'alu', 'Storm window', { ex: V(0, 0, s * 2.4) });
        split(pc, flat(0, 2.25, hh + 0.842, 0.01), 'film', 'Storm window', { ex: V(0, 0, s * 2.4) });
      }
      const tmp = piece('tmp', 'Around the hohlraum', still(), { apart: right.clone().multiplyScalar(-10.5) });
      for (const s of [1, -1]) {
        const sub = s > 0 ? 'Upper can' : 'Lower can', ex = V(0, 0, s * 3.6), o = { ex }, p = can(3.65, 3.8, 5.8, 0.15, 3.24), f = [[3.8, 4.4], [4.5, 4.4], [4.5, 4.75], [3.8, 4.75]];
        split(tmp, s > 0 ? p : flip(p), 'alu', sub, o); split(tmp, s > 0 ? f : flip(f), 'alu', sub, o);
      }
      for (const z of [-1.3, 0.95]) split(tmp, [[3.82, z], [4.0, z], [4.0, z + 0.35], [3.82, z + 0.35]], 'steel2', 'Diagnostic band');
      const post = [[3.82, -0.95], [4.0, -0.95], [4.0, 0.95], [3.82, 0.95]];
      // Three posts leave three openings of 40°, at -10°, 110° and 230°.
      for (const [from, len] of [[30, 80], [150, 80], [344, 6]]) add(tmp, arc(post, from, len), 'steel2', 'Diagnostic band', { mode: 'back' });
      add(tmp, arc(post, 270, 74), 'steel2', 'Diagnostic band', { mode: 'front' });
      // Silicon arms towards the cryogenic positioner, phi = 15° (S10).
      const fork = new THREE.Shape(), g0 = 32 * DEG;
      fork.absarc(0, 0, 5.4, g0, Math.PI * 2 - g0, false); // opens away from the positioner
      fork.absarc(0, 0, 4.52, Math.PI * 2 - g0, g0, true); fork.closePath();
      for (const s of [1, -1]) {
        const geo = merge([new THREE.ExtrudeGeometry(fork, { depth: 0.5, bevelEnabled: false, curveSegments: 40 }).rotateZ(Math.PI).translate(0, 0, -0.25), box(8.7, 2.2, 0.5, 9.7, 0, 0)]).rotateZ(15 * DEG).translate(0, 0, s * 4.575);
        add(piece('arms', s > 0 ? 'Upper arm' : 'Lower arm', still(), { apart: right.clone().multiplyScalar(-10.5).add(V(0, 0, s * 3.4)) }), geo, 'silicon', 'Silicon arm');
      }
      // Beams: published directions, aimed at the middle of each hole (assumed), stopped by the wall.
      for (const s of [1, -1]) {
        const pc = piece('targetBeams', s > 0 ? 'From above' : 'From below', still()), hole = V(0, 0, s * hh), sets = { 'Outer cone beams': [], 'Inner cone beams': [] };
        for (const [, q, theta, , beams] of QUADS) {
          if ((theta < 90) !== (s > 0)) continue;
          const cone = Math.min(theta, 180 - theta) < 40 ? 'Inner cone beams' : 'Outer cone beams';
          for (const [t, f] of beams) {
            const v = dirOf(t, f), y = v.clone().cross(Z).normalize(), x = y.clone().cross(v), len = (T.r - T.wall - 0.08) / Math.sin(t * DEG);
            sets[cone].push(beamBar(hole.clone().addScaledVector(v, -len), hole.clone().addScaledVector(v, 5.2), 0.11, 0.17, x, y));
          }
        }
        for (const [sub, list] of Object.entries(sets)) add(pc, merge(list), 'uv', sub);
      }
      // Capsule: concentric shells from one mesh, so the cut faces line up.
      const c = D.capsule, ball = Shell.mesh([], { spacing: 3.2, meridians: [t0, t1] }), inFront = (q) => Shell.inSector(q, t0, t1);
      const cap = piece('capsule', 'Centre of the hohlraum', still(), { apart: right.clone().multiplyScalar(7.4) });
      [['Fuel ice', 'ice', c.gas, c.ice, 2.7], ['Inner diamond', 'diamond', c.ice, c.inner, 5.4], ['Tungsten-doped diamond', 'dopedDiamond', c.inner, c.doped, 8.1], ['Outer diamond', 'diamond', c.doped, c.outer, 10.8]].forEach(([sub, tone, r0, r1, off]) => {
        const ex = right.clone().multiplyScalar(off);
        add(cap, fromShell(Shell.solid(ball, r0, r1, (q) => !inFront(q))), tone, sub, { ex, mode: 'back' });
        add(cap, fromShell(Shell.solid(ball, r0, r1, inFront)), tone, sub, { ex, mode: 'lid' });
      });
      add(cap, new THREE.SphereGeometry(c.gas - 0.002, 64, 40).rotateX(Math.PI / 2), 'vapour', 'Fuel vapour');
      const ft = new THREE.CylinderGeometry(0.01, 0.01, 2.12, 12).rotateZ(-Math.PI / 2).translate(1.05 + 1.06, 0, 0).rotateZ(75 * DEG);
      add(piece('fillTube', 'From the side', still(), { apart: right.clone().multiplyScalar(7.4) }), ft, 'glass', 'Tube');
      // Tent: tangent cone from the wall to the capsule, then over its pole.
      const wall = [T.r - T.wall - 0.002, 0.3], R = c.outer + 0.006, dist = Math.hypot(...wall), beta = Math.atan2(wall[1], wall[0]) + Math.acos(R / dist);
      const inner = [wall, ...seq(25, (i) => { const b = beta + (Math.PI / 2 - beta) * i / 24; return [i === 24 ? 0 : R * Math.cos(b), R * Math.sin(b)]; })];
      const thick = inner.map(([r, z], i) => { const b = i ? beta + (Math.PI / 2 - beta) * (i - 1) / 24 : beta; return [i === inner.length - 1 ? 0 : r + (i ? 0.008 * Math.cos(b) : 0), z + 0.008 * Math.sin(b)]; });
      const film = [...inner.slice().reverse(), ...thick].reverse();
      for (const s of [1, -1]) {
        const pc = piece('tent', s > 0 ? 'Upper film' : 'Lower film', still(), { apart: right.clone().multiplyScalar(7.4).add(V(0, 0, s * 1.7)) });
        const p = film.map(([r, z]) => [r, z]), area = p.reduce((q, [r, z], i) => { const [r2, z2] = p[(i + 1) % p.length]; return q + r * z2 - r2 * z; }, 0);
        const ccw = area > 0 ? p : p.reverse();
        split(pc, s > 0 ? ccw : flip(ccw), 'film', 'Film');
      }
    }

    // ================================================= Beam path (no scale) =================================================
    {
      const at = (x, z) => { const g = new THREE.Group(); g.position.set(x, 0, z); rootGroup.add(g); return g; }, up = 4, w = 0.45;
      const lieX = (g) => g.rotateY(Math.PI / 2); // local z to page x
      const cabinet = merge([box(1.7, 1.4, 1.5), box(1.8, 1.5, 0.08, 0, 0, 0.79), box(1.8, 1.5, 0.08, 0, 0, -0.79), box(1.2, 0.06, 0.5, 0, -0.73, 0.2)]);
      [['Master oscillator', 1.9], ['Regenerative amplifier', 4.4], ['Four-pass amplifier', 6.9]].forEach(([label, x]) => add(piece('injection', label, at(x, -0.4)), cabinet, 'steel2', 'Cabinet'));
      function filter(id, label, x0, x1, z) {
        const pc = piece(id, label, at((x0 + x1) / 2, z)), L = (x1 - x0) / 2;
        const cone = (s) => ring(0.98, 1, 0.001); void cone;
        const prof = [[0.86, -L], [0.9, -L], [0.3, -0.02], [0.3, 0.02], [0.9, L], [0.86, L], [0.26, 0.02], [0.26, -0.02]];
        add(pc, lieX(arc(prof)), 'film', 'Vacuum tube');
        add(pc, lieX(merge([ring(0.8, 1.0, 0.1, -L - 0.05), ring(0.8, 1.0, 0.1, L - 0.05), ring(0.6, 0.72, 0.07, -L / 2 - 0.035), ring(0.6, 0.72, 0.07, L / 2 - 0.035)])), 'steel2', 'Vacuum tube');
        add(pc, lieX(merge([cyl(0.8, 0.8, 0.1, -L - 0.2), cyl(0.8, 0.8, 0.1, L + 0.1)])), 'lens', 'Lenses');
        add(pc, lieX(ring(0.07, 0.27, 0.06, -0.03)), 'dark', 'Pinhole plate');
      }
      filter('csf', 'Between switch and main amplifier', -10.4, -5.2, 0); filter('tsf', 'After the power amplifier', 3.4, 10.4, up);
      function amplifier(id, label, x, z, slots, filled) {
        const pc = piece(id, label, at(x, z)), pitch = 0.52, L = slots * pitch;
        const slab = new THREE.BoxGeometry(0.1, 1.97, 1.12).rotateZ(57 * DEG), xs = seq(slots, (i) => (i - (slots - 1) / 2) * pitch);
        addInst(pc, slab, 'slab', xs.slice(0, filled).map((q) => shift(q, 0, 0)), 'Glass slabs');
        const lamp = new THREE.CylinderGeometry(0.05, 0.05, 1.8, 12).rotateX(Math.PI / 2);
        addInst(pc, lamp, 'lamp', [-1, 1].flatMap((s) => seq(slots * 3, (i) => shift((i - (slots * 3 - 1) / 2) * pitch / 3, s * 1.02, 0))), 'Flashlamps');
        const X = L / 2 + 0.63;
        const bars = [-1, 1].flatMap((s) => [box(2 * X, 0.08, 0.08, 0, s * 1.2, 1.0), box(2 * X, 0.08, 0.08, 0, s * 1.2, -1.0), box(0.08, 2.4, 0.08, s * X, 0, 1.0), box(0.08, 2.4, 0.08, s * X, 0, -1.0), box(0.08, 0.08, 2.08, X, s * 1.2, 0), box(0.08, 0.08, 2.08, -X, s * 1.2, 0)]);
        add(pc, merge([...bars, box(2 * X, 2.4, 0.05, 0, 0, -1.06)]), 'steel2', 'Amplifier frame');
      }
      amplifier('mainAmp', 'Cavity, 11 slabs', -14.6, 0, 11, 11); amplifier('powerAmp', 'After the switch, 5 slabs', 0.62, up, 7, 5);
      const sw = piece('pockels', 'Between filter and polariser', at(-3.9, 0));
      add(sw, lieX(plate(1.7, 1.7, 0.4, [[0, 0, 1.06, 1.06]], -0.2)), 'steel', 'Pockels cell'); add(sw, box(0.06, 1.06, 1.06), 'crystal', 'Pockels cell');
      add(sw, box(0.08, 1.15, 1.75).rotateY(45 * DEG).translate(1.5, 0, 0), 'crystal2', 'Polariser');
      const mirror = (n, x, z, deg) => add(piece('mirrors', n, at(x, z)), merge([box(0.14, 1.3, 1.3), box(0.12, 0.9, 0.9, -0.13)]).rotateY(-deg * DEG), 'mirror', 'Mirror');
      // Plate normals bisect the incoming and outgoing beam; the back plate marks the rear.
      mirror('LM1 · bendable mirror', -19.1, 0, 0); mirror('LM2', -0.7, 0, 180); mirror('LM3', -2.4, up, -45);
      mirror('LM4', 12.6, up, 135); mirror('LM5', 12.6, 8.2, -45); mirror('LM7', 18.6, 8.2, -135); mirror('LM8', 18.6, -4.6, 135);
      const li = piece('pathLight', 'Oscillator to target', at(0, 0)), Yv = V(0, 1, 0);
      const bar = (x0, z0, x1, z1, a = w, b = a) => { const p = V(x0, 0, z0), q = V(x1, 0, z1), v = q.clone().sub(p).normalize(); return beamBar(p, q, a, b, Yv, v.clone().cross(Yv)); };
      add(li, merge([bar(1.9, -0.4, 6.9, -0.4, 0.05), bar(6.9, 0.35, 6.9, up, 0.09),
        bar(-19.03, 0, -10.6, 0), bar(-10.6, 0, -7.8, 0, w, 0.03), bar(-7.8, 0, -5.0, 0, 0.03, w), bar(-5.0, 0, -0.77, 0), bar(-2.4, 0, -2.4, up),
        bar(-2.4, up, 3.2, up), bar(3.2, up, 6.9, up, w, 0.03), bar(6.9, up, 10.6, up, 0.03, w), bar(10.6, up, 12.6, up), bar(12.6, up, 12.6, 8.2), bar(12.6, 8.2, 18.6, 8.2), bar(18.6, 8.2, 18.6, -4.6), bar(18.6, -4.6, 16.0, -4.6)]), 'ir', 'Infrared beam');
      add(li, bar(16.0, -4.6, 12.2, -4.6, w, 0.03), 'uv', 'Ultraviolet beam');
      const end = piece('pathEnd', 'Target chamber', at(12.2, -4.6));
      add(end, lieX(merge([plate(1.5, 1.5, 0.9, [[0, 0, 1.0, 1.0]], 3.4), ring(0.6, 0.8, 0.08, 3.3)])), 'steel', 'Final optics');
      const holeAt = [{ dir: [1, 0, 0], half: 15 }], dome = Shell.mesh(holeAt, { spacing: 6, meridians: [0, 180] });
      add(end, fromShell(Shell.solid(dome, 2.35, 2.5, (q) => q[1] > 0)), 'alu', 'Chamber symbol');
      add(end, lieX(ring(0.6, 0.66, 0.95, 2.36)), 'steel2', 'Chamber symbol');
    }

    // ================================================= Facility (m) =================================================
    {
      // phi = 0 faces switchyard 1, 90 the control room (S5): the bays lie on the +y side, either side of the core.
      const site = new THREE.Group(); site.position.set(0, -58, 0); rootGroup.add(site);
      const B = D.bay, y0 = 24;
      add(piece('targetBay', 'Round the chamber', site), merge([arc([[B.rIn, -B.h / 2], [B.rOut, -B.h / 2], [B.rOut, B.h / 2], [B.rIn, B.h / 2]], -8, 236), arc([[0, -B.h / 2 - 1], [B.rOut, -B.h / 2 - 1], [B.rOut, -B.h / 2], [0, -B.h / 2]])]), 'concrete', 'Concrete wall');
      const hall = piece('siteChamber', 'Chamber centre', site);
      add(hall, new THREE.SphereGeometry(D.chamber.rShield, 48, 32).rotateX(Math.PI / 2), 'alu', 'Chamber');
      add(hall, arc([[1.1, -B.h / 2], [1.45, -B.h / 2], [1.45, -5.3], [1.1, -5.38]]), 'concrete', 'Column');
      [1, -1].forEach((s, i) => {
        const x = s * 30, bay = piece('laserBays', `Laser bay ${i + 1}`, site, { apart: V(s * 14, 18, 0) });
        add(bay, box(24, B.length, 0.6, x, y0 + B.length / 2, -9.3), 'concrete', 'Hall floor');
        const xs = seq(12, (k) => x + (k < 6 ? -1 : 1) * 6 + ((k % 6) - 2.5) * 1.65);
        addInst(bay, box(1.3, 112, 2.6), 'accent', xs.map((q) => shift(q, y0 + B.length / 2, -7.7)), 'Beam bundles');
        const yard = piece('switchyards', `Switchyard ${i + 1}`, site, { apart: V(s * 16, -4, 0) }), W = 22, L = 34, Hh = 30, bars = [], b = 0.5;
        for (const a of [-1, 0, 1]) for (const c of [-1, 0, 1]) bars.push(box(b, b, Hh, a * W / 2, c * L / 2, 0));
        for (const z of [-15, -5, 5, 15]) { for (const a of [-1, 0, 1]) bars.push(box(b, L, b, a * W / 2, 0, z)); for (const c of [-1, 0, 1]) bars.push(box(W, b, b, 0, c * L / 2, z)); }
        add(yard, merge(bars).translate(x, 5, 0), 'steel2', 'Steel frame');
      });
    }

    // Drop zero-area triangles (poles, closed profiles) once per shared geometry.
    const done = new Set(), p0 = V(0, 0, 0), p1 = V(0, 0, 0), p2 = V(0, 0, 0);
    rootGroup.traverse((o) => {
      if (!o.isMesh || done.has(o.geometry)) return; done.add(o.geometry);
      const g = o.geometry, p = g.attributes.position, ix = g.index?.array, n = ix?.length ?? p.count, out = [];
      for (let j = 0; j < n; j += 3) {
        const t = [0, 1, 2].map((k) => (ix ? ix[j + k] : j + k));
        p0.fromBufferAttribute(p, t[0]); p1.fromBufferAttribute(p, t[1]).sub(p0); p2.fromBufferAttribute(p, t[2]).sub(p0);
        const l = p1.lengthSq() * p2.lengthSq(); if (l - p1.dot(p2) ** 2 > l * 1e-10) out.push(...t);
      }
      if (out.length !== n) g.setIndex(out);
      g.computeBoundingBox(); g.computeBoundingSphere();
    });
    return { root: rootGroup, pieces };
  }
  root.MachineGeometry = { build, D };
})(typeof window !== 'undefined' ? window : globalThis);
