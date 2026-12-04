---
layout: page
title: "Two-phase rising-bubble benchmark"
permalink: /projects/rising-bubble/
description: "A volume-of-fluid study comparing interface shapes in two buoyancy-driven test cases with published reference solutions."
importance: 4
img: /assets/img/projects/rising-bubble-case-two.webp
img_alt: "Comparison of the simulated and reference bubble outlines for the second test case"
---

## Benchmark setup

The Hysing benchmark starts with a lighter circular bubble of radius 0.25 in a 1-by-2 rectangular domain. Its initial centre is at (0.5, 0.5). Buoyancy drives the bubble upward, and the benchmark varies the density and viscosity contrast and surface tension between two cases. The top and bottom walls are no-slip and the side walls are slip boundaries.

<figure class="my-4">
  <img src="{{ '/assets/img/projects/rising-bubble-domain.webp' | relative_url }}" alt="Rectangular simulation domain with the bubble near the lower wall" class="img-fluid rounded d-block mx-auto" style="max-width: min(100%, 35rem)" loading="lazy">
  <figcaption class="caption text-center">Initial bubble position and geometry of the two-dimensional benchmark domain.</figcaption>
</figure>

## Numerical approach

I used ANSYS Fluent with the volume-of-fluid method on a structured finite-volume grid of 3,200 cells. I compared bubble outlines and deformation over the first three seconds with the published reference solutions.

## Results and limitations

In the first case, the bubble stayed relatively compact, with a mild depression at the top. In the second case, the lower surface tension and larger density and viscosity contrasts produced stronger deformation and a trailing filament. The simulation recovered the overall shape evolution, while the finest details of filament breakup were sensitive to mesh resolution.

<figure class="my-4">
  <img src="{{ '/assets/img/projects/rising-bubble-case-one.webp' | relative_url }}" alt="Comparison of the simulated and reference bubble outlines for case one" class="img-fluid rounded d-block mx-auto" style="max-width: min(100%, 35rem)" loading="lazy">
  <figcaption class="caption text-center">Case one at t = 3, compared with the benchmark solutions.</figcaption>
</figure>
<figure class="my-4">
  <img src="{{ '/assets/img/projects/rising-bubble-case-two.webp' | relative_url }}" alt="Comparison of the elongated bubble shape with reference solutions for case two" class="img-fluid rounded d-block mx-auto" style="max-width: min(100%, 35rem)" loading="lazy">
  <figcaption class="caption text-center">Case two at t = 3 shows stronger deformation and a thin lower filament.</figcaption>
</figure>
<figure class="my-4">
  <img src="{{ '/assets/img/projects/rising-bubble-evolution.webp' | relative_url }}" alt="Time sequence of bubble interface shapes in case two" class="img-fluid rounded d-block mx-auto" style="max-width: min(100%, 35rem)" loading="lazy">
  <figcaption class="caption text-center">Time evolution of the interface in case two.</figcaption>
</figure>

- [Simulation report](https://41f80f15-92a1-4434-89fe-eac189b5cc89.usrfiles.com/ugd/41f80f_21a33db55c1444a6bb3d16f1eefdb6e8.pdf)
- [Benchmark definition](https://wwwold.mathematik.tu-dortmund.de/~featflow/en/benchmarks/cfdbenchmarking/bubble/bubble_configurations.html)

[Original Wix write-up](https://arezaghorbanpoor.wixsite.com/homepage/post/a-multiphase-cfd-study-the-rising-bubble-problem)
