---
layout: default
title: about
permalink: /

portrait: pic.jpg
---

{% assign socials = site.data.socials %}
{% assign cv = site.pages | where: 'layout', 'cv' | first %}
<header class="research-profile">
  <div>
    <h1>{{ site.first_name }} {{ site.last_name }} <span class="name-zh" lang="zh-CN">朱泽澄</span></h1>
    <p class="affiliation">MRes in AI and Machine Learning &middot; Imperial College London</p>
  </div>
  <img src="{{ page.portrait | prepend: '/assets/img/' | relative_url | bust_file_cache }}" alt="Zecheng Zhu with his dog" width="208" height="208" fetchpriority="high">
  <div class="research-intro">
    <p>I want to build robots that learn from us and keep learning and teaching themselves without us.</p>
    <p>I study reinforcement learning for humanoid manipulation with <a href="https://stepjam.github.io">Dr. Stephen James</a> in the <a href="https://www.swirl.uk/home">SWIRL Lab</a>.</p>
  </div>
  <div class="resource-links">
    <a href="mailto:{{ socials.email }}">Email</a>
    <a href="{{ cv.cv_pdf | prepend: '/assets/pdf/' | relative_url }}">CV (PDF)</a>
    <a href="https://scholar.google.com/citations?user={{ socials.scholar_userid }}">Google Scholar</a>
    <a href="https://github.com/{{ socials.github_username }}">GitHub</a>
    <a href="https://www.linkedin.com/in/{{ socials.linkedin_username }}/">LinkedIn</a>
  </div>
</header>

<h2 class="section-heading">Selected Research</h2>
{% include research.liquid %}

<h2 class="section-heading">Recent News</h2>
{% assign updates = site.news | where: "inline", true | sort: "date" | reverse %}
{% for item in updates limit: 5 %}
<p class="news-line"><time datetime="{{ item.date | date: '%Y-%m' }}">{{ item.date | date: '%b %Y' }}</time><span>{{ item.content | remove: '<p>' | remove: '</p>' }}</span></p>
{% endfor %}

<h2 class="section-heading">Awards</h2>
<p class="news-line"><time datetime="2026">2026</time><span><strong>Department of Computing Corporate Partnership Programme Prize</strong>, Imperial College London.</span></p>
<p class="news-line"><time datetime="2026">2026</time><span><strong>4th Place</strong>, RSS 2026 Workshop Challenge on Post-Training Robot Foundation Models.</span></p>

<h2 class="section-heading">Education &amp; Experience</h2>

I completed my BEng in Electronic and Information Engineering at Imperial (First Class Honours, top 5%). I previously interned at PsiBot.AI and Lightwheel AI and worked on robot locomotion at UC Berkeley’s Hybrid Robotics Lab and HUST.

<h2 class="section-heading">Contact</h2>
<p class="contact-line"><a href="mailto:{{ socials.email }}">{{ socials.email }}</a> &middot; London, United Kingdom {% include mapmyvisitors.liquid %}</p>
