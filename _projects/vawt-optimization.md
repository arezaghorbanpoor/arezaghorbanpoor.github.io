---
layout: page
title: "Three-part-blade VAWT optimization"
permalink: /projects/vawt-optimization/
description: "A sliding-mesh URANS study that combines a neural-network surrogate with a genetic algorithm to optimize turbine blade tilt."
importance: 1
img: /assets/img/projects/vawt-optimized.webp
img_alt: "Three-part-blade turbine with its optimized blade-segment tilt"
---

## Research question

The reference three-part-blade vertical-axis wind turbine offsets the upper and lower blade segments azimuthally around a straight middle segment. This arrangement aims to smooth the rotor’s cyclic loading while retaining the simpler construction of straight blade segments. My M.Sc. thesis asked whether tilting each segment about its own chord line could further improve mean torque.

<figure class="my-4">
  <img src="{{ '/assets/img/projects/vawt-tilt-definition.webp' | relative_url }}" alt="Diagram of blade-segment tilt relative to the turbine axis" class="img-fluid rounded d-block mx-auto" style="max-width: min(100%, 35rem)" loading="lazy">
  <figcaption class="caption text-center">The tilt angle is positive when the top of the blade segment moves inward toward the rotor axis.</figcaption>
</figure>

## Simulation and optimization

I used three-dimensional unsteady RANS with a sliding mesh to model the rotating turbine. I checked the reference case against published experimental and numerical data and used near-wall mesh treatment to resolve the blade-loading trends. An artificial neural network approximated the CFD response so a genetic algorithm could search the three tilt angles. I checked the resulting candidate with CFD before applying it to the full rotor.

## Findings

The optimized configuration used tilt angles of 30°, 31°, and 30° across the three blade segments. Compared with the reference rotor, it increased the mean total torque coefficient by 42.99% at the operating point with the largest reported gain, a tip-speed ratio of 0.89. The study found that most of the aerodynamic benefit occurred on the downwind side of the rotor. Performance varied with operating point.

<figure class="my-4">
  <img src="{{ '/assets/img/projects/vawt-reference.webp' | relative_url }}" alt="Original wind turbine visualization from the Wix project" class="img-fluid rounded d-block mx-auto" style="max-width: min(100%, 53rem)" loading="lazy">
  <figcaption class="caption text-center">Visualization from the M.Sc. wind turbine study.</figcaption>
</figure>
<figure class="my-4">
  <img src="{{ '/assets/img/projects/vawt-optimized.webp' | relative_url }}" alt="Tilted three-part-blade vertical-axis wind turbine" class="img-fluid rounded d-block mx-auto" style="max-width: min(100%, 35rem)" loading="lazy">
  <figcaption class="caption text-center">Optimized three-part blade geometry applied to the full rotor.</figcaption>
</figure>

[Read the peer-reviewed article](https://doi.org/10.1016/j.clet.2024.100801).

[Original Wix write-up](https://arezaghorbanpoor.wixsite.com/homepage/post/aerodynamic-performance-improvement-of-3-pb-vertical-axis-wind-turbine)
