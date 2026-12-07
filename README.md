# Wen’s wiki

A static personal wiki. The Markdown sources are in `entries/`. The site and its generated search index are in `dist/`.

## Add or update an entry

Create a Markdown file in `entries/`. Use a lowercase English slug in the filename. For example, `my-note.md` opens at `#entry/my-note`. Start the file with JSON metadata between two lines containing `---`.

```text
---
{
  "title": "My note",
  "summary": "A short description of the note.",
  "updated": "2026-12-03",
  "tags": ["calculus"],
  "updateNote": ""
}
---

Write the entry here.
```

- Set `title`, `summary`, and `updated`. Use `YYYY-MM-DD` dates.
- Use optional `aliases` for alternate names and `tags` for topics such as `calculus`.
- Set a new `updated` date when revising an entry. Use `updateNote` for an optional one-sentence summary. To keep an earlier update, move its date and note into `history` as `{"date": "2026-12-03", "note": "Updated the examples."}`. A date string alone also works.
- Write the body in Markdown. Use one dollar sign on each side of inline math, and two dollar signs on standalone opening and closing lines for display math. Link to another entry with `[Title](#entry/entry-slug)`.
- To link to a figure, equation, or bibliography item, use `#entry/entry-slug/anchor-id`. Put the `id` on the figure or bibliography item. Display equations get anchors such as `eq-1` and `eq-2` from their numbers.
- Use level-two headings for article sections. The article automatically lists its headings and counts words from the prose.
- Use `"sample": true` to mark demo entries. Recent updates and the activity heatmap show regular entries. Search also includes demo entries.

Run `npm ci` to install the build dependencies and `npm run build` to update the index. Open `dist/index.html` for a local preview. Push to `main` to rebuild and deploy the wiki to GitHub Pages.
