# Gaussian Fluctuations in Interacting Systems

Our goal is to extend the central limit theorem (CLT) to nonlinear statistics of dependent variables.

## Main results

**Adaptive directions in the SK model.** We can choose a direction after seeing how the spins interact. When does the projection onto that direction satisfy a CLT?

For typical interactions in the high-temperature, zero-field Sherrington–Kirkpatrick model, [Paper III, Theorem 9.2](papers/03-single-site-correlations.pdf) gives an exact answer. After standardization, the projection is asymptotically Gaussian **if and only if its largest absolute correlation with any single spin tends to zero**.

[Paper I](papers/01-reversible-chains.pdf) uses random exchanges to bound the distance to a Gaussian law. [Paper II](papers/02-dependent-binary.pdf) gives Wasserstein and Kolmogorov error bounds for nonlinear statistics of weakly dependent spins.

## Key consequences

- **Selected eigenspaces.** In the same SK model, we can select any $o(n)$ eigenvectors after seeing the interaction matrix. Every unit direction in their span satisfies the CLT (III, Corollary 9.3).
- **Fourth moments.** For the standardized polynomial residuals covered by Paper II (Theorem 4.2), a CLT holds exactly when the fourth moment tends to three.
- **Spanning trees.** With independent, equally likely edge weights $e^{\pm a}$ for fixed $a>0$, the log of the total spanning-tree weight satisfies a CLT on complete graphs. Adding one leaf breaks the CLT (II, Corollary 7.2).

## Dependencies

```mermaid
flowchart LR
    A["III · Single-site limits"] --> B["Adaptive SK directions"] --> C["Selected eigenspaces"]
    D["I · Heat flow"] -.-> E["II · Dependent spins"] --> F["Spanning trees"]
```

Paper II reproves the heat-flow estimate from I. The SK result also uses external estimates for the spectral gap and the two-point function.

[LaTeX sources](src/) · [Paper I](src/short.tex) · [Paper II](src/jacobian.tex) · [Paper III](src/frozen.tex)

---

The entire project was completed by GPT-6.3 Astra. Lean verification TBD.
