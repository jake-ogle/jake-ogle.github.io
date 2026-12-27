# Jacob Ogle — personal site

A dependency-free personal portfolio and technical blog deployed via GitHub Pages at [jake-ogle.github.io](https://jake-ogle.github.io/). Styled with a brutalist monochrome aesthetic — stark concrete-white and pitch-black palette (`#f3f3ee` / `#0d0d0d`), acid-yellow highlight accent (`#d4ff24`), sharp `0px` corners, exposed `2px` borders, hard offset drop shadows, heavy neo-grotesque headlines paired with monospace metadata, and a conversational query bar.

## Preview

Open `index.html` directly in a browser, or serve this directory:

```sh
python3 -m http.server 8000
```

Visit http://localhost:8000. No build step, package install, external fonts, or analytics.

## GitHub Pages

The workflow in `.github/workflows/pages.yml` publishes on pushes to `main` to https://jake-ogle.github.io/.

## Editing

- `index.html`: utility banner, conversational hero & prompt chips, scale cards, capabilities, featured open-source projects, experience timeline, background/education/publications, technical writing, and contact card.
- `styles.css`: responsive light and dark palettes, typography, rounded pill/card geometry, and layout.
- `script.js`: client-side prompt bar answering questions about experience, projects, stack, publications, education, contact, and résumé with keyboard history (`↑` / `↓`).
- `theme.js`: light/dark theme toggle persisted in `localStorage`.
- `assets/Jacob_Ogle_Resume.pdf`: current downloadable résumé.

All navigation, content, and links work without JavaScript.

## Writing technical articles

1. Copy `blog/_template.html` to a descriptive filename, e.g. `blog/parallel-file-scanning.html`.
2. Replace the title (in both `<title>` and `<h1>`), description, date, tags, and body. Remove `<meta name="robots" content="noindex">` from your copy.
3. Add a card inside `#blog-posts` in `index.html`, newest first:

   ```html
   <article data-tags="Python,HPC">
     <time datetime="2026-10-31">October 31, 2026</time>
     <h3><a href="blog/parallel-file-scanning.html">Your article title</a></h3>
     <p>A short summary of the article.</p>
     <ul class="blog-tags" aria-label="Article tags"><li>Python</li><li>HPC</li></ul>
   </article>
   ```

   Keep the visible tags and comma-separated `data-tags` in sync. `blog.js` builds tag filter buttons automatically from published cards.
4. Preview locally, then commit and push to `main` to publish through GitHub Pages.
