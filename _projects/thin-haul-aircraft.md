---
layout: page
title: "AIAA thin-haul aircraft design"
permalink: /projects/thin-haul-aircraft/
description: "The Quarter Chord team's Nokota four-passenger air-taxi concept for the 2018–19 AIAA design competition, highlighting my XFLR5, AVL, AAA, and MATLAB flight-dynamics analysis."
importance: 6
img: /assets/img/projects/thin-haul-cover.webp
img_alt: "Original project illustration from the Nokota thin-haul aircraft design study"
---

## Design brief and mission requirements

The Quarter Chord team (Islamic Azad University, Science and Research Branch) designed the **Nokota** concept for the **2018–19 AIAA Undergraduate Team Aircraft Design Competition**. The Request for Proposal (RFP) called for a domestic thin-haul transport and on-demand air taxi serving short routes between small community airports, competing on direct operating cost against aircraft such as the Piper PA-46 and Cirrus SR22 while meeting **14 CFR Part 23** (Level 2, low-speed) certification, **Part 36** single-engine noise limits, a 2025 entry-into-service technology ceiling (TRL 7+), and a full-aircraft parachute requirement for single reciprocating-engine designs.

The aircraft was sized around two ISA sea-level missions carrying a single pilot ($180\text{ lb}$) and up to four passengers ($800\text{ lb}$ payload): a **reference mission** flown 20 times per week at half payload ($\ge 135\text{ nmi}$ at $\ge 180\text{ KTAS}$ average ground speed, $\le 45\text{ min}$ flight time) and a full-payload **sizing mission** ($\ge 250\text{ nmi}$), both requiring $\le 2{,}500\text{ ft}$ takeoff and landing over a $50\text{ ft}$ obstacle plus a 45-minute reserve loiter at $3{,}000\text{ ft}$.

<figure class="my-4">
  <img src="{{ '/assets/img/projects/thin-haul-cover.webp' | relative_url }}" alt="Nokota aircraft project illustration" class="img-fluid rounded d-block mx-auto" style="max-width: min(100%, 50rem)" loading="lazy">
  <figcaption class="caption text-center">Cover illustration from the Quarter Chord team's Nokota thin-haul transport proposal.</figcaption>
</figure>

<figure class="my-4">
  <img src="{{ '/assets/img/projects/thin-haul-mission.webp' | relative_url }}" alt="Thin-haul transport mission profile used for aircraft sizing and analysis" class="img-fluid rounded d-block mx-auto" style="max-width: min(100%, 50rem)" loading="lazy">
  <figcaption class="caption text-center">AIAA 2018–19 thin-haul mission profile with 2,500 ft obstacle field limits and 45-minute reserve loiter.</figcaption>
</figure>

## Nokota aircraft baseline

To balance short-field capability, low operating cost, and cabin accessibility, the team selected a **low-wing tractor monoplane** with a conventional empennage and tail-dragger landing gear, powered by a single **300 hp Lycoming IO-540** piston engine driving a 76-inch, three-bladed aluminum propeller and equipped with a **BRS full-aircraft parachute**.

| Parameter                    | Nokota Baseline                                                                                                                                       |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Configuration & propulsion   | Low-wing tractor monoplane, conventional tail, tail-dragger gear, 300 hp Lycoming IO-540, BRS parachute                                               |
| Weights & fuel               | Gross weight $3{,}500\text{ lb}$; max payload $1{,}000\text{ lb}$; fuel capacity $50.74\text{ gal}$; fuselage length $27.55\text{ ft}$                |
| Wing geometry                | Span $34.45\text{ ft}$, area $152.17\text{ ft}^2$, $AR = 7.8$, taper $0.5$, wing loading $23\text{ lb/ft}^2$, $4^\circ$ dihedral, $2^\circ$ incidence |
| Empennage                    | Horizontal tail $S_H = 29.56\text{ ft}^2$ ($12\text{ ft}$ span); vertical tail $S_V = 14.30\text{ ft}^2$ ($5.94\text{ ft}$ span)                      |
| Airfoils & high-lift         | Custom **NKT 1519** wing (15.19% thick, 6.84% camber) with $38^\circ$ plain flap at $0.70c$; **NACA 0009** tail                                       |
| Aerodynamic & climb baseline | Cruise $C_L = 0.25$; clean $C_D = 0.022$; clean $C_{L,\max} = 2.15$; full-payload rate of climb $1{,}200\text{ fpm}$                                  |

