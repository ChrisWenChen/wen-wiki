# Wen’s wiki

A static personal wiki. The Markdown sources are in `entries/`. The site and its generated search index are in `dist/`.

## Add or update an entry

Create a Markdown file in `entries/`. Use a lowercase English slug in the filename. For example, `my-note.md` opens at `#entry/my-note`. Start the file with JSON metadata between two lines containing `---`.

```text
---
{
  "title": "My note",
  "summary": "A short description of the note.",
  "updated": "2026-12-03"
}
---

Write the entry here.
```

- Set `title`, `summary`, and `updated`. Use `YYYY-MM-DD` dates.
- Use optional `aliases` to add alternate names or search terms.
- Set a new `updated` date when revising an entry. Optionally add earlier update dates to `history` to preserve them in the activity heatmap.
- Write the body in Markdown. Use one dollar sign on each side of inline math, and two dollar signs on standalone opening and closing lines for display math. Link to another entry with `[Title](#entry/entry-slug)`.
- Use `"sample": true` to mark demo entries. Recent updates and the activity heatmap show regular entries. Search also includes demo entries.

Run `npm ci` to install the build dependencies and `npm run build` to update the index. Open `dist/index.html` for a local preview. Push to `main` to rebuild and deploy the wiki to GitHub Pages.
