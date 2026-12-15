
\appendix
\section{A transport bound for a reversible chain}\label{sec:chain}
This appendix supplies the reversible-chain arguments from the companion manuscript \cite{Heat} needed here, so that the proof of \cref{lem:heat} is self-contained. For this appendix only we use the nonpositive generator and an explicit factor two in the rates.
\newcommand{\va}{\mathcal V}
\newcommand{\la}{\mathcal L_{\rm jump}}
\newcommand{\ha}{\mathcal H}
\newcommand{\ga}{\gamma}
\newcommand{\grad}{\nabla}
\newcommand{\dt}{\,\mathrm dt}
Take a finite irreducible continuous-time reversible Markov chain with stationary law $\pi$. Write its generator and semigroup as
\[
       Lf(x)=2\sum_y r(x,y)(f(y)-f(x)),\qquad P_t=\exp(tL),
\]
and set the time scale so the spectral gap is at least one. All expectations use $X\sim\pi$. For a centered $\R^m$-valued statistic $F$ put
\[
 F_t=P_t F,\quad z_y=F_t(X)-F_t(y),\quad
 R_t=\left(\sum_y r(X,y) z_y z_y^\top\right)^{1/2},\quad Q_t=\E R_t^2 .
\]
Thus $2R_t^2$ is the conditional instantaneous covariance of the changes of $F_t$. For $a>0$ put
\begin{equation}\label{app:heat-test}
 \begin{split}
 \va^2&=\int_0^\infty (1+t^{-1/2})\E\|R_t-\E R_t\|_{\HS}^2\dt,\\
 \la(a)^2&=\int_0^\infty\E\sum_y r(X,y)|z_y|^2\1_{\{|z_y|>a\}}\dt .
 \end{split}
\end{equation}

\begin{theorem}\label{athm:heat}
In this setting
\begin{equation}\label{app:heat}
       W_2(F(X),Z_F)\le C\inf_{a>0}
                         \big(\va+\sqrt m\,a+\la(a)\big).
\end{equation}
\end{theorem}

We prove \cref{athm:heat}. Write $\Sigma=\Cov F(X)$ and
\[
     A_t=\Sigma-\Cov F_t(X), \qquad U_t=A_t+a^2 I.
\]
The Dirichlet form is $-\E f Lg=\E\sum_y r(X,y)(f(X)-f(y))(g(X)-g(y))$. It gives
\begin{equation}\label{app:spec}
        A'_t=2Q_t,\qquad
        A_t\succeq(e^{2t}-1)Q_t,\qquad
        A_t\succeq(e^t-1)Q_{t/2}.
\end{equation}
The second assertion follows in any direction by spectral expansion, since $e^{2t\lambda}-1\ge\lambda(e^{2t}-1)$ for $\lambda\ge1$. The third follows by monotonicity of $A_t$ and the second at half time.

\subsection{A test with small gradient}
For any square-integrable laws in $\R^m$ let $(Y,Z)$ be an optimal quadratic coupling and $w=\||Y-Z|\|_2$. There exists a function $h$ such that
\begin{equation}\label{app:mid}
  \Lip(\grad h)\le2,\qquad
     \E h(Y)-\E h(Z)\ge w^2/2,\qquad
     \big\||\grad h(Z)|\big\|_2\le2w .
\end{equation}
Indeed, by the convex potential characterization of optimal quadratic transport \cite{Villani}, $Y\in\partial\phi(Z)$ almost surely for some proper closed convex $\phi$. Put $b=(\phi+|\cdot|^2/2)^*$, where $*$ denotes the convex conjugate. Its gradient $B$ sends $u$ to the unique maximizer of $u\cdot v-\phi(v)-|v|^2/2$. Monotonicity gives $|B(u)-B(v)|^2\le(u-v)\cdot(B(u)-B(v))$, so $2B-I$ is $1$-Lipschitz. Thus
\[
       h(x)=|x|^2-b(2x),\qquad \grad h((Y+Z)/2)=Y-Z
\]
has the required gradient bounds. Integrating along the segment from $Z$ to $Y$ gives the middle inequality of \eqref{app:mid}, since the integrand loses at most $2|s-1/2||Y-Z|^2$ at fraction $s$ of the segment. Related comparisons between quadratic transport and tests with Lipschitz gradient appear in \cite{BB}. We need the last estimate of \eqref{app:mid} as well.

