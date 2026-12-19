import { test } from "node:test";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";

const output = process.env.TAI_PSY_TEST_OUTPUT || "dist";
const read = path => readFileSync(output + "/" + path, "utf8");
const html = readdirSync(output, { recursive: true }).filter(p => p.endsWith(".html"));
const site = JSON.parse(readFileSync("_data/site.json", "utf8"));
const routes = new Set(html.map(p => "/" + p.replaceAll("\\", "/").replace(/index\.html$/, "")));

test("preserve published URLs, including case and Japan dates", () => {
  for (const url of ["/", "/404.html", "/about-me/", "/about-research/", "/about-cv/",
    "/links/", "/column/", "/r/", "/statistics/", "/research/", "/blog/",
    "/programming/", "/qualtrics/", "/trivia/", "/r/20241220/1/", "/r/20241221/2/",
    "/r/20241222/3/", "/r/20241224/5/", "/research/20250120/6/",
    "/statistics/20250808/pdviewer/", "/blog/20250810/8/", "/blog/20250814/8/"]) {
    assert.ok(routes.has(url), url);
  }
  assert.equal(read("CNAME").trim(), new URL(site.url).host);
  assert.ok(read("robots.txt").includes(site.url + "/sitemap.xml"));
  assert.ok(read("feed.xml").includes("<id>" + site.url + "/statistics/20250808/PDviewer</id>"));
});

test("check links, assets, metadata and sitemap", () => {
  const sitemap = read("sitemap.xml");
  for (const path of html) {
    const body = read(path);
    const url = "/" + path.replaceAll("\\", "/").replace(/index\.html$/, "");
    assert.ok(body.includes('rel="canonical" href="' + site.url + url + '"'), path);
    assert.equal(sitemap.includes("<loc>" + site.url + url + "</loc>"), !body.includes('content="noindex"'), path);
    for (const [, link] of body.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      const resolved = new URL(link, site.url + url);
      if (resolved.origin !== site.url) continue;
      const target = decodeURI(resolved.pathname);
      assert.ok(routes.has(target) || (!target.endsWith("/") && existsSync(output + target)), path + " → " + link);
      if (resolved.hash && routes.has(target)) {
        const linked = read(target.slice(1) + (target.endsWith("/") ? "index.html" : ""));
        assert.ok(linked.includes('id="' + decodeURIComponent(resolved.hash.slice(1)) + '"'), path + " → " + link);
      }
    }
    for (const [, data] of body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      assert.equal(JSON.parse(data).url, site.url + url);
    }
  }
});

test("scripts and styles load locally and asset versions match the files", () => {
  for (const path of html) {
    const body = read(path);
    for (const [, link] of body.matchAll(/<(?:script|img|link)\b(?![^>]*rel="canonical")[^>]*?\b(?:href|src)="([^"]+)"/g)) {
      const asset = new URL(link, site.url);
      assert.equal(asset.origin, site.url, path + " → " + link);
      const digest = createHash("sha256").update(readFileSync(output + asset.pathname)).digest("hex");
      assert.equal(asset.searchParams.get("v"), digest.slice(0, 12), link);
    }
    assert.equal(body.includes("prism.min.css"), body.includes("<pre><code"), path);
    assert.doesNotMatch(body, /<script[^>]*src="[^"]*prism/i);
    for (const script of ["plotly-basic.min.js", "tex-svg.js"]) {
      assert.equal(body.includes(script), body.includes('class="probability-viewer"'), path);
    }
  }
  assert.match(read("r/20241220/1/index.html"), /<span class="token /);
});

test("show only populated categories and link every article", () => {
  const column = read("column/index.html");
  for (const file of readdirSync("pages/categories")) {
    const key = file.replace(/\.md$/, "");
    const listing = read(key + "/index.html");
    const populated = listing.includes('class="post-card"');
    assert.equal(column.includes('href="/' + key + '/" class="category-card"'), populated, key);
    assert.equal(listing.includes('class="empty-state"'), !populated, key);
  }
  for (const url of routes) {
    if (/\/\d{8}\//.test(url)) assert.ok(read(url.split("/")[1] + "/index.html").includes('href="' + url + '"'), url);
  }
});
