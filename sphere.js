// Spherical shells with round port holes and a clean cutaway edge. No DOM and no three.js, so Node can test it.
//
// The Delaunay triangulation of points on a sphere is their convex hull. So: put points round every port hole, along the
// cutaway meridians and over the rest of the sphere, take the hull, and drop the faces that span a hole. Every solid
// made from the same mesh is closed: outer face, inner face and the walls of each hole and cut.
(function (root) {
  const DEG = Math.PI / 180;
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const unit = (a) => { const l = Math.hypot(a[0], a[1], a[2]); return [a[0] / l, a[1] / l, a[2] / l]; };
  // Polar angle theta from +z, azimuth phi from +x, degrees: the convention of the chamber's port names.
  const dir = (theta, phi) => { const s = Math.sin(theta * DEG); return [s * Math.cos(phi * DEG), s * Math.sin(phi * DEG), Math.cos(theta * DEG)]; };

  // Incremental convex hull, outward faces. Points are nudged by a repeatable 1e-7 so points round a hole, which lie in
  // one plane, give no degenerate case; only the connectivity is used.
  function hull(points) {
    const n = points.length;
    const p = points.map((q, i) => { const k = 1 + 1e-7 * Math.sin(i * 12.9898 + 78.233); return [q[0] * k, q[1] * k, q[2] * k]; });
    const make = (a, b, c) => { const nn = cross(sub(p[b], p[a]), sub(p[c], p[a])); return { v: [a, b, c], n: nn, d: dot(nn, p[a]), dead: false }; };
    // Start from four points round the centre. Every later face then stays clear of the centre, so points on one great
    // circle (a cut line through both poles) can never lie in the plane of a face.
    const start = [[0.31, 0.47, 0.83], [0.86, -0.39, -0.34], [-0.78, -0.61, 0.17], [-0.39, 0.53, -0.66]].map((c) => {
      let at = 0, best = -Infinity; const q = unit(c);
      for (let i = 0; i < n; i++) { const d = dot(q, points[i]); if (d > best) { best = d; at = i; } }
      return at;
    });
    let [i0, i1, i2, i3] = start;
    if (dot(cross(sub(p[i1], p[i0]), sub(p[i2], p[i0])), sub(p[i3], p[i0])) > 0) [i1, i2] = [i2, i1];
    let faces = [make(i0, i1, i2), make(i0, i3, i1), make(i1, i3, i2), make(i2, i3, i0)];
    const used = new Set([i0, i1, i2, i3]);
    for (let i = 0; i < n; i++) {
      if (used.has(i)) continue;
      const q = p[i], edges = new Map(), keep = [];
      for (const f of faces) {
        if (dot(f.n, q) > f.d) {
          for (let k = 0; k < 3; k++) {
            const a = f.v[k], b = f.v[(k + 1) % 3], back = b * n + a;
            if (edges.has(back)) edges.delete(back); else edges.set(a * n + b, [a, b]);
          }
        } else keep.push(f);
      }
      if (keep.length === faces.length) continue;
      for (const [a, b] of edges.values()) keep.push(make(a, b, i));
      faces = keep;
      if (faces.length > 2 * n) throw new Error('SphereShell: the hull did not close');
    }
    return faces.map((f) => f.v);
  }

  // holes: [{ dir: [x,y,z], half: angular radius in degrees }]; meridians: azimuths in degrees that must be edges.
  function mesh(holes, { spacing = 5, ringPoints = 28, meridians = [], equator = false } = {}) {
    const pts = [], tag = [];
    const cosIn = holes.map((h) => Math.cos(h.half * DEG));
    const inside = (q, margin = 0) => holes.some((h, i) => dot(h.dir, q) > (margin ? Math.cos((h.half + margin) * DEG) : cosIn[i] + 1e-12));
    const push = (q, t) => { pts.push(q); tag.push(t); };
    holes.forEach((h, i) => {
      const a = Math.abs(h.dir[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], u = unit(cross(a, h.dir)), w = cross(h.dir, u);
      const s = Math.sin(h.half * DEG), c = Math.cos(h.half * DEG);
      for (let k = 0; k < ringPoints; k++) {
        const t = 2 * Math.PI * k / ringPoints, x = s * Math.cos(t), y = s * Math.sin(t);
        push([0, 1, 2].map((j) => c * h.dir[j] + x * u[j] + y * w[j]), i);
      }
    });
    const nearest = (q, from = 0) => { let m = -1; for (let i = from; i < pts.length; i++) m = Math.max(m, dot(pts[i], q)); return Math.acos(Math.min(1, m)) / DEG; };
    const lineStep = spacing * 0.5;
    const poles = meridians.length ? [[0, 0, 1], [0, 0, -1]] : [];
    for (const q of poles) if (!inside(q)) push(q, -1);
    for (const phi of meridians) for (let t = lineStep; t < 180 - lineStep / 2; t += lineStep) {
      const q = dir(t, phi);
      if (!inside(q, 0.6)) push(q, -1);
    }
    if (equator) for (let a = 0; a < 360 - lineStep / 2; a += 360 / Math.round(360 / lineStep)) {
      const q = dir(90, a);
      if (!inside(q, 0.6) && nearest(q) > lineStep * 0.4) push(q, -1);
    }
    const n = Math.round(41253 / (spacing * spacing * 0.866)), golden = Math.PI * (3 - Math.sqrt(5));
    const fixed = pts.length;
    for (let i = 0; i < n; i++) {
      const z = 1 - (2 * i + 1) / n, r = Math.sqrt(1 - z * z), a = i * golden, q = [r * Math.cos(a), r * Math.sin(a), z];
      if (inside(q)) continue;
      let close = false;
      const lim = Math.cos(spacing * 0.45 * DEG);
      for (let k = 0; k < fixed && !close; k++) close = dot(pts[k], q) > lim;
      if (!close) push(q, -1);
    }
    const tris = hull(pts).filter(([a, b, c]) => !(tag[a] >= 0 && tag[a] === tag[b] && tag[b] === tag[c]));
    return { pts, tris, nearest };
  }

  // Is azimuth phi inside the sector that starts at `from` and runs counterclockwise to `to`?
  const inSector = (q, from, to) => { const a = (Math.atan2(q[1], q[0]) / DEG - from + 720) % 360; return a > 0 && a < (to - from + 720) % 360; };
  const centroid = (m, t) => unit([0, 1, 2].map((j) => m.pts[t[0]][j] + m.pts[t[1]][j] + m.pts[t[2]][j]));

  // One closed solid between two radii from the triangles that pass `keep(centroid)`.
  // Returns { position, normal, index } arrays, ready for a BufferGeometry.
  function solid(m, rIn, rOut, keep = () => true) {
    const tris = m.tris.filter((t) => keep(centroid(m, t)));
    const position = [], normal = [], index = [];
    const put = (q, r, nn) => { position.push(q[0] * r, q[1] * r, q[2] * r); normal.push(nn[0], nn[1], nn[2]); return position.length / 3 - 1; };
    const outer = new Map(), inner = new Map(), edges = new Map(), n = m.pts.length;
    const o = (i) => outer.get(i) ?? (outer.set(i, put(m.pts[i], rOut, m.pts[i])), outer.get(i));
    const k = (i) => inner.get(i) ?? (inner.set(i, put(m.pts[i], rIn, m.pts[i].map((x) => -x))), inner.get(i));
    for (const [a, b, c] of tris) {
      index.push(o(a), o(b), o(c), k(a), k(c), k(b));
      for (const [x, y] of [[a, b], [b, c], [c, a]]) { if (edges.has(y * n + x)) edges.delete(y * n + x); else edges.set(x * n + y, [x, y]); }
    }
    for (const [a, b] of edges.values()) {
      const pa = m.pts[a], pb = m.pts[b], nn = unit(cross(sub(pb, pa), pa)).map((x) => -x);
      const w = unit(cross(pa, sub(pb, pa))).map((x) => -x); // outward from the kept side
      const q = dot(w, nn) > 0 ? nn : w;
      const a1 = put(pa, rOut, q), b1 = put(pb, rOut, q), b0 = put(pb, rIn, q), a0 = put(pa, rIn, q);
      index.push(a1, a0, b0, a1, b0, b1);
    }
    return { position, normal, index, triangles: tris.length };
  }
  root.SphereShell = { mesh, solid, dir, inSector, hull };
})(typeof window !== 'undefined' ? window : globalThis);
