---
layout: page
title: "VarBayes-Sindy"
permalink: /projects/varbayes-sindy/
description: "A PySINDy extension for sparse equation discovery with standard and collapsed variational inference and joint coefficient draws."
importance: 2
img: /assets/img/projects/sindy-equation.webp
img_alt: "Sparse equation discovery model from the original SINDy write-up"
---

## Discovering dynamical equations from data

Sparse Identification of Nonlinear Dynamics (SINDy) fits state derivatives using a library of candidate terms, such as polynomials and state interactions. Most terms are expected to be inactive. VarBayes-Sindy adds a Bayesian regression model so the fitted equations can be inspected alongside uncertainty in their coefficients.

<figure class="my-4">
  <img src="{{ '/assets/img/projects/sindy-equation.webp' | relative_url }}" alt="SINDy model equation reproduced from the original write-up" class="img-fluid rounded d-block mx-auto" style="max-width: min(100%, 35rem)" loading="lazy">
  <figcaption class="caption text-center">The SINDy model relates time derivatives to a library of candidate functions and sparse coefficients.</figcaption>
</figure>

## Two inference backends

- **Standard variational inference** uses a Pyro guide to approximate the joint posterior of coefficients and scales.
- **Collapsed variational inference** integrates out the coefficients while fitting the scale posterior, then recovers joint draws from the conditional Gaussian distribution.

The package provides a thresholded point estimate for reading the discovered equations, along with joint posterior coefficient draws in physical units. Integrating the ODE with those draws shows how posterior coefficient uncertainty propagates into predicted trajectories. Forecast bands depend on the model, derivative estimates, and chosen initial state.

## Benchmarking and reproducibility

The release includes six synthetic systems. The Lotka–Volterra notebook walks through fitting and visualization. The matched Lorenz benchmark compares both variational approaches with marginal Hamiltonian Monte Carlo and sequentially thresholded least squares on the same regression data.

- [Source code and runnable examples](https://github.com/arezaghorbanpoor/varbayes-sindy)
- [Lotka–Volterra notebook](https://github.com/arezaghorbanpoor/varbayes-sindy/blob/main/notebooks/LV_example.ipynb)
- [Archived software release](https://doi.org/10.5281/zenodo.24748233)

[Original Wix write-up](https://arezaghorbanpoor.wixsite.com/homepage/post/discovering-equations-with-uncertainty-extending-sindy-with-variational-inference)
