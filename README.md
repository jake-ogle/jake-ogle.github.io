# Jacob Ogle — personal site

A minimal, dependency-free personal portfolio and technical blog deployed via GitHub Pages at [jake-ogle.github.io](https://jake-ogle.github.io/), highlighting engineering work, open-source projects, publications, and technical writing.

## Preview

Open `index.html` directly in a browser, or serve this directory:

```sh
python3 -m http.server 8000
```

Visit http://localhost:8000. No build step, package install, external fonts, or analytics.

## GitHub Pages

The workflow in `.github/workflows/pages.yml` publishes on pushes to `main` to https://jake-ogle.github.io/.

## Files

- `index.html`: overview, featured open-source projects, work experience, capabilities, background/publications, writing, and contact.
- `styles.css`: clean light and dark neutral palettes with responsive layout.
- `theme.js`: light/dark theme toggle persisted in `localStorage`.
- `blog.js`: tag filtering for technical articles.
- `script.js`: current year in footer.
- `assets/Jacob_Ogle_Resume.pdf`: downloadable résumé.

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

   Keep visible tags and comma-separated `data-tags` in sync. `blog.js` builds tag filter buttons automatically.
4. Commit and push to `main` to publish through GitHub Pages.
