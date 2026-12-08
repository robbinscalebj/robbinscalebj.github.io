# Caleb J. Robbins: personal site

A static site (HTML, CSS, a little JavaScript) served by GitHub Pages. There is no build step: what's in this folder is what gets published.

```
index.html        the page
styles.css        all styling; colours are the variables at the top
script.js         the cycling hero figure
figures/          the four hero figures (SVG)
files/            the CV PDF goes here
.nojekyll         tells GitHub Pages to serve the files as they are
```

## First publish (GitHub Desktop)

1. Rename this folder to `USERNAME.github.io`, using your GitHub username.
2. In GitHub Desktop: **File › Add local repository**, choose the folder, and accept the offer to create a repository there.
3. Commit, then **Publish repository**. Untick "Keep this code private". Pages needs a public repo on a free account.
4. On github.com, open the repo's **Settings › Pages**. Set the source to **Deploy from a branch**, then `main` and `/ (root)`. The site appears at `https://USERNAME.github.io` a minute or two later.

## Before it goes live

- **Links.** Every link still to fill in starts with `#TODO-`. Search `index.html` for `TODO` (GitHub profile, Google Scholar, litterbayes, the Revisiting k and polymixis code repos, the CRASR organization).
- **CV.** Add the PDF as `files/Robbins_CV.pdf`. The name has to stay fixed so the links keep working.
- **Portrait (optional).** Save a square photo as `portrait.jpg` in the root folder, then replace `<div class="portrait" aria-hidden="true">CR</div>` with `<img class="portrait" src="portrait.jpg" alt="Caleb Robbins">`.

## Updating the CV

The CV pipeline stays in its own private repo; only the PDF comes here. A last target there can copy it into this folder under the fixed name:

```r
tar_target(
  cv_site,
  {
    file.copy(cv_pdf, site_cv_path, overwrite = TRUE)
    site_cv_path
  },
  format = "file"
)
```

`cv_pdf` is the pipeline's PDF target. `site_cv_path` is this repo's `files/Robbins_CV.pdf` on your machine; it differs between computers, so keep it with your other settings. After a rebuild, commit and push here.

## Swapping in real figures

The hero figures are drawn illustrations. To use a real figure, add the file to `figures/` (SVG or PNG; about 620 × 420 fits best). Then point its `<img>` in `index.html` at the new file, and update its `alt`, `data-title` and `data-caption`.

## Previewing

Open `index.html` in a browser. Everything works locally except the fonts, which load from Google Fonts when you're online.