Let $\xi$ be an independent standard Gaussian vector and choose
\[
     w=\sup_{s\ge0} W_2(F_s(X)+A_s^{1/2}\xi,Z_F).
\]
The distance is continuous and tends to zero, so we may take a maximizing $s_0$ and the test in \eqref{app:mid} for these two laws. The claim is immediate if $w=0$.

\paragraph{Varying the test.}
Take a differentiable, increasing symmetric matrix $C_t$ with $C_0=0$ and $C_\infty\preceq c_0 I$ in positive semidefinite order, for a small absolute constant $c_0>0$. Its choice below depends only on $U_t,Q_t$. Write
\[
 h^C(x)=\sup_y\{h(x+C^{1/2}y)-|y|^2/2\},
 \quad k_t(x)=\E_\xi h^{C_t}(x+U_t^{1/2}\xi).
\]
For $0\preceq C\preceq c_0 I$ the maximum is unique by strict concavity, and
\begin{align}
 g_C(x)=\grad h^C(x)&=\grad h(x+Cg_C(x)),\quad
   \Lip(g_C)\le4,\quad |g_C|\le2|\grad h|, \label{app:g}\\
 0\le h^C-h&\le 2c_0|\grad h|^2,\qquad
 \partial_t h^{C_t}(x)=\tfrac12 g_{C_t}(x)^\top C'_t g_{C_t}(x).
                                                     \label{app:hopf}
\end{align}
Indeed the maximizer equals $C^{1/2}g_C(x)$ by its first-order equation. The fixed point for $g_C$ is a contraction, giving the stated Lipschitz bounds and local Lipschitz dependence on $C$. Substitute in $h(x+Cg_C)-g_C^\top Cg_C/2$ and take first differences. The terms with the increment of $g_C$ cancel, including at singular $C$. The value bound also follows by quadratic Taylor bounds at $x$.

Set $g=g_{C_t}(F_t(X)+U_t^{1/2}\xi)$ and $B(t)=\E k_t(F_t(X))$. Adding an independent Gaussian of covariance $a^2I$ to an argument costs at most $2ma^2$ in expectation of any of the tests $h^{C_t}$, by the gradient bound. Thus \eqref{app:mid}--\eqref{app:hopf}, for $c_0$ sufficiently small, give
\begin{equation}\label{app:start}
 B(s_0)-B(\infty)\ge w^2/4-Cma^2,\qquad
           \big\||g|\big\|_2\le C(w+\sqrt m\,a) .
\end{equation}
The second inequality follows by coupling the argument to $Z_F$ at cost at most $w+\sqrt m\,a$ and using \eqref{app:mid} and \eqref{app:g}.

\subsection{Differentiation}
In estimates below a scalar $C$ denotes an absolute constant, distinct from the matrices $C_t$. Differentiation of the Gaussian smoothing gives $\partial_t k_t=\tr(Q_t\nabla^2 k_t)+\tfrac12\E_\xi g_{C_t}^\top C'_t g_{C_t}$, with the latter functions evaluated at the shifted argument. Apply the Dirichlet form to the change in $F_t$. Replacing the difference of two gradients by the average of the two endpoint Hessians acting on their displacement gives
\begin{equation}\label{app:interp}
 B'(t)=\tfrac12\E g^\top C'_t g+
      \E\tr\big((Q_t-R_t^2)\nabla^2 k_t(F_t(X))\big)+\mathcal E_t .
\end{equation}
Reversibility makes the two endpoints contribute equally. The error is bounded by $\E\sum_y r(X,y)$ applied to the absolute errors in the trapezoid rule for
\[
      \int_0^1 \nabla^2 k_t(F_t(X)-\theta z_y)[z_y,z_y]\rd\theta .
\]
Each is at most $8|z_y|^2$, and also at most an absolute constant times the integral of
$|D^4 k_t(F_t(X)-\theta z_y)[z_y,z_y,z_y,z_y]|$. These formulas use only positive definite Gaussian smoothings. The value and derivative bounds justify differentiation on every compact time interval.

