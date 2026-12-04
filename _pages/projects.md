---
layout: page
title: Projects
permalink: /projects/
description: CFD studies, scientific software, and aerospace design.
nav: true
nav_order: 3
---

<div class="projects">
  <div class="row row-cols-1 row-cols-md-2">
    {% assign sorted_projects = site.projects | sort: 'importance' %}
    {% for project in sorted_projects %}
      <div class="col mb-4">
        <a href="{{ project.url | relative_url }}" class="d-block h-100">
          <article class="card h-100 hoverable">
            {% if project.img %}
              <img
                src="{{ project.img | relative_url }}"
                alt="{{ project.img_alt | escape }}"
                class="card-img-top"
                style="aspect-ratio: 16 / 9; width: 100%; object-fit: contain; padding: 0.5rem; background: var(--global-code-bg-color)"
                loading="lazy"
              >
            {% endif %}
            <div class="card-body">
              <h2 class="card-title h4">{{ project.title }}</h2>
              <p class="card-text">{{ project.description }}</p>
            </div>
          </article>
        </a>
      </div>
    {% endfor %}
  </div>
</div>
