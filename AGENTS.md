# tai-psy.com

- Edit posts in `_posts/`, fixed pages in `pages/`, and the homepage in `index.md`. Keep existing URLs and Atom IDs stable. Post dates use Japan time.
- Edit shared Liquid layouts in `_layouts/`, partials in `_includes/`, and site metadata in `_data/site.json`. Keep source files in UTF-8.
- Use the existing Node.js and Eleventy setup. Run `npm ci` after a lockfile change, `npm run dev` for preview, and `npm run build` followed by `npm test` for checks.
- Check the affected page, navigation, excerpts and category listings. Never edit or commit generated `dist/` files.
- Publishing and changing GitHub Pages settings require explicit approval.
