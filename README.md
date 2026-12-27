# [ssdalai.in](https://ssdalai.in)

Static portfolio. GitHub Pages serves the repository root on main. Keep CNAME and .nojekyll. The site contains case studies, with no project servers or personal databases.

## Editing

Use Node 22 or newer. Install the development dependencies with `npm ci`.

- Edit `content/profile.mjs` for the career timeline, project descriptions, approved guestbook messages, photos and certificates. Everything in this repository is public.
- Add a Markdown file to `content/notes/` with a lowercase, hyphenated filename and one title starting with `# `. The filename becomes the URL. Only publish trusted Markdown.
- Edit `tools/build.mjs` for the layout, Now page and résumé. Cover designs live in `tools/art.mjs`.
- Run `npm run build` and commit the generated HTML, robots.txt and sitemap.xml along with the source. Preview via `python3 -m http.server 8080 --bind 127.0.0.1` at http://127.0.0.1:8080.
- Set CHROME to a Chromium executable, or run `npx playwright-core install chromium`. Run `npm run print` after résumé or homepage changes to regenerate the PDF and share image. Run `npm test` for local browser checks. Use `SITE=https://ssdalai.in npm test` after deployment.

The guestbook opens an email draft on the visitor’s device. Review submissions and add only the approved display name and message to `me.guestbook`. Never include a visitor’s email or signature. Leave `me.analytics` empty to disable tracking. It accepts the public Cloudflare Web Analytics site token only.

## Activity

The daily Refresh public activity workflow updates activity.json on the activity branch. The homepage renders the bundled snapshot first and then fetches the updated feed. Language counts use primary languages of original public repositories, excluding forks. The heatmap shows the public GitHub profile calendar. Run `npm run activity` to update the fallback before publishing. If GitHub changes its calendar HTML the workflow fails rather than publishing an incomplete snapshot.

Press Ctrl/Command K for search. Try `help` or `knot` in the home page terminal.
