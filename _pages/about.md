---
layout: about
title: About
permalink: /
subtitle: Computational aerodynamics · Numerical modelling · Scientific machine learning
profile:
  align: right
  image: alireza-ghorbanpoor.jpg
  image_circular: false
social: true
announcements:
  enabled: false
latest_posts:
  enabled: false
---

I’m Alireza Ghorbanpoor, a computational researcher with an M.Sc. in Aerodynamics from Amirkabir University of Technology (Tehran Polytechnic). My master’s research combined three-dimensional unsteady CFD with surrogate-based optimization to study how changes in vertical-axis wind turbine blade geometry affect rotor performance.

I’m interested in wall-bounded turbulence, momentum and heat transport, and how interpretable models can be learned from simulation or measurement data. My recent open-source project, [VarBayes-Sindy]({{ '/projects/varbayes-sindy/' | relative_url }}), uses variational inference to quantify coefficient uncertainty in sparse dynamical models.

**Selected work**

- [Wind turbine blade optimization]({{ '/projects/vawt-optimization/' | relative_url }}) — 3D URANS, a neural-network surrogate, and genetic-algorithm search for a three-part-blade rotor.
- [VarBayes-Sindy]({{ '/projects/varbayes-sindy/' | relative_url }}) — standard and collapsed variational inference for sparse ODE discovery, with reproducible benchmark examples.

<section class="pt-3" style="clear: both" aria-labelledby="selected-publications">
  <h2 id="selected-publications">
    <a href="{{ '/publications/' | relative_url }}" style="color: inherit">Selected Publications</a>
  </h2>
  {% include selected_papers.liquid %}
</section>
