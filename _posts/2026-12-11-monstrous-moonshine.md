---
layout: post
heading_icon: moon
title: "Monstrous Moonshine"
permalink: /blog/monstrous-moonshine/
date: 2026-12-11
lang: en
description: "A personal account of Mathathon, exploring Monstrous Moonshine, Borcherds's proof, replication constraints, and the questions I came away with."
keywords: Monstrous Moonshine, Monster group, modular functions, Mathathon, genus zero, replication
translations:
  - lang: en
    label: English
    url: /blog/monstrous-moonshine/
  - lang: zh-CN
    label: 中文
    url: /zh/blog/monstrous-moonshine/
list_title: "Monstrous Moonshine"
list_description: "A Mathathon Experience"
---

# Monstrous Moonshine

OpenAI released more than seven hundred mathematics papers.

A fellow student told me that the collection covered almost every area associated with a Fields Medal, except *Monstrous Moonshine*. Besides moonlight, moonshine can mean nonsense or a wildly implausible idea. Monstrous Moonshine must have sounded like a mathematician's flight of fancy at first. So we put together a team of four and signed up for Mathathon, even though none of us understood what the conjecture was saying.

## 196884 = 1 + 196883

The $j$-function is an important modular function, invariant under the action of the modular group $\mathrm{SL}_2(\mathbb{Z})$. Removing its constant term, write $J=j-744$ and let $q=e^{2\pi i\tau}$. Its Fourier expansion is

$$
J(\tau)=q^{-1}+196884q+21493760q^2+\cdots
$$

John McKay had a remarkable eye for numbers. He noticed that

$$
196884 = 1 + 196883
$$

This coefficient is the sum of the dimensions of the Monster's trivial representation and its smallest nontrivial irreducible representation. The later coefficients show similar patterns:

$$
21493760=1+196883+21296876
$$

Here $21296876$ is exactly the dimension of the next irreducible representation. This suggests that the series might encode information about the Monster's representation theory.

## A curious conjecture

John Conway and Simon Norton developed these observations into a more precise conjecture.

### Coefficients and a graded representation

They conjectured the existence of an infinite-dimensional graded space carrying an action of the Monster,

$$
V=\bigoplus_{n\ge0}V_n,
$$

where each $V_n$ is a finite-dimensional representation of the Monster, and the dimensions of the graded pieces give exactly the coefficients of $J$:

$$
J(\tau)=\sum_{n\ge0}\dim(V_n)\,q^{n-1}.
$$

For example, $V_0$ has dimension $1$, $V_1$ is the zero space, and $V_2$ and $V_3$ have dimensions $196884$ and $21493760$, respectively. The two numerical identities above describe what happens when these pieces are decomposed into irreducible representations and their dimensions are added together.

### From dimensions to traces

Next, for each Monster element $g$, consider its action on every graded piece and replace the dimension by the trace of that linear transformation:

$$
T_g(\tau)=\sum_{n\ge0}\operatorname{Tr}(g|_{V_n})\,q^{n-1}.
$$

When $g$ is the identity, the trace of the identity map is the dimension of the space, so $T_1=J$. A single $J$-function has now become an entire family of functions arising from the same graded representation.

### Hauptmoduls

The $j$-function has another important property: it is a Hauptmodul. The conjecture asserts that, for every $g$, there is a corresponding group $\Gamma_g$ whose compactified modular curve has genus zero, and $T_g$ is its normalized Hauptmodul. Conway and Norton used various intriguing properties of the conjugacy classes to compile a table of specific groups and candidate functions.

My understanding of a Hauptmodul is this: take the quotient of the upper half-plane $\mathbb{H}$ by $\Gamma_g$, then add the cusps. The result should be a Riemann sphere, and $T_g$ should be a global coordinate on it. Equivalently, every modular function $f$ for $\Gamma_g$ can be written as

$$
f(\tau)=R(T_g(\tau))
=\frac{P(T_g(\tau))}{Q(T_g(\tau))},
$$

