---
layout: about
title: about
permalink: /

profile:
  align: right
  image: pic.jpg
  image_circular: false
  more_info: >
    <p>London, United Kingdom</p>
    <p>zecheng.zhu@outlook.com</p>
    <p>Imperial College London</p>

selected_papers: false
social: true

announcements:
  enabled: false
  scrollable: true
  limit: 5

latest_posts:
  enabled: false
  scrollable: true
  limit: 3
---

**I want to build robots that learn from us and keep learning and teaching themselves without us.**

I am an MRes student in Artificial Intelligence and Machine Learning at Imperial College London. I work with [Dr. Stephen James](https://stepjam.github.io) in the [SWIRL Lab](https://www.swirl.uk/home) on reinforcement learning and humanoid manipulation.

I completed my BEng in Electronic and Information Engineering at Imperial (First Class Honours, top 5%). I previously interned at PsiBot.AI and Lightwheel AI and worked on robot locomotion at UC Berkeley’s Hybrid Robotics Lab and HUST.

[Curriculum vitae (PDF)]({{ '/assets/pdf/CV_Zecheng_Zhu.pdf' | relative_url }})

<div class="clearfix"></div>

<h2 class="mt-3">News</h2>
{% assign updates = site.news | where: "inline", true | sort: "date" | reverse %}
{% for item in updates limit: 2 %}
  <p class="mb-1"><strong>{{ item.date | date: '%b %Y' }}</strong> &mdash; {{ item.content | remove: '<p>' | remove: '</p>' }}</p>
{% endfor %}

<h2 class="mt-4 mb-3">Selected Research</h2>
{% include research.liquid %}
