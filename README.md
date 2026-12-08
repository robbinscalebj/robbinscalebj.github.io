# Caleb J. Robbins: personal site

A Quarto project. You edit `index.qmd`, `quarto render` builds the site into `docs/`, and GitHub Pages serves `docs/`.

```
index.qmd       all page content, in Markdown
styles.css      the design; colours are the variables at the top
_quarto.yml     render settings
header.html     fonts, page description, loads script.js
script.js       the cycling hero figure
figures/        the four hero figures
icons/          research-area and download icons
files/          the CV PDF goes here
docs/           the rendered site: generated, so commit it but don't edit it
```

## Editing `index.qmd`

- Each section is a fenced div, `::::: {#work .ruled}`, holding a `.section-head` (the heading on the left) and a `.section-body` (the content on the right). Keep the colons balanced.
- Work cards are `::: {.card}` blocks; research areas are `::: {.area .icon-…}` blocks.
- Methods and publications are definition lists: the term on one line, then `:   ` and the text.
- The hero figures are the only raw HTML block. Edit captions in each image's `data-title` and `data-caption`.
- Links still to fill in start with `#TODO-`; search for `TODO`.

Run `quarto preview` while editing to see changes live. Opening `docs/index.html` straight from disk hides the icons, because browsers block them on `file://` pages.

## First publish (GitHub Desktop)

1. Rename this folder to `USERNAME.github.io`, using your GitHub username.
2. **File › Add local repository**, choose the folder, and accept the offer to create a repository.
3. Commit, then **Publish repository**. Untick "Keep this code private": Pages needs a public repo on a free account.
4. On github.com, open **Settings › Pages** and set **Deploy from a branch**, `main`, `/docs`. The site appears at `https://USERNAME.github.io` a minute or two later.

After that, every update is: edit, `quarto render`, commit (including `docs/`), push.

## CV

Put the PDF at `files/Robbins_CV.pdf` and render. Rendering copies it into `docs/files/`. The name has to stay fixed so the links keep working.

The CV pipeline stays in its own private repo; a last target there can copy the PDF here:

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

`cv_pdf` is the pipeline's PDF target. `site_cv_path` is this repo's `files/Robbins_CV.pdf` on your machine; it differs between computers, so keep it with your other settings.

## Portrait

Save a square photo as `portrait.jpg` next to `index.qmd`. Then replace `[CR]{.portrait aria-hidden="true"}` with `![](portrait.jpg){.portrait fig-alt="Caleb Robbins"}`.

## Real figures

The hero figures are drawn illustrations. To use a real one, add it to `figures/` (SVG or PNG; about 620 × 420 fits best), then update that image's `src`, `alt`, `data-title` and `data-caption` in `index.qmd`.