\subsection{The covariance term}
Write $R=R_t$, $J=\E R_t$, $E_t=R_t-J$, $v(t)^2=\E\|E_t\|_{\HS}^2$, and
$H=\nabla^2 k_t(F_t(X))-\E\nabla^2 k_t(F_t(X))$. The absolute covariance term in \eqref{app:interp} equals
\[
       |\E\tr((R^2-J^2)H)|\le
           v(t)\big(\|\|RH\|_{\HS}\|_2+\|\|J H\|_{\HS}\|_2\big).
\]
Here $\|H\|_{\op}\le8$. For any deterministic matrix $M$ we have
\begin{equation}\label{app:bessel}
       \big\|\|H M\|_{\HS}\big\|_2
                 \le \|U_t^{-1/2}M\|_{\op}\,\big\||g|\big\|_2 .
\end{equation}
Indeed the uncentered Hessian is $\E_\xi[g\xi^\top]U_t^{-1/2}$ and Bessel's inequality applies to each component. Since $J^2\preceq Q_t$, taking $M=J$ and writing $R=J+E_t$ bounds the integrated covariance error by
\begin{equation}\label{app:cov}
 C\int_0^\infty\left(v(t)^2+
          \frac{v(t)(w+\sqrt m\,a)}{\sqrt{e^{2t}-1}}\right)\dt
          \le C\big(\va^2+\va(w+\sqrt m\,a)\big).
\end{equation}
The last step is weighted Cauchy--Schwarz, using integrability of $[(1+t^{-1/2})(e^{2t}-1)]^{-1}$.

\subsection{The jump error and the choice of smoothing}
The jumps $|z_y|>a$ cost at most $8\la(a)^2$ after integration.

For a small jump $z=z_y$ write $U=U_t$. Thus $|U^{-1/2}z|\le1$. At $x=F_t(X)-\theta z$ the two estimates
\begin{align}
 |D^4 k_t(x)[v,u_1,u_2,u_3]|
   &\le C(\E_\xi |g\cdot v|^2)^{1/2}
                   \prod_{j=1}^3 |U^{-1/2}u_j|, \label{app:foura}\\
 |D^4 k_t(x)[v,u_1,u_2,u_3]|
   &\le C|v|\,|u_1|\prod_{j=2}^3 |U^{-1/2}u_j|
                                                     \label{app:fourb}
\end{align}
hold uniformly for $0\le\theta\le1$. In the first, take three derivatives on the density and use Cauchy--Schwarz against the unshifted Gaussian. In standard coordinates the ratio for the shift has bounded fourth moment since the shift has length at most one. The directional derivative polynomial has fourth moment norm at most an absolute constant times the product of the direction lengths, by the one-dimensional Gaussian moments and H\"older. The second estimate takes two derivatives on the density and uses \eqref{app:g}. For $t\ge1$, \eqref{app:fourb} integrated with all slots equal to $z$ costs at most
\[
       C a^2 \int_1^\infty \tr(U_t^{-1} Q_t)\dt\le Cma^2
\]
by \eqref{app:spec}.

On $0<t<1$ an integral of the preceding trace can grow logarithmically. We allocate the positive term of \eqref{app:interp} across scales. Put $q_l=2^l a^2$, $l\ge0$, and
\[
       T_0=I,\quad T_{l+1}=U(U+q_l I)^{-1},\quad
       P^{[l]}=T_l-T_{l+1},\quad \beta_l=2^{-l/2}/q_l .
\]
The $P^{[l]}$ are positive semidefinite and sum to $I$. Choose
\begin{equation}\label{app:budget}
          C'_t=c_1\sum_{l\ge0}\beta_l P^{[l]} Q_t P^{[l]} .
\end{equation}
This choice on the entire half-line satisfies $C_\infty\preceq c_0 I$ for a sufficiently small absolute $c_1>0$. Indeed
\[
  -\frac{\diff}{\diff t}(U+q I)^{-1}=
                 2(U+q I)^{-1}Q_t(U+q I)^{-1}.
\]
Each $P^{[l]}$ is a difference of consecutive matrices $q_j(U+q_j I)^{-1}$, starting with zero as predecessor. Use $(B-D)Q_t(B-D)\preceq 2B Q_t B+2D Q_t D$ for symmetric $B,D$ to get $\int_0^\infty P^{[l]} Q_t P^{[l]}\dt\preceq C q_l I$. The series in \eqref{app:budget} converges locally uniformly. No commutation between $Q_t$ and $U$ is needed.

