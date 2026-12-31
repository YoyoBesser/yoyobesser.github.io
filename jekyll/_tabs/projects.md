---
icon: fas fa-flask
order: 4
---

Small sites I built. Each one runs in the browser.

<style>
.projects { display: grid; grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr)); gap: 1.25rem; margin-top: 1.5rem; }
.project { display: flex; flex-direction: column; border: 1px solid var(--main-border-color, #444); border-radius: .75rem; overflow: hidden; background: var(--card-bg, transparent); }
.project > a.preview img { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; object-position: top; margin: 0; border-radius: 0; }
.project .body { padding: .9rem 1rem 1rem; display: flex; flex-direction: column; gap: .5rem; flex: 1; }
.project h2 { font-size: 1.1rem; margin: 0; }
.project p { margin: 0; font-size: .92rem; }
.project .links { margin-top: auto; display: flex; gap: .5rem; flex-wrap: wrap; }
.project .pill { font-size: .78rem; padding: .15rem .65rem; border-radius: 999px; border: 1px solid currentColor; text-decoration: none; }
</style>

<div class="projects">
{% for p in site.data.projects %}
  <div class="project">
    <a class="preview" href="{{ p.url }}"><img src="{{ p.image | relative_url }}" alt="{{ p.name }} preview" loading="lazy"></a>
    <div class="body">
      <h2><a href="{{ p.url }}">{{ p.name }}</a></h2>
      <p>{{ p.description }}</p>
      <div class="links">
        {% if p.docs %}<a class="pill" href="{{ p.docs }}?ref={{ page.url | absolute_url | url_encode }}">docs</a>{% endif %}
        <a class="pill" href="{{ p.source }}">source</a>
      </div>
    </div>
  </div>
{% endfor %}
</div>
