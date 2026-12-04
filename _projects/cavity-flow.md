---
layout: page
title: "Two-dimensional cavity-flow solver"
permalink: /projects/cavity-flow/
description: "A control-volume finite-element solver in MATLAB and Python, illustrated with cavity geometries and pressure and velocity contours."
importance: 3
img: /assets/img/projects/cavity-cover.webp
img_alt: "Flow-field visualization from the two-dimensional cavity-flow study"
---

## CFD II project

The project investigated transient incompressible flow in five two-dimensional cavity geometries with inlets and outlets. Changes to the geometry and boundary placement allowed comparison of recirculation and pressure and velocity distributions across cases.

<figure class="my-4">
  <img src="{{ '/assets/img/projects/cavity-geometries.webp' | relative_url }}" alt="Five cavity geometries with different inlet and outlet arrangements" class="img-fluid rounded d-block mx-auto" style="max-width: min(100%, 35rem)" loading="lazy">
  <figcaption class="caption text-center">The five inlet and outlet configurations considered in the CFD II study.</figcaption>
</figure>

## Numerical method

I implemented a control-volume-based finite-element formulation for the Navier–Stokes equations in MATLAB, with pressure–velocity coupling and a separate energy-equation solution. The original report includes runs at Reynolds numbers of 100 and 1,000. I compared velocity predictions with benchmark results and later implemented the cavity-flow solver in Python as well.

## Result visualizations

The two examples below show contours taken from different cavity configurations. Dynamic pressure illustrates the distribution associated with the local flow speed, while the velocity-magnitude plot shows how the flow develops in a different inlet and outlet arrangement.

<figure class="my-4">
  <img src="{{ '/assets/img/projects/cavity-dynamic-pressure.webp' | relative_url }}" alt="Dynamic-pressure contour in cavity configuration B" class="img-fluid rounded d-block mx-auto" style="max-width: min(100%, 35rem)" loading="lazy">
  <figcaption class="caption text-center">Dynamic-pressure distribution for cavity configuration B.</figcaption>
</figure>
<figure class="my-4">
  <img src="{{ '/assets/img/projects/cavity-velocity.webp' | relative_url }}" alt="Velocity-magnitude contour in cavity configuration D" class="img-fluid rounded d-block mx-auto" style="max-width: min(100%, 35rem)" loading="lazy">
  <figcaption class="caption text-center">Velocity magnitude for cavity configuration D.</figcaption>
</figure>

[Download the original MATLAB project report](https://41f80f15-92a1-4434-89fe-eac189b5cc89.usrfiles.com/ugd/41f80f_8ee4dad851774264a2fbd513e875838b.pdf).

[Original Wix write-up](https://arezaghorbanpoor.wixsite.com/homepage/post/2d-flow-simulation-inside-a-cavity-as-a-cfd2-class-project)
