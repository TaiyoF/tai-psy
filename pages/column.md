---
layout: default
title: "コラム"
permalink: /column/
---

<div class="page-header">
    <h1>コラム</h1>
    <p class="page-subtitle">Articles</p>
</div>

<div class="column-content">
    <section class="categories-section">
        <h2>カテゴリー一覧</h2>
        <div class="categories-grid">
            {% if site.categories.r and site.categories.r.size > 0 %}
            <a href="{% link pages/categories/r.md %}" class="category-card"><h3>R</h3><p>Data Analysis</p></a>
            {% endif %}
            {% if site.categories.programming and site.categories.programming.size > 0 %}
            <a href="{% link pages/categories/programming.md %}" class="category-card"><h3>プログラミング</h3><p>Programming</p></a>
            {% endif %}
            {% if site.categories.qualtrics and site.categories.qualtrics.size > 0 %}
            <a href="{% link pages/categories/qualtrics.md %}" class="category-card"><h3>Qualtrics</h3><p>Survey Design</p></a>
            {% endif %}
            {% if site.categories.statistics and site.categories.statistics.size > 0 %}
            <a href="{% link pages/categories/statistics.md %}" class="category-card"><h3>統計学</h3><p>Statistics</p></a>
            {% endif %}
            {% if site.categories.research and site.categories.research.size > 0 %}
            <a href="{% link pages/categories/research.md %}" class="category-card"><h3>研究</h3><p>Research</p></a>
            {% endif %}
            {% if site.categories.blog and site.categories.blog.size > 0 %}
            <a href="{% link pages/categories/blog.md %}" class="category-card"><h3>ブログ</h3><p>Blog</p></a>
            {% endif %}
        </div>
    </section>

    <section class="recent-articles-section">
        <h2>最新記事</h2>
        <div class="articles-grid">
            {% assign recent_posts = site.posts | slice: 0, 6 %}
            {% for post in recent_posts %}
            <a class="post-card post-card--link" href="{{ post.url | relative_url }}">
                <h3 class="article-title">{{ post.title }}</h3>
                <p class="article-excerpt">
                    {{ post.excerpt | strip_html | strip_newlines | strip | truncate: 120 }}
                </p>
                <div class="post-footer-inline">
                    <div class="post-meta">
                        <span class="post-date">{{ post.date | date: "%Y年%m月%d日" }}</span>
                        <span class="post-category">{{ post.categories | first }}</span>
                    </div>
                    <span class="article-link">続きを読む →</span>
                </div>
            </a>
            {% endfor %}
        </div>
    </section>
</div>

