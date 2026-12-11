---
layout: page
title: "Two-phase rising-bubble benchmark"
permalink: /projects/rising-bubble/
description: "An ANSYS Fluent VOF reproduction of the Hysing et al. 2D rising-bubble benchmark, validating interface shape, circularity, center of mass, and rise velocity across two regimes."
importance: 4
img: /assets/img/projects/rising-bubble-case-two.webp
img_alt: "Comparison of the simulated and reference bubble outlines for the second test case"
---

## Benchmark problem and test cases

Buoyancy-driven rising bubbles provide a demanding validation test for incompressible two-phase CFD solvers because bubble shape and rise speed depend tightly on the interplay of buoyancy, viscous drag, and surface tension. I reproduced the canonical two-dimensional rising-bubble benchmark of Hysing et al. (2009), where an initially circular lighter bubble of radius $0.25$ centered at $(0.5, 0.5)$ rises under gravity ($g = 0.98$) inside a $1 \times 2$ rectangular liquid column over $t \in [0, 3]\text{ s}$, with no-slip top and bottom walls and slip vertical side walls.

The benchmark defines two sharply different physical regimes:

- **Test Case 1 (ellipsoidal regime):** Moderate $10{:}1$ density and viscosity contrasts with strong surface tension ($\sigma = 24.5$), keeping the rising bubble compact and steady-ellipsoidal.
- **Test Case 2 (skirted / filament-breakup regime):** Large $1000{:}1$ density and $100{:}1$ viscosity contrasts with low surface tension ($\sigma = 1.96$), driving strong interface deformation, a lower dimple, and thin trailing filaments prone to pinching off into satellite droplets.

<figure class="my-4">
  <img src="{{ '/assets/img/projects/rising-bubble-domain.webp' | relative_url }}" alt="Rectangular 1-by-2 simulation domain with the circular bubble of diameter 0.5 centered at (0.5, 0.5)" class="img-fluid rounded d-block mx-auto" style="max-width: min(100%, 24rem)" loading="lazy">
  <figcaption class="caption text-center">Initial geometry and boundary conditions of the 2D Hysing rising-bubble benchmark ($1 \times 2$ column, initial bubble diameter $0.5$).</figcaption>
</figure>

## VOF numerical setup

I simulated both cases in **ANSYS Fluent 2020R2** using the pressure-based transient laminar solver and the **Volume of Fluid (VOF)** method, with **Geo-Reconstruct** for sharp interface tracking and Brackbill et al.'s Continuum Surface Force (CSF) model ($F_\sigma = \sigma \kappa \nabla \alpha$) for surface tension. Pressure–velocity coupling used **PISO** with **PRESTO!** for pressure, second-order upwind for momentum, implicit time discretization, and residual convergence criteria of $10^{-6}$ for continuity and momentum.

Both runs used a uniform structured grid of cell size $h = 1/40$ (**3,200 cells**) and time step $\Delta t = h/16 = 0.001562\text{ s}$ (~2,000 steps with 20 iterations per step, taking ~6 hours on a 6-core laptop)—orders of magnitude coarser than the three benchmark reference grids (72,836–204,800 degrees of freedom/elements).

| Parameter                                  | Test Case 1                                                                         | Test Case 2                 |
| ------------------------------------------ | ----------------------------------------------------------------------------------- | --------------------------- |
| Fluid densities ($\rho_1, \rho_2$)         | $1000,\; 100$ ($10{:}1$)                                                            | $1000,\; 1$ ($1000{:}1$)    |
| Fluid viscosities ($\mu_1, \mu_2$)         | $10,\; 1$ ($10{:}1$)                                                                | $10,\; 0.1$ ($100{:}1$)     |
| Surface tension ($\sigma$) & gravity ($g$) | $\sigma = 24.5$, $g = 0.98$                                                         | $\sigma = 1.96$, $g = 0.98$ |
| Solver & interface capturing               | ANSYS Fluent 2020R2, VOF (Geo-Reconstruct), CSF, PISO, PRESTO!, 2nd-order upwind    | Same                        |
| Grid & time step                           | Structured $h = 1/40$ (3,200 cells), implicit $\Delta t = h/16 = 0.001562\text{ s}$ | Same                        |

## Validation against reference solutions

I validated the simulations against the three fine-grid finite-element reference groups from Hysing et al. (**G1-TP2D**, **G2-FreeLIFE**, and **G3-MooNMD**) using interface outlines and three integral metrics: Wadell circularity $c$, vertical center of mass $y_c$, and mean rise velocity $V_c$.

In **Test Case 1**, the bubble flattens horizontally during its initial acceleration and settles into a smooth ellipsoidal shape with a convex upper cap and flat base. Despite the 3,200-cell grid, time-series relative $L_1$ errors against all three reference groups stayed within **0.22–0.24%** for circularity, **0.18–0.22%** for center of mass, and **1.0–1.1%** for rise velocity.

