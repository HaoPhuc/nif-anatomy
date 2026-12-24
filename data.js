// Public evidence for the National Ignition Facility. A drawing choice is never a measured machine dimension.
(function (root) {
  const UG = 'https://nifuserguide.llnl.gov/';
  const SOURCES = [
    ['Chamber ports', 'NIF User Guide 5.2, Target Chamber Ports', 'LLNL', UG + 'home/5-target-area/52-target-chamber-ports', 'Undated web edition, figures 2024', 'Inner radius 5 m, port coordinate convention, 72 beam ports, range of diagnostic port sizes. It prints the direct-drive cone as 72.5°; Table 4-1 gives 77.5°.'],
    ['Laser configuration', 'NIF User Guide 4.1, Laser Configuration', 'LLNL', UG + '41-laser-configuration', 'Undated web edition', '48 quads, four cone angles, beam and quad spacing, 2 bays of 2 clusters of 6 bundles of 8 beams, about 1 J in and over 20 kJ out per beam, lens focal length, stated 2.2 MJ capability.'],
    ['Diagnostic ports', 'NIF User Guide, Table 5-1, diagnostic port sizes and locations', 'LLNL', UG + 'sites/nifuserguide/files/2024-07/diagnostic-port-sizes-locations.jpg', '2024-07', 'Direction and diameter of 110 diagnostic ports.'],
    ['Beam ports', 'NIF User Guide, Table 4-1, beam ports on the target chamber', 'LLNL', UG + 'sites/nifuserguide/files/2024-07/beam-ports.jpg', '2024-07', 'Number and direction of the 72 beam ports. Ports 25 to 48 are marked for direct drive.'],
    ['Beam angles', 'Beam port locations, spreadsheet', 'LLNL', 'https://lmf.llnl.gov/sites/lmf/files/2023-05/beam-port-locations-updated-10-15-2020.xlsx', '2020-10-15', 'Angles of all 192 beams, instrument positions and the chamber map: phi = 0 faces switchyard 1, 90 the control room, 180 switchyard 2, 270 the diagnostics building.'],
    ['Chamber fabrication', 'National Ignition Facility Target Chamber (UCRL-JC-141053)', 'Wavrik, Cox and Fleming, LLNL', 'https://www.osti.gov/servlets/purl/15013138', '2000-10', 'Wall, alloy, 18 plates, mass, 40 cm (16 in) of borated gunite, 17 lateral restraints, concrete pedestal, over 200 holes, 217 flanged joints.'],
    ['Target area systems', 'Target Experimental Area and Systems of the US NIF (UCRL-JC-134007)', 'Tobin and others, LLNL', 'https://www.osti.gov/servlets/purl/756847', 'About 1999', 'Vacuum requirement, louvred steel beam dumps, quads per cone.'],
    ['Chamber overview', 'How NIF works: Target Chamber', 'LLNL', 'https://lasers.llnl.gov/about/how-nif-works/target-chamber', 'Undated web page', 'Target bay 30 m high and 30 m across, 0.3 m of borated concrete on the chamber, 7 m positioners, about 18 K targets.'],
    ['Fun facts', 'NIF Fun Facts sheet, web archive copy', 'LLNL', 'https://webarchive.library.unt.edu/web/20130216065403id_/https://lasers.llnl.gov/multimedia/publications/pdfs/pk_fun_facts.pdf', 'Archived 2013', 'Laser bay 122 m long, target bay wall 2 m, 7,680 flashlamps, 1,500 m from oscillator to chamber, more than 3,100 amplifier slabs.'],
    ['Target positioners', 'NIF User Guide 5.4.1, Target Positioners', 'LLNL', UG + 'home/5-target-area/54-target-handling-capabilities/541-target-positioners', 'Undated web edition', 'TARPOS at 90-239 and cryoTARPOS at 90-015, their travel and roll. The cryoTARPOS fields layered targets.'],
    ['Manipulators', 'NIF User Guide 5.3, Diagnostic Instrument Manipulator', 'LLNL', UG + 'home/5-target-area/53-diagnostic-instrument-manipulator', 'Undated web edition', 'Three two-stage DIMs at 0-0, 90-315 and 90-078. Single-stage TANDMs; 90-348 can also carry a target.'],
    ['Full user guide', 'NIF User Guide (LLNL-TM-867195)', 'LLNL', UG + 'sites/nifuserguide/files/2024-08/NIF-User-Guide-Revised-8-9-2024.pdf', '2024-08-09', 'Section 5.5 for target alignment, section 6 and Appendix E for each diagnostic and its port.'],
    ['Laser description', 'Description of the NIF Laser (LLNL-JRNL-658239)', 'Spaeth and others, LLNL', 'https://www.osti.gov/servlets/purl/1256427', '2016', 'Manuscript pages 20 to 23 for the injection system and the path through one beamline, 111 for slabs, 128 for filter lenses, 159 to 169 for the optics of an integrated optics module.'],
    ['Ignition shot', 'Achievement of Target Gain Larger than Unity in an Inertial Fusion Experiment, PRL 132, 065102', 'Abu-Shawareb and others', 'https://link.aps.org/pdf/10.1103/PhysRevLett.132.065102', '2024-02-05', 'Shot N221204: hohlraum size and material, capsule layers, ice thickness, gas fill, tent, laser energy, power, yield and Table I. Appendix A gives the 3.1 mm entrance hole introduced for N210808.'],
    ['Capsule as built', 'Observations and properties of the first laboratory fusion experiment to exceed target gain of 1 (LLNL-JRNL-856035)', 'Pak and others, LLNL', 'https://www.osti.gov/servlets/purl/2377242', '2023-10-17', 'Appendix table, batch 952-01: capsule layers of 7.7, 15.1 and 62.6 µm from an inner radius of 1050 µm, and a 2 µm fill tube.'],
    ['Shot design', 'Design of the first fusion experiment to achieve target energy gain G > 1, PRE 109, 025204', 'Kritcher and others', 'https://link.aps.org/accepted/10.1103/PhysRevE.109.025204', '2024-02-05', 'Design of N221204: tungsten fraction, helium fill, capsule and hohlraum dimensions, energy balance.'],
    ['Thermal package', 'Importance of limiting hohlraum leaks at cryogenic temperatures on NIF targets, HPLSE 5, e19', 'Bhandarkar and others', 'https://www.cambridge.org/core/services/aop-cambridge-core/content/view/2F53CD97D5DCB494E70C1E428F6D056F/S2095471917000196a.pdf', '2017', 'General target build: hohlraum wall about 30 µm, two-part aluminium can, entrance windows of 500 nm polyimide. It gives a 30 nm tent for its targets.'],
    ['Entrance window', 'Resolving discrepancies in bang-time predictions: the Build-A-Hohlraum campaign, arXiv:2501.10350', 'LLNL-led authors, preprint', 'https://arxiv.org/pdf/2501.10350', '2025', 'General hardware at the entrance hole: gold washer, pressure membrane on an aluminium washer, storm window about 700 µm further out, silicon arms, aluminium band.'],
    ['Uranium layer', 'Non-destructive analysis of DU content in the NIF hohlraums (LLNL-TR-680561)', 'Gharibyan, Moody and Shaughnessy, LLNL', 'https://www.osti.gov/servlets/purl/1236740', '2015-12-16', 'General wall build in 2015: about 0.7 µm gold, 7 µm depleted uranium and 22 µm gold.'],
    ['Cryogenic system', 'Design of the NIF Cryogenic Target System (LLNL-JRNL-404974)', 'Gibson and others', 'https://www.osti.gov/servlets/purl/958187', 'About 2008', 'Boom of 7 m, cryocooler, cold rod near 7 K inside a 60 K shield. Design stage.'],
    ['Ignition record', 'Achieving Fusion Ignition', 'LLNL', 'https://lmf.llnl.gov/science/achieving-fusion-ignition', 'Updated to 2026-10', 'Ignition shots with laser energy, yield and gain, including 3.15 MJ on 5 December 2022 and 8.6 MJ on 7 April 2025.'],
    ['Lawson chart', 'Continuing progress toward fusion energy breakeven and gain as measured against the Lawson criteria, arXiv:2505.03834', 'Wurzel and Hsu', 'https://arxiv.org/pdf/2505.03834', '2025-11-07', 'Table III: shot N210808 is the last NIF point with Lawson parameters. Section III explains why later shots have none.'],
    ['Final optics page', 'How NIF works: Final Optics', 'LLNL', 'https://lmf.llnl.gov/about/how-nif-works/beamline/final-optics', 'Undated web page', '48 final optics assemblies and conversion from 1,053 to 351 nm.'],
    ['Annual report', 'LLNL Annual Report FY2025: National Ignition Facility', 'LLNL', 'https://annual.llnl.gov/fy-2025/national-ignition-facility-2025', '2025', 'Shot energy temporarily capped at 1.9 MJ instead of 2.2 MJ during refurbishment. Unused amplifier slots allow a rise to 2.6 MJ.'],
    ['TMP shell', 'Targets in a magnetic field (LLNL-JRNL-857363)', 'Bhandarkar and others', 'https://www.osti.gov/pages/servlets/purl/2229990', '2023-11-16', 'Thermo-mechanical package shell about 150 µm thick.']
  ].map(([short, title, who, url, date, gives], i) => ({ id: 'S' + (i + 1), short, title, who, url, date, gives, accessed: '2026-12-22' }));

  // Four drawings at four scales. Only one is on screen at a time. `perUnit` is metres per drawing unit; null means the
  // drawing has no scale.
  const STAGES = [
    { id: 'facility', name: 'Facility', size: '122 m laser bays', perUnit: 1, note: 'Sizes of the bays and the chamber are published. The layout is schematic.' },
    { id: 'path', name: 'Beam path', size: 'Not to scale', perUnit: null, note: 'One of 192 beams, in the order the light meets each component. Not to scale.' },
    { id: 'chamber', name: 'Chamber', size: '10 m across', perUnit: 1, note: 'Directions of all 192 beams and 182 ports are published. Hardware shapes are schematic.' },
    { id: 'target', name: 'Target', size: '11 mm tall', perUnit: 0.001, note: 'Hohlraum and capsule sizes are published. Shapes of the supports are schematic.' }
  ];
  const GROUPS = [
    { id: 'wall', name: 'Target chamber', stage: 'chamber' },
    { id: 'entry', name: 'Laser entry', stage: 'chamber' },
    { id: 'tools', name: 'Positioners and diagnostics', stage: 'chamber' },
    { id: 'hohl', name: 'Hohlraum and supports', stage: 'target' },
    { id: 'fuel', name: 'Capsule and fuel', stage: 'target' },
    { id: 'laser', name: 'One beam, start to end', stage: 'path' },
    { id: 'site', name: 'Buildings', stage: 'facility' }
  ];
  const a = 'assumed', u = 'awaiting', d = 'derived';
  const PARTS = [], SUBMAP = {}, SUBDOCS = {}, stageOf = Object.fromEntries(GROUPS.map((g) => [g.id, g.stage]));
  function part(id, name, group, count, what, specs, know, o = {}) {
    PARTS.push({ id, name, group, stage: stageOf[group], count, what, specs, know, basis: o.basis || a, connects: [], ...(o.countNote ? { countNote: o.countNote } : {}), ...(o.sources ? { sources: o.sources } : {}) });
  }
  function sheet(id, sub, rows, note, key = id + '|' + sub) { SUBMAP[id + '|' + sub] = key; SUBDOCS[key] = { title: sub, rows, note }; }

  // ---------- Chamber ----------
  part('shell', 'Chamber wall', 'wall', 1, 'An aluminium sphere that holds the vacuum. Every laser beam and every instrument points at its centre.', [
    ['Inside diameter', '10 m', ['S1', 'S6']], ['Wall', '10 cm', 'S6'], ['Alloy', 'Aluminium A5083-0', 'S6'], ['Plates', '18, welded', 'S6'],
    ['Mass before concrete', '≈ 130 tons', 'S6'], ['Shot vacuum required, 1999 paper', '5 × 10⁻⁵ Torr, or 5 × 10⁻⁶ Torr for cryogenic targets', 'S7'], ['Holes', 'Over 200', 'S6'], ['Holes drawn', '72 + 110 + 5 = 187. The last five are for positioners and alignment', d]
  ], 'The plates follow a cube blown up into a sphere, three strips to a side, like a volleyball. The seams are not drawn.', { basis: 'spec', countNote: 'One wall, drawn as an upper and a lower half so that it can open.' });
  sheet('shell', 'Aluminium shell', [['Inner radius', '5 m', 'S1'], ['Outer radius', '5 + 0.10 = 5.10 m', d], ['Plate size', '2.4 × 6.9 m, about 7.5 tons each', 'S6']], 'The wall was welded from thick formed plates.');
  part('shield', 'Concrete shield', 'wall', 1, 'Concrete sprayed on the outside of the chamber. Boron in it absorbs neutrons from fusion reactions.', [
    ['Thickness, engineering paper', '40 cm (16 in)', 'S6'], ['Thickness, LLNL web page', '0.3 m', 'S8'], ['Thickness drawn', '0.40 m', 'S6'], ['Mass', 'Over 200 tons', 'S6'], ['Reinforcement', 'Two layers of steel bars', 'S6']
  ], 'The two public thicknesses differ. The drawing follows the engineering paper written after construction.', { basis: 'spec', countNote: 'One wall, drawn as an upper and a lower half so that it can open.' });
  sheet('shield', 'Borated concrete', [['Outer radius drawn', '5.10 + 0.40 = 5.50 m', d], ['Method', 'Sprayed in layers', 'S6']], 'Port tubes pass through the concrete to flanges on the outside.');
  part('firstWall', 'First wall panels', 'wall', 1, 'Steel panels with slats, like window blinds, line the inside. They protect the aluminium and stop laser light that was not converted to ultraviolet.', [
    ['Construction', 'Louvred steel', 'S7'], ['Panel layout', null, u], ['Panels drawn', 'Regular tiles that leave the ports clear', a]
  ], 'Panel count, size and steel grade are not in the sources used here.', { countNote: 'One wall, drawn as an upper and a lower half so that it can open.' });
  sheet('firstWall', 'Louvred panels', [['Panel size drawn', 'About 0.5 m', a], ['Gap to wall drawn', '6 cm', a]], 'The slats trap debris that would otherwise coat the optics.');
  part('pedestal', 'Pedestal', 'wall', 1, 'A concrete column carries the chamber from below.', [
    ['Material', 'Concrete', 'S6'], ['Side supports', '17 seismic restraints, not drawn', 'S6'], ['Pedestal size', null, u], ['Shape drawn', 'Plain ring', a]
  ], 'The restraints tie the sphere to the building above and below its equator.');
  sheet('pedestal', 'Concrete pedestal', [['Outer radius drawn', '1.45 m', a], ['Height drawn', '3.5 m', a]], 'The column is cut short in the drawing.');

  part('beams', 'Laser beams', 'entry', 48, '192 beams arrive in 48 groups of four, called quads. Half come from above and half from below. The light is ultraviolet and invisible. Violet is a false colour.', [
    ['Beams', '192', 'S2'], ['Quads', '48', 'S2'], ['Cone angles from the pole', '23.5°, 30°, 44.5° and 50°', ['S1', 'S2']], ['Design energy', '1.8 MJ', 'S13'], ['Highest stated energy', '2.2 MJ', 'S2'], ['Temporary cap, FY2025 report', '1.9 MJ', 'S24'], ['Used on 1 October 2025', '2.065 MJ', 'S21'], ['Peak power, N221204', '440 TW', 'S14'], ['Wavelength at the target', '351 nm', ['S14', 'S23']]
  ], 'Beams are drawn as straight pyramids that meet at the chamber centre. In a shot they aim through the two hohlraum openings. The target view shows that.', { basis: 'spec' });
  sheet('beams', 'Beam', [['Beam at the lens', '≈ 37 cm square', 'S13'], ['Lens to focus', '7.7 m', ['S2', 'S13']], ['Directions', 'One published angle pair per beam', 'S5']], 'Four beams make one quad.');
  part('foa', 'Final optics assemblies', 'entry', 48, 'Each assembly takes one quad. Crystals turn infrared light into ultraviolet, a lens focuses it, and glass shields catch debris from the target.', [
    ['Assemblies', '48', ['S13', 'S23']], ['Beams per assembly', '4', 'S13'], ['Beam spacing', '55.7 cm across, 63.2 cm along the polar angle', 'S2'], ['Conversion', '1,053 nm to 351 nm', 'S23'], ['Mass of one module, empty', '≈ 400 lb (180 kg)', 'S13'], ['Overall size', null, u], ['Attachment hardware', null, u]
  ], 'Optic order, thicknesses and spacing between beams are published. Distances between the optics, housings and frame are drawing choices.', { sources: ['S5'] });
  sheet('foa', 'Mounting frame', [['Function', 'Holds four optics modules on the port', 'S13'], ['Shape drawn', 'Square box with four openings', a], ['Bolting', null, u]], 'The frame stays on the chamber when a module is exchanged.');
  sheet('foa', '4 module housings', [['Name at NIF', 'Integrated optics module (IOM)', 'S13'], ['Inside during use', '10 Torr of clean dry air', 'S13'], ['Size drawn', '0.50 × 0.50 × 1.05 m', a]], 'One housing per beam. The page draws the walls thin so the optics can be seen when they slide out.');
  sheet('foa', '4 vacuum windows', [['Material', 'Fused silica', 'S13'], ['Thickness', '4.3 cm', 'S13'], ['Order', '1st', 'S13']], 'Separates the argon-filled beam tube from the module.');
  sheet('foa', '2 polarisation rotators', [['Beams fitted', '2 of 4', 'S13'], ['Order', '2nd', 'S13'], ['Which two, drawn', 'The pair further from the pole', a], ['Thickness', null, u], ['Thickness drawn', '1 cm', a]], 'Crossed polarisation smooths the light on the target.');
  sheet('foa', '4 doubler crystals', [['Material', 'KDP crystal', 'S13'], ['Thickness', '1.1 cm', 'S13'], ['Order', '3rd', 'S13']], 'Turns part of the infrared light green (527 nm).');
  sheet('foa', '4 phase plates', [['Place', 'Between the two crystals', 'S13'], ['Order', '4th', 'S13'], ['Thickness', null, u], ['Thickness drawn', '1 cm', a]], 'A fine surface relief sets the size and shape of the focal spot.');
  sheet('foa', '4 tripler crystals', [['Material', 'Deuterated KDP crystal', 'S13'], ['Thickness', '0.9 cm', 'S13'], ['Order', '5th', 'S13']], 'Mixes green and leftover infrared light into ultraviolet (351 nm).');
  sheet('foa', '4 focus lenses', [['Focal length', '7.7 m', ['S2', 'S13']], ['Shape', 'Wedge, thick side ≈ 4.5 cm', 'S13'], ['Order', '6th', 'S13']], 'The wedge steers unconverted colours away from the target.');
  sheet('foa', '4 main debris shields', [['Thickness', '1 cm', 'S13'], ['Order', '7th', 'S13'], ['Second job', 'A shallow grating sends a small sample to an energy meter', 'S13']], 'Also separates the module from the chamber vacuum.');
  sheet('foa', '4 disposable shields', [['Thickness', '1 or 3 mm', 'S13'], ['Cassette', 'Ten shields per beam', 'S13'], ['Order', 'Last before the target', 'S13']], 'Takes most of the debris and is replaced from the control room.');
  part('beamPorts', 'Beam ports', 'entry', 72, 'Openings for the laser. The 48 near the poles are in use. The other 24 near the waist are reserved for direct drive, where beams would hit the capsule without a hohlraum.', [
    ['Ports', '72', ['S1', 'S4']], ['In use', '48, with 4 beams each', 'S2'], ['Direct-drive ports', '24 at 77.5° from the poles', 'S4'], ['Diameter, ports in use', null, u], ['Diameter drawn, ports in use', '1.10 m', a], ['Smallest that clears four beams', '√(0.93² + 1.00²) m × 5.0 ÷ 7.7 = 0.89 m', d]
  ], 'One page of the user guide prints 72.5° for the direct-drive ports. Its own port table and the 1999 paper give 77.5°.', { sources: ['S7'], basis: 'spec' });
  sheet('beamPorts', 'Port tube', [['Directions', 'Port table', 'S4'], ['Length drawn', 'Through the concrete to 5.75 m', a]], 'The tube carries the vacuum out through the shield.');
  sheet('beamPorts', 'Port cover', [['Fitted on', '24 direct-drive ports, as drawn', a], ['Actual cover', null, u]], 'Some of these ports hold cameras or instruments instead.');

  part('diagPorts', 'Diagnostic ports', 'tools', 110, 'Smaller openings for cameras, detectors and services. They fill the space between the beam cones and around the waist.', [
    ['Ports listed', '110', 'S3'], ['Usual sizes', '177.8, 254, 482.6 and 533.4 mm', 'S3'], ['Largest', '950.8 mm, port 116-316', 'S3'], ['Flange hardware', null, u]
  ], 'A port name is its direction. Port 90-315 is 90° from the top and 315° around.', { basis: 'spec' });
  sheet('diagPorts', 'Port tube', [['Direction and diameter', 'One published row per port', 'S3'], ['Length drawn', 'Through the concrete to 5.65 m', a]], 'Inner diameter is taken as the listed size.');
  sheet('diagPorts', 'Port cover', [['Thickness drawn', '4 cm', a]], 'Drawn on every port without a drawn instrument. Many more carry an instrument in reality.');
  part('tarpos', 'Target positioners', 'tools', 2, 'A long arm holds the target at the chamber centre. One of the two can keep a frozen fuel layer cold.', [
    ['CryoTARPOS', 'Port 90-015, for frozen fuel layers', 'S10'], ['TARPOS', 'Port 90-239', 'S10'], ['Length', '7 m', ['S8', 'S20']], ['Length drawn', '5.8 m extended, 2.2 m retracted', a], ['Travel around the centre', '± 5 cm', 'S10'], ['Roll', '± 14°', 'S10'], ['Position drawn', 'CryoTARPOS extended, TARPOS partly retracted', a]
  ], 'Only one arm can hold the target at a time.');
  sheet('tarpos', 'Boom', [['Length', '7 m', ['S8', 'S20']], ['Profile drawn', 'Tapered tube', a]], 'The target must not shake when the laser fires.');
  sheet('tarpos', 'Target holder', [['Cold rod, 2008 design', 'About 7 K', 'S20'], ['Shield around it, 2008 design', '60 K', 'S20'], ['Shape drawn', 'Cone', a]], 'The real cryogenic holder has a shroud that opens just before the shot.');
  sheet('tarpos', 'Outer housing', [['Length drawn', '3 m', a]], 'The arm retracts into a vacuum housing outside the chamber.');
  part('dims', 'Instrument manipulators', 'tools', 5, 'Telescopic arms that push cameras and detectors close to the target, then pull them out.', [
    ['Two-stage arms (DIM)', '3, at 0-0, 90-078 and 90-315', 'S11'], ['Single-stage arms (TANDM)', '2, at 90-124 and 90-348', 'S12'], ['Reach drawn', 'Tip 1.0 to 1.4 m from the centre', a], ['Shape', 'Schematic tubes', a]
  ], 'The arm at 90-348 can hold a room-temperature target instead of a diagnostic.');
  sheet('dims', 'Housing', [['Length drawn', '2.4 m', a]], 'Part of the arm that stays outside.');
  sheet('dims', 'Extension tube', [['Stages', '2 on a DIM, 1 on a TANDM', 'S11'], ['Diameter drawn', '30 cm. Outer stage of a DIM 40 cm', a]], 'Moves in vacuum through the port.');
  sheet('dims', 'Instrument', [['Shape drawn', 'Cone', a]], 'Cameras and detectors are exchanged between experiments.');
  part('instruments', 'Fixed diagnostics', 'tools', 8, 'Instruments that usually sit on one port. Together they measure how hot the hohlraum gets, what shape the hot spot has and how many neutrons come out.', [
    ['Drawn', '8 examples', a], ['Port positions', 'LLNL lists', ['S5', 'S12']], ['Housing shape', 'Schematic cylinder', a]
  ], 'Neutron time-of-flight detectors stand outside this view, about 20 m from the target.', { countNote: 'The guide lists many more instruments. Eight show the main kinds.' });
  sheet('instruments', 'Instrument housing', [['Size drawn', 'Port diameter × 1.1 m', a], ['Instrument drawing', null, u]], 'The label names the instrument and its port.');
  part('alignment', 'Alignment instruments', 'tools', 3, 'These give the whole facility one shared point to aim at: the exact centre of the chamber.', [
    ['Target alignment sensor (TAS)', 'Port 90-147', 'S5'], ['Chamber centre reference (CCRS)', 'Ports 90-060 and 90-330', 'S5'], ['TAS views of the target', 'Top, bottom and two sides', 'S12'], ['Shape', 'Schematic', a]
  ], 'The sensor shows the target and the alignment beams in the same picture. It is taken out before the shot.');
  sheet('alignment', 'Sensor arm', [['Length drawn', '4 m', a]], 'Reaches in from the equator.');
  sheet('alignment', 'Sensor head', [['Mirrors', 'Two annular mirrors for the alignment beams', 'S12'], ['Shape drawn', 'Open frame', a]], 'The target would sit inside the frame. It is drawn pulled back.');
  sheet('alignment', 'Telescope', [['Pair', 'Two views at right angles', 'S5'], ['Shape drawn', 'Tube', a]], 'The angles 60° and 330° are 90° apart.');
  part('target', 'Target at true size', 'tools', 1, 'This is the real size of the target next to the chamber. Zoom in on the centre to find it, or switch to the target view.', [
    ['Height', '11.24 mm', 'S14'], ['Diameter', '6.4 mm', 'S14'], ['Chamber to target', '10 m ÷ 11.24 mm ≈ 890 to 1', d]
  ], 'If the target were a 4 cm ball, the chamber would be about 36 m across.', { basis: 'spec' });
  sheet('target', 'Hohlraum outline', [['Shape', 'Plain cylinder', a], ['Cooling arms', 'Left out at this scale', a]], 'The detail is in the target view. The gap to the holder is where the cooling arms belong.');

  // ---------- Target ----------
  part('hohlraum', 'Hohlraum', 'hohl', 1, 'A tiny metal can. Laser light hits its inner wall and turns into X-rays. The X-rays press on the capsule from all sides. This method is called indirect drive.', [
    ['Height', '11.24 mm', 'S14'], ['Diameter', '6.4 mm', 'S14'], ['Material', 'Depleted uranium, lined with gold', 'S14'], ['Wall, general build', 'About 30 µm', 'S17'], ['Gas inside', 'Helium, 0.3 mg/cm³', ['S14', 'S16']], ['X-ray temperature', '313 eV', 'S14'], ['Wall thickness on this shot', null, u]
  ], 'The size is for shot N221204 on 5 December 2022, the first with more fusion energy out than laser energy in. The wall is drawn 30 µm thick at true scale, so it looks like a line.', { basis: 'spec' });
  sheet('hohlraum', 'Upper half', [['Halves', 'Two, joined at the middle', 'S17'], ['Gold lining, 2015 build', '≈ 0.7 µm', 'S19'], ['Uranium, 2015 build', '≈ 7 µm', 'S19'], ['Outer gold, 2015 build', '≈ 22 µm', 'S19'], ['End shape drawn', 'Flat with a round hole', a]], 'Wall layers are too thin to draw apart. They are values for a general 2015 build, not for this shot.', 'hohlraum-half');
  SUBMAP['hohlraum|Lower half'] = 'hohlraum-half';
  part('leh', 'Laser entrance windows', 'hohl', 2, 'Beams enter through a hole at each end. A thin plastic window keeps the helium in until the laser burns through it.', [
    ['Hole diameter', '3.1 mm', 'S14'], ['Entrance holes', '2, one at each end', d], ['Window', '500 nm polyimide with 25 nm aluminium', ['S17', 'S18']], ['Storm window', 'About 700 µm outside the first', 'S18']
  ], 'The hole size was set for shot N210808 in 2021 and the N221204 design kept it. Window details are the general NIF build.', { basis: 'spec', sources: ['S16'] });
  sheet('leh', 'Gold washer', [['Function', 'Sets the hole size', 'S18'], ['Hole', '3.1 mm', 'S14'], ['Outside diameter drawn', '4.4 mm', a], ['Thickness drawn', '30 µm', a]], 'A separate ring on the end of the hohlraum.');
  sheet('leh', 'Pressure window', [['Film', '500 nm polyimide with 25 nm aluminium', ['S17', 'S18']], ['Mounting washer', '120 µm aluminium', 'S17'], ['Film drawn', '10 µm, 20 times too thick', a]], 'Film and washer are drawn as one piece.');
  sheet('leh', 'Storm window', [['Holder', 'Not drawn', a], ['Distance to pressure window', 'About 700 µm', 'S18'], ['Film thickness', null, u], ['Film drawn', '10 µm', a]], 'Stops air from freezing on the pressure window. The source prints both 100 nm and 100 µm for this film, so no value is given here.');
  part('tmp', 'Thermal package', 'hohl', 1, 'An aluminium can around the hohlraum. It holds the parts in line and spreads the cold evenly.', [
    ['Build', 'Two machined halves', 'S17'], ['Material', 'Aluminium', 'S17'], ['Shell thickness', null, u], ['Shell, ceramic version for magnetised targets', 'About 150 µm', 'S25'], ['Shell drawn', '150 µm', a], ['Typical length', '11.6 mm', 'S25'], ['Side openings', 'Windows for X-ray views', 'S17'], ['Outside diameter', null, u], ['Outside diameter drawn', '7.6 mm', a]
  ], 'Even heat flow matters because the fuel ice must be the same thickness all round.');
  sheet('tmp', 'Upper can', [['Shell drawn', '150 µm', a], ['Shape drawn', 'Plain cylinder with a cooling flange', a]], 'The flange takes the silicon cooling arm.', 'tmp-can');
  SUBMAP['tmp|Lower can'] = 'tmp-can';
  sheet('tmp', 'Diagnostic band', [['Material', 'Aluminium', 'S18'], ['Height drawn', '2.6 mm', a], ['Openings drawn', '3', a]], 'Surrounds the middle and carries the viewing windows.');
  part('arms', 'Cooling arms', 'hohl', 2, 'Two silicon arms hold the package and carry its heat to the cold rod of the positioner.', [
    ['Arms', 'Two, one at each end', 'S18'], ['Material', 'Silicon', 'S18'], ['Target temperature', 'About 18 K', 'S8'], ['Size', null, u], ['Shape drawn', 'Flat forked arm', a]
  ], 'At 18 K (−255 °C) hydrogen fuel is solid.');
  sheet('arms', 'Silicon arm', [['Thickness drawn', '0.5 mm', a], ['Reach from the target axis, drawn', '14 mm', a]], 'The arms end at the edge of the drawing.');
  part('targetBeams', 'Beams at the target', 'hohl', 2, 'All 192 beams cross the two entrance holes and land on the inside wall in rings. Outer beams hit near the ends. Inner beams reach the middle.', [
    ['Beams per end', '96', d], ['Inner cones', '23.5° and 30°', 'S2'], ['Outer cones', '44.5° and 50°', 'S2'], ['Laser energy, N221204', '2.05 MJ', 'S14'], ['Peak power', '440 TW', 'S14'], ['Aim drawn', 'Through the centre of each hole', a], ['Beam width at the hole drawn', 'About 0.3 mm', a]
  ], 'The angles are published. The exact aim of each beam is not. The drawn rings show the idea.');
  sheet('targetBeams', 'Outer cone beams', [['Beams per end', '16 quads × 4 = 64', d], ['Angles', '44.5° and 50°', 'S2']], 'Heat the wall near the entrance holes.');
  sheet('targetBeams', 'Inner cone beams', [['Beams per end', '8 quads × 4 = 32', d], ['Angles', '23.5° and 30°', 'S2']], 'Heat the wall around the middle of the capsule.');
  part('capsule', 'Fuel capsule', 'fuel', 1, 'A hollow diamond ball with frozen fusion fuel inside. X-rays blow off its outer layer, which drives the rest inwards at up to 400 km/s. The fuel then becomes hot and dense enough to fuse.', [
    ['Inner radius', '1.050 mm', 'S15'], ['Outer radius', '1050 + 7.7 + 15.1 + 62.6 = 1135.4 µm', d], ['Shell', 'High-density carbon (diamond)', 'S14'], ['Shell mass', '4.25 mg', 'S14'], ['Frozen fuel', '64.5 µm of deuterium-tritium ice', 'S14'], ['Implosion speed', '380 to 400 km/s', 'S16'], ['Laser energy in', '2.05 MJ', 'S14'], ['Fusion energy out', '3.15 MJ', 'S21'], ['Highest yield so far', '8.6 MJ on 7 April 2025', 'S21'], ['Lawson triple product, N210808', '1.6 × 10²² keV s/m³ at 10.9 keV', 'S22']
  ], 'The layers are grown or frozen onto each other. They cannot be taken apart. The page separates them so you can see each one.', { basis: 'spec' });
  sheet('capsule', 'Outer diamond', [['Thickness', '62.6 µm', 'S15'], ['Radii', '1072.8 to 1135.4 µm', d]], 'This layer is blown off by the X-rays.');
  sheet('capsule', 'Tungsten-doped diamond', [['Thickness', '15.1 µm', 'S15'], ['Tungsten', '0.54 to 0.6 atom %', 'S16'], ['Radii', '1057.7 to 1072.8 µm', d]], 'Tungsten stops hard X-rays from heating the fuel too early.');
  sheet('capsule', 'Inner diamond', [['Thickness', '7.7 µm', 'S15'], ['Radii', '1050 to 1057.7 µm', d]], 'Keeps tungsten away from the fuel.');
  sheet('capsule', 'Fuel ice', [['Thickness', '64.5 µm', 'S14'], ['Fuel mass', '220 µg', 'S14'], ['Inner radius', '1050 − 64.5 = 985.5 µm', d]], 'Deuterium and tritium, frozen into an even layer.');
  sheet('capsule', 'Fuel vapour', [['Radius', '985.5 µm', d], ['Density', null, u]], 'Vapour that stands above the ice. It becomes the hot spot where fusion starts.');
  part('fillTube', 'Fill tube', 'fuel', 1, 'A tube far thinner than a hair brings the fuel into the capsule.', [
    ['Diameter', '2 µm', 'S15'], ['Diameter drawn', '20 µm, 10 times too wide', a], ['Direction drawn', 'Sideways', a], ['Material', null, u]
  ], 'At its true width the tube would vanish on the screen.');
  sheet('fillTube', 'Tube', [['Diameter', '2 µm', 'S15'], ['Glue mass, this batch', '3.4 ng', 'S15']], 'Even this small tube disturbs the implosion.');
  part('tent', 'Capsule tent', 'fuel', 2, 'Two plastic films hold the capsule in the centre of the hohlraum.', [
    ['Films', '2', 'S14'], ['Film thickness', '45 nm', 'S14'], ['Material', 'Formvar', 'S14'], ['Film drawn', '8 µm, about 180 times too thick', a], ['Shape drawn', 'Cone that touches the capsule', a]
  ], 'A 2017 paper gives 30 nm for its targets. The value here is for the 2022 shot.', { sources: ['S17'] });
  sheet('tent', 'Film', [['Thickness', '45 nm', 'S14']], 'Thinner than the wavelength of visible light.');

  // ---------- Beam path ----------
  part('injection', 'Oscillator and preamplifier', 'laser', 3, 'The pulse starts in an optical fibre with almost no energy. Two small amplifiers raise it before it enters the main laser.', [
    ['From the oscillator', '≈ 200 pJ', 'S13'], ['After the first amplifier', '≈ 10 mJ, 58 round trips', 'S13'], ['After the second amplifier', '≈ 6 J', 'S13'], ['Then split into', '4 beams, one quad', 'S13'], ['Shape', 'Schematic boxes', a]
  ], 'All 192 beams begin in one room, so they stay in step.');
  sheet('injection', 'Cabinet', [['Contents', 'Fibre oscillator, regenerative amplifier or rod amplifier', 'S13'], ['Size', null, u]], 'The label says which stage it is.');
  part('tsf', 'Transport spatial filter', 'laser', 1, 'A long vacuum tube with a lens at each end. Light is focused through a pinhole in the middle, which removes ragged parts of the beam.', [
    ['Lens focal length', '29.7 m', 'S13'], ['Length', '2 × 29.7 ≈ 59 m', d], ['Times the beam passes', '2', 'S13'], ['Tube drawn', 'Shortened', a]
  ], 'The new pulse enters here, 35 mm to the side of the outgoing focus.');
  sheet('tsf', 'Vacuum tube', [['Presentation', 'Double cone', a]], 'Air at the focus would break down into plasma.');
  sheet('tsf', 'Lenses', [['Focal length', '29.7 m', 'S13']], 'One at each end.');
  sheet('tsf', 'Pinhole plate', [['Injection offset', '35 mm', 'S13'], ['Hole drawn', 'Enlarged', a]], 'Stray light misses the hole.');
  part('powerAmp', 'Power amplifier', 'laser', 1, 'Flashlamps pump energy into glass slabs. The passing beam takes that energy with it.', [
    ['Slabs fitted', '5', 'S13'], ['Slab positions', '7', 'S13'], ['Times the beam passes', '2', 'S13']
  ], 'The two empty places per beam are part of a planned energy upgrade.', { sources: ['S24'] });
  part('mainAmp', 'Main amplifier', 'laser', 1, 'The beam crosses these slabs four times and gains most of its energy here.', [
    ['Slabs', '11', 'S13'], ['Times the beam passes', '4', 'S13'], ['Energy per beam, in and out of the main laser', '≈ 1 J to over 20 kJ', 'S2'], ['Flashlamps in the facility', '7,680', 'S9'], ['Slabs in the facility', '192 × (11 + 5) = 3,072', d], ['Slabs, LLNL fact sheet', 'More than 3,100', 'S9']
  ], 'The fact sheet and the slab count per beam do not quite agree. The sheet may include spares.');
  for (const id of ['powerAmp', 'mainAmp']) {
    sheet(id, 'Glass slabs', [['Material', 'Neodymium-doped glass', 'S2'], ['Size', '46 × 81 × 4 cm', 'S13'], ['Mass', 'About 42 kg', 'S13'], ['Tilt drawn', '57° between the beam and a line straight out of the slab face', a]], 'The tilt lets light of one polarisation through without reflection (Brewster’s angle).', 'slabs');
    sheet(id, 'Flashlamps', [['Length', '≈ 6 ft (1.8 m)', 'S13'], ['Diameter', '4 cm', 'S13'], ['Lamps drawn', 'Representative', a]], 'Xenon lamps on both sides light up the glass.', 'lamps');
    sheet(id, 'Amplifier frame', [['Shape', 'Schematic', a]], 'Real frames hold eight beams together.', 'ampframe');
  }
  part('csf', 'Cavity spatial filter', 'laser', 1, 'A second vacuum tube with a pinhole. The beam crosses it on every trip to and from the main amplifier.', [
    ['Length', '23.5 m', 'S13'], ['Lens focal length', '11.6 m', 'S13'], ['Times the beam passes', '4', d], ['Tube drawn', 'Shortened', a]
  ], 'It cleans the beam in the same way as the longer filter.');
  sheet('csf', 'Vacuum tube', [['Presentation', 'Double cone', a]], 'Air at the focus would break down into plasma.');
  sheet('csf', 'Lenses', [['Focal length', '11.6 m', 'S13'], ['Material', 'Fused silica', 'S13']], 'One at each end.');
  sheet('csf', 'Pinhole plate', [['Hole drawn', 'Enlarged', a]], 'Stray light misses the hole.');
  part('pockels', 'Optical switch', 'laser', 1, 'A crystal and a special mirror work as a gate. They keep the pulse inside for four trips through the main amplifier, then let it out.', [
    ['Name at NIF', 'Plasma electrode Pockels cell (PEPC)', 'S13'], ['Crystal', 'KDP plate', 'S13'], ['Time for one trip to the end and back', '280 ns', 'S13']
  ], 'A voltage across the crystal turns the polarisation of the light. The polariser reflects one polarisation and passes the other.');
  sheet('pockels', 'Pockels cell', [['Crystal', 'KDP', 'S13'], ['Frame', 'Schematic', a]], 'Thin plasma acts as a see-through electrode on each face.');
  sheet('pockels', 'Polariser', [['Function', 'Passes or reflects by polarisation', 'S13'], ['Angle drawn', '45°', a]], 'Sends the pulse either to mirror LM2 or out of the cavity.');
  part('mirrors', 'Mirrors', 'laser', 7, 'Mirrors fold the path inside the laser and steer the finished beam round to the chamber.', [
    ['LM1', 'Bendable mirror at the far end', 'S13'], ['LM2 and LM3', 'Beside the switch', 'S13'], ['LM4 and the next', 'Two mirrors in the switchyard', 'S13'], ['In the target bay', '2 or 3 more. LM8 is the last', 'S13'], ['Drawn after the laser', 'LM4, LM5, LM7 and LM8', a]
  ], 'LM1 changes shape to correct errors in the beam. LM8 is the last mirror and points the beam at the chamber centre.', { countNote: 'The number after the switchyard differs from beam to beam.' });
  sheet('mirrors', 'Mirror', [['Shape drawn', 'Square plate', a], ['Angles', 'Schematic', a]], 'The real mirrors are coated for infrared light.');
  part('pathLight', 'Light path', 'laser', 1, 'Follow one beam. Brick red stands for infrared light and violet for ultraviolet. Both are invisible in reality.', [
    ['Total path', '1,500 m', 'S9'], ['Main amplifier passes', '4', 'S13'], ['Power amplifier passes', '2', 'S13'], ['Passes drawn', 'On top of each other', a], ['Colour change', 'In the final optics', 'S13']
  ], 'Order: filter, power amplifier, switch, main amplifier four times, switch, power amplifier, filter, mirrors, final optics, target.');
  sheet('pathLight', 'Infrared beam', [['Wavelength', '1,053 nm', 'S23'], ['Energy, all beams, 2008 test', '4.2 MJ', 'S13']], 'Only part of the infrared energy becomes ultraviolet light.');
  sheet('pathLight', 'Ultraviolet beam', [['Wavelength', '351 nm', ['S14', 'S23']], ['Design energy, all beams', '1.8 MJ', 'S13']], 'Shorter light drives the target better.');
  part('pathEnd', 'Final optics and chamber', 'laser', 1, 'The beam changes colour, passes the lens and reaches the target. Go to the chamber view for the real arrangement.', [
    ['Chamber inside diameter', '10 m', 'S1'], ['Drawing', 'Symbol only', a]
  ], 'This symbol is not to scale with the laser beside it.');
  sheet('pathEnd', 'Final optics', [['Real arrangement', 'See the chamber view', a]], 'One box stands for the whole assembly.');
  sheet('pathEnd', 'Chamber symbol', [['Real size', '10 m inside', 'S1']], 'Half a sphere, so the focus stays visible.');

  // ---------- Facility ----------
  part('laserBays', 'Laser bays', 'site', 2, 'Two long halls hold the main lasers. Each has 96 beams, packed eight at a time in 12 bundles.', [
    ['Length', '122 m', 'S9'], ['Beams per bay', '96', 'S2'], ['Groups per bay', '2 clusters × 6 bundles × 8 beams', 'S2'], ['Width and height', null, u], ['Position drawn', 'Schematic, side by side', a]
  ], 'LLNL’s chamber map puts the control room at 90°. Placing the bays on that side is a drawing choice.', { sources: ['S5'] });
  sheet('laserBays', 'Hall floor', [['Length', '122 m', 'S9'], ['Width drawn', '24 m', a]], 'Walls and roof are left out.');
  sheet('laserBays', 'Beam bundles', [['Per bay', '12', 'S2'], ['Beams in each', '8', 'S2'], ['Cross-section drawn', '1.3 × 2.6 m', a]], 'Each bar stands for eight beams. It rests on the floor in the drawing.');
  part('switchyards', 'Switchyards', 'site', 2, 'Mirrors here turn the flat rows of beams into a ball of beams that all point inwards.', [
    ['Switchyards', '2', 'S5'], ['Side of the chamber', 'Switchyard 1 at 0°, switchyard 2 at 180°', 'S5'], ['Bundle split', 'Upper quad and lower quad', 'S2'], ['Height', '30 m', 'S9'], ['Length and width', null, u], ['Shape drawn', 'Open frame', a]
  ], 'Each bundle splits in two: one quad goes to the top of the chamber, one to the bottom.');
  sheet('switchyards', 'Steel frame', [['Shape', 'Schematic', a]], 'Real mirror towers fill this space.');
  part('targetBay', 'Target bay', 'site', 1, 'A round concrete hall around the chamber. Its thick wall keeps neutrons in.', [
    ['Diameter', '30 m', ['S8', 'S9']], ['Drawn as', 'Inside diameter', a], ['Height', '30 m', 'S8'], ['Wall', '2 m', 'S9'], ['Height of the chamber in the hall', null, u], ['Height drawn', 'Chamber at mid-height', a]
  ], 'Floors at several levels surround the chamber. Their as-built heights are not public in the sources used here.', { basis: 'spec' });
  sheet('targetBay', 'Concrete wall', [['Thickness', '2 m', 'S9'], ['Opening drawn', 'Front third removed', a]], 'Beam tubes pass through openings that are not drawn.');
  part('siteChamber', 'Chamber in the hall', 'site', 1, 'The 10 m target chamber at the same scale as the buildings.', [
    ['Inside diameter', '10 m', 'S1'], ['Outside diameter with concrete', '2 × 5.50 = 11.0 m', d]
  ], 'Open the chamber view to look inside.', { basis: 'spec' });
  sheet('siteChamber', 'Chamber', [['Shape', 'Plain sphere', a]], 'Ports appear in the chamber view.');
  sheet('siteChamber', 'Column', [['Shape and height drawn', 'Plain ring down to the floor', a]], 'Stands for the pedestal. Its real height is not published.');

  // Rows that differ from piece to piece.
  const byId = Object.fromEntries(PARTS.map((p) => [p.id, p])), P = root.NIF_PORTS;
  Object.assign(byId.instruments, { piecesHead: 'What each one does', pieces: Object.fromEntries([
    ['Dante 1 · 143-274', 'X-ray power from the lower hohlraum opening. This gives its temperature'], ['Dante 2 · 064-350', 'The same from above'],
    ['SXI upper · 018-123', 'X-ray picture of the upper entrance hole'], ['SXI lower · 161-326', 'X-ray picture of the lower entrance hole'],
    ['GRH · 064-020', 'Gamma rays, for the time and length of the burn'], ['MRS · 077-324', 'Neutron energies, for how dense the fuel got'],
    ['ARIANE · 090-089', 'X-ray pictures in quick succession, at high neutron yield'], ['DIXI · 090-100', 'Very fast X-ray pictures of the shape of the implosion']
  ].map(([k, v]) => [k, [['Measures', v, v ? 'S12' : u], ['Port', k.split(' · ')[1], 'S5']]])) });
  if (P) {
    const at = (t, f) => [['Direction, from the top / around', `${t}° / ${f}°`, 'S4']];
    for (const id of ['beams', 'foa']) Object.assign(byId[id], { piecesHead: 'Where each quad enters', pieces: Object.fromEntries(P.QUADS.map(([n, q, t, f]) => [q, [['Port', String(n), ['S4', 'S5']], ...at(t, f)]])) });
    Object.assign(byId.beamPorts, { piecesHead: 'Where each port is', pieces: Object.fromEntries([...P.QUADS.map(([n, , t, f]) => ['Port ' + n, at(t, f)]), ...P.DIRECT.map(([n, t, f]) => ['Port ' + n, at(t, f)])]) });
  }

  const JOINS = [
    ['shell', 'shield', 'The concrete is sprayed onto steel bars around the aluminium.', 'S6'],
    ['shell', 'firstWall', 'The panels hang inside the wall.', 'S7'],
    ['shell', 'pedestal', 'The sphere stands on its concrete pedestal.', 'S6'],
    ['shell', 'beamPorts', 'Beam ports are openings through the wall.', 'S1'],
    ['shell', 'diagPorts', 'Diagnostic ports are openings through the wall.', 'S1'],
    ['foa', 'beamPorts', 'One final optics assembly sits on each of the 48 ports in use.', ['S2', 'S13']],
    ['beams', 'foa', 'Each assembly focuses four beams.', 'S13'],
    ['beams', 'target', 'All beams converge on the target at the centre.', 'S13'],
    ['tarpos', 'shell', 'The positioners enter at the equator.', 'S10'],
    ['tarpos', 'target', 'The arm holds the target at the chamber centre.', 'S10'],
    ['dims', 'diagPorts', 'Three manipulators use ports 0-0, 90-078 and 90-315.', 'S11'],
    ['instruments', 'diagPorts', 'Fixed diagnostics sit on their own ports.', 'S5'],
    ['alignment', 'target', 'The alignment sensor looks at the target from four directions.', 'S12'],
    ['target', 'hohlraum', 'The same object, drawn 1000 times larger in the target view.', d],
    ['hohlraum', 'leh', 'One entrance window closes each end.', 'S18'],
    ['hohlraum', 'tmp', 'The aluminium can surrounds and aligns the hohlraum.', 'S17'],
    ['tmp', 'arms', 'A cooling arm grips each end of the package.', 'S18'],
    ['tarpos', 'arms', 'The arms connect to the cold end of the positioner.', 'S20'],
    ['targetBeams', 'leh', 'All beams enter through the two holes.', 'S14'],
    ['targetBeams', 'hohlraum', 'Beams stop on the inside of the wall, which then glows in X-rays.', 'S14'],
    ['beams', 'targetBeams', 'The same 192 beams at the target scale.', 'S5'],
    ['capsule', 'tent', 'Two films hold the capsule between them.', 'S14'],
    ['tent', 'hohlraum', 'The films are fixed to the hohlraum assembly. The exact joint is not drawn.', 'S14'],
    ['capsule', 'fillTube', 'The tube brings fuel through the diamond shell.', 'S15'],
    ['injection', 'tsf', 'A small mirror sends the pulse into the filter near its focus.', 'S13'],
    ['tsf', 'powerAmp', 'The beam passes between filter and amplifier once each way.', 'S13'],
    ['powerAmp', 'pockels', 'Mirror LM3 and the polariser link the amplifier to the switch.', 'S13'],
    ['pockels', 'csf', 'The switch opens onto the cavity filter.', 'S13'],
    ['csf', 'mainAmp', 'The main amplifier follows the filter.', 'S13'],
    ['mainAmp', 'mirrors', 'Mirror LM1 closes the far end of the cavity.', 'S13'],
    ['mirrors', 'tsf', 'Mirror LM4 receives the finished beam from the filter.', 'S13'],
    ['mirrors', 'pathEnd', 'Mirror LM8 points the beam at the chamber.', 'S13'],
    ['pathLight', 'pathEnd', 'The light changes colour in the final optics.', 'S13'],
    ['pathEnd', 'foa', 'The symbol stands for one of the 48 assemblies.', a],
    ['laserBays', 'switchyards', 'Each bundle leaves the bay and splits in a switchyard.', 'S2'],
    ['laserBays', 'mainAmp', 'The amplifiers of every beam stand in the laser bays.', 'S2'],
    ['switchyards', 'targetBay', 'Beams cross from the switchyards into the target bay.', 'S13'],
    ['targetBay', 'siteChamber', 'The chamber stands inside the hall.', 'S8'],
    ['siteChamber', 'shell', 'The same chamber, opened in the chamber view.', d]
  ].map(([x, y, n, tag]) => { for (const p of PARTS) if ([x, y].includes(p.id)) p.connects.push(p.id === x ? y : x); return [x, y, n, Array.isArray(tag) ? tag : [tag]]; });

  const ORDER = {
    foa: { tag: a, steps: [
      { subs: ['4 module housings'], say: 'Lift the four housings away to uncover the optics' },
      { subs: ['4 vacuum windows', '2 polarisation rotators'], say: 'Separate the vacuum windows and the two rotators' },
      { subs: ['4 doubler crystals', '4 phase plates', '4 tripler crystals'], say: 'Separate the crystals and the phase plates between them' },
      { subs: ['4 focus lenses', '4 main debris shields', '4 disposable shields'], say: 'Separate the lenses and the two layers of debris shields' }
    ] },
    leh: { tag: a, steps: [
      { subs: ['Storm window'], say: 'Lift off the storm window' },
      { subs: ['Pressure window'], say: 'Lift off the pressure window with its washer' },
      { subs: ['Gold washer'], say: 'Lift off the gold washer that sets the hole' }
    ] },
    hohlraum: { tag: a, steps: [{ subs: ['Upper half', 'Lower half'], say: 'Pull the two halves apart along the axis' }] },
    tmp: { tag: a, steps: [
      { subs: ['Diagnostic band'], say: 'Move the band clear of the middle' },
      { subs: ['Upper can', 'Lower can'], say: 'Pull the two cans apart along the axis' }
    ] },
    capsule: { tag: a, steps: [
      { subs: ['Outer diamond'], say: 'Show the outer diamond on its own. The real layers are bonded' },
      { subs: ['Tungsten-doped diamond'], say: 'Show the tungsten-doped layer' },
      { subs: ['Inner diamond'], say: 'Show the inner diamond' },
      { subs: ['Fuel ice'], say: 'Show the ice layer beside the vapour it encloses' }
    ] }
  };
  const GLOSSARY = [
    ['Hohlraum', 'A small metal can that turns laser light into X-rays. German for hollow space.'],
    ['Quad', 'Four laser beams that travel together and enter through one port.'],
    ['Indirect drive', 'The laser heats a metal can, and X-rays from the can compress the capsule.'],
    ['Direct drive', 'The laser shines straight on the capsule.', /\bdirect[ -]drive\b/i],
    ['Tritium', 'The heaviest form of hydrogen, with two neutrons. It is radioactive.'],
    ['Deuterium', 'A form of hydrogen with one neutron.'],
    ['Polarisation', 'The direction in which the electric field of light swings.', /\bpolarisation\b/i],
    ['KDP', 'Potassium dihydrogen phosphate, a crystal that can change the colour or polarisation of light.'],
    ['Shot', 'One firing of the laser at one target. A code such as N221204 names one shot.', /\bshot\b/i],
    ['Cryogenic', 'Kept at a very low temperature.'],
    ['Louvred', 'Made of overlapping slats, like a window blind.'],
    ['Hot spot', 'The hot centre of the squeezed fuel, where fusion starts.']
  ].map(([term, def, match]) => ({ id: term.toLowerCase().replace(/\W+/g, '-'), term, def, match: match || new RegExp('\\b' + term + 's?\\b', 'i') }));
  const NOT_DRAWN = [
    ['Floors, stairs and beam tubes around the chamber', 'As-built levels are not in the sources used here.', u],
    ['17 lateral restraints', 'Their number is published but not their positions.', 'S6'],
    ['Neutron time-of-flight detectors', 'They stand about 18 to 24 m from the target, outside the chamber view.', 'S12'],
    ['Vacuum pumps and target loading station', 'Published only in design-stage descriptions.', 'S20'],
    ['Port flanges, bolts and seals', 'No public hardware table was found.', u],
    ['Beam correction and measuring packages', 'Left out to keep the path readable.', 'S13'],
    ['Short-pulse beamlines (ARC)', 'A separate system that uses two beams of quad Q35T.', 'S12']
  ];
  const HEADLINE = [['Laser beams', '192', 'S2'], ['Chamber inside diameter', '10 m', 'S1'], ['Design laser energy', '1.8 MJ', 'S13'], ['Highest fusion yield', '8.6 MJ', 'S21']];
  // The Lawson chart. Times in S22: the energy confinement time for magnetic machines, the measured burn duration for
  // inertial ones. So each family has its own ignition curve. Both are calculated here, and checks/lawson.mjs repeats that.
  // N210808 is the last NIF shot for which the paper gives a triple product.
  const LAWSON = {
    shot: 'N210808', date: '2021-08-08', burn_s: 8.9e-11, nTau_m3s: 1.4e21,
    lead: 'Temperature runs across and the triple product runs up: density × temperature × time. NIF and magnetic machines both fit on this chart, but each has its own ignition line.',
    t: [1, 100], n: [1e19, 1e23],
    curves: [
      { id: 'inertial', name: 'Ignition line, inertial', label: ['Inertial ignition', 6.6, 5e22], tag: ['derived', 'S22'], phi: 1.4, theta: 0.93,
        what: 'For NIF and other implosions. 12 T² × 2φ/θ ÷ (reaction rate × alpha energy), with φ = 1.4 and θ = 0.93',
        points: [[3, 4.95e22], [4, 2.75e22], [5, 1.88e22], [6, 1.45e22], [7, 1.2e22], [8, 1.06e22], [10, 9.03e21], [12, 8.46e21], [14, 8.36e21], [17, 8.73e21], [20, 9.48e21], [25, 1.13e22], [30, 1.38e22], [40, 2.05e22], [50, 2.97e22], [70, 5.63e22]] },
      { id: 'magnetic', name: 'Ignition line, magnetic', label: ['Magnetic ignition', 24, 2.1e21], tag: ['derived', 'S22'],
        what: 'For tokamaks and stellarators. 3 T² ÷ (reaction rate × alpha energy ÷ 4 − X-ray losses), for a clean and even plasma',
        points: [[4.6, 3.64e22], [5, 1.64e22], [6, 7.55e21], [7, 5.26e21], [8, 4.24e21], [10, 3.35e21], [12, 3.04e21], [14, 2.95e21], [17, 3.04e21], [20, 3.28e21], [25, 3.9e21], [30, 4.74e21], [40, 7.03e21], [50, 1.02e22], [70, 1.94e22], [100, 4.22e22]] }
    ],
    points: [
      { name: 'NIF N210808', what: 'inertial, 8 August 2021', t: 10.9, n: 1.6e22, tag: 'S22', kind: 'own', at: [0, -12, 'middle'] },
      { name: 'Z machine', what: 'inertial with a magnetic field, 2018', t: 2.6, n: 1.1e21, tag: 'S22', kind: 'ref' },
      { name: 'JET', what: 'magnetic, tokamak, 1991', t: 18.6, n: 6.1e20, tag: 'S22', kind: 'ref', at: [-8, 4, 'end'] },
      { name: 'TFTR', what: 'magnetic, tokamak, 1995', t: 43, n: 7.9e20, tag: 'S22', kind: 'ref' },
      { name: 'W7-X', what: 'magnetic, stellarator, 2017', t: 3.5, n: 6.2e19, tag: 'S22', kind: 'ref' }
    ],
    notes: [
      ['How to compare. The word “time” means two things here. In a magnetic machine it is how long the plasma keeps its heat. At NIF it is how long the burn lasts: 8.9 × 10⁻¹¹ s for this shot. Read each point against the line of its own family.', ['S22']],
      ['Why such a short time is enough. The fuel is extremely dense. 1.4 × 10²¹ ÷ 8.9 × 10⁻¹¹ gives about 1.6 × 10³¹ ions per cubic metre. That is almost 400 billion times the 4.1 × 10¹⁹ of the JET point.', ['S22']],
      ['Temperatures differ too. The NIF value is an average over the burn. The JET and TFTR values belong to the centre of the plasma.', ['S22']],
      ['What the point shows. N210808 was the first NIF shot above the inertial line. The fuel heated itself, but it did not yet release more energy than the laser delivered. Shot N221204 did that in December 2022.', ['S22', 'S14']],
      ['Why later shots are missing. The paper stops at N210808. A stronger burn pushes the fuel apart sooner, so the triple product falls while the yield rises.', ['S22']]
    ]
  };
  // Install lists only joints that open in this drawing. Each kit line names a drawn sub-part, the number drawn in one
  // joint and its name on the page. A component appears in one joint only, so the totals never count it twice.
  const INSTALL = {
    release: { status: 'Reference only', rev: 'Study R1', date: '2026-12-24', config: 'NIF study model',
      note: 'These joints show where the model comes apart. They are not an installation procedure. Quantities are the numbers drawn. The sources used here give no fasteners, torques or handling steps.' },
    groups: [{ id: 'optics', name: 'Final optics', size: 'Chamber view' }, { id: 'target', name: 'Target', size: 'Target view, drawn 1000 times larger' }],
    joints: [
      { id: 'foa-modules', group: 'optics', name: 'Optics modules on the frame', where: 'One quad. All 48 assemblies are drawn alike', show: ['foa', 'Q15T'],
        ends: ['Mounting frame on the port', 'Four optics modules'], note: 'The published description says the frame holds four modules on the port. The joint itself is schematic.', tags: ['S13', a],
        kit: [['foa', 'Mounting frame', 1, 'Mounting frame'], ['foa', '4 module housings', 4, 'Module housing']],
        gaps: [['Fasteners', 'Type, thread, grade and torque'], ['Seal', 'Seal type, material and replacement rule'], ['Alignment', 'Datum and permitted error'], ['Lifting', 'Mass and lifting points']] },
      { id: 'foa-optics', group: 'optics', name: 'Optics stack in the modules', where: 'One quad. All 48 assemblies are drawn alike', show: ['foa', 'Q15T'],
        ends: ['Four optics modules', 'Eight kinds of optic, in beam order'], note: 'The order of the optics is published. How each optic is held is not drawn.', tags: ['S13', a],
        kit: [['foa', '4 vacuum windows', 4, 'Vacuum window'], ['foa', '2 polarisation rotators', 2, 'Polarisation rotator'], ['foa', '4 doubler crystals', 4, 'Doubler crystal'], ['foa', '4 phase plates', 4, 'Phase plate'],
          ['foa', '4 tripler crystals', 4, 'Tripler crystal'], ['foa', '4 focus lenses', 4, 'Focus lens'], ['foa', '4 main debris shields', 4, 'Main debris shield'], ['foa', '4 disposable shields', 4, 'Disposable debris shield']],
        gaps: [['Mounts', 'How each optic is held and located'], ['Cleanliness', 'Handling class and inspection limits'], ['Exchange', 'When each optic is replaced']] },
      { id: 'hohlraum-halves', group: 'target', name: 'Hohlraum halves', where: 'Middle of the hohlraum', show: ['hohlraum', 'Around the capsule'],
        ends: ['Upper half', 'Lower half'], note: 'The two halves are published. The shape of the joint between them is not drawn.', tags: ['S17', a],
        kit: [['hohlraum', 'Upper half', 2, 'Hohlraum half']], gaps: [['Joint', 'Fit and adhesive between the halves'], ['Alignment', 'Permitted offset of the two halves']] },
      ...[['upper', 'Upper end'], ['lower', 'Lower end']].map(([k, label]) => ({ id: 'window-' + k, group: 'target', name: label + ', entrance window', where: label + ' of the hohlraum', show: ['leh', label],
        ends: ['Hohlraum end', 'Washer and two window films'], note: 'The storm window has a holder that is not drawn.', tags: ['S18', a],
        kit: [['leh', 'Gold washer', 1, 'Gold washer'], ['leh', 'Pressure window', 1, 'Pressure window'], ['leh', 'Storm window', 1, 'Storm window']],
        gaps: [['Bond', 'How washer and films are attached'], ['Leak test', 'Method and limit at low temperature']] })),
      { id: 'thermal-package', group: 'target', name: 'Thermal package round the hohlraum', where: 'Around the hohlraum', show: ['tmp', 'Around the hohlraum'],
        ends: ['Upper and lower can', 'Diagnostic band'], note: 'The cans surround and align the hohlraum. Their shape is simplified.', tags: ['S17', 'S18', a],
        kit: [['tmp', 'Upper can', 2, 'Can'], ['tmp', 'Diagnostic band', 1, 'Diagnostic band']], gaps: [['Joint', 'Fit between cans and band'], ['Gas and wires', 'Fill lines, heaters and sensors']] },
      ...[['upper', 'Upper arm'], ['lower', 'Lower arm']].map(([k, label]) => ({ id: 'arm-' + k, group: 'target', name: label + ' on the thermal package', where: label, show: ['arms', label],
        ends: ['End of the thermal package', 'Silicon cooling arm'], note: 'A cooling arm grips each end of the package. The grip is drawn as plain contact.', tags: ['S18', a],
        kit: [['arms', 'Silicon arm', 1, 'Silicon arm']], gaps: [['Grip', 'Contact force and shape of the fingers'], ['Cooling', 'Approved temperature limits']] }))
    ]
  };
  const VESSEL_VIEW = { label: 'Chamber wall', parts: ['shell', 'shield', 'firstWall'] };
  root.MACHINE_DOCS = { VESSEL_VIEW, STAGES, SOURCES, GROUPS, PARTS, JOINS, ORDER, SUBMAP, SUBDOCS, GLOSSARY, NOT_DRAWN, HEADLINE, LAWSON, INSTALL };
})(typeof window !== 'undefined' ? window : globalThis);
