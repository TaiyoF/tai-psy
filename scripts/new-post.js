import { readdirSync, writeFileSync } from "node:fs";

const [category, slug, ...words] = process.argv.slice(2);
const title = words.join(" ").trim();
const categories = readdirSync("pages/categories").filter(f => f.endsWith(".md")).map(f => f.slice(0, -3));
if (!categories.includes(category) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug ?? "") || !title) {
  console.error(`Usage: npm run new:post -- <${categories.join("|")}> <lowercase-slug> "title"`);
  process.exit(1);
}

const now = new Date().toLocaleString("sv-SE", { timeZone: "Asia/Tokyo" }).replace(" ", "T");
const file = `_posts/${now.slice(0, 10)}-${slug}.md`;
const contents = [
  "---", "layout: post", `title: ${JSON.stringify(title)}`, `date: ${now}+09:00`,
  `categories: [${category}]`, `slug: "${slug}"`, "---", "", ""
].join("\n");
writeFileSync(file, contents, { flag: "wx" });
console.log(file);
