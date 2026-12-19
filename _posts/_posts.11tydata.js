import MarkdownIt from "markdown-it";

const markdown = new MarkdownIt();
export default {
  permalink: "/{{ categories | join: '/' }}/{{ page.date | date: '%Y%m%d' }}/{{ slug | downcase }}/",
  eleventyComputed: {
    excerpt: data => data.excerpt || markdown.renderInline(data.page.rawInput.trim().split(/\r?\n\s*\r?\n/)[0])
  }
};
