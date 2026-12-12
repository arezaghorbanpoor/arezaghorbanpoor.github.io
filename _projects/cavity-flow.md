---
layout: page
title: "Two-dimensional cavity-flow solver"
permalink: /projects/cavity-flow/
description: "An open-source Python control-volume finite-element (CVFEM) solver for unsteady 2D incompressible flow and passive heat transport in baffled and lid-driven cavities."
importance: 3
img: /assets/img/projects/cavity-cover.webp
img_alt: "Velocity-magnitude contour for baffled cavity configuration A"
---

## Problem and cavity configurations

Internal flows with sudden expansions, baffles, and recirculating pockets are classic testbeds for incompressible Navier–Stokes solvers because pressure–velocity coupling, mass conservation across ports, and boundary-condition choices strongly affect the predicted vortices. I built an open-source Python solver (**cavity-flow**) for unsteady, two-dimensional incompressible flow and passive heat transport in a $1\text{ m} \times 1\text{ m}$ square domain—originating from my graduate CFD II coursework in MATLAB and re-implemented as a clean, standalone Python code.

The solver supports six built-in geometries: five open baffled cavities **(a)–(e)** featuring an upper-left inlet of width $L/4$, an outlet port of width $L/4$, and an internal solid baffle wall that forces the through-flow to turn and form recirculation zones, plus a closed **lid-driven cavity (f)** for steady-flow validation.

<figure class="my-4">
  <img src="{{ '/assets/img/projects/cavity-geometries.webp' | relative_url }}" alt="Five baffled cavity geometries (a) through (e) with different inlet, outlet, and solid-wall baffle placements" class="img-fluid rounded d-block mx-auto" style="max-width: min(100%, 35rem)" loading="lazy">
  <figcaption class="caption text-center">The five open baffled cavity configurations (a)–(e), each with an $L/4$ inlet and $L/4$ outlet; the Python solver also includes a closed lid-driven cavity (f).</figcaption>
</figure>

## CVFEM formulation and heat transport

Following the pressure-based control-volume finite-element method (CVFEM) of Karimian and Schneider (1994), I discretized continuity and momentum on node-centered sub-control volumes built over bilinear quadrilateral elements (defaulting to a $45 \times 45$ Cartesian nodal grid). Rather than splitting velocity and pressure sequentially, the solver assembles and solves nodal $(u, v, p)$ **simultaneously** with a sparse direct linear solver at each nonlinear iteration, advancing in time with backward Euler until the largest scaled velocity and pressure changes between iterates drop to $\le 10^{-4}$.

For open cavities **(a)–(e)**, the outlet port accepts two selectable boundary treatments—extrapolating either $v$ or $u$ from the adjacent interior node while solving the complementary velocity component through the continuity row so outward mass flux is conserved. After the flow field converges for a time step, a decoupled scalar energy solve advances temperature relative to the stationary walls using the accepted conservative face mass fluxes, donor-cell convection, and thermal diffusion (with zero diffusive flux and inlet-temperature advective backflow at the outlet).

| Component                | Specification                                                                                                                                  |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Discretization           | Pressure-based CVFEM on node-centered sub-control volumes of bilinear quadrilateral elements ($45 \times 45$ default grid)                     |
| Coupling & time stepping | Coupled sparse direct solve for nodal $(u, v, p)$; backward Euler; nonlinear iterate tolerance $\le 10^{-4}$                                   |
| Heat transport           | One-way passive scalar energy equation using accepted face mass fluxes, donor-cell convection, and diffusion                                   |
| Built-in geometries      | 5 open baffled cavities (a–e) with configurable outlet treatments + 1 closed lid-driven cavity (f)                                             |
| Reference benchmarks     | Karimian & Schneider (1994) formulation; Ghia, Ghia, & Shin (1982) lid-driven benchmark ($Re = 100, 1{,}000$)                                  |
| Implementation & output  | Standalone Python (`cavity.py`, originated from MATLAB CFD II code); Matplotlib contours, vectors, and streamlines (+ optional Tecplot export) |

## Verification and flow-field results

