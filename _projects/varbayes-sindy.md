---
layout: page
title: "VarBayes-Sindy"
permalink: /projects/varbayes-sindy/
description: "A PySINDy extension for sparse equation discovery with standard and collapsed variational inference, prior-scaled SVD marginalization, and joint posterior coefficient draws."
importance: 2
img: /assets/img/projects/sindy-equation.webp
img_alt: "Sparse equation discovery model relating state derivatives to candidate functions and Bayesian coefficients"
---

## Problem and probabilistic formulation

Sparse Identification of Nonlinear Dynamics (SINDy) recovers governing differential equations from data by regressing state derivatives onto a library of candidate functions—such as polynomials or nonlinear state interactions—under the assumption that only a few terms are active. Standard sparse regression algorithms like sequentially thresholded least squares (STLSQ) yield a single point estimate, leaving parameter uncertainty and model sensitivity unquantified, while full Markov chain Monte Carlo (MCMC) becomes expensive as library dimension grows.

**VarBayes-Sindy** extends PySINDy's optimizer interface with a Bayesian sparse regression model using a Gaussian derivative likelihood and sparsity-inducing priors (**Horseshoe**, **Student-t**, and **Laplace**), allowing discovered equations to be inspected alongside posterior uncertainty in their coefficients.

<figure class="my-4">
  <div class="equation-figure text-center">
    $$\dot{X} \approx \Theta(X)\,\beta$$
  </div>
  <figcaption class="caption text-center">SINDy derivative regression model relating state derivatives $\dot{X}$ to a candidate function library $\Theta(X)$ and sparse coefficient matrix $\beta$.</figcaption>
</figure>

## Standard vs. collapsed variational inference

The package implements two Pyro-backed variational inference (VI) engines so approximate inference choices can be compared directly under an identical derivative likelihood:

- **Standard VI:** Fits a variational guide directly over the joint posterior of regression coefficients $\beta$ and prior/noise scales.
- **Collapsed VI:** Analytically integrates out the coefficient block $\beta$ conditioned on the scale variables, optimizes the variational posterior over scales alone, and then recovers exact joint coefficient draws in physical units from the conditional Gaussian distribution. Evaluating the marginal likelihood through a **prior-scaled singular value decomposition (SVD)** preserves numerical stability and posterior uncertainty along poorly identified or nearly collinear library directions—remaining accurate down to residual standard deviations of $10^{-9}$ and matching independent observation-space calculations to within $<2 \times 10^{-13}$ (mean) and $<4 \times 10^{-14}$ (marginal variance) on wide designs.

| Component          | Implementation                                                                                                                                                                   |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Interface & stack  | Drop-in `PySINDy` optimizer (`VarBayesSindy`) built on PyTorch, Pyro, NumPy, SciPy, and scikit-learn                                                                             |
| Inference backends | Standard VI (Pyro guide), Collapsed VI (prior-scaled SVD marginalization), plus matched marginal HMC and STLSQ baselines                                                         |
| Sparsity priors    | Horseshoe, Student-t, and Laplace scale-mixture families                                                                                                                         |
| Exposed outputs    | Unthresholded mean (`posterior_mean_coef_`), thresholded sparse estimate (`sparse_coef_`), optional debiased refit (`debiased_coef_`), and joint physical draws (`beta_samples`) |
| Included systems   | 6 synthetic ODEs: Lotka–Volterra, Lorenz, Van der Pol, Duffing, damped nonlinear pendulum, and FitzHugh–Nagumo                                                                   |

Integrating the learned ODE across joint draws from `sample_posterior()` propagates coefficient uncertainty directly into trajectory forecast bands (while cleanly detecting and recording finite-time blow-ups):

```python
from varbayes_sindy.examples.ex_Lorenz import run

model, report, t, observed, heldout = run(
    collapsed_vi=True, data_seed=11, inference_seed=101,
    show_diagnostics=True, show_posterior_trajectories=False, diagnostic_draws=32,
)
draws = model.optimizer.sample_posterior(200, random_state=17)
```

## Benchmarks and verification

Release v1.0.0 passes a 33-test unit suite (including dense marginal checks, numerical gradients for all three collapsible priors, and near-collinear stability tests) and includes matched Lorenz benchmarks comparing both VI backends against 4-chain marginal Hamiltonian Monte Carlo ($\hat{R} \le 1.003$) and STLSQ on identical regression inputs:

| Benchmark                                                                     | Standard VI     | Collapsed VI       | Marginal HMC   | STLSQ  |
| ----------------------------------------------------------------------------- | --------------- | ------------------ | -------------- | ------ |
| Noisy Lorenz (SD 0.05, window 11) — thresholded physical coef. error          | 3.815%          | **0.483%**         | 0.297%         | 0.581% |
| Clean Lorenz (`x0`, true $-10$) — 95% CI width at base floor ($0.00658$)      | 0.05941         | 0.00196            | 0.00057        | —      |
| Clean Lorenz (`x0`, true $-10$) — 95% CI width at $10\times$ floor ($0.0658$) | 0.06116 (1.03×) | **0.01524 (7.8×)** | 0.00542 (9.5×) | —      |

On the noisy Lorenz dataset, collapsing the coefficient block reduced thresholded physical coefficient error nearly eightfold compared with standard VI (0.483% vs. 3.815%), closely approaching marginal HMC (0.297%) and outperforming STLSQ (0.581%). Under clean-rate floor scaling, collapsed VI's credible intervals expanded by ~7.8× (tracking HMC's ~9.5× scaling), whereas standard VI remained nearly insensitive (1.03×).

<figure class="my-4">
  <img src="{{ '/assets/img/projects/varbayes-sindy-lorenz-benchmark.webp' | relative_url }}" alt="Two-panel benchmark chart comparing Standard VI, Collapsed VI, Marginal HMC, and STLSQ on noisy Lorenz coefficient error and clean Lorenz credible interval width scaling" class="img-fluid rounded d-block mx-auto" style="max-width: min(100%, 53rem)" loading="lazy">
  <figcaption class="caption text-center">Archived matched Lorenz benchmarks (v1.0.0): thresholded physical coefficient error under measurement noise (left) and 95% credible-interval scaling under a 10× residual-SD floor increase (right).</figcaption>
</figure>

## Scope and limitations

Inference conditions on a supplied feature matrix $\Theta(X)$ and estimated derivatives $\dot{X}$ rather than placing a likelihood directly on observed trajectories; measurement noise therefore enters both the design matrix and derivative targets, and forecast bands represent coefficient uncertainty conditional on the fitted model and held-out initial state. In addition, the archived Lorenz metrics reflect single paired datasets—the repository includes a repeated-data calibration runner (with an optional weak-form preprocessing mode) for broader multi-seed coverage studies.

- [Source code and runnable examples (GitHub)](https://github.com/arezaghorbanpoor/varbayes-sindy)
- [Lotka–Volterra worked notebook](https://github.com/arezaghorbanpoor/varbayes-sindy/blob/main/notebooks/LV_example.ipynb)
- [Release v1.0.0 verification report](https://github.com/arezaghorbanpoor/varbayes-sindy/blob/main/docs/verification.md)
- [Archived software release (Zenodo)](https://doi.org/10.5281/zenodo.24748233)
