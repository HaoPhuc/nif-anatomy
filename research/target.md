# NIF research pass: target, positioner, diagnostics, performance

Reference configuration: shot **N221204** (5 December 2022, Hybrid-E). Values that come from N210808, from another design or from generic NIF target hardware are labelled.

## Sources

| id | Title | Publisher / authors | URL opened | Document date | Accessed | Locator notes |
|---|---|---|---|---|---|---|
| H1 | Achievement of Target Gain Larger than Unity in an Inertial Fusion Experiment (PRL 132, 065102) | Abu-Shawareb et al., APS, open access | https://link.aps.org/pdf/10.1103/PhysRevLett.132.065102 | 5 Feb 2024 | 2026-12-22 | pp. 065102-2/3, Fig. 1, Table I, App. A-C |
| H2 | Observations and properties of the first laboratory fusion experiment to exceed target gain of 1 (LLNL-JRNL-856035, PRE 109, 025203) | Pak et al., LLNL | https://www.osti.gov/servlets/purl/2377242 | 17 Oct 2023 (manuscript) | 2026-12-22 | Fig. 1, App. Table I |
| H3 | Design of the first fusion experiment to achieve target energy gain G>1 (PRE 109, 025204) | Kritcher et al. | https://link.aps.org/accepted/10.1103/PhysRevE.109.025204 | 5 Feb 2024 | 2026-12-22 | Fig. 1, "Experimental design", Appendix |
| H4 | Experimental achievement and signatures of ignition at the NIF (PRE 106, 025202) | Zylstra et al. | https://link.aps.org/accepted/10.1103/PhysRevE.106.025202 | 8 Aug 2022 | 2026-12-22 | Sec. I (N210808) |
| H5 | Continuing progress toward fusion energy breakeven and gain as measured against the Lawson criteria (arXiv:2505.03834v6) | Wurzel, Hsu | https://arxiv.org/pdf/2505.03834 | 7 Nov 2025 | 2026-12-22 | Sec. III, Tables III, IV |
| H6 | NIF User Guide (LLNL-TM-867195) | LLNL | https://nifuserguide.llnl.gov/sites/nifuserguide/files/2024-08/NIF-User-Guide-Revised-8-9-2024.pdf | 9 Aug 2024 | 2026-12-22 | Sec. 4, 5.3, 5.4, 6, 7, App. E |
| H7 | Design of the NIF Cryogenic Target System (LLNL-JRNL-404974) | Gibson et al. | https://www.osti.gov/servlets/purl/958187 | about 2008 (design-era) | 2026-12-22 | Sec. II, Fig. 1 |
| H8 | Importance of limiting hohlraum leaks at cryogenic temperatures on NIF targets (HPLSE 5, e19) | S. Bhandarkar et al. | https://www.cambridge.org/core/services/aop-cambridge-core/content/view/2F53CD97D5DCB494E70C1E428F6D056F/S2095471917000196a.pdf | 2017 | 2026-12-22 | pp. 2-6 |
| H9 | LLNL-JRNL-857363 (targets in a magnetic field) | S. Bhandarkar et al. | https://www.osti.gov/pages/servlets/purl/2229990 | 16 Nov 2023 | 2026-12-22 | target description |
| H10 | Non-destructive analysis of DU content in the NIF hohlraums (LLNL-TR-680561) | Gharibyan, Moody, Shaughnessy | https://www.osti.gov/servlets/purl/1236740 | 16 Dec 2015 | 2026-12-22 | p. 1 |
| H11 | Achieving Fusion Ignition | LLNL | https://lmf.llnl.gov/science/achieving-fusion-ignition (redirect from lasers.llnl.gov) | latest event listed 18 Oct 2026 | 2026-12-22 | yield and energy sentences checked against the downloaded HTML |
| H12 | Targets (How NIF works) | LLNL | https://lasers.llnl.gov/about/how-nif-works/beamline/targets | undated | 2026-12-22 | generic, older dimensions |
| H13 | CAD Model and Visual Assisted Control System for NIF Target Area Positioners (UCRL-CONF-235368) | LLNL | https://www.osti.gov/servlets/purl/922791 | about 2007 | 2026-12-22 | abstract, introduction |
| H14 | NIF target motion and character vibration, thesis (LLNL-TH-834817) | T. Neabeack | https://www.osti.gov/servlets/purl/1866538 | 5 May 2022 | 2026-12-22 | introduction |
| H15 | Resolving discrepancies in bang-time predictions... Build-A-Hohlraum campaign (arXiv:2501.10350) | LLNL-led authors, preprint | https://arxiv.org/pdf/2501.10350 | 2025 (marked "work in progress") | 2026-12-22 | Sec. on LEH hardware, FIG. 3-4 |

