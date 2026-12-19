import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import Prism from "prismjs";
import "prismjs/components/prism-r.js";
import MarkdownIt from "markdown-it";
import anchor from "markdown-it-anchor";

process.env.TZ = "Asia/Tokyo";

export default function (config) {
  for (const file of ["assets", "favicon.ico", "robots.txt", "CNAME"]) {
    config.addPassthroughCopy(file);
  }
  const vendor = {
    "/assets/vendor/prism.min.css": "node_modules/prismjs/themes/prism.min.css",
    "/assets/vendor/plotly-basic.min.js": "node_modules/plotly.js-basic-dist-min/plotly-basic.min.js",
    "/assets/vendor/tex-svg.js": "node_modules/mathjax/es5/tex-svg.js"
  };
  for (const [url, source] of Object.entries(vendor)) {
    config.addPassthroughCopy({ [source]: url.slice(1) });
  }
  for (const pkg of ["prismjs", "plotly.js-basic-dist-min", "mathjax"]) {
    config.addPassthroughCopy({ [`node_modules/${pkg}/LICENSE`]: `assets/vendor/${pkg}.LICENSE.txt` });
  }

  const versions = new Map();
  config.on("eleventy.before", () => versions.clear());
  config.addFilter("assetUrl", url => {
    if (!versions.has(url)) {
      const bytes = readFileSync(vendor[url] ?? url.slice(1));
      versions.set(url, createHash("sha256").update(bytes).digest("hex").slice(0, 12));
    }
    return `${url}?v=${versions.get(url)}`;
  });
  for (const path of ["README.md", "AGENTS.md", "_site/**", "tests/**"]) {
    config.ignores.add(path);
  }
  config.setLibrary("md", new MarkdownIt({
    html: true,
    highlight(code, language) {
      const grammar = Object.hasOwn(Prism.languages, language) && Prism.languages[language];
      return grammar && typeof grammar === "object" ? Prism.highlight(code, grammar, language) : "";
    }
  }).use(anchor, {
    slugify: text => text.toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, "").replace(/ +/g, "-")
  }));
  config.addFilter("jsonify", value => JSON.stringify(value).replaceAll("<", "\\u003c"));
  config.addFilter("date_to_xmlschema", value => new Date(value).toISOString());
  config.addCollection("posts", api => api.getFilteredByGlob("_posts/*.md"));
  config.addCollection("topics", api => api.getFilteredByGlob("pages/categories/*.md")
    .sort((a, b) => a.data.order - b.data.order));
  config.addCollection("byCategory", api => {
    const categories = Object.create(null);
    for (const post of api.getFilteredByGlob("_posts/*.md").reverse()) {
      for (const key of post.data.categories) (categories[key] ??= []).push(post);
    }
    return categories;
  });
  return {
    dir: { layouts: "_layouts", output: "dist" },
    templateFormats: ["md", "liquid"],
    markdownTemplateEngine: "liquid"
  };
}
