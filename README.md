# National Ignition Facility

An interactive 3D anatomy of the National Ignition Facility (NIF) at Lawrence Livermore National Laboratory, United States. NIF fires 192 laser beams at a target 11 mm tall to make its fuel fuse. It does not use a magnetic field to hold the plasma.

Open **index.html** in a browser with WebGL and keep the other files beside it. No install, account or server is needed.

**Reference only.** This study model cannot establish dimensions, limits or procedures. It is not made or approved by LLNL.

## Four views, four scales

| View | What it shows | Scale |
| --- | --- | --- |
| Facility | Laser bays, switchyards, target bay and chamber | Metres. Bay length, target bay and chamber sizes are published. The layout is schematic |
| Beam path | One of 192 beams, from the oscillator to the target | Not to scale |
| Chamber | The 10 m target chamber with its beams, ports, final optics and instruments | Metres. Directions are published. Most hardware shapes are schematic |
| Target | The hohlraum (a small metal can) and the fuel capsule inside it | Millimetres, drawn 1000 times larger than the chamber |

The target also sits at its true size at the centre of the chamber. Zoom in to find it.

## Controls

| Action | Mouse, touch or keyboard |
| --- | --- |
| Change the view | Scale buttons, or S |
| Turn, pan, zoom | Drag, right-drag, wheel or pinch. Arrow keys, + and − also work |
| Home | Home button or 0 |
| Open the front | Cutaway or C |
| Move parts apart | Explode or E, then [ and ] |
| Laser beams | Beams or B |
| Chamber wall | H |
| Find a part | / to search all four views |
| Inspect a part | Select it, then I or double-click. Esc goes back one step |
| Take a part apart | T while inspecting, then Step or the arrows beside it |
| Keep a sheet of data | Click a sub-part. Drag the sheet by its bar, L to tidy, Z to zoom to the sub-part |
| Magnify on a phone | Hold a finger still. More holds the other controls |
| Compare with other machines | Lawson tab |
| List the joints, print or export them | Install |
| Step through the pieces | Comma and period |
| Share a view | Copy link |

Good places to start: **Final optics assemblies** and T for the optics in the order the light meets them, and **Fuel capsule** and T for the layers of the capsule.

## Lawson chart

The chart places shot N210808 beside four other machines. It has two ignition lines, because the word "time" means two things. Magnetic machines use the energy confinement time. NIF uses the measured burn duration, 8.9 × 10⁻¹¹ s for this shot. Read each point against the line of its own family. Both lines are calculated from the formulas in the source paper, and `checks/lawson.mjs` repeats the calculation. The paper gives no point for later NIF shots.

## Install

Install lists the eight joints that open in this drawing, with the numbers drawn. It is not a procedure. Fasteners, seals, torques, limits and stock read "Awaiting owner data". The capsule has no joint: its layers are grown or frozen onto each other. The target positioners and instrument manipulators have none either, because they are drawn as fixed assemblies.

## What is true and what is a drawing

Every value on the page has a tag. A source tag opens the publication. *Derived* shows its arithmetic, *Assumed* marks a drawing choice, and *Not published* marks a gap.

**From publications**

- Directions of all 192 beams, 72 beam ports and 110 diagnostic ports, and the diameters of the diagnostic ports
- Chamber: 5 m inner radius, 10 cm aluminium, 40 cm of borated concrete
- Order of the final optics, most of their thicknesses, the 7.7 m focal length and the spacing between beams
- Hohlraum: 11.24 × 6.4 mm with 3.1 mm holes
- Capsule layers and ice thickness for shot N221204 on 5 December 2022, the first with more fusion energy out than laser energy in

**Schematic**

- Shapes of the optics housings, positioners, instruments, pedestal, first wall panels, thermal package and cooling arms
- Layout of the buildings, and the whole beam path view
- Exact aim of the beams inside the hohlraum
- Films, fill tube and windows of the target are drawn thicker than they are. Their sheets give both values

**Where sources disagree**

- Concrete shield: 40 cm in the engineering paper, 0.3 m on an LLNL web page. The paper is drawn
- Direct-drive ports: 77.5° in the port table and the 1999 paper, 72.5° in the text of the user guide. The table is drawn
- Tent film: 45 nm for shot N221204, 30 nm in a 2017 paper. The shot value is used
- Laser energy: 1.8 MJ design, 2.2 MJ highest stated, 1.9 MJ temporary cap in the FY2025 report, 2.065 MJ used on 1 October 2025

**Open gaps**

No public source was found for these: diameter of the beam ports, height of the chamber above the floors, pedestal size, number of first wall panels, overall size and fastening of the final optics assemblies, thickness of the rotators and phase plates, size of the cooling arms, vapour density, and the exact wall layers of the hohlraum for this shot.

The full reading notes, with page references, are in `research/`.

## Files

| File | Purpose |
| --- | --- |
| `index.html`, `workspace.css`, `nif.css`, `fonts.css` | The page, viewer and styles |
| `data.js` | Sources, parts, values, joins and sheets |
| `ports.js` | Published angles and sizes of the ports and beams |
| `sphere.js` | Spherical shells with round holes and clean cuts |
| `machine.js` | The geometry of all four views |
| `vendor/` | Three.js r160 with its MIT licence |
| `checks/` | Automatic checks and `pack.mjs`, which makes the one-file copy `NIF.html` |
| `hub/` | Entry and pictures for the fusion anatomy hub, and the script that renders them |
| `research/` | Notes on each source, conflicts and gaps |

No LLNL photo, drawing or CAD file is included. `fonts.css` embeds Archivo and Red Hat Mono with their OFL licences.

## Check it

Node 22 or newer, with Chrome or Edge. The render script also needs Python with Pillow. Run one browser suite at a time.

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
```powershell
node checks/check.mjs . checks/smoke.json out/smoke
```

The features every machine in the hub shares:

```powershell
node checks/check.mjs . checks/parity.json out/parity
```

The same main suite against the one-file copy:

```powershell
node checks/pack.mjs; node checks/check.mjs . checks/offline.json out/offline
```

The wider matrix of window sizes, themes, contrast and deep links. In Windows PowerShell 5.1 run it from Git Bash, because `>` there writes a byte order mark.

```bash
node checks/gate/matrix.mjs --quick --numbered-ok --themes lab,greyscale,blueprint,dark --states "home;cut:A.setMode('cut');target:A.setStage('target');path:A.setStage('path');facility:A.setStage('facility');inspect:A.inspect('foa');apart:A.setApart(true);sheets:A.keep('4 focus lenses');chart:A.endInspect(),document.getElementById('tChart').click()" --links "#part=foa&apart=1;#part=capsule&apart=1;#stage=target&cut=1&theme=dark;#hide=vessel&cut=1&theme=blueprint" > out/gate.json
node checks/check.mjs . out/gate.json out/gate
```

`--numbered-ok` is right here: the port numbers are NIF's own.

Counts on 24 December 2026: data 9 sections, chart 6, shared features 68, main suite 228, gate matrix 1,077, one-file copy 82, real input 52, all without failures. The gate matrix leaves out Install, because Install replaces the 3D view on purpose. Its text size, quantities, links and print pack are in the real input suite.

Bugs found in review, replayed with real clicks, keys and links. The touch cases use synthetic pointer events. Also from Git Bash:

```bash
node checks/input.mjs > out/input.json
node checks/check.mjs . out/input.json out/input
```

The hub pictures:

```powershell
node hub/render.mjs
```
