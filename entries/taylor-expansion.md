---
{
  "title": "Truncation error in a Taylor expansion",
  "summary": "Use the exponential function to see how the order and the distance from the expansion point affect the error.",
  "updated": "2026-12-03",
  "aliases": ["Taylor series", "Lagrange remainder"],
  "sample": true
}
---
Expand $e^a$ about zero and retain the first $N+1$ terms. The absolute error is the difference from the exact value.

$$
S_N(a)=\sum_{n=0}^{N}\frac{a^n}{n!},\qquad
\Delta_N(a)=|e^a-S_N(a)|.
$$

## Fix the distance and increase the order

At $a=2$, the absolute error is about $1.056$ at order three and $0.0335$ at order six. Each additional term is positive, so the partial sums approach $e^2$ from below.

## Fix the order and increase the distance

At order $N=3$, the errors at $a=0.5,1,2,3$ are approximately $0.0029,0.0516,1.0557,7.0855$. For $a>0$, the derivative of the error is $e^a-S_2(a)>0$, so the error increases with $a$ in this example.

For fixed $a$, the Lagrange remainder gives $\Delta_N(a)\le e^{\max(0,a)}|a|^{N+1}/(N+1)!$. As $N$ grows, the factorial grows faster than the power of fixed base, so the error tends to zero.

[Related entry: The translation operator and momentum](#entry/translation-operator)
