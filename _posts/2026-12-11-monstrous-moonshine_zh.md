---
layout: post
heading_icon: moon
title: "魔群月光"
permalink: /zh/blog/monstrous-moonshine/
date: 2026-12-11
lang: zh-CN
description: "参加 Caltech × SAIR Mathathon 后的笔记：Monstrous Moonshine 如何联系怪兽群与模函数，以及我对这些模函数能否被统一刻画的疑问。"
keywords: 魔群月光, Monstrous Moonshine, 怪兽群, 模函数, Mathathon, 亏格零
translations:
  - lang: en
    label: English
    url: /blog/monstrous-moonshine/
  - lang: zh-CN
    label: 中文
    url: /zh/blog/monstrous-moonshine/
list_title: "魔群月光"
list_description: "记录一次数学松"
---


# 魔群月光

OpenAI 公布了七百多篇数学论文。

一位同学和我说，几乎所有菲尔兹奖研究的方向都被囊括其中，不过「魔群月光」不是。Moonshine 既是月光，也有荒唐话的意思。所谓魔群月光，起初也像是一场数学家的异想天开。于是凑齐四个人，虽然没有人懂这个命题在说什么，我们还是报名参加了数学松。


## 196884 = 1 + 196883

$j$ 函数是一个重要的模函数，它在模群 $\mathrm{SL}_2(\mathbb{Z})$ 的作用下保持不变。去掉常数项，记 $J=j-744$，并令 $q=e^{2\pi i\tau}$，其傅立叶展开式为：

$$
J(\tau)=q^{-1}+196884q+21493760q^2+\cdots
$$


John McKay 注意力惊人，他发现 

$$
196884 = 1 + 196883
$$

这个系数恰好可以分解为怪兽群的平凡表示与最小非平凡不可约表示的维数之和。后面的系数也呈现出类似的规律，

$$
21493760=1+196883+21296876
$$

而 $21296876$ 恰好就是下一个不可约表示的维数。这暗示着，这个级数可能编码了魔群的表示论信息。

## 奇妙的猜想

John Conway 和 Simon Norton 把这些观察发展成了更精确的猜想。

### 系数与分次表示

他们猜想存在一个带魔群作用的无限维分次空间

$$
V=\bigoplus_{n\ge0}V_n,
$$

其中每个 $V_n$ 都是有限维的魔群表示，并且各层的维数恰好给出 $J$ 的系数：

$$
J(\tau)=\sum_{n\ge0}\dim(V_n)\,q^{n-1}.
$$

比如说 $V_0$ 的维数为 $1$，$V_1$ 为零空间，而 $V_2$ 和 $V_3$ 的维数分别是 $196884$ 和 $21493760$。前面的两个等式，对应的就是这两层空间分解成不可约表示后，各部分维数的相加。

### 从维数到迹

接下来，对于魔群的每个元素 $g$，考察它在各层空间上的作用，把维数换成这个线性变换的迹：

$$
T_g(\tau)=\sum_{n\ge0}\operatorname{Tr}(g|_{V_n})\,q^{n-1}.
$$

当 $g$ 是单位元时，恒等变换的迹就是空间的维数，因此 $T_1=J$。这样，原本的一个 $J$ 函数，就扩展成了由同一个分次表示产生的一整族函数。

### 主模函数

$j$ 函数还有一个重要的性质, 它是 Hauptmodul。所以猜想也断言，不仅对单位元，对每个 $g$，都可以找到某个对应群 $\Gamma_g$, 紧化模曲线的亏格是$0$, 而 $T_g$ 恰好就是 $\Gamma_g$ 的规范化 Hauptmodul。Conway 和 Norton 根据不同共轭类 $g$ 的各种妙妙性质给出了具体的群与候选函数的对应表。

我对 Hauptmodul 的理解是，要求上半平面 $\mathbb{H}$ 商掉 $\Gamma_g$ 后，补齐尖点得到一个黎曼球面，而 $T_g$ 需要是它的一个全局坐标。也就是说，$\Gamma_g$ 的任何模函数 $f$ 都可以写成