In the accompanying [technical report]({{ '/assets/pdf/cavity-flow-technical-report.pdf' | relative_url }}), I benchmarked the Python solver's lid-driven cavity **(f)** centerline velocity profiles against the tabulated reference data of Ghia, Ghia, and Shin (1982). At $Re = 100$ ($31 \times 31$ grid), the dimensionless centerline RMSEs are **$0.0021$** for $u/U$ (max error $0.0056$) and **$0.0011$** for $v/U$ (max error $0.0022$). At $Re = 1{,}000$ ($45 \times 45$ grid), the solver reproduces the sign changes and primary extrema locations with larger peak-velocity differences ($u/U$ RMSE $0.0562$, $v/U$ RMSE $0.0678$).

For the open baffled cavity **(b)** ($45 \times 45$ grid, $t^* = t U_{\text{ref}}/L = 5$), both $Re = 50$ and $Re = 250$ close the integrated inlet-to-outlet mass balance to better than **$2 \times 10^{-13}$** relative error, with outflow-weighted relative temperatures $\theta/\theta_{\text{in}}$ of $0.722$ and $0.749$. Switching the extrapolated outlet velocity component at $Re = 250$ from normal (option b) to tangential (option a) shifts the peak outlet tangential speed from **$5.06$** to **$0.28$** times the inlet speed while keeping the global mass imbalance below $2 \times 10^{-13}$, showing that global flux conservation alone does not guarantee accuracy of the local outlet field.

The three flow visualizations below illustrate how internal baffle placement governs the through-flow path, pressure recovery, and trapped recirculation zones across configurations **(a)**, **(b)**, and **(d)**:

<figure class="my-4">
  <img src="{{ '/assets/img/projects/cavity-cover.webp' | relative_url }}" alt="Velocity-magnitude contour in cavity configuration A showing flow turning beneath the top vertical baffle" class="img-fluid rounded d-block mx-auto" style="max-width: min(100%, 35rem)" loading="lazy">
  <figcaption class="caption text-center">Velocity magnitude ($\bar{V}$) for configuration (a): the upper-left jet deflects beneath the $L/2$ top vertical baffle before accelerating toward the upper-right outlet.</figcaption>
</figure>

<figure class="my-4">
  <img src="{{ '/assets/img/projects/cavity-dynamic-pressure.webp' | relative_url }}" alt="Dynamic-pressure contour in cavity configuration B" class="img-fluid rounded d-block mx-auto" style="max-width: min(100%, 35rem)" loading="lazy">
  <figcaption class="caption text-center">Dynamic-pressure distribution for configuration (b): the horizontal $L/2$ mid-height baffle forces a $180^\circ$ turn from the upper-left inlet to the lower-left outlet.</figcaption>
</figure>

<figure class="my-4">
  <img src="{{ '/assets/img/projects/cavity-velocity.webp' | relative_url }}" alt="Horizontal velocity component U contour in cavity configuration D showing positive upper channel flow and negative lower recirculation pockets" class="img-fluid rounded d-block mx-auto" style="max-width: min(100%, 35rem)" loading="lazy">
  <figcaption class="caption text-center">Horizontal velocity component ($U$) for configuration (d): flow accelerates across the narrow upper gap above the $3L/4$ bottom baffle while creating two negative-$U$ recirculation pockets below.</figcaption>
</figure>

## Scope and limitations

The solver models laminar, two-dimensional incompressible flow on a uniform Cartesian nodal grid with one-way passive heat transport (no buoyancy or Boussinesq feedback from temperature to momentum). Inner nonlinear convergence checks verify each backward-Euler step independently, so reaching a physical steady state requires monitoring accepted fields across successive time steps.

- [Technical report: Flow and Heat Transport in Square Cavities Using a Control-Volume Finite-Element Method (PDF)]({{ '/assets/pdf/cavity-flow-technical-report.pdf' | relative_url }})
- [Python CVFEM source code and documentation (GitHub)](https://github.com/arezaghorbanpoor/cavity-flow)
- [Karimian & Schneider (1994) — Pressure-based CVFEM formulation](https://doi.org/10.2514/3.533)
- [Ghia, Ghia, & Shin (1982) — Lid-driven cavity benchmark](<https://doi.org/10.1016/0021-9991(82)90058-4>)