where $P,Q$ are polynomials. In other words, $T_g$ generates the entire field of modular functions for $\Gamma_g$.

And just like that, the Monster is mysteriously connected to modular functions!

## 26 = 24 + 2 {#borcherds-proof}

Borcherds proved the conjecture in 1992 and later received a Fields Medal.

A senior student also told me that he had been a TA for a course taken by Borcherds's daughter.

### The moonshine vertex operator algebra

His starting point was the moonshine vertex operator algebra $V^\natural$, which Frenkel, Lepowsky, and Meurman had already constructed. Starting from the $24$-dimensional Leech lattice, they used a lattice vertex algebra and a $\mathbb{Z}/2\mathbb{Z}$ orbifold construction to obtain an object whose automorphism group is exactly the Monster and whose graded dimension generating function is exactly $J$.

We tried to understand this construction and failed. The one thing I managed to grasp was that the Leech lattice has exactly $196560$ vectors of squared length $4$. Reflection pairs these vectors up. Together with the oscillator part and the newly introduced twisted part, they contribute to the weight-two space $V_2^\natural$:

$$
\dim V_2^\natural
=\frac{196560}{2}+300+98304
=196884
$$

Somewhere in this construction, the Monster seems to emerge.

### Adding a rank-two lattice

Borcherds tensors the moonshine vertex operator algebra with the lattice vertex algebra associated with the two-dimensional Lorentzian lattice $II_{1,1}$:

$$
V^\natural\otimes V_{II_{1,1}}
$$

The bilinear form on this lattice has one positive and one negative direction. It contributes central charge $2$, while the moonshine vertex operator algebra has central charge $24$. The tensor product therefore has total central charge

$$
26=24+2
$$

We are then told that this is precisely the critical setting in which the bosonic string no-ghost theorem applies. We knew no string theory at all, so this felt nothing short of astonishing!

Inside $V^\natural\otimes V_{II_{1,1}}$, one selects vectors satisfying the physical-state conditions and quotients out the radical of the bilinear form to obtain the Monster Lie algebra $\mathfrak m$. The added rank-two lattice gives it a grading by integer pairs:

$$
\mathfrak m=\bigoplus_{(a,b)\in\mathbb Z^2}\mathfrak m_{(a,b)}.
$$

Here $\mathfrak m_{(a,b)}$ is the space of lattice degree $(a,b)$. The key consequence of the no-ghost theorem is that, for $(a,b)\ne(0,0)$, there is an isomorphism of vector spaces preserving the Monster action:

$$
\mathfrak m_{(a,b)}\cong V^\natural_{ab+1}.
$$

### The twisted denominator identity and replication

The Monster Lie algebra is a generalized Kac–Moody algebra: in short, a mysterious kind of algebra that I do not understand. A powerful tool for such algebras is the denominator identity. One side is an infinite product over all positive roots and their multiplicities; the other is described by the simple roots and the associated symmetries:

$$
p^{-1}\prod_{\substack{a>0\\b\in\mathbb Z}}
(1-p^a q^b)^{c(ab)}
=J(\sigma)-J(\tau).
$$

Here $p=e^{2\pi i\sigma}$, $q=e^{2\pi i\tau}$, and $c(n)$ is the coefficient of $q^n$ in $J$, with $c(n)=0$ for $n<-1$.

This formula packages all the positive-root multiplicities into the difference of two $J$-functions. Comparing coefficients of $p,q$ in a suitable expansion region gives relations among the coefficients of $J$. Recording the action of a Monster element $g$ on each root space gives the twisted denominator identity:

$$
p^{-1}
\prod_{\substack{a>0\\b\in\mathbb Z}}
\det\!\left(
I-p^a q^b g\mid\mathfrak m_{(a,b)}
\right)
=
T_g(\sigma)-T_g(\tau).
$$

