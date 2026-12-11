---
layout: page
title: "Three-part-blade VAWT optimization"
permalink: /projects/vawt-optimization/
description: "A 3D sliding-mesh URANS study combining Taguchi DoE, an artificial neural network surrogate, and a genetic algorithm to optimize three-part VAWT blade tilt."
importance: 1
img: /assets/img/projects/vawt-optimized.webp
img_alt: "Three-part-blade turbine with its optimized blade-segment tilt"
---

## Problem and blade geometry

Vertical-axis wind turbines (VAWTs) accept wind from any direction and suit small-scale or urban installations, but straight-blade H-rotors suffer from strong cyclic torque fluctuations, whereas helical blades are harder to manufacture. The **three-part-blade (3-PB) VAWT** bridges both concepts by splitting each straight blade into three equal spanwise segments of height $H/3$ and shifting the upper and lower segments azimuthally around the central segment.

Building on the baseline 80° helix-angle 3-PB VAWT (three NACA 0021 blades; $R = 0.99\text{ m}$, $H = 1.15\text{ m}$, chord $C = 0.30\text{ m}$, with upper and lower segments offset by $\pm 40^\circ$ so the nine segments sit every $40^\circ$ around the rotor), my M.Sc. thesis investigated whether tilting each segment independently about its central chord line could further raise cycle-averaged torque. A positive tilt angle ($\varphi > 0$) rotates the top of a blade segment inward toward the turbine axis.

<figure class="my-4">
  <img src="{{ '/assets/img/projects/vawt-reference.webp' | relative_url }}" alt="Reference three-part-blade vertical-axis wind turbine geometry" class="img-fluid rounded d-block mx-auto" style="max-width: min(100%, 48rem)" loading="lazy">
  <figcaption class="caption text-center">Reference 3-PB VAWT baseline geometry with zero blade tilt ($\varphi = 0^\circ$) and $80^\circ$ effective helix offset.</figcaption>
</figure>

<figure class="my-4">
  <img src="{{ '/assets/img/projects/vawt-tilt-definition.webp' | relative_url }}" alt="Diagram of blade-segment tilt relative to the turbine axis" class="img-fluid rounded d-block mx-auto" style="max-width: min(100%, 34rem)" loading="lazy">
  <figcaption class="caption text-center">Definition of blade-segment tilt angle $\varphi$: positive when the upper end of the segment tilts inward toward the rotor axis.</figcaption>
</figure>

## CFD setup and validation

Because blade tilt introduces three-dimensional spanwise flow that low-order momentum models miss, I modeled the rotor with 3D unsteady RANS (SST $k\text{–}\omega$, finite-volume method, SIMPLEC pressure–velocity coupling, second-order discretization) using a sliding-mesh interface between a stationary outer domain ($16D \times 6D \times 6D$) and a rotating cylindrical core ($R = 2.02D$, $H = 3.61D$). All cases ran at a uniform freestream speed of $U_\infty = 7\text{ m/s}$ across tip-speed ratios $\lambda = 0.44, 0.89, 1.33,$ and $1.77$ with an azimuthal time step of $0.36^\circ$ per step. Structured prism layers around the blades ($6 \times 10^{-5}\text{ m}$ first-cell height, $y^+ \approx 1$) resolved the near-wall boundary layer inside an unstructured far-field mesh totaling 6.0–6.55 million control volumes for the full rotor (and up to 2.2 million cells for single-blade optimization runs).

Before optimizing, I verified the numerical model against the published 80° baseline 3-PB VAWT at $\lambda = 0.89$ (<1% average cycle error) and validated the same mesh and solver strategy against experimental wind-tunnel data for a straight-blade VAWT across $\lambda = 0.25\text{–}1.5$, achieving 6.85% mean error overall and under 5% error across $0.83 < \lambda < 1.43$.

| Parameter           | Specification                                                                                                                 |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Rotor geometry      | 3 blades (9 straight segments), NACA 0021, $R = 0.99\text{ m}$, $H = 1.15\text{ m}$, $C = 0.30\text{ m}$, $\theta = 80^\circ$ |
| Solver & turbulence | 3D URANS, SST $k\text{–}\omega$, sliding mesh, SIMPLEC, $0.36^\circ/\text{step}$, $U_\infty = 7\text{ m/s}$                   |
| Mesh resolution     | 6.0–6.55M cells full rotor (4.25M structured prism cells, $y^+ \approx 1$); up to 2.2M cells single blade                     |
| Validation accuracy | <1% vs. reference 3-PB URANS ($\lambda = 0.89$); 6.85% mean error vs. wind-tunnel data ($\lambda = 0.25\text{–}1.5$)          |
| Surrogate optimizer | Taguchi DoE (36 CFD samples) → 3-layer ANN (10 neurons/layer, tanh, LM) + GA (pop. 100, 100 gen.)                             |