Write $d_l=|U^{-1/2}T_l z|$. The two scalar estimates we need are
\begin{equation}\label{app:sum}
 \int_0^1\E\sum_{y:\,|z_y|\le a} r(X,y)
          \sum_{l\ge0}(\beta_l^{-1} d_l^6+a^2 d_l^4)\dt\le Cma^2 .
\end{equation}
In fact $d_l^{2j}\le a^{2j-2}z^\top U^{-j}T_l^{2j}z$ by Jensen in an eigenbasis. For an eigenvalue $u\ge a^2$, $T_l(u)\le\min(1,2u/q_l)$. Splitting the sums at $q_l=u$ gives
\[
      \sum_l \beta_l^{-1} T_l^6\preceq C a^{-1}U^{3/2},\qquad
      \sum_l T_l^4\preceq C a^{-1}U^{1/2}.
\]
Thus the left side of \eqref{app:sum} is bounded by $C a^3\int_0^1\tr(Q_t U_t^{-3/2})\dt\le Cma^2$, since the trace integrand is the negative derivative of $\tr U_t^{-1/2}$. The trace derivative follows by polynomial approximation of the function and its derivative on the spectral interval.

Now write $S_t$ for the matrix with columns $\sqrt{r(X,y)}z_y$ and use $O_t=R_t^\dagger S_t$ with the Moore--Penrose inverse. This is a contraction by polar decomposition and $R_t O_t=S_t$. Split $z=z'+z''$ by the two summands in $S_t=J O_t+E_t O_t$, using only positive rates. Thus
\[
        \sum_y r(X,y)z'_y(z'_y)^\top\preceq J^2\preceq Q_t,\qquad
        \sum_y r(X,y)|z''_y|^2\le\|E_t\|_{\HS}^2 .
\]
Telescope the four slots of $D^4 k_t(x)$ from $(T_l z)^{\otimes4}$ to $(T_{l+1}z)^{\otimes4}$, one at a time. This represents the desired value by a sum of four terms per scale, each with one slot $P^{[l]}z$, and each remaining slot either $T_l z$ or $T_{l+1}z$. The point $x$ stays fixed. Split only the distinguished slot.

