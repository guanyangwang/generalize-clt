# Gaussian Fluctuations in Interacting Systems

We extend the central limit theorem (CLT) in several directions and show how these extensions apply to random permutations, random graphs, spin systems, and random matrices.

The entire project was completed by GPT-6.3 Astra. Lean verification TBD.

## Main results

### [Paper I. Random exchanges](papers/01-reversible-chains.pdf)

Our exchange criterion for nonlinear statistics reduces to the classical Lindeberg condition for sums of independent variables. For a uniform permutation and its inverse, we sum uniformly bounded functions of corresponding windows of fixed length. The sum satisfies a CLT whenever its variance diverges (Corollary 6.1).

### [Paper II. Dependent binary variables](papers/02-dependent-binary.pdf)

We give Wasserstein and Kolmogorov error bounds for nonlinear functions of weakly dependent spins. We apply them to the logarithms of random determinants and weighted spanning tree counts.

### [Paper III. Adaptive directions in the SK model](papers/03-single-site-correlations.pdf)

In the high-temperature, zero-field Sherrington–Kirkpatrick model, we can choose a direction after seeing the interactions. For typical interactions, the standardized projection is asymptotically Gaussian **if and only if its largest absolute correlation with any single spin tends to zero**.

### [Paper IV. Entropy](papers/04-entropy.pdf)

We use the entropy cost of shifting the means to test for a Gaussian limit. In the Hopfield model, the projection direction can depend on the stored patterns.

### [Paper V. Conditioning](papers/05-conditioning.pdf)

We prove a CLT under a growing number of linear constraints. For a uniform $n \times n$ doubly stochastic matrix, we show that $n^{2/3}$ is the critical side length at which a square block begins to reveal the row and column constraints.

---

[LaTeX sources](src/) · [Paper I](src/short.tex) · [Paper II](src/jacobian.tex) · [Paper III](src/frozen.tex) · [Paper IV](src/cost.tex) · [Paper V](src/flows.tex)