## Radial build of the N221204 capsule (the most useful item)

As-built layer thicknesses are from H2 App. Table I, capsule batch 952-01. Radii are **derived** here by adding thicknesses to the published 1050 um inner radius.

| Region (centre outward) | Inner radius (um) | Outer radius (um) | Thickness (um) | Source |
|---|---|---|---|---|
| DT vapour | 0 | 985.5 (derived) | 985.5 | H1 (vapour in equilibrium) |
| Solid DT ice, 220 ug | 985.5 (derived) | 1050 | 64.5 (H1); 65 (H3) | H1 p. -2, H3 |
| HDC, undoped inner | 1050 | 1057.7 | 7.7 (H2); 8 (H1) | H2 Table I, H1 p. -2/3 |
| HDC, W-doped, 0.6 at.% W (0.54-0.6 in H3) | 1057.7 | 1072.8 | 15.1 (H2); 15 (H1) | H2, H1, H3 App. |
| HDC, undoped outer | 1072.8 | 1135.4 | 62.6 (H2); 63 (H1) | H2, H1 |
| Total HDC | 1050 | 1135.4 | 85.4 (H2); 85 (H3) | H3 Fig. 1 labels 1135 um |

Note: H1 calls it a "2.1-mm-diameter HDC ablator capsule", which equals the **inner** diameter (2 x 1.05 mm). The outer diameter from the layers is about 2.27 mm (derived). Draw 2.27 mm outside.

## Facts