When $g$ is the identity, each determinant becomes $(1-p^a q^b)^{c(ab)}$, recovering the ordinary denominator identity. For general $g$, the formula

$$
\log\det(I-xg\mid U)
=-\sum_{k\ge1}\frac{\operatorname{Tr}(g^k\mid U)}{k}x^k
$$

shows why expanding the determinant for each finite-dimensional root space $U$ naturally brings in traces of $g,g^2,g^3,\ldots$. The identity thus connects $T_g,T_{g^2},T_{g^3},\ldots$ through a whole system of replication relations. For example, writing

$$
T_g(\tau)=q^{-1}+\sum_{j\ge1}a_j(g)q^j,
$$

one of the resulting recurrences is

$$
a_4(g)=a_3(g)+\frac{a_1(g)^2-a_1(g^2)}{2}.
$$

On the modular-function side, Norton proposed that the candidate functions, denoted here by $F_g$, satisfy a corresponding system of replication relations. Koike subsequently proved this property using modular-function methods:

$$
\sum_{\substack{rs=n\\r,s>0}}
\sum_{b=0}^{s-1}
F_{g^r}\!\left(\frac{r\tau+b}{s}\right)
=P_{n,g}\!\left(F_g(\tau)\right).
$$

Here $P_{n,g}(x)$ is the unique monic polynomial of degree $n$ satisfying $P_{n,g}(F_g(\tau))=q^{-n}+O(q)$. These relations hold independently on the modular-function side.

Borcherds showed that the $T_g$ obtained from the twisted denominator identity satisfy the same relations. The system is strong enough to determine the entire family of series from finitely many initial coefficients. By comparing these coefficients with the candidate Hauptmoduls in the Conway–Norton table and using their common replication relations, he proved that $T_g=F_g$.

## What do replication relations actually constrain? {#how-much-replication-is-needed}

Given how powerful replication is, we asked the question in reverse: which pieces of information are indispensable? Could we specify fewer initial coefficients, or check fewer relations, and still determine the same family of functions?

### One fewer initial coefficient

The recurrences selected by Borcherds determine the remaining coefficients once four initial coefficients are given for every function in the family:

$$
a_1(g),\quad a_2(g),\quad a_3(g),\quad a_5(g)
$$

But four being sufficient does not mean all four must be supplied independently. In selecting recurrences from the full identity, might we have discarded information that further constrains those initial coefficients? Our AI agent first constructed a formal series satisfying the selected recurrences but violating another relation from the full denominator identity. So being able to keep computing coefficients does not mean the full replication constraints have been satisfied. This example is only a formal series; it is not claimed to be a modular function.

One of the omitted relations comes from the $(3,3)$ term in the logarithmic expansion:

$$
\begin{aligned}
&a_5(g)+a_1(g)a_3(g)+a_2(g)^2\\
&\qquad=a_9(g)+\frac{a_1(g^3)-a_1(g)^3}{3}.
\end{aligned}
$$

Substituting the recursively computed $a_9(g)$ back into this equation often determines $a_5(g)$. Among the $194$ conjugacy classes in our data, this relation works for $179$. The remaining $15$ require other relations. For two of those classes, one also needs the arithmetic fact that traces are algebraic integers to exclude rational candidates that are not integers.

### Fewer replication constraints

For another small experiment, let

$$
\begin{gathered}
u(\tau)=\left(\frac{\eta(\tau)}{\eta(2\tau)}\right)^{24},\\
f_{\lambda,\mu}=u+24+\frac{\lambda}{u}+\frac{\mu}{u^2}.
\end{gathered}
$$

This is a two-parameter family of modular functions for $\Gamma_0(2)$. Varying the parameters changes the pole at the other cusp. Requiring the existence of a normalized second replicate reduces this continuous parameter space to three points, corresponding to the familiar functions $f_{2B},f_{2A},J$. The first two nontrivial coefficient constraints leave a fourth, spurious candidate; one more constraint rules it out.