<figure class="my-4">
  <img src="{{ '/assets/img/projects/rising-bubble-case-one.webp' | relative_url }}" alt="Comparison of simulated and reference bubble outlines at t = 3 s for Test Case 1" class="img-fluid rounded d-block mx-auto" style="max-width: min(100%, 35rem)" loading="lazy">
  <figcaption class="caption text-center">Test Case 1 bubble outline at $t = 3\text{ s}$: the 3,200-cell VOF simulation closely tracks G1-TP2D, G2-FreeLIFE, and G3-MooNMD.</figcaption>
</figure>

In **Test Case 2**, the simulation closely matches all three reference groups in main-body cap geometry, center-of-mass trajectory, and rise velocity up to $t \approx 2.0\text{ s}$ (peaking at $V_{c,\max} = 0.2525$ vs. $0.2502\text{–}0.2524$). Between $t = 2.18\text{ s}$ and $2.5\text{ s}$, the lower skirts detach into satellite droplets—qualitatively aligning with TP2D and FreeLIFE (whereas MooNMD retains intact filaments)—while producing a higher minimum circularity ($0.6436$ vs. $0.4647\text{–}0.5869$) and slightly smoother post-breakup rise velocity as sub-cell filaments pinch off early.

| Benchmark quantity                                    | G1-TP2D                     | G2-FreeLIFE                 | G3-MooNMD                   | Present VOF ($h = 1/40$)        |
| ----------------------------------------------------- | --------------------------- | --------------------------- | --------------------------- | ------------------------------- |
| **Case 1** — min. circularity $c_{\min}$ (at $t$)     | $0.9013$ ($1.904\text{ s}$) | $0.9011$ ($1.875\text{ s}$) | $0.9013$ ($1.900\text{ s}$) | **$0.8976$ ($1.914\text{ s}$)** |
| **Case 1** — max. rise velocity $V_{c,\max}$ (at $t$) | $0.2417$ ($0.921\text{ s}$) | $0.2421$ ($0.931\text{ s}$) | $0.2417$ ($0.924\text{ s}$) | **$0.2407$ ($0.919\text{ s}$)** |
| **Case 1** — final center of mass $y_c(t = 3)$        | $1.0813$                    | $1.0799$                    | $1.0817$                    | **$1.0860$**                    |
| **Case 2** — min. circularity $c_{\min}$ (at $t$)     | $0.5869$ ($2.400\text{ s}$) | $0.4647$ ($3.000\text{ s}$) | $0.5144$ ($3.000\text{ s}$) | **$0.6436$ ($3.000\text{ s}$)** |
| **Case 2** — max. rise velocity $V_{c,\max}$ (at $t$) | $0.2524$ ($0.733\text{ s}$) | $0.2514$ ($0.728\text{ s}$) | $0.2502$ ($0.732\text{ s}$) | **$0.2525$ ($0.749\text{ s}$)** |
| **Case 2** — final center of mass $y_c(t = 3)$        | $1.1380$                    | $1.1249$                    | $1.1376$                    | **$1.1229$**                    |

<figure class="my-4">
  <img src="{{ '/assets/img/projects/rising-bubble-evolution.webp' | relative_url }}" alt="Ten-snapshot time sequence of bubble interface deformation and satellite droplet detachment in Test Case 2" class="img-fluid rounded d-block mx-auto" style="max-width: min(100%, 46rem)" loading="lazy">
  <figcaption class="caption text-center">Test Case 2 interface evolution from $t = 0.31\text{ s}$ to $3.12\text{ s}$, showing lower-cap dimpling and satellite droplet detachment between $t = 2.18\text{ s}$ and $2.50\text{ s}$.</figcaption>
</figure>

<figure class="my-4">
  <img src="{{ '/assets/img/projects/rising-bubble-case-two.webp' | relative_url }}" alt="Comparison of simulated and reference bubble outlines at t = 3 s for Test Case 2" class="img-fluid rounded d-block mx-auto" style="max-width: min(100%, 35rem)" loading="lazy">
  <figcaption class="caption text-center">Test Case 2 bubble shape at $t = 3\text{ s}$: strong agreement on the main dimpled cap, with expected solver divergence in the trailing-filament breakup region.</figcaption>
</figure>

## Scope and limitations

Desktop compute limits restricted this study to a single uniform $h = 1/40$ grid without a formal multi-level mesh-convergence sweep. While that resolution proved sufficient to recover Case 1 within ~0.2–1.1% and capture Case 2's main-body rise and cap shape accurately, resolving thin-filament necking and post-breakup circularity in Case 2 requires substantially finer local interface refinement (or adaptive mesh refinement). Full time-series plots for circularity, center of mass, and rise velocity are included in the report below.

- [Full simulation report (18-page PDF)]({{ '/assets/pdf/rising-bubble-simulation-report.pdf' | relative_url }})
- [FeatFlow rising-bubble benchmark definition](https://wwwold.mathematik.tu-dortmund.de/~featflow/en/benchmarks/cfdbenchmarking/bubble/bubble_configurations.html)
- [Hysing et al. (2009) — Quantitative 2D bubble dynamics benchmark](https://doi.org/10.1002/fld.1934)