| Item | Value as stated | What it measures | Source + locator | Verbatim fragment | Status |
|---|---|---|---|---|---|
| Hohlraum size | 6.4 mm diameter, 11.24 mm tall | N221204 and N210808 cylinder | H1 p. -2; H3 | "6.4-mm-diameter and 11.24-mm-tall gold-lined depleted uranium" | read |
| Hohlraum material | DU with gold lining | wall | H1 p. -2 | "gold lining on the inside surface of the uranium" | read |
| Wall layers (DU design, 2015; not shot-specific) | Au about 0.7 um inside, DU about 7 um, Au about 22 um outside | wall build | H10 p. 1 | "thin layer of DU, ~7 um thick, on the inner surface" | read (generic) |
| Hohlraum wall total (2017, Au or Au-U) | about 30 um | wall thickness | H8 p. 2 | "a thin (about 30 um) walled structure" | read (generic) |
| Gas fill | 0.3 mg/cc He | hohlraum tamping gas | H1 p. -2; H3 | "filled with 0.3 mg=cc of pure He gas" | read |
| LEH diameter | 3.1 mm (reduced from 3.65 mm) | each of 2 laser entrance holes | H1 App. A (N210808); H4 Sec. I | "from 3.65 to 3.1 mm" | read (N210808 design; H3 Fig. 1 labels 1.55 mm, consistent as a radius) |
| LEH definition hardware | separate gold washer | sets the hole in the TMP-type target | H15 | "defined by a separate gold washer" | read (generic) |
| LEH pressure window | 500 nm polyimide + 25 nm Al, on 120 um Al washer | holds He | H8 p. 6; H15 | "500 nm polyimide membrane with a 25 nm of Al" | read (generic) |
| Storm window | about 700 um outside the pressure membrane; 100 nm polyimide + 32 nm carbon | stops condensation on LEH window | H15 | "installed ~700um outside the pressure membrane" | **conflicting**: H15 says "100 nm" in one place and "100 um" polyimide in another |
| Diagnostic side windows | Mylar (2017); three equatorial windows redesigned for N210808 | TMP/hohlraum ports | H8 p. 2; H1 App. A; H4 | "Diagnostic ports on the side of the TMPs" | read |
| TMP | precision-machined Al can, two halves, flange for Si cooling arms, heaters and sensors | support and thermal package | H8 p. 2; H9; H15 | "placing it inside a precision-machined Al can" | read (generic) |
| TMP shell | about 150 um | TMP thickness | H9 | "~150um thick TMP shell" | read (generic) |
| Cooling arms | pair of silicon thermal arms, one on each end | cryogenic cooling and mount | H15; H8; H6 Sec. 5 | "a pair of silicon thermal arms" | read (generic) |
| Arm shielding | dimpled thin Al on flat arms; beehive-shaped shields over wires | unconverted 1-omega light | H6 (cooling arms paragraph) | "flat cooling arms are covered with thin dimpled aluminum" | read |
| Outer band | aluminium diagnostic band around the TMP | surround | H15 | "surrounded by an aluminum diagnostic band" | read (generic) |
| Layer temperature | about 18 K (18.3 K example); held 18 to 20 K; below 20 K | target temperature | H7; H8; H12; H6 Sec. 7 | "raise and control the target hohlraum temperature ... (~18 K)" | read (generic, not N221204 value) |
| Tent | two Formvar membranes, 45 nm each | capsule support | H1 p. -2 | "between two 45-nm-thickness tent Formvar membranes" | **conflicting**: H8 (2017) says 30 nm |
| Fill tube | 2 um diameter (was 5 um) | DT fill | H2 Table I; H4; H1 App. A | "Fill tube diameter (um) 2" | read |
| Capsule | nanocrystalline HDC, 4.25 mg (4253.1 ug) | ablator | H1; H2 | "nanocrystalline HDC of mass 4.25 mg" | read |
| Thickness vs N210808 | +5.75 um (H3); about 6 um, 7% (H1); average 85.4 vs 79.5 um (H2) | ablator | H3, H1, H2 | "by 5.75um (N221204)" | read |
| N210808 ablator, for comparison | 79 um; 6 / 18.7 / 54.9 um; W 0.44 at.% | N210808 layers | H2 Table I (batch 789-08); H3 App. | "79um for N210808 and 85um" | read |
| Beam cones | inner 23 and 30 deg, outer 44 and 50 deg from vertical; H6 gives 23.5, 30, 44.5, 50 | four cones per end | H1 p. -2; H6 Sec. 4 | "inner beams 23 and 30 and outer beams 44 and 50" | read |
| Laser | 2.05 MJ, 440 TW peak, 351 nm | N221204 drive | H1 Table I, App. B | "2.05 MJ (351 nm), 440 TW peak power" | read |
| Pulse change | peak +300 ps, trough +150 ps vs N210808 | pulse shape | H3 | "extending the "Peak" of the pulse by 300 ps" | read |
| Cross-beam transfer detuning | 2.75 A (1.8 A on N210808) | inner minus outer wavelength | H3 | "=2.75A for N221204" | read |
| Coupling, backscatter | 98% +/- 0.6% coupled; SBS 42 +/- 11 kJ; SRS 6 +/- 1 kJ | laser-hohlraum | H1 p. -3 | "coupled to the hohlraum, due to SBS" | read |
| Energy balance (simulation) | wall 54.1% (4.4% Au, 49.7% DU), LEH loss 25.2%, He 4.5%, capsule 16.2% | where laser energy goes | H3 App. "Energy Balance" | "16.2% is absorbed by the capsule" | read |
| Drive temperature | 313 eV | peak radiation temperature | H1 Table I | "Drive Trad (eV) ... 313" | read |
| Implosion velocity | 380-400 km/s (design) | shell speed | H3; H1 | "plosion velocities (vimp 380-400km/s)" | read |
| Yield, gain | 3.1 +/- 0.16 MJ, gain 1.5 (LLNL page: 3.15 MJ) | N221204 | H1; H11 | "3.15 megajoules (MJ) of fusion energy output" | read (rounding differs) |
| Ion temperature | DT 13.1 +/- 0.7 keV; DD 12 +/- 1 keV | burn-averaged, apparent | H1 Table I | "TDT (keV) ... 13.1" | read |
| Burn width | 75 +/- 15 ps | neutron emission duration | H1 Table I (H2: 74 +15/-5) | "tBW (ps) ... 75" | read |
| Hot-spot pressure | 608 +56/-59 Gbar (H1); 600 Gbar (H2) | inferred stagnation pressure | H1 Table I; H2 | "were inferred to be 125 kJ and 600 Gbar" | read |
| Areal density, burn-up | hot spot about 0.44 g/cm2; burn-up 4.33% | hot spot, fuel | H1 Table I | "Burn-up fraction (%) ... 4.33" | read |
| Hot-spot energy | 125 kJ (H2) | inferred | H2 | "hot spot energy and pressure were inferred" | read |

### Lawson-chart point

| Item | Value | Source + locator | Status |
|---|---|---|---|
| NIF row plotted as terminal ICF point: **N210808** (2021-08-08) | Tin 10.9 keV; pstag 561 Gbar; tau_stag 8.9e-11 s; Ein 1.9e6 J; Y 1.3e6 J; Pstag tau_stag 49.28 atm s; n tau_stag 1.4e21 m^-3 s; n T tau_stag 1.6e22 keV m^-3 s | H5 Table III, p. 8 | read |
| NIF **N221204** (2022-12-05), gain only | Ein 2.0e6 J; Y 3.1e6 J; Qsci 1.51. No Tin, pstag, tau_stag or n T tau_stag listed | H5 Table IV | read |
| Why N210808 and not later | beyond ignition, faster disassembly lowers tau_stag, so triple product stops being a useful metric | H5 Sec. III ("shot N210808 is the terminal data point for NIF") | read |