$$
f(\tau)=R(T_g(\tau))
=\frac{P(T_g(\tau))}{Q(T_g(\tau))},
$$

$P,Q$ 是多项式，$T_g$ 生成了 $\Gamma_g$ 的整个模函数域。

魔群就这样与模函数神奇地联系了起来！

## 26 = 24 + 2 {#borcherds-proof}

Borcherds 在 1992 年证明了这一猜想, 随后不久他获得了菲尔兹奖。

一位学长还和我说，他做过Borcherds 女儿一门课的助教。

### 月光顶点算子代数

他的出发点是 Frenkel、Lepowsky 和 Meurman 已经构造出的月光顶点算子代数 $V^\natural$。他们从 $24$ 维 Leech 格子出发，通过格子顶点代数和 $\mathbb{Z}/2\mathbb{Z}$ 轨形构造，得到一个自同构群恰好是魔群、分次维数生成函数恰好是 $J$ 的对象。

我们试图搞懂这个构造，不过以失败告终。我唯一的理解是，Leech 格子长度平方为 $4$ 的向量恰好有 $196560$ 个。这些向量在反射下两两配对，与振动部分和新引入的扭曲部分一起，构成了二级空间 $V_2^\natural$

$$
\dim V_2^\natural
=\frac{196560}{2}+300+98304
=196884
$$

魔群似乎就出现于这里。

### 加上一个秩二格子

Borcherds 将月光顶点算子代数与二维洛伦兹格子 $II_{1,1}$ 对应的格子顶点代数做张量积

$$
V^\natural\otimes V_{II_{1,1}}
$$

这个格子的双线性型有一正一负两个方向，贡献的中心荷是 $2$，而原本月光顶点算子代数的中心荷是 $24$，所以张量积的总中心荷

$$
26=24+2
$$

然后他告诉我们，这恰好进入玻色弦无鬼定理所适用的临界情形。我们不懂任何弦论，这在我们看来无疑惊为天人！

在张量积 $V^\natural\otimes V_{II_{1,1}}$ 中，先选出某些满足物理态条件的向量，再商掉一些退化部分，得到魔群李代数 $\mathfrak m$。加入的秩二格子让它按整数对分次

$$
\mathfrak m=\bigoplus_{(a,b)\in\mathbb Z^2}\mathfrak m_{(a,b)}.
$$

这里 $\mathfrak m_{(a,b)}$ 表示格子分次为 $(a,b)$ 的空间。无鬼定理给出的关键结论是, 对 $(a,b)\ne(0,0)$，有保持魔群作用的向量空间同构

$$
\mathfrak m_{(a,b)}\cong V^\natural_{ab+1}.
$$

### 扭曲分母恒等式与复制关系

魔群李代数是一种广义 Kac–Moody 代数，总而言之就是一种看不懂的神秘代数。这类代数的一个强大工具是分母恒等式，一边是由所有正根及其重数组成的无穷乘积，另一边由简单根和相应的对称性给出

$$
p^{-1}\prod_{\substack{a>0\\b\in\mathbb Z}}
(1-p^a q^b)^{c(ab)}
=J(\sigma)-J(\tau).
$$

所以，这个公式把整个李代数的正根重数打包进了两个 $J$ 函数之差。在适当的展开区域比较 $p,q$ 的系数，就会得到 $J$ 的系数之间的关系。如果进一步把魔群元素 $g$ 在各根空间上的作用也记录进去，就得到扭曲分母恒等式

$$
p^{-1}
\prod_{\substack{a>0\\b\in\mathbb Z}}
\det\!\left(
I-p^a q^b g\mid\mathfrak m_{(a,b)}
\right)
=
T_g(\sigma)-T_g(\tau).
$$

当 $g$ 是单位元时，行列式变回 $(1-p^a q^b)^{c(ab)}$，也就回到了普通分母恒等式。而对一般的 $g$，由

