---
layout: page
title: Research
permalink: /research/
description: Unsteady flows, wind energy, and interpretable data-driven modelling.
nav: true
nav_order: 1
---

## Computational aerodynamics and transport

My graduate work used three-dimensional unsteady RANS to study aerodynamic loads and performance in vertical-axis wind turbines. I used sliding meshes and near-wall mesh treatment, compared results with published measurements and simulations, and coupled the CFD results to a surrogate-based optimization workflow. My broader interests include vortex-dominated flows, wall-bounded turbulence, and the relationship between momentum and heat transport.

- [Three-part-blade VAWT optimization]({{ '/projects/vawt-optimization/' | relative_url }})
- [Turbulence-closure assessment for a low-Reynolds-number airfoil]({{ '/projects/airfoil-turbulence-closures/' | relative_url }})
- [Cavity-flow solver]({{ '/projects/cavity-flow/' | relative_url }}) and [rising-bubble benchmark]({{ '/projects/rising-bubble/' | relative_url }})

## Data-driven models and uncertainty

I develop interpretable models for dynamical systems and explore how uncertainty in fitted parameters affects predictions. My independent [VarBayes-Sindy]({{ '/projects/varbayes-sindy/' | relative_url }}) project provides sparse equation estimates and joint posterior coefficient draws. In a separate collaborative classification project, I used gradient boosting, stratified cross-validation, and SHAP-based feature ranking on imbalanced data.

## Ongoing collaborations

**Wind-speed forecasting and turbine control.** Collaborative work on short-horizon wind-speed forecasting with uncertainty quantification, fuzzy decision logic, and model predictive control for a small-scale VAWT. The aim is to give the controller time to respond to gusts and reduce overspeed risk.

**Vortex generators for VAWT aerodynamics and aeroacoustics.** I mentor a student on OpenFOAM case setup and validation planning for a study of blade-mounted vortex generators. The project examines whether changes in the flow affect aerodynamic performance and noise.