Definition: tau_stag is the measured stagnation time, the full width at half maximum of the burn duration; pstag is the inferred stagnation pressure; the triple product column is n T tau_stag in keV m^-3 s (H5 Sec. III C, Table III). Since this update H5 raises the ICF ignition threshold by a factor of 3 instead of dividing measured tau_stag by 3, so ICF points sit 3x higher than in the 2022 paper (arXiv:2105.10954).

### Ignition record list (H11)

| Date | Laser (MJ) | Yield (MJ) | Note |
|---|---|---|---|
| 5 Dec 2022 | 2.05 | 3.15 | first |
| 30 Jul 2023 | 2.05 | 3.88 | |
| 8 Oct 2023 | 1.9 | 2.4 | |
| 30 Oct 2023 | 2.2 | 3.4 | |
| 12 Feb 2024 | 2.2 | 5.2 ("estimated") | |
| 18 Nov 2024 | 2.2 | 4.1 | |
| 23 Feb 2025 | 2.05 | 5.0 | gain 2.44 |
| 7 Apr 2025 | 2.08 (456 TW peak) | 8.6 +/- 0.45 | gain 4.13; **record on the page** |
| 22 Jun 2025 | not stated | 2.4 +/- 0.09 | |
| 1 Oct 2025 | 2.065 | 3.5 +/- 0.17 | gain 1.74 |
| 20 Jun 2026 | not stated | 7.9 +/- 0.4 | gain about 3.8 |
| 18 Oct 2026 | not stated | 2.2 +/- 0.1 | 12th ignition, gain above 1 |

### Target positioner, alignment, manipulators, diagnostics

| Item | Value as stated | Source + locator | Status |
|---|---|---|---|
| Target chamber | 10 m diameter sphere | H13; H14 | read |
| Target positioners | two TARPOS at 90-239 and 90-015 (theta-phi). 90-015 is "cryoTARPOS", fields layered DT targets and has 3-axis x-ray viewing | H6 Sec. 5.4.1 | read |
| Third positioner option | TANDM 90-348 with target manipulator, room temperature only | H6 Sec. 5.4.3 | read |
| Boom length | cryostat (ITIC) "at the end of the 7-meter long boom" | H7 Sec. II.C | read (design-era) |
| Positioner reach | positioners reach 6 m into the chamber | H13 intro | read |
| Travel | target within +/-5 cm of TCC; vertical by gimbal rotation plus opposite "nod" about 2 m from TCC; +/-14 deg roll | H6 Sec. 5.4.1 | read |
| Accuracy | positioners aligned to 10 um (H13 abstract) / "tens of micrometers" (H13 intro); target position maintained within 2 um | H13; H12 | read, different quantities |
| Ice imaging stability | +/-1 um over a 6 s x-ray frame | H7 Sec. II.A | read |
| Cryostat | Gifford-McMahon cooler; cold rod about 7 K, 60 K shield, 293 K warm shield | H7 Sec. II.C | read |
| Shrouds | clamshell shroud keeps target in high vacuum, splays open close to shot time; long arms driven by one motor | H8 p. 2; H14 | read |
| Shroud timing | open "a few seconds before the lasers reach the target" | H14 (thesis) | read |
| Layering station | large vacuum vessel just outside the chamber (LLCS, doubles as glovebox) | H6 Sec. 7; H7 II.B | read |
| Chamber-centre reference | two orthogonal telescopes (CCRS), position TAS to about 10 um within +/-5 cm | H6 (alignment section) | read |
| Target alignment sensor (TAS) | frame with four optical views of TCC (top, bottom, two sides), 1:1 onto CCDs; two annular mirrors for alignment beams | H6 (alignment section, Fig. 5-8) | read |
| DIMs | three: 0-0 (north pole), 90-78, 90-315; two-stage telescoping, chamber wall to TCC | H6 Sec. 5.3, 6 | read |
| TANDMs | two single-stage, 90-124 and 90-348 | H6 Sec. 5.4.3 | read |
| DIM capability | radial resolution +/-20 mm (as printed), pointing +/-0.5 mm, load up to 125 kg, assembly up to 285 mm diameter, up to 3 m beyond cart front, 100 mm clear aperture | H6 Sec. 6.3 | read (the text extraction shows "+/-20 mm"; check the PDF for um vs mm) |
| Dante 1 / Dante 2 | fixed soft x-ray power diagnostics for lower and upper hemispheres, ports 143-274 and 64-350; 18 channels each; measure hohlraum drive temperature | H6 App. E, Table 6-1 | read |
| SXI (upper and lower) | two pinhole cameras on retractable positioners, 18 deg from top (18-123) and 19 deg from bottom (161-326); time-integrated LEH images at 3-5 keV, one also 900 eV | H6 App. E | read |
| Neutron time of flight | five scintillator NTOFs 18-24 m from TCC: yield, ion temperature, areal density; Cherenkov detectors there give hot-spot velocity | H6 App. E | read |
| Neutron imaging | NIS images 14 MeV and 6-12 MeV down-scattered neutrons; App. E lists NIS / NIS3 at 93-315 and 90-213, and NIS2 ("North Pole") at 5-225 | H6 App. E | read |
| MRS | neutron spectrometer; plastic foil 26 cm from target makes knock-on protons/deuterons, magnet disperses them onto CR-39; listed at 77-324 | H6 App. E | read |
| Gated x-ray cameras | GXD pinhole framing cameras, typically about 1 m from TCC, DIM-based, yields up to about 1e13; ARIANE at 90-89, detector just outside the chamber wall, up to about 1e16 neutrons | H6 App. E | read |
| GRH | gamma bang time and burn width, 64-020 | H6 Table 6-1 | read |
| Neutron activation (NAD) | up to 20 Zr samples on chamber flanges, yield anisotropy | H6 App. E | read |
| FABS | backscatter spectrometers on two representative quads (30 and 50 deg), Q31B, Q36B | H6 App. E | read |

