---
{
  "title": "Generative learning",
  "summary": "How to use an LLM to test your own reasoning when deriving a physical result or explaining a historical event.",
  "updated": "2026-12-14",
  "tags": ["education", "cognitive-science"],
  "updateNote": "Drafted four sections on generative learning, with three illustrations and examples from physics and history."
}
---

## 1. Motivation

A common experience in learning is that we retain very little of what we have studied. For example, even after reading a paper several times, we may still find it difficult to reproduce its main arguments or implement the algorithm it describes, although each step appears straightforward as we read it.

This problem has become particularly pronounced with the advent of large language models (LLMs). An LLM can now generate in minutes a computer program that might previously have taken a graduate student months to develop, or provide a sufficiently detailed summary of a paper that one may no longer feel the need to read it in full. While these capabilities substantially improve our efficiency, they also allow us to bypass much of the reasoning involved in understanding a paper or developing an algorithm.

In a randomized controlled experiment involving nearly 1,000 high school students in Turkey, Bastani et al. [[1]](#entry/generative-learning/ref-bastani) investigated the effects of LLMs on mathematics learning. Following conventional classroom instruction, students practiced using textbooks and notes alone (control group) or with additional access to a standard GPT-4 interface (GPT Base) or a hint-based tutor (GPT Tutor). The two AI-assisted groups outperformed the control group by 48% and 127%, respectively, during practice. However, on a subsequent exam without AI assistance, the GPT Base group scored 17% below the control group, whereas the GPT Tutor group showed no statistically significant difference from the control group.

These findings suggest that LLMs can both facilitate and hinder learning, depending on how they are used. Their ability to provide immediate solutions may deprive us of the opportunity to reason independently, whereas their ability to offer personalized guidance can make such reasoning more accessible. It is therefore worthwhile to explore a learning strategy that preserves the benefits of independent thinking while taking advantage of the capabilities of LLMs.

## 2. Generative learning

In an interview [[2, p. 77]](#entry/generative-learning/ref-yang), C. N. Yang described his approach to learning about new developments in mathematics and physics. Upon hearing of a new result, he would usually attempt to work it out himself before consulting the relevant literature. Even when such an attempt proved unsuccessful, he considered the time well spent, remarking that

> “no result is not a waste of time, because it is different from not thinking for three days and reading the article.”

<figure id="fig-1" style="margin: 1rem 0;">
  <img src="./figures/generative-learning/fig1-reconstruction.png" alt="A student sees a building, imagines it without a red corner column, and watches a model built from memory collapse beside the unused red block." style="display: block; width: 100%; height: auto;">
  <figcaption>

**Figure 1.** Reconstructing a building from memory reveals a missing structural element that went unnoticed during observation. Similarly, attempting to reconstruct an argument can expose gaps in our understanding.

  </figcaption>
</figure>

Consider the analogy illustrated in [Fig. 1](#entry/generative-learning/fig-1). Upon observing a building, we may form a mental representation of its structure that appears complete despite the absence of a supporting column. The building can stand perfectly well in our imagination, whereas its physical reconstruction would immediately reveal the missing support. Similarly, when reading a paper, we may overlook a crucial assumption or an intermediate step in a derivation without experiencing any apparent difficulty in following the argument. An attempt to reproduce the derivation independently forces us to confront these gaps in our understanding.

In educational psychology, *generative learning* refers to the process by which learners actively construct meaning from new information by integrating it with their prior knowledge [[3]](#entry/generative-learning/ref-fiorella). According to Fiorella and Mayer, this process involves three cognitive activities: selecting relevant information from the available material, organizing it into a coherent mental representation, and integrating this representation with existing knowledge. Reconstructing a derivation independently engages all three activities, as it requires us to identify the relevant assumptions, establish the logical connections between successive steps, and draw upon previously acquired knowledge to justify each step.

The advent of LLMs makes generative learning both more important and easier to implement. The ability of LLMs to summarize, organize, and explain information allows us to delegate much of the cognitive work essential to learning. Yet the same capabilities enable us to obtain immediate and personalized feedback that would otherwise require considerable time and effort from an instructor. For example, when attempting to reproduce a derivation, we can ask an LLM to identify the first incorrect step in our reasoning, provide a hint when we encounter a difficulty, or construct a counterexample to an assumption we have made, while leaving the derivation itself to us.

## 3. Learning in practice: Physics as an example

The first step in learning a new physical theory is to understand its motivation, namely, what physical problem it addresses and why our existing knowledge is insufficient to solve it. Consider, for example, the problem of determining the displacement of a particle moving with a constant acceleration $a$ and an initial velocity $v_0$. Suppose we are given the result

$$
\Delta x=v_0t+\frac{1}{2}at^2.
$$

Before consulting the derivation, we can attempt to reproduce this result independently and interpret the physical origin of each term, including the factor of $1/2$ in the second term.

<figure id="fig-2" style="margin: 1rem 0;">
  <img src="./figures/generative-learning/fig2-learning-process.png" alt="The learner identifies the problem, assumptions, and result, then revises the derivation and physical interpretation with feedback from an LLM before writing a note." style="display: block; width: 100%; height: auto;">
  <figcaption>

**Figure 2.** An iterative learning procedure in which the learner independently derives and interprets a physical result with feedback from an LLM, and subsequently consolidates their understanding by writing a note in their own words.

  </figcaption>
</figure>

As illustrated in [Fig. 2](#entry/generative-learning/fig-2), we can share our intermediate calculations, physical interpretations, and questions with an LLM throughout the derivation. Even when the derivation proceeds smoothly, we can ask the LLM to evaluate our reasoning and identify implicit assumptions. Whenever we encounter a difficulty, we can request a hint and revise our approach accordingly. This iterative process continues until we can independently reproduce the derivation and explain the physical significance of each step. Finally, we consolidate our understanding by writing a self-contained note in our own words, covering the motivation, assumptions, derivation, and physical interpretation of the result.

## 4. Learning beyond physics

The same approach can be extended to disciplines in which knowledge is acquired through the interpretation of evidence rather than mathematical deduction. Consider, for example, the study of history. Given the historical background and the outcome of an event, we can attempt to reconstruct the sequence of events that led to it, formulate competing explanations, and anticipate what historical sources scholars might use to support or challenge each explanation.

<figure id="fig-3" style="margin: 1rem 0;">
  <img src="./figures/generative-learning/fig3-general-learning.png" alt="The learner proposes an explanation, asks an LLM for alternatives, and tests the explanation against evidence. If the evidence challenges it, the learner revises it before writing a note." style="display: block; width: 100%; height: auto;">
  <figcaption>

**Figure 3.** A general procedure for testing an explanation. An LLM can suggest alternatives and ways to distinguish them. The learner checks the evidence, revises the explanation, and records what remains uncertain.

  </figcaption>
</figure>

Until recently, it would have been difficult for a nonspecialist to engage in such an inquiry without extensive reading or direct access to a historian. With the assistance of an LLM, we can now explore competing historical interpretations, identify relevant primary sources, and examine how historians draw different conclusions from the same evidence. More importantly, we can subject our own interpretations to immediate criticism and repeatedly refine them in light of new evidence.

## References

<ol class="reference-list" role="list">
  <li id="ref-bastani">H. Bastani, O. Bastani, A. Sungu, H. Ge, Ö. Kabakcı, and R. Mariman, <a href="https://www.pnas.org/doi/10.1073/pnas.2422633122">Generative AI without guardrails can harm learning: Evidence from high school mathematics</a>, Proc. Natl. Acad. Sci. U.S.A. <b>122</b>, e2422633122 (2025).</li>
  <li id="ref-yang">L. Ji and L. Wang, <a href="https://www.worldscientific.com/worldscibooks/10.1142/13641"><cite>The Living Record of Scientific History: Conversations with CN Yang</cite></a> (World Scientific, Singapore, 2025).</li>
  <li id="ref-fiorella">L. Fiorella and R. E. Mayer, <a href="https://doi.org/10.1007/s10648-015-9348-9">Eight Ways to Promote Generative Learning</a>, Educ. Psychol. Rev. <b>28</b>, 717 (2016).</li>
</ol>