## Surrogate optimization workflow

A full-rotor 3D URANS simulation required roughly 10 days on 16 CPU cores, making direct coupling with a genetic algorithm (GA) infeasible. To keep 3D CFD fidelity tractable, I built a two-level surrogate optimization loop on a single three-part blade (~48 hours per run) at $\lambda = 1.33$:

1. **Search-space screening:** Single-segment sweeps from $-53^\circ$ to $+53^\circ$ showed sharp torque drop-offs beyond $\pm 45^\circ$ and peak response near $\pm 25^\circ\text{–}35^\circ$, narrowing the design bounds for $(\varphi_1, \varphi_2, \varphi_3)$ to $[-40^\circ, -25^\circ] \cup [25^\circ, 40^\circ]$.
2. **Initial database (Taguchi DoE):** Six discrete levels across three segments were sampled with a 36-run Taguchi design instead of a full $6^3 = 216$ factorial grid.
3. **Iterative ANN–GA refinement:** A 3-hidden-layer feed-forward neural network (10 neurons per layer, `tanh` activations, Levenberg–Marquardt training) predicted cycle-averaged torque coefficient $C_{T,\text{ave}}$ for a GA (population 100, 100 generations, tournament selection, Laplace crossover). Each GA candidate was checked with 3D CFD and appended to the training set until the CFD–ANN discrepancy fell below 0.05%.

The loop converged in **27 iterations** to inward tilt angles of **$\varphi_1 = 30^\circ$, $\varphi_2 = 31^\circ$, and $\varphi_3 = 30^\circ$**, lifting single-blade $C_{T,\text{ave}}$ from $0.0209$ to $0.0276$ (**+31.6%**).

## Aerodynamic findings and flow physics

Applying the optimized $(30^\circ, 31^\circ, 30^\circ)$ tilt angles to all three blades produced substantial full-rotor torque gains across low-to-moderate tip-speed ratios:

| Tip-speed ratio ($\lambda$) | Rotor speed | Full-rotor $C_{T,\text{ave}}$ change vs. reference ($\varphi = 0^\circ$) |
| --------------------------- | ----------- | ------------------------------------------------------------------------ |
| 0.44                        | 30 rpm      | **+13.43%**                                                              |
| 0.89                        | 60 rpm      | **+42.99%**                                                              |
| 1.33                        | 90 rpm      | **+4.50%**                                                               |
| 1.77                        | 120 rpm     | Slightly lower than baseline                                             |

Decomposing each cycle into windward, upwind, leeward, and downwind quadrants showed that the primary benefit comes from the **downwind** (and, at lower $\lambda$, **leeward**) half of the rotation. At $\lambda = 0.89$, tilted blade segments turned net-negative leeward and downwind torque in the baseline rotor into positive torque, both raising mean output and smoothing torque delivery across the revolution. As $\lambda$ increases toward 1.77, the upwind and leeward advantage diminishes, narrowing the net gain and eventually reversing slightly at the highest tested speed.

<figure class="my-4">
  <img src="{{ '/assets/img/projects/vawt-optimized.webp' | relative_url }}" alt="Tilted three-part-blade vertical-axis wind turbine" class="img-fluid rounded d-block mx-auto" style="max-width: min(100%, 35rem)" loading="lazy">
  <figcaption class="caption text-center">Full-rotor 3-PB VAWT with the optimized inward tilt angles ($\varphi_1 = 30^\circ$, $\varphi_2 = 31^\circ$, $\varphi_3 = 30^\circ$) applied to all three blades.</figcaption>
</figure>

## Scope and limitations

Optimization was carried out on an isolated three-part blade at a single design point ($\lambda = 1.33$) before evaluating the full three-blade rotor across $\lambda = 0.44\text{–}1.77$; multi-point, full-rotor optimization could further balance high-TSR behavior. The CFD model also focused purely on blade aerodynamics and did not include supporting struts, central shaft wake losses, or structural/aeroelastic loading of the tilted joints.

- [Peer-reviewed article (_Cleaner Engineering and Technology_, 2024)](https://doi.org/10.1016/j.clet.2024.100801)
