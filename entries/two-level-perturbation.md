---
{
  "title": "Testing perturbation theory with a two-level system",
  "summary": "Solve for the exact eigenvalues and see how the level spacing controls the accuracy of a low-order expansion.",
  "updated": "2026-12-01",
  "aliases": ["Hamiltonian", "exact diagonalization"],
  "sample": true
}
---
Take two levels with a gap $\Delta>0$ and couple them through a real parameter $g$.

$$
H=\begin{pmatrix}0 & g\\g & \Delta\end{pmatrix},\qquad
E_{-}=\frac{\Delta-\sqrt{\Delta^2+4g^2}}{2}.
$$

The first-order correction to the lower eigenvalue vanishes and the second-order correction is $-g^2/\Delta$. Expanding the exact eigenvalue for small $|g|/\Delta$ gives $g^4/\Delta^3$ as the next term.

At fixed $\Delta$, plot $|E_-+g^2/\Delta|$ against $|g|$ on log–log axes. The slope should approach $4$ in the weak-coupling regime. Compare with [truncation error in a Taylor expansion](#entry/taylor-expansion).

For very small $|g|$, evaluate the exact eigenvalue using the equivalent expression $E_-=-2g^2/(\Delta+\sqrt{\Delta^2+4g^2})$ to avoid subtracting nearly equal numbers.