<figure class="my-4">
  <img src="{{ '/assets/img/projects/thin-haul-three-view.webp' | relative_url }}" alt="Dimensioned three-view CAD drawing of the Nokota thin-haul aircraft showing side, planform, and front elevations" class="img-fluid rounded d-block mx-auto" style="max-width: min(100%, 53rem)" loading="lazy">
  <figcaption class="caption text-center">Dimensioned three-view drawing of the Nokota air-taxi configuration from the team design report.</figcaption>
</figure>

## My aerodynamics and flight-dynamics contribution

I focused on airfoil aerodynamic screening and aircraft stability, control, and flying-qualities analysis:

- **Airfoil and high-lift screening (XFLR5):** Evaluated candidate wing and stabilizer sections in **XFLR5**, supporting the custom **NKT 1519** wing airfoil (which achieved a wide linear lift slope and inviscid $C_{L,\max} = 2.14$ at $18^\circ$ stall before Fluent cross-checks against NACA 63-215), the symmetric **NACA 0009** horizontal and vertical tail sections, and $38^\circ$ plain trailing-edge flap deflections for landing and structural limit-load sizing.
- **Static stability and trim (AVL → AAA v2.5):** Performed initial vortex-lattice stability checks in **AVL**, then moved to **Advanced Aircraft Analysis (AAA v2.5)** to include fuselage contributions and compute trimmed-cruise ($180\text{ KTAS}$) longitudinal and lateral–directional stability derivatives, elevator trim schedules, and sideslip trim deflections.
- **Dynamic flying qualities and control sizing (AAA + MATLAB):** Built custom **MATLAB 6-DoF linear transfer-function scripts** to cross-check AAA's dynamic responses to elevator, aileron, and rudder inputs. On the sizing mission, the aircraft satisfied **Level 1** short-period and phugoid flying qualities, FAR 23 roll performance, and stick-force-per-g limits ($8.3\text{ lb/g}$; $25\text{ lb}$ minimum stick force at limit load factor) across the sized aileron, rudder, and elevator surfaces.

| Stability derivative (180 KTAS cruise)  | Value ($\text{rad}^{-1}$) | Stability criterion        | Physical role                          |
| --------------------------------------- | ------------------------: | -------------------------- | -------------------------------------- |
| $C_{L_\alpha}$                          |                   $3.897$ | $3 < C_{L_\alpha} < 7$     | Wing–body lift-curve slope             |
| $C_{m_\alpha}$                          |                  $-0.864$ | $-1 < C_{m_\alpha} < -0.5$ | Longitudinal static stability          |
| $C_{m_q}$ / $C_{m_{\delta_e}}$          |       $-18.71$ / $-0.721$ | $< 0$                      | Pitch damping & elevator control power |
| $C_{l_\beta}$                           |                 $-0.0856$ | $< 0$                      | Lateral dihedral effect                |
| $C_{n_\beta}$                           |                 $+0.0588$ | $> 0$                      | Directional (weathercock) stability    |
| $C_{l_p}$ / $C_{n_r}$                   |       $-0.395$ / $-0.145$ | $< 0$                      | Roll and yaw damping                   |
| $C_{l_{\delta_a}}$ / $C_{n_{\delta_r}}$ |     $+0.0757$ / $-0.0864$ | $> 0$ / $< 0$              | Aileron roll & rudder yaw authority    |

## Scope and limitations

As an undergraduate conceptual design study, aerodynamic and flight-dynamics estimates relied on 2D panel methods (XFLR5), vortex-lattice and semi-empirical handbook methods (AVL and AAA), and linearized 6-DoF transfer functions rather than full 3D viscous aircraft CFD or wind-tunnel testing. Detailed propeller slipstream effects on tail effectiveness, aeroelastic coupling, and nonlinear post-stall dynamics were outside conceptual scope and would be required in preliminary design.

- [Team design report (100-page PDF)]({{ '/assets/pdf/nokota-thin-haul-design-report.pdf' | relative_url }})
- [AIAA 2018–19 competition RFP (6-page PDF)]({{ '/assets/pdf/aiaa-2018-19-thin-haul-rfp.pdf' | relative_url }})