For $P^{[l]}z'$ use \eqref{app:foura}. The integrated contribution over $s_0<t<1$ is bounded by
\[
 C\left(\int_{s_0}^\infty \E g^\top C'_t g\dt/c_1\right)^{1/2}
      (ma^2)^{1/2}.
\]
Indeed apply Cauchy--Schwarz with weights $\beta_l$ to
$(\E_\xi |g\cdot P^{[l]}z'|^2)^{1/2}d_l^3$, then use \eqref{app:budget} and \eqref{app:sum}. For $P^{[l]}z''$ use \eqref{app:fourb}, giving $Ca |P^{[l]}z''|d_l^2$. By $\sum_l(P^{[l]})^2\preceq I$, Cauchy--Schwarz and \eqref{app:sum}, the integrated cost is at most
\[
              C\left(\int_0^1 v(t)^2\dt\right)^{1/2}\sqrt m\,a
                      \le C\va\sqrt m\,a
\]
by the definition of $\va$. These bounds also justify the telescoping sum. Young's inequality absorbs the term involving $C'_t$ into the positive term of \eqref{app:interp} at cost $Cma^2$. Integrating and using \eqref{app:start} and \eqref{app:cov} gives
\[
      w^2\le C\big(\va^2+\va w+ma^2+\la(a)^2\big),
\]
as desired. This proves \cref{athm:heat}.

\subsection{A matrix square-root estimate}
For rectangular matrices $S,T$ of the same size let $R=(SS^\top)^{1/2}$, $V=(TT^\top)^{1/2}$ and let $\Pi_S,\Pi_T$ project onto their row spaces. Then
\begin{equation}\label{app:polar}
   \|R-V\|_{\HS}^2\le
      \|(S-T)\Pi_S\|_{\HS}^2+\|(S-T)\Pi_T\|_{\HS}^2 .
\end{equation}
Take eigenbases for $R$ on the left and $V$ on the right in
\[
       R(R-V)+(R-V)V=S(S-T)^\top+(S-T)T^\top.
\]
If the two eigenvalues are $r,v$ with $r+v>0$, the entry of $R-V$ is a convex combination with weights $r/(r+v),v/(r+v)$ of entries of $O_S(S-T)^\top$ and $(S-T)O_T^\top$, respectively, with $O_S=R^\dagger S$, $O_T=V^\dagger T$. If both are zero the entry vanishes. Square, sum and use $O_S^\top O_S=\Pi_S$, and similarly for $T$.

\subsection{Distribution functions}
For the scalar case assume $F$ is centered, $\sigma^2=\Var F>0$ and for some $D>0$ we have, simultaneously for all $t$,
\begin{equation}\label{app:class}
 W_2(F_t,Z_{F_t})\le D,\quad v(t)\le D,\quad
      \E\sum_y r(X,y)|z_y|^2\1_{\{|z_y|>D\}}\le D^2.
\end{equation}
Then $\sigma\dk(F,Z_F)\le C D$. The class in \eqref{app:class} is closed under restarting and simultaneous rescaling of $F,D$.

Normalize to $\sigma=1$. For $\eps>0$ let $M_\eps$ be the supremum of $\dk(F,Z_F)/(D+\eps)$ among normalized models satisfying \eqref{app:class}. It is finite. Fix $K\ge1$, put $r=K D^2$, and assume $0<r<1/2$ since the other positive values are immediate with a constant depending on $K$. Take $h=\1_{(-\infty,z]}$ and $k_t=h*\ga_{u}$ with $u=A_t+r$, where $\ga_u$ is the centered normal law of variance $u$. It suffices to bound the smoothed discrepancy plus $\sqrt r$, uniformly in $z$. To see this, if the difference of distribution functions is arbitrarily close to its positive absolute supremum $d$ at $z$, it is at least $d-2\sqrt r$ up to the same approximation on $[z,z+2\sqrt r]$. Average against $\ga_r$ about the midpoint and use $\PP(|N(0,1)|\le1)>1/2$, with $-d$ elsewhere as lower bound. The negative case uses the interval to the left.

Apply \eqref{app:interp} without the $C'_t$ term to $B(t)=\E k_t(F_t)$. For $A_t\ge1/2$ the derivatives used in that formula are uniformly bounded. The integrated error is $O(D)$ by
\[
  \E|R_t^2-Q_t|\le C D\sqrt{Q_t},\qquad
  \int_0^\infty\sqrt{Q_t}\dt\le C,\qquad
  \int_0^\infty Q_t\dt=1/2.
\]
The first estimate follows by $\E(R_t-\sqrt{Q_t})^2\le 2v(t)^2$, the second by \eqref{app:spec}. For the jump error here use $C D^2 Q_t$ on small jumps and $C\min(Q_t,D^2)$ on the others.

For $A_t\le1/2$, $Q_t\ge1/2$ by the spectral gap. Put $W=\exp(-(F_t-z)^2/(8u))$ and $b=\E W$. The second derivative at $F_t$ is bounded in absolute value by $C W/u$ and the fourth derivative within $D$ by $C W/u^2$ since $D\le\sqrt u$. The jump estimate and \eqref{app:class} imply
\[
 |B'(t)|\le \frac{C}{u}(D^2+D\sqrt{Q_t b})
                     +\frac{C D^2}{u^2}(Q_t b+D^2).
\]
Indeed $\E |R_t^2-Q_t|W\le C D^2+C D\sqrt{Q_t b}$ by expanding about $\sqrt{Q_t}$ and $\E R_t^2 W\le2Q_t b+C D^2$. By integrating the intervals in the level sets of $W$,
\[
 b\le C\sqrt u+
   C\min\left(\sqrt D,M_\eps(D+\eps)\right).
\]
Here $\Var F_t\ge1/2$. The two bounds on distribution functions follow respectively from $W_1\le D$ by Lipschitz approximation of indicators, and by applying the definition of $M_\eps$ after rescaling $F_t$.

Use the first bound in the first summand and the second bound in the second. With $\rd A_t=2 Q_t\dt$, the resulting integral is bounded by
\[
 C\int_{r}^{1}\left\{
         \frac{D^2+D(u^{1/4}+D^{1/4})}{u}
           +\frac{D^2}{u^2}(\sqrt u+M_\eps(D+\eps)+D^2)
                 \right\}\rd u
       \le CD+(C/K)M_\eps(D+\eps).
\]
Thus $M_\eps\le C_K+(C/K)M_\eps$. Fix a sufficiently large $K$ and let $\eps$ decrease to zero. This proves the assertion.
