---
layout: home
permalink: /
title: Rui Fang
description: Ph.D. candidate at National Taiwan University researching efficient Transformer inference, quantization, and model compression.
redirect_from:
  - /about/
  - /about.html
---
<section class="about" aria-labelledby="about-heading">
  <header class="about-identity">
    <p class="affiliation"><span class="academic-role">Ph.D. Candidate</span><br>Graduate Institute of<br class="desktop-break"> Communication Engineering<br>National Taiwan University</p>
    <div class="profile-links">
      <a href="{{ site.author.googlescholar }}">{% include icons/scholar.svg %}<span>Google Scholar</span></a>
      <a href="https://github.com/{{ site.author.github }}">{% include icons/github.svg %}<span>GitHub</span></a>
      <a href="{{ site.author.orcid }}">{% include icons/orcid.svg %}<span>ORCID</span></a>
      <a href="{{ '/cv/' | relative_url }}">{% include icons/cv.svg %}<span>CV</span></a>
    </div>
  </header>
  <div class="about-bio">
    <p>I’m a Ph.D. candidate in the NetDB Lab at National Taiwan University, advised by Prof. Ming-Syan Chen. I earned my B.S. and M.S. degrees at National Taipei University of Technology.</p>
    <p>I study efficient inference and model compression for language and vision models. My work on quantization asks how much precision a model needs at each step of inference. I study how activation distributions change as computation proceeds and how errors introduced early can affect later predictions.</p>
    <p>I design quantization methods and build CUDA and Triton kernels to measure their impact on throughput and memory use. I also work on KV cache management, multi-task pruning, and machine unlearning.</p>
    <p class="email"><a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a></p>
  </div>
</section>
