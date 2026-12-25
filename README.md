# Viki's wardrobe

A digital wardrobe for putting outfits together.

The site is plain HTML, CSS and JavaScript with no build step, so GitHub Pages can serve it straight from the `main` branch.

| Path | What it is |
| --- | --- |
| `index.html`, `css/`, `js/` | The landing page and the clothes page |
| `mannequin/garments.json`, `img/clothes/` | The clothes and shoes, with a front and back picture each |
| `mannequin/` | The 3D mannequin and what it wears, see its [README](mannequin/README.md) |

To try it on your computer, run `python3 -m http.server` in this folder and open http://localhost:8000. Opening `index.html` directly doesn't work, because browsers block scripts loaded that way.
