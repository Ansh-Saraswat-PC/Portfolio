# Portfolio - Ansh Saraswat

## Publishing a blog post

1. Copy the [sample post](src/content/blog/choosing-pages-to-refresh.md) into [src/content/blog](src/content/blog/) with a new lowercase, hyphenated filename. `field-notes.md` becomes `/blog/field-notes/`; subdirectories are supported.
2. Set `title`, `description`, `pubDate` (`YYYY-MM-DD`), and `tags` (a list, or `[]`) in the YAML frontmatter. Optional fields are `updatedDate`, `draft`, and `heroImage`. For a cover image, put the file in `public/` and use its root-relative URL, e.g. `heroImage: /field-notes.jpg`.
3. Write the body in Markdown. Start its headings at `##` because the template supplies the page title. Use fenced code blocks with a language for syntax highlighting.
4. Set `draft: true` to keep the post out of both the index and the generated routes. Remove `draft` or set it to `false` to preview the page with `npm run dev` and include it in the next build. Publication dates control ordering, not scheduling.
5. Run `npm ci` on a fresh checkout, then `npm run build` to validate and generate the static site. Deploy the resulting `dist/` with the site's usual publishing process.