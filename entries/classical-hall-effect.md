---
{
  "title": "Classical Hall effect",
  "summary": "How a magnetic field produces a transverse voltage in a current-carrying conductor, and what that voltage reveals about the charge and density of the carriers.",
  "updated": "2026-12-06",
  "tags": ["electrodynamics"],
  "updateNote": "19:36 CST · Draft four sections on the classical Hall effect, including two TikZ figures, a derivation for uniform and nonuniform Hall fields, and examples of measuring carrier sign and density."
}
---

## 1. Basics of electrical transport

We consider the rectangular conductor in [Fig. 1](#entry/classical-hall-effect/fig-1), with dimensions $L$, $W$, and $H$ along $x$, $y$, and $z$, respectively. A voltage $V_x$ from a direct-current (DC) source drives a steady current $I_x$ along $+x$.

<figure id="fig-1" style="margin: 1rem 0;">
  <img src="./figures/classical-hall-effect/fig1-electrical-transport.png" alt="Rectangular conductor connected to a direct-current source, with conventional current flowing along the positive x direction and an orange slice spanning the cross section." width="720" style="display: block; max-width: 100%; height: auto; margin-inline: auto;">
  <figcaption>

**Figure 1.** The shaded slice spans a cross section perpendicular to the current.

  </figcaption>
</figure>

Take a sample with $N$ mobile charge carriers of one species, such as electrons in a metal. If the carriers are uniformly distributed, their number density is

$$
n = \frac{N}{LWH}.
$$

To calculate the current, we count charge crossing a plane perpendicular to $x$. A carrier crossing along $+x$ contributes its charge $q$, and one crossing along $-x$ contributes $-q$. Thus a positive $I_x$ corresponds to positive carriers drifting along $+x$ or negative carriers drifting along $-x$. For uniform drift velocity $v_x$, a slice of length $\lvert v_x\rvert\,\mathrm dt$ sweeps across the section in time $\mathrm dt$ ([Fig. 1](#entry/classical-hall-effect/fig-1)). The slice contains $nWH\lvert v_x\rvert\,\mathrm dt$ carriers, which transfer a net charge

$$
\mathrm dQ = nqWHv_x\,\mathrm dt.
$$

Dividing by $\mathrm dt$ gives the current,

$$
I_x = \frac{\mathrm dQ}{\mathrm dt} = nqWHv_x.
$$

## 2. Origin of the Hall voltage

The funny thing is that a voltage appears along $y$ if we turn on a magnetic field along $-z$ while $V_x$ drives the current along $+x$. This transverse voltage, the **Hall voltage**, develops as the magnetic force pushes carriers toward one edge of the sample.

<figure id="fig-2" style="margin: 1rem 0;">
  <img src="./figures/classical-hall-effect/fig2-hall-voltage.png" alt="Top views of two conductors with the same conventional current and a magnetic field into the page. Positive and negative carriers both initially deflect toward the upper edge. Their steady-state electric fields and Hall voltages have opposite signs." width="720" style="display: block; max-width: 100%; height: auto; margin-inline: auto;">
  <figcaption>

**Figure 2.** Two single-carrier samples with opposite carrier charges under the same current $I_x$ and magnetic field $\mathbf B$.

  </figcaption>
</figure>

In the field $\mathbf B=B_z\hat{\mathbf z}$, the magnetic force on a carrier drifting with velocity $\mathbf v$ has a transverse component

$$
F_{B,y} = (q\mathbf v\times\mathbf B)_y = -qv_xB_z.
$$

At fixed $I_x>0$, [Eq. (3)](#entry/classical-hall-effect/eq-3) gives $qv_x>0$ in both samples. Since $B_z<0$, the magnetic force deflects both types of carrier toward the upper edge at $y=W$ (left column of [Fig. 2](#entry/classical-hall-effect/fig-2)).

Carriers pile up at the upper edge, leaving the lower edge at $y=0$ with an excess of the opposite charge. The Hall field $E_y$ therefore points downward for positive carriers and upward for negative carriers (right column of [Fig. 2](#entry/classical-hall-effect/fig-2)). The electric force $qE_y$ points downward in both samples.

As charge builds up, the electric force grows until it balances the magnetic force. The carriers then drift only along $x$, and the voltmeter reads a steady voltage $V_{\mathrm H}=\phi(0)-\phi(W)$.

With the same lead polarity, the reading reverses from $V_{\mathrm H}<0$ in the positive-carrier sample to $V_{\mathrm H}>0$ in the negative-carrier sample. The voltage polarity thus reveals the sign of the mobile charge.

## 3. Hall resistance

Take the steady Hall field in [Fig. 2](#entry/classical-hall-effect/fig-2) to be uniform between the voltage probes. The carriers drift only along $x$, so the electric force along $y$ balances the magnetic force in [Eq. (4)](#entry/classical-hall-effect/eq-4), giving

$$
q(E_y-v_xB_z)=0,\qquad E_y=v_xB_z.
$$

The voltage is measured across the sample width $W$, so $V_{\mathrm H}=E_yW=v_xB_zW$. Dividing by the longitudinal current in [Eq. (3)](#entry/classical-hall-effect/eq-3) gives the **Hall resistance**,

$$
R_{\mathrm H}=\frac{V_{\mathrm H}}{I_x}
=\frac{v_xB_zW}{nqWHv_x}
=\frac{B_z}{nqH}.
$$

You may notice that our result looks different from the usual two-dimensional formulas [[1]](https://davidtong.org/teaching/quantum-hall-effect/) and [[2]](https://www.cambridge.org/highereducation/books/modern-condensed-matter-physics/F0A27AC5DEA8A40EA6EA5D727ED8B14E/integer-quantum-hall-effect/C1A05B40B619413FFB90BFE532A1D2D3) because we define the carrier density $n$ per unit volume.

Writing $V_{\mathrm H}=E_yW$ assumes more than a steady state. It uses the same value of $E_y$ across the width. If the carriers drift faster in one part of the sample, the Hall field must be stronger there to balance the local magnetic force.

Let the current density vary only with $y$, with uniform $B_z$ and constant thickness $H$. We treat the bulk carrier density $n$ as constant. In steady state, charge conservation gives $\mathrm dj_y/\mathrm dy=0$. Since no current crosses the side faces, $j_y=0$ throughout this region. For a single carrier species, $j_y=nqv_y$, so the carriers drift only along $x$. Applying [Eq. (5)](#entry/classical-hall-effect/eq-5) locally and using $j_x(y)=nqv_x(y)$ yields $E_y(y)=B_zj_x(y)/(nq)$. Integrating the field between the probes and the current density over the cross section gives

$$
\begin{alignedat}{3}
V_{\mathrm H} & {}={} && \int_0^W E_y(y)\,\mathrm dy
& {}={} & \frac{B_z}{nq}\int_0^W j_x(y)\,\mathrm dy, \\
I_x & {}={} && H\int_0^W j_x(y)\,\mathrm dy.
\end{alignedat}
$$

The same integral appears in the voltage and the current, so their ratio gives [Eq. (6)](#entry/classical-hall-effect/eq-6) even when the Hall field varies across the width.

## 4. What the Hall effect reveals

The Hall effect lets us infer a microscopic property of a material, its carrier density $n$, from macroscopic measurements of voltage, current, and magnetic field.

Keep the current $I_x$ and the lead polarity fixed, vary $B_z$, and plot $R_{\mathrm H}=V_{\mathrm H}/I_x$ against $B_z$. For a single carrier species, [Eq. (6)](#entry/classical-hall-effect/eq-6) gives a straight line with slope

$$
\frac{\mathrm d R_{\mathrm H}}{\mathrm d B_z}=\frac{1}{nqH}.
$$

The slope has the sign of the carrier charge. Its magnitude gives the carrier density $n$ once the charge magnitude $\lvert q\rvert$ and sample thickness $H$ are known.

For example, are the mobile carriers in a semiconductor electrons or holes? With $B_z<0$ and the lead polarity shown in [Fig. 2](#entry/classical-hall-effect/fig-2), [Eq. (6)](#entry/classical-hall-effect/eq-6) gives $R_{\mathrm H}>0$ for electrons and $R_{\mathrm H}<0$ for holes. The sign of the measured resistance answers the question.

Now suppose the semiconductor conducts better after doping. Are there more carriers, or do they drift more readily? Measuring $n$ and the longitudinal conductivity before and after doping tells us whether the density changed, the mobility changed, or both.

## References

<ol class="reference-list" role="list">
  <li id="ref-tong">David Tong, <a href="https://davidtong.org/teaching/quantum-hall-effect/"><cite>Lectures on the Quantum Hall Effect</cite></a> (2016), §1.2.2, pp. 9–10.</li>
  <li id="ref-girvin-yang">Steven M. Girvin and Kun Yang, <a href="https://www.cambridge.org/highereducation/books/modern-condensed-matter-physics/F0A27AC5DEA8A40EA6EA5D727ED8B14E/integer-quantum-hall-effect/C1A05B40B619413FFB90BFE532A1D2D3"><cite>Modern Condensed Matter Physics</cite></a> (Cambridge University Press, 2019), §12.1, pp. 301–302, Eq. (12.3).</li>
</ol>