There are two ways to eliminate that candidate from the four-point set. The first is to check the $q^7$ coefficient of the degree-two replication relation, which uses the original function's $a_{14}$. The second is to additionally prescribe $f^{(3)}=f$ and check the $(3,3)$ relation above. This added constraint reaches only $a_9$ and eliminates the same candidate.

## My questions {#the-question-i-came-away-with}

For a fixed genus-zero group $\Gamma_g$, a Hauptmodul is uniquely determined once its pole cusp and normalization in a local coordinate are fixed. In the restricted model above, we also saw that a subset of replication constraints can already select the candidate functions. Some information may follow from other conditions. This leaves me wondering:

> **Is there a common set of structural conditions that uniformly characterizes these candidate groups $\Gamma_g$ and their Hauptmoduls?**

I also still lack an intuitive understanding of the connection between the Monster and these modular functions. Other finite groups admit weaker versions of moonshine, with weakly holomorphic modular functions as graded traces. This alone does not ensure that the functions are Hauptmoduls for genus-zero groups, or that they satisfy the full system of replication relations.

> **What is it about the Monster that makes these trace functions Hauptmoduls for genus-zero groups? What role, if any, does being the largest sporadic simple group play?**

## After Mathathon

I am not a pure mathematics student. This was the first time I really felt how unexpectedly different areas of mathematics can fit together. I had never imagined that, in just two days, we could come to even a partial understanding of such deep ideas. Partial as it was, it was still something. I certainly felt the sheer power of multiple AI agents.

Before the competition, we went out for Japanese food. The most important item on the agenda was choosing a team name. I thought *Interpretable Ramanujan* would have been more fun, but we settled on *Ramenudon*. After the competition, we went to another sushi restaurant.

While waiting for our food, I came across a post about a Berkeley mathematician who had decided to stop grading homework for correctness because he could no longer tell whether students had used AI. I kept reading, and, by a strange coincidence, it turned out to be a recent interview with Borcherds. He also said, in effect, that if the worst thing AI did to society was make homework harder to assess, he would be relieved. He seemed to have quite a sense of humor. I was quietly delighted: I knew what he had proved. What an astonishing proof it was!

Not long afterward, Anthrotropic announced a proof of the Riemann hypothesis, and the Lean community subsequently judged the proof to be correct.

Perhaps it, too, began as a little moonlit nonsense.

# References {#references}

1. J. H. Conway and S. P. Norton. [Monstrous Moonshine](https://doi.org/10.1112/blms/11.3.308). *Bulletin of the London Mathematical Society* **11** (1979), 308–339.

2. I. Frenkel, J. Lepowsky and A. Meurman. [Vertex Operator Algebras and the Monster](https://portal.research.lu.se/en/publications/vertex-operator-algebras-and-the-monster/). Academic Press, 1988.

3. R. E. Borcherds. [Monstrous moonshine and monstrous Lie superalgebras](https://math.berkeley.edu/~reb/papers/monster/monster.pdf). *Inventiones Mathematicae* **109** (1992), 405–444.

4. C. J. Cummins and S. P. Norton. [Rational Hauptmoduls are replicable](https://doi.org/10.4153/CJM-1995-061-1). *Canadian Journal of Mathematics* **47** (1995), 1201–1218.

5. C. J. Cummins and T. Gannon. [Modular equations and the genus zero property of moonshine functions](https://doi.org/10.1007/s002220050167). *Inventiones Mathematicae* **129** (1997), 413–443.

6. T. Gannon. [Monstrous Moonshine: The first twenty-five years](https://arxiv.org/abs/math/0402345). arXiv:math/0402345, 2004.

7. T. Gannon. [The algebraic meaning of genus-zero](https://arxiv.org/abs/math/0512248). arXiv:math/0512248, 2005.

8. S. DeHority, X. Gonzalez, N. Vafa and R. Van Peski. [Moonshine for All Finite Groups](https://arxiv.org/abs/1707.05249). arXiv:1707.05249, 2017.
