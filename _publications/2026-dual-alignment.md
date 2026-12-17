---
title: Dual Alignment Framework for Few-shot Learning with Inter-Set and Intra-Set Shifts
collection: publications
category: conferences
authors: Siyang Jiang, <b>Rui Fang</b>, Hsi-Wen Chen, Wei Ding, Guoliang Xing, and Ming-Syan Chen
permalink: /publication/2026-dual-alignment/
excerpt: Addresses few-shot learning under both inter-set and intra-set distribution shifts.
date: 2026-01-01
venue: NeurIPS 2025, Advances in Neural Information Processing Systems 38, 64804-64830
paperurl: https://proceedings.nips.cc/paper_files/paper/2025/hash/5dc387343572bb95f264e05b66e83951-Abstract-Conference.html
citation: Siyang Jiang, <b>Rui Fang</b>, Hsi-Wen Chen, Wei Ding, Guoliang Xing, and Ming-Syan Chen. (2026). &quot;Dual Alignment Framework for Few-shot Learning with Inter-Set and Intra-Set Shifts.&quot; <i>Advances in Neural Information Processing Systems</i>, 38, 64804-64830.
status: published
year: 2026
---

Few-shot learning usually assumes that a small labeled support set provides a reliable reference for classifying query examples. In practice, distribution shifts can occur between the support and query sets and within either set. These effects can distort class structure simultaneously, making alignment based on only one type of shift insufficient. This paper studies their joint effect through the Dual Support Query Shift (DSQS) setting.

A repair network learns from perturbed and adversarial examples. DUAL then uses optimal transport to bring support examples closer to their class centers before aligning the query set with the adjusted support set.

The paper provides a theoretical analysis of the alignment framework and evaluates it on three image datasets against ten baselines. The experiments examine robustness when inter-set and intra-set shifts coexist, showing the benefit of combining representation repair with separate alignment stages for the two sources of variation.
