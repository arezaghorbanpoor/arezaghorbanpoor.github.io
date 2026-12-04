---
layout: page
title: "VarBayes-Sindy"
permalink: /projects/varbayes-sindy/
description: "Open-source Bayesian sparse equation discovery with PySINDy."
importance: 2
---

VarBayes-Sindy extends PySINDy with two variational inference backends for sparse ODE discovery. Given a candidate feature library and derivative targets, it estimates a sparse equation and provides joint draws of the fitted coefficients. Those draws can be propagated through an ODE solver to examine how coefficient uncertainty affects forecasts.

In the standard approach, a Pyro guide approximates the joint posterior over coefficients and scales. The collapsed approach integrates out the coefficient block during inference and samples it afterward from its conditional Gaussian distribution. The release includes six runnable benchmarks and a matched Lorenz comparison with marginal HMC and sequentially thresholded least squares.

- [Source code and examples](https://github.com/arezaghorbanpoor/varbayes-sindy)
- [Lotka–Volterra notebook](https://github.com/arezaghorbanpoor/varbayes-sindy/blob/main/notebooks/LV_example.ipynb)
- [Archived software release](https://doi.org/10.5281/zenodo.24748233)

[Original Wix write-up](https://arezaghorbanpoor.wixsite.com/homepage/post/discovering-equations-with-uncertainty-extending-sindy-with-variational-inference)
