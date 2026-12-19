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
            {% for topic in collections.topics %}
            {% assign key = topic.data.category_key %}
            {% if collections.byCategory[key].size > 0 %}
            <a href="{{ topic.url }}" class="category-card"><h3>{{ topic.data.title }}</h3><p>{{ topic.data.card_label | default: topic.data.subtitle }}</p></a>
            {% endif %}
            {% endfor %}
        </div>
    </section>

    <section class="recent-articles-section">
        <h2>最新記事</h2>
        <div class="articles-grid">
            {% assign recent_posts = collections.posts | reverse | slice: 0, 6 %}
            {% for post in recent_posts %}
            <a class="post-card post-card--link" href="{{ post.url }}">
                <h3 class="article-title">{{ post.data.title }}</h3>
                <p class="article-excerpt">
                    {{ post.data.excerpt | strip_html | strip_newlines | strip | truncate: 120 }}
                </p>
                <div class="post-footer-inline">
                    <div class="post-meta">
                        <span class="post-date">{{ post.date | date: "%Y年%m月%d日" }}</span>
                        <span class="post-category">{{ post.data.categories | first }}</span>
                    </div>
                    <span class="article-link">続きを読む →</span>
                </div>
            </a>
            {% endfor %}
        </div>
    </section>
</div>
