---
layout: page
title: Factored Q-Chunking
description: A robot can keep its arm moving while its fingers adjust. FQC learns to score each part of the plan up to its next decision.
status: Accepted, ICLR 2027
authors: "<strong>Zecheng Zhu</strong>*, Hongze Yu*, Stephen James"
img: assets/img/fqc-method.png
video: fqc
video_label: Execution-matched critics followed by a Unitree G1 pulling a tissue from a box at 1.65 times real speed
poster: assets/img/fqc-poster.png
chapter_time: 8.8
redirect: https://fqc.zecheng.uk/
links:
  Project: https://fqc.zecheng.uk/
  Paper: /assets/pdf/Factored_Q_Chunking.pdf
  arXiv: https://arxiv.org/abs/2612.30343
  Code: https://github.com/zzchhh9/factored-q-chunking
  Video: https://fqc.zecheng.uk/#robot
  BibTeX: https://fqc.zecheng.uk/#bibtex
importance: -3
category: research
---

{{ page.description }} **{{ page.status }}**.

With 32 candidates per decision, pooled success rose from 23.1% to 32.7% on DexJoCo. On BiGym, the difference between 44.0% and 48.0% was within seed variation. On a Unitree G1, FQC pulled a tissue in 40 of 60 trials versus 28 for the single critic, across three checkpoints.

[Project, paper and code]({{ page.redirect }})