$$
\log\det(I-xg\mid U)
=-\sum_{k\ge1}\frac{\operatorname{Tr}(g^k\mid U)}{k}x^k
$$

可见，对每个有限维根空间 $U$ 展开行列式时，会自然出现 $g,g^2,g^3,\ldots$ 的迹。因此，这个恒等式联系起了 $T_g,T_{g^2},T_{g^3},\ldots$，给出一整套复制关系。比如写成

$$
T_g(\tau)=q^{-1}+\sum_{j\ge1}a_j(g)q^j,
$$

其中一条递推关系是

$$
a_4(g)=a_3(g)+\frac{a_1(g)^2-a_1(g^2)}{2}.
$$

另一方面，从模函数这一侧，Norton 提出这些候选函数应当满足一整套复制关系，Koike 随后用模函数方法证明了这一性质

$$
\sum_{\substack{rs=n\\r,s>0}}
\sum_{b=0}^{s-1}
F_{g^r}\!\left(\frac{r\tau+b}{s}\right)
=P_{n,g}\!\left(F_g(\tau)\right).
$$

这里 $P_{n,g}(x)$ 是唯一满足 $P_{n,g}(F_g(\tau))=q^{-n}+O(q)$ 的 $n$ 次首一多项式，这些关系在模函数一侧独立成立。

Borcherds 说明了扭曲分母恒等式出发的 $T_g$ 也满足同一套关系。整套关系足够强，使得这一族级数可以由有限个初始系数共同确定。Borcherds 将这些初始系数与 Conway–Norton 表中的候选主模函数逐一核对，并利用两者满足相同的复制关系，证明了 $T_g=F_g$。

## 复制关系究竟约束了什么 {#how-much-replication-is-needed}

既然复制关系这么强，我们反过来问: 其中哪些信息真的不可缺少？能不能少给几个初始系数，或者少检查一些关系，仍然确定同一族函数？

### 少给一个初始系数

Borcherds 选取的递推式，在给定整族函数各自的四个初始系数

$$
a_1(g),\quad a_2(g),\quad a_3(g),\quad a_5(g)
$$

之后，就能依次算出其余系数。但这四个足够并不意味着这四个都必须独立给定。从完整恒等式中选出递推式时，会不会丢掉一些原本还能约束初始系数的信息？我们的Agent先构造了一个形式级数，它满足这组选出的递推式，却违反完整分母恒等式中的另一条关系。这说明，能一直递推下去，不代表已经满足完整的复制约束。当然这个例子只是形式级数，并没有声称它是模函数。

遗漏的关系之一，来自对数展开中的 $(3,3)$ 次项：

$$
\begin{aligned}
&a_5(g)+a_1(g)a_3(g)+a_2(g)^2\\
&\qquad=a_9(g)+\frac{a_1(g^3)-a_1(g)^3}{3}.
\end{aligned}
$$

把递推算出的 $a_9(g)$ 代回去，它通常就能反过来确定 $a_5(g)$。在 $194$ 个共轭类中，这条关系对 $179$ 类有效，剩下的 $15$ 类需要其他关系，其中两类还要利用迹是代数整数这一算术性质，排除非整数的有理候选值。

### 少一些复制关系

另一个小实验是，令

$$
\begin{gathered}
u(\tau)=\left(\frac{\eta(\tau)}{\eta(2\tau)}\right)^{24},\\
f_{\lambda,\mu}=u+24+\frac{\lambda}{u}+\frac{\mu}{u^2}.
\end{gathered}
$$

这是一整族带两个参数的 $\Gamma_0(2)$ 模函数，改变参数会改变它在另一个尖点处的极点。要求它存在规范化的二次复制函数，就能把这片连续的参数空间筛到三个点，对应熟悉的 $f_{2B},f_{2A},J$。前两条非平凡系数约束还会留下第四个冒牌候选，再多检查一条才把它排除。

