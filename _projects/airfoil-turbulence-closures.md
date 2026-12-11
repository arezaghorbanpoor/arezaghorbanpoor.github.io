---
layout: page
title: "Low-Reynolds-number airfoil modeling"
permalink: /projects/airfoil-turbulence-closures/
description: "A 2D steady-RANS assessment of four k–omega closures (Standard, BSL, SST, and GEKO) on the Eppler E387 airfoil at Re = 200,000, tracking UIUC lift validation, mesh sensitivity, and convergence."
importance: 5
img: /assets/img/projects/airfoil-e387-cover.webp
img_alt: "Schematic of the Eppler E387 low-Reynolds-number airfoil showing steady-RANS streamlines and k-omega closure comparison"
---

## Problem and low-Reynolds-number regime

Low-Reynolds-number airfoil flows ($Re \le 200{,}000$)—common to small-scale wind turbines, UAVs, and micro-aerial vehicles—are notoriously sensitive to turbulence-model selection. Around thin, cambered profiles like the **Eppler E387**, strong adverse pressure gradients, laminar separation bubbles, and trailing-edge separation can cause nominally similar RANS closures to diverge in both predicted lift and iterative stability.

In this independent technical study, I systematically evaluated four two-equation closures from the $k\text{–}\omega$ family—**Standard $k\text{–}\omega$**, **Baseline (BSL) $k\text{–}\omega$**, **Shear Stress Transport (SST) $k\text{–}\omega$**, and **Generalized $k\text{–}\omega$ (GEKO)**—for two-dimensional steady RANS flow around the E387 airfoil at $Re = 200{,}000$. The goal was not only to benchmark lift accuracy against experiment, but also to examine how mesh sensitivity and steady-state convergence behavior affect fair model comparisons.

<figure class="my-4">
  <img src="{{ '/assets/img/projects/airfoil-e387-cover.webp' | relative_url }}" alt="Schematic of the Eppler E387 low-Reynolds-number airfoil showing steady-RANS streamlines and the four evaluated k-omega turbulence closures" class="img-fluid rounded d-block mx-auto" style="max-width: min(100%, 46rem)" loading="lazy">
  <figcaption class="caption text-center">Schematic overview of the Eppler E387 steady-RANS study at $Re = 200{,}000$ comparing four $k\text{–}\omega$ turbulence closures.</figcaption>
</figure>

## Study setup and closure variants

All simulations were performed in **ANSYS Fluent** in two-dimensional steady state across **11 angles of attack**, spanning attached flow through critical incidences where boundary-layer separation emerges. For each closure, I checked mesh sensitivity, logged the iteration count required to reach steady-state convergence, and compared lift-coefficient ($C_L$) predictions against **University of Illinois (UIUC)** wind-tunnel measurements across multiple error metrics.

| Component                            | Details                                                                                                                                                      |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Airfoil & regime                     | Eppler E387, 2D steady RANS at $Re = 200{,}000$ across 11 angles of attack (including separation-critical cases)                                             |
| Solver & validation data             | ANSYS Fluent; lift-coefficient ($C_L$) validation against University of Illinois (UIUC) experimental wind-tunnel data                                        |
| **Standard $k\text{–}\omega$**       | Classical Wilcox two-equation formulation integrating directly to the wall, known for sensitivity to freestream $\omega$ values                              |
| **Baseline (BSL) $k\text{–}\omega$** | Blends $k\text{–}\omega$ in the inner boundary layer with transformed $k\text{–}\varepsilon$ in the outer/freestream region to remove freestream sensitivity |
| **SST $k\text{–}\omega$**            | Extends BSL with a turbulent shear-stress limiter to better capture adverse-pressure-gradient boundary layers and separation onset                           |
| **GEKO $k\text{–}\omega$**           | Generalized $k\text{–}\omega$ framework exposing tunable model parameters within a unified wall-resolving closure                                            |

## Validation and convergence findings

Comparing turbulence closures solely on nominal $C_L$ curves can be misleading when models exhibit uneven steady-state convergence across angles of attack. By evaluating lift accuracy, mean error, iteration count, and convergence reliability side by side across all 11 incidences, the study highlighted a clear trade-off between closure formulation and steady-state robustness:

- **Convergence reliability:** Among the four tested models, **Baseline (BSL) $k\text{–}\omega$** achieved steady-state convergence at **8 of the 11** investigated angles of attack—the highest convergence coverage across the polar.
- **Accuracy and efficiency:** In addition to converging across the widest set of incidences, **BSL $k\text{–}\omega$** delivered the **highest overall lift accuracy** relative to the UIUC experimental dataset and the **fastest convergence rate** among the four tested approaches.
- **Mesh and convergence sensitivity:** Documenting unconverged high-incidence cases and mesh-sensitivity trends explicitly prevented spurious conclusions from partially converged steady solutions near separation.

## Scope and limitations

All four tested models are fully turbulent, two-equation steady-RANS closures run in two dimensions without an explicit laminar–turbulent transition model (such as $\gamma\text{–}Re_\theta$) or unsteady scale-resolving simulation. At $Re = 200{,}000$, transitional laminar separation bubbles and unsteady vortex shedding at higher angles of attack inherently limit steady-state convergence—making transient (URANS/LES) or transition-sensitive closures the natural next step for post-separation angles. The full simulation settings, mesh checks, iteration histories, and $C_L$ comparisons are documented in the technical report.

- [Read the technical report on ResearchGate (2025)](https://doi.org/10.13140/RG.2.2.30258.88002)