## Arrangement

- Coordinates are (theta, phi) with a vertical z axis; theta 0 is the north pole and 90 the equator (H6 Sec. 4).
- The hohlraum is a vertical cylinder, 6.4 mm across and 11.24 mm tall, with a 3.1 mm hole in each end cap (H1, H6 Sec. 4).
- The capsule sits at the centre, held between two thin Formvar membranes glued to the hohlraum assembly (H1, H9). The fill tube enters the capsule to carry DT (H4); its drawn direction was not read.
- Inner cones (23, 30 deg) and outer cones (44, 50 deg) enter through both holes (H1).
- The hohlraum is built as upper and lower halves inside an aluminium TMP can; a silicon cooling arm at each end connects to the cryogenic positioner (H8, H15). An aluminium diagnostic band surrounds the TMP (H15).
- At each end, from inside to outside: gold LEH washer, polyimide pressure window on an Al washer, then the storm window about 700 um further out (H15, H8).
- The clamshell shroud encloses the target until just before the shot (H8, H14).
- The cryoTARPOS boom comes in horizontally at the equator, phi = 15; the second TARPOS is at phi = 239 (H6). The boom is 7 m long and carries the cryostat, cold rod and gripper at its tip (H7).
- DIMs enter at the north pole and at equator phi = 78 and 315; TANDMs at equator phi = 124 and 348 (H6).
- Upper and lower SXI look through the LEHs from 18 deg off the north pole and 19 deg off the south pole (H6). Dante 1 views from below (theta 143), Dante 2 from above (theta 64) (H6).

## Not found

- Gold liner, DU and total wall thickness specific to N221204 (only 2015 and 2017 generic values).
- DT vapour density inside the capsule; layer temperature of this shot.
- TMP outer dimensions, cooling-ring geometry and silicon-arm dimensions. H7's figure mentions a "cryo-cooling ring" but for the old 9.1 mm beryllium-capsule design.
- Full pulse length in ns and the inner/outer energy split as numbers (H3 gives only plots).
- N221204 Lawson parameters (n tau) in H5.
- "TALIS" is not a positioner: in H6 TaLIS is the "Target and Laser Interaction Sphere" review group.
- Kritcher PRE 106, 025201 (N210808 design) could not be downloaded.
- Neutron-imaging detector distance.

## Leads (reported, unread or unreliable)

- Older generic hohlraum size "9 millimeters high by 5 millimeters in diameter" (H12, read, but not the N221204 size; do not draw it).
- H7's 1.3 mg/cm3 He fill and graded-doped Be capsule describe the 2008 design only.
- A rough N221204 product from H1 (608 Gbar x 75 ps burn width) is not a Lawson value in H5's definition: reported nowhere, do not plot as such.
- Sputtered DU hohlraums with a thin Cu layer of about 0.2 um (search snippet only).