在前两条约束留下的四个候选中，排除冒牌候选有两种办法。第一种是继续要求二次复制关系的 $q^7$ 系数成立，这会用到原函数的 $a_{14}$。第二种是额外补充规定$f^{(3)}=f$，再检查上面的 $(3,3)$ 关系，这条新约束最高只涉及 $a_9$，也能排除同一个候选。



## 我的疑问 {#the-question-i-came-away-with}

对于一个固定的亏格零群 $\Gamma_g$，指定极点所在的尖点，并固定局部坐标下的规范化条件，主模函数就被唯一确定了。在前面的受限模型里，我们也看到，部分复制约束已经足以筛选候选函数，某些信息或许可以由其他条件推出。那么，

> **有没有一套共同的结构性条件，统一刻画这些候选群 $\Gamma_g$ 及其主模函数？**

另外，我还是没有直观地理解魔群与这些模函数的关系。其他有限群也可以构造弱版本的月光, 其分次迹是弱全纯模函数，但这并不自动保证它们是亏格零群的 Hauptmodul，更不自动给出整套复制关系。

> **魔群如何使这些迹函数成为亏格零群的 Hauptmodul？「最大」在其中究竟起了什么作用？**



## 比赛之后

我并不是纯数的学生，这是我第一次感受到，数学中的各个领域，竟有这样巧妙的联系。我也从来没想过，竟然可以在仅仅两天时间，虽是一知半解，但总归是半解了这些深刻的概念，着实是感受到了多Agent的暴力。

在比赛开始前，我们一起去吃了一家日料，当天最重要的议程就是给队伍取名。我觉得一个更有意思的名字是 Interpretable Ramanujan，不过队名最终还是取成了Ramenudon。比赛之后，我们又去吃了一家寿司店。

等待上菜的时，看到一个帖子， UCB 一位数学家因为无法区别学生作业是否是AI完成，决定停止安正确性批改作业。再往下看，鬼使神差地，这正好是Borcherds最近的一次采访。他还说，“如果AI对社会最坏的影响，只是让作业变得更难评估，那我反而会松一口气”。看来这位数学家还是颇具幽默感的，我心中窃喜，我知道他证明了什么——多么震撼的证明！

又过了不久，Anthrotropic 宣布证明了黎曼猜想，Lean 社区随后认为证明无误。

大概，起初也不过是月下妄谈吧。





# 参考文献

1. J. H. Conway and S. P. Norton. [Monstrous Moonshine](https://doi.org/10.1112/blms/11.3.308). *Bulletin of the London Mathematical Society* **11** (1979), 308–339.

2. I. Frenkel, J. Lepowsky and A. Meurman. [Vertex Operator Algebras and the Monster](https://portal.research.lu.se/en/publications/vertex-operator-algebras-and-the-monster/). Academic Press, 1988.

3. R. E. Borcherds. [Monstrous moonshine and monstrous Lie superalgebras](https://math.berkeley.edu/~reb/papers/monster/monster.pdf). *Inventiones Mathematicae* **109** (1992), 405–444.

4. C. J. Cummins and S. P. Norton. [Rational Hauptmoduls are replicable](https://doi.org/10.4153/CJM-1995-061-1). *Canadian Journal of Mathematics* **47** (1995), 1201–1218.

5. C. J. Cummins and T. Gannon. [Modular equations and the genus zero property of moonshine functions](https://doi.org/10.1007/s002220050167). *Inventiones Mathematicae* **129** (1997), 413–443.

6. T. Gannon. [Monstrous Moonshine: The first twenty-five years](https://arxiv.org/abs/math/0402345). arXiv:math/0402345, 2004.

7. T. Gannon. [The algebraic meaning of genus-zero](https://arxiv.org/abs/math/0512248). arXiv:math/0512248, 2005.

8. S. DeHority, X. Gonzalez, N. Vafa and R. Van Peski. [Moonshine for All Finite Groups](https://arxiv.org/abs/1707.05249). arXiv:1707.05249, 2017.
