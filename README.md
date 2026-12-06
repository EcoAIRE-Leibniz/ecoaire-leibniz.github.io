# EcoAIRE project website

Source of the website for **EcoAIRE**: *AI-assisted hypothesis assessment in invasion biology and the restoration of freshwater ecosystems under fragmented and heterogeneous ecological evidence*.

EcoAIRE is a Leibniz Collaborative Excellence project (Leibniz Competition 2027, project no. K792/2026) of
[TIB](https://www.tib.eu/), [IGB](https://www.igb-berlin.de/) and [DFKI](https://www.dfki.de/), running 2027–2029.

## Structure

```
index.html            Home
team.html             Team
news.html             News
resources.html        Resources
contact.html          Contact (with the contact form)
privacy.html          Privacy policy (linked in the footer)
brand.html            Brand assets: logo downloads and colors (linked in the footer)
assets/css/style.css  styles shared by all pages
assets/js/site.js     mobile menu, contact form
assets/img/           banner, site icons (from the logo emblem), tool logos
assets/brand/         EcoAIRE logo files offered on brand.html
.nojekyll             serve files as-is (no Jekyll build)
```

The site is plain HTML and CSS with no build step. GitHub Pages serves it straight from the `main` branch.
Each page carries its own copy of the header (menu) and footer: if you change one, change all seven.

## Editing

- **News:** in `news.html`, copy an `<article class="news-card">` block, paste it at the top of the list and edit it.
  To show it on the home page too, update the "Latest from the project" block in `index.html`.
- **Team:** edit `team.html`.
- **Contact form:** sent by Web3Forms to ecoaire-leibniz [at] googlegroups.com. The access key is the hidden `access_key` field in `contact.html`; get a new one at https://web3forms.com with the group address. If you change how messages are handled, update `privacy.html`.
- **Links:** give links to other websites `target="_blank" rel="noopener"` so they open in a new tab.
- **Add a page:** copy `contact.html`, change its content, and add a link to it in the menu of every page.
- **Preview locally:** open `index.html` in a browser, or run `python -m http.server` in this folder and go to http://localhost:8000.

Push to `main` and GitHub Pages republishes the site within a minute or two.

When you change `assets/css/style.css`, also bump the `?v=` value on its `<link>` in every page.
Otherwise browsers may keep using a cached copy of the old stylesheet for up to 10 minutes.

Live site: https://ecoaire-leibniz.github.io · Organization: https://github.com/EcoAIRE-Leibniz
