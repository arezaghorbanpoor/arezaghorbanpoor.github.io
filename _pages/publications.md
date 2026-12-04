---
layout: page
permalink: /publications/
title: Publications
nav: true
nav_order: 2
---

## Peer-reviewed article

<div class="publications">
{% bibliography --query @article %}
</div>

## Technical report

<div class="publications">
{% bibliography --query @techreport %}
</div>

## Research software

<div class="publications">
{% bibliography --query @misc %}
</div>
