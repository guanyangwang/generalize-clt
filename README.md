# Gaussian Fluctuations in Interacting Systems

Our goal is to extend the central limit theorem (CLT) to nonlinear statistics of dependent variables.

The entire project was completed by GPT-6.3 Astra. Lean verification TBD.

## Main results

**Adaptive directions in the SK model.** We can choose a direction after seeing how the spins interact. When does the projection onto that direction satisfy a CLT?

For typical interactions in the high-temperature, zero-field Sherrington–Kirkpatrick model, [Paper III, Theorem 9.2](papers/03-single-site-correlations.pdf) gives an exact answer. After standardization, the projection is asymptotically Gaussian **if and only if its largest absolute correlation with any single spin tends to zero**.

[Paper I](papers/01-reversible-chains.pdf) uses random exchanges to bound the distance to a Gaussian law. [Paper II](papers/02-dependent-binary.pdf) gives Wasserstein and Kolmogorov error bounds for nonlinear statistics of weakly dependent spins.

**Companion to Paper I** · [Normal approximation by disjoint exchanges](papers/01b-disjoint-exchanges.pdf) (23 pages) · [LaTeX](src/exchange.tex)

[LaTeX sources](src/) · [Paper I](src/short.tex) · [Paper II](src/jacobian.tex) · [Paper III](src/frozen.tex)
