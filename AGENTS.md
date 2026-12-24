# Guide for agents

A static, interactive 3D anatomy of the National Ignition Facility. `index.html` opens directly: no build step, no server, relative links only. `README.md` covers controls, evidence, open gaps and the full check commands. `STATUS.md` says where the work stands.

## Rules

- Never invent a dimension or specification. Every value carries a source tag, and you open the source before you cite it.
- A value nobody published stays empty with `awaiting`. The page shows it as "Not published".
- Geometry that is not public is labelled schematic on the page. Everything is Reference only.
- Do not add LLNL photos, drawings or CAD unless the licence allows it.
- Do not push, publish or deploy without the user's word.
- Commit by explicit path. Other sessions may work in the neighbouring folders, which are read-only from here.

## Decisions

| Decision | Reason |
| --- | --- |
| Four stages, never two in one picture | The sizes run from 122 m to micrometres |
| The target view is drawn 1000 times larger | The target also sits at true size in the chamber |
| Violet for ultraviolet, brick red for infrared | False colours, and the page says so |
| No magnet, torus or field groups | NIF has no magnetic confinement |
| Conflicting sources are listed, not averaged | See "Where sources disagree" in the README |
| Lawson point is shot N210808 | The source paper gives no values for later shots |
| Two ignition lines on the Lawson chart | Magnetic machines use the energy confinement time, NIF the burn duration |
| Install lists only joints that open in the drawing | The capsule layers, positioners and manipulators have no drawn joint |

## How it fits together

Scripts load in this order: `ports.js`, `sphere.js`, `data.js`, `machine.js`, then the viewer in `index.html`.

- `ports.js`: published angles and sizes. Theta runs from the top, phi counterclockwise seen from above.
- `sphere.js`: shells with round holes and clean cuts. The hull starts from a tetrahedron around the centre. Without that, a shell without holes never closes.
- `data.js`: sources, parts, values, joins and sheets. The group of a part decides its stage: `facility`, `path`, `chamber` or `target`.
- `machine.js`: the geometry. A mesh `mode` of `front`, `back`, `lid` or `detail` says when it is drawn.
- `nif.css` holds the changes for this machine. `workspace.css` comes from the shared workbench.
- `window.__app` is the test interface. Every button, key and link calls the same actions.

When you change something:

- A new sub-part needs a sheet in `data.js`.
- `LAWSON` and `INSTALL` in `data.js` feed the chart and the joint list. Unknown joint hardware stays "Awaiting owner data".
- A size changed in `machine.js` must also change in `data.js`. The checks do not catch every mismatch.
- Colours must work in all four themes, at 1440 and 390 px. Look at settled screenshots yourself.
- A fixed page bug gets a case in `checks/input.mjs`.

## Checks

Run these four after any change:

```powershell
node checks/check-data.mjs ports.js data.js --cite-file index.html --release
```
```powershell
node checks/sphere.mjs
```
```powershell
node checks/geometry.mjs
```
```powershell
node checks/lawson.mjs
```

Then the browser suites from the README, one at a time. `checks/parity.json` tests the features that every machine in the hub shares. Parallel browser runs give false failures. `NIF.html` is a generated copy and is not in git: rebuild it with `node checks/pack.mjs` before the offline suite.

`node hub/render.mjs` patches `index.html` in memory by matching text in it. Run it again after viewer changes and look at the pictures.
