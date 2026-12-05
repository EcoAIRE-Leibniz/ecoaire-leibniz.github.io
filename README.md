# EcoAIRE project website

Source of the website for **EcoAIRE**: *AI-assisted hypothesis assessment in invasion biology and the restoration of freshwater ecosystems under fragmented and heterogeneous ecological evidence*.

EcoAIRE is a Leibniz Collaborative Excellence project (Leibniz Competition 2027, project no. K792/2026) of
[TIB](https://www.tib.eu/), [IGB](https://www.igb-berlin.de/) and [DFKI](https://www.dfki.de/), running 2027–2029.

## Structure

```
index.html            single-page site
assets/css/style.css  styles
assets/img/           figures and favicon
.nojekyll             serve files as-is (no Jekyll build)
```

The site is plain HTML and CSS with no build step. GitHub Pages serves it straight from the `main` branch.

## Editing

- **News:** add a `<div class="news-item">` block in the `#news` section of `index.html`.
- **Team:** edit the `#team` section.
- **Preview locally:** open `index.html` in a browser, or run `python -m http.server` in this folder and go to http://localhost:8000.

Push to `main` and GitHub Pages republishes the site within a minute or two.

When you change `assets/css/style.css`, also bump the `?v=` value on its `<link>` in `index.html`.
Otherwise browsers may keep using a cached copy of the old stylesheet for up to 10 minutes.

Live site: https://ecoaire-leibniz.github.io · Organization: https://github.com/EcoAIRE-Leibniz
