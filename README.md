# tai-psy.com

Eleventy generates the site from Markdown, Liquid and static assets. Use Node.js 22 or later.

## Preview

Run `npm ci` on a fresh checkout or after the lockfile changes. Run `npm run dev` and open the local URL it prints. Save a source file to refresh the preview.

## Add an article

Run `npm run new:post -- r example "記事のタイトル"` to create a Markdown file in `_posts/` with the current time in Japan. Replace `r` with the category key and `example` with a unique lowercase slug. The command never overwrites an existing file.

You can also create `_posts/YYYY-MM-DD-name.md` manually.

```markdown
---
layout: post
title: "記事のタイトル"
date: 2026-12-19T12:00:00+09:00
categories: [r]
slug: "example"
---

The opening paragraph becomes the excerpt.
```

Use an optional `excerpt` field to override the first paragraph. The example URL is `/r/20261219/example/`. Keep published dates, slugs and category keys stable. Every post in this folder is published on build.

## Update pages

- Edit the homepage in `index.md` and fixed pages in `pages/`. These files contain HTML and Liquid.
- Each `pages/categories/*.md` file supplies its title, URL, category key, subtitle and display order. Use the key as the filename. An optional `card_label` shortens the subtitle on the column page. Empty categories stay accessible but have no card.
- Edit site details in `_data/site.json`, layouts in `_layouts/` and navigation in `_includes/header.html`.

## Check and publish

Run `npm run check` to build `dist/` and check links, metadata and assets. Prism highlights code during the build. Plotly Basic and MathJax are served locally on the distribution viewer page. Use the Liquid filter `assetUrl` for CSS, scripts and icons to refresh their URLs only when the files change.

GitHub Actions builds and tests on a clean runner and deploys only from `main`. After publishing, verify `https://tai-psy.com/`, a Japanese article, `/feed.xml` and `/sitemap.xml`.

## Continuous integration

Pull requests and pushes to branches other than `main` run `npm ci` and `npm run check` without deploying. On `main` the Pages workflow runs the build and tests before deployment. For a local check, run `npm run check`. The Sunday completion check uses a temporary build directory and sets `TAI_PSY_TEST_OUTPUT` for the tests to keep the existing `dist` intact.
