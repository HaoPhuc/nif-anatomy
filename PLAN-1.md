# Plan 1 · NIF study model

Audience: first-year TU/e students. Tier B: chamber from public specifications, laser bays schematic. Reference only.

## Three scales, one page

NIF spans 200 m of laser and a 2 mm capsule. One drawing cannot hold both, so the page has three **stages** and never
shows two in one picture:

| Stage id | Shows | Units in `machine.js` | Scale bar |
| --- | --- | --- | --- |
| `beamline` | one beam's path from oscillator to target, components in path order | drawing units | "Not to scale" |
| `chamber` (home) | target chamber, ports, final optics, beams, positioner, diagnostics | 1 unit = 1 m | m |
| `target` | hohlraum, capsule, fuel layers, supports | 1 unit = 1 mm (drawn 1000 times larger) | mm, then µm |

- Every part carries `stage` in `data.js`. The renderer draws, frames, ghosts, explodes, picks and lists only the active
  stage. Selecting a part of another stage (list, search, link, connection) switches stage first.
- A segmented control **Scale** (Beamline · Chamber · Target) sits in the diagram toolbar; `setStage(id)` is the one
  action; hash key `stage=`; keys `Shift+1/2/3` or `S` to cycle. Switching announces the jump: a badge on the
  diagram states the magnification and what the frame width stands for.
- In the chamber stage a labelled marker at chamber centre says the target is too small to see there and opens the
  target stage. The hohlraum is also drawn at true size at the centre, so zooming in really finds it.

## Interaction adapted to a sphere

- **Explode (chamber)**: ports, final optics and diagnostics move out along their own beam axis from chamber centre;
  upper and lower hemispheres part vertically by a small extra step; floor and pedestal move down.
- **Explode (target)**: along the hohlraum axis: windows, half shells, supports, then capsule.
- **Explode (beamline)**: components are already apart, so Explode is hidden there.
- **Cutaway (chamber)**: removes the front sector of the shell, the shield and the optics mounted on it.
- **Cutaway (target)**: opens the hohlraum wall, and quarter-sections the capsule layers.
- **Beams** replaces the Plasma switch: laser light, 192 beams in 48 quads; ultraviolet drawn as a violet false colour
  (the light is invisible). Off when exploded.
- **H** hides the chamber wall and its concrete shield.
- **Take apart**: one final optics assembly (worked example, optics in order), one viewport or port cover if sourced, the
  hohlraum, and the capsule.

## Rules

Evidence tags as in the skill. No WEST name, number, drawing, field or torus idea may remain. Decisions follow below.
