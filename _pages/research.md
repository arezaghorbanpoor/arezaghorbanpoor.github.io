---
layout: page
title: Research
permalink: /research/
description: Unsteady aerodynamics, scientific machine learning, and uncertainty quantification.
nav: true
nav_order: 1
---

High-fidelity simulations of unsteady, vortex-dominated flows are computationally expensive and sensitive to turbulence-closure assumptions, which limits direct design optimization and real-time control. My research sits at the intersection of computational fluid dynamics and scientific machine learning, focusing on how physics-based simulations can be paired with interpretable data-driven models and calibrated uncertainty quantification. Rather than treating fluid simulation and machine learning as separate tracks, I work on making reduced-cost models physically trustworthy and transparent about what they do not know.

<figure class="my-4">
  <img src="{{ '/assets/img/vawt-flow.webp' | relative_url }}" alt="Vorticity contours around a vertical-axis wind turbine blade section showing separated shear layers and wake vortices" class="img-fluid rounded d-block mx-auto" style="max-width: min(100%, 48rem)" loading="lazy">
  <figcaption class="caption text-center">Vorticity contours around a vertical-axis wind turbine blade section from unsteady CFD, illustrating the separated shear layers and wake vortices that drive cyclic aerodynamic loads.</figcaption>
</figure>

| Research theme                              | Core methods and tools                                                                                                              | Representative outputs                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Unsteady aerodynamics and numerical methods | 3D sliding-mesh URANS, RANS closure studies, CVFEM, VOF benchmarking (ANSYS Fluent, OpenFOAM, Python, MATLAB)                       | [VAWT optimization]({{ site.baseurl }}/projects/vawt-optimization/) ([Paper](https://doi.org/10.1016/j.clet.2024.100801)), [E387 closures]({{ site.baseurl }}/projects/airfoil-turbulence-closures/) ([Report](https://doi.org/10.13140/RG.2.2.30258.88002)), [Cavity solver]({{ site.baseurl }}/projects/cavity-flow/) ([Report]({{ site.baseurl }}/assets/pdf/cavity-flow-technical-report.pdf)), [Rising bubble]({{ site.baseurl }}/projects/rising-bubble/) |
| Scientific machine learning and UQ          | Taguchi DoE, ANN surrogates, genetic algorithms, variational Bayesian sparse equation discovery, SHAP (PyTorch, Pyro, scikit-learn) | [VarBayes-Sindy]({{ site.baseurl }}/projects/varbayes-sindy/) ([Zenodo](https://doi.org/10.5281/zenodo.24748233), [GitHub](https://github.com/arezaghorbanpoor/varbayes-sindy)), [VAWT surrogate loop]({{ site.baseurl }}/projects/vawt-optimization/)                                                                                                                                                                                                          |
| Ongoing collaborations and mentoring        | Short-horizon wind forecasting with UQ, fuzzy logic, MPC, OpenFOAM vortex-generator aerodynamics and acoustics                      | Active collaborations (VAWT gust control; blade-mounted vortex generators)                                                                                                                                                                                                                                                                                                                                                                                      |

## Computational aerodynamics and numerical fluid mechanics

My graduate work used three-dimensional sliding-mesh unsteady RANS (SST k-omega with near-wall prism meshing) to study aerodynamic loads and cycle-averaged performance in vertical-axis wind turbines. Because full-rotor 3D URANS runs were too costly for direct evolutionary search, I validated the flow model against published simulations and wind-tunnel data and coupled it to a Taguchi design-of-experiments, artificial neural network surrogate, and genetic algorithm workflow. Beyond rotor aerodynamics, I have evaluated low-Reynolds-number k-omega turbulence closures on the Eppler 387 airfoil, implemented a control-volume finite-element solver from scratch for lid-driven cavity flows, and benchmarked volume-of-fluid interfacial dynamics against published finite-element reference codes.

My computational work is also grounded in laboratory fluid mechanics and turbulence fundamentals. During my B.Sc. thesis and subsequent work as a research assistant in the Fluid Mechanics Laboratory at Islamic Azad University, I designed and tested water-jet and twin cross-plunging jet experiments to measure bubble penetration depths and visualize multiphase flow structures. In graduate Large Eddy Simulation coursework, I analyzed turbulent channel-flow datasets in MATLAB, working with spatial filtering, vorticity diagnostics, and exploratory dynamic Smagorinsky subgrid-stress calculations.

- [Three-part-blade VAWT optimization]({{ '/projects/vawt-optimization/' | relative_url }}): 3D URANS and ANN-GA blade-tilt study ([_Cleaner Engineering and Technology_, 2024](https://doi.org/10.1016/j.clet.2024.100801))
- [Turbulence-closure assessment for a low-Reynolds-number airfoil]({{ '/projects/airfoil-turbulence-closures/' | relative_url }}): steady RANS k-omega comparison on the E387 airfoil ([Technical report, 2025](https://doi.org/10.13140/RG.2.2.30258.88002))
- [Control-volume finite-element cavity-flow solver]({{ '/projects/cavity-flow/' | relative_url }}) ([Technical report]({{ '/assets/pdf/cavity-flow-technical-report.pdf' | relative_url }}), [GitHub](https://github.com/arezaghorbanpoor/cavity-flow)) and [rising-bubble VOF benchmark]({{ '/projects/rising-bubble/' | relative_url }})

## Scientific machine learning and uncertainty quantification

I develop interpretable data-driven models for dynamical systems and explore how uncertainty in fitted parameters propagates into forward predictions. My independent [VarBayes-Sindy]({{ '/projects/varbayes-sindy/' | relative_url }}) package extends Sparse Identification of Nonlinear Dynamics (SINDy) with standard and collapsed variational Bayesian inference in PyTorch and Pyro, producing sparse equation estimates alongside joint posterior coefficient draws across six synthetic dynamical benchmarks ([Zenodo v1.0.0](https://doi.org/10.5281/zenodo.24748233), [GitHub](https://github.com/arezaghorbanpoor/varbayes-sindy)). In a separate collaborative classification project, I used gradient boosting, stratified cross-validation, and SHAP-based feature ranking on imbalanced data.

## Ongoing collaborations and mentoring

**Wind-speed forecasting and turbine control.** Collaborative work (in preparation) on short-horizon wind-speed forecasting with uncertainty quantification, fuzzy decision logic, and model predictive control for a small-scale VAWT. The goal is to provide probabilistic look-ahead wind estimates so the controller can anticipate gusts and reduce overspeed risk.

**Vortex generators for VAWT aerodynamics and aeroacoustics.** Active research mentoring of a student on OpenFOAM case setup, meshing, and validation planning for a study of blade-mounted vortex generators. The project examines how passive flow control alters aerodynamic performance and noise.

## Doctoral research directions

Building on this foundation, I aim to pursue doctoral research at the intersection of unsteady fluid dynamics and scientific machine learning. I am particularly interested in four connected problems for complex, vortex-dominated flows:

- **Data-driven surrogate modeling:** Sample-efficient surrogates and active-learning loops that keep 3D CFD-driven aerodynamic design tractable under tight computational budgets.
- **Reduced-order modeling:** Compact, physically interpretable dynamical representations of separated wakes, vortex shedding, and unsteady aerodynamic loads.
- **Physics-informed learning:** Embedding conservation laws, boundary conditions, or known structural priors into data-driven models to improve generalization beyond training regimes.
- **Uncertainty quantification:** Propagating parameter, epistemic, and closure uncertainties through learned models and simulations to support reliable engineering decisions and control.
