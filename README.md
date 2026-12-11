# madgallop portfolio

Plain HTML, CSS and JS, with no build step.

```
index.html    all content
style.css     colors and type at the top (:root)
script.js     holo sticker + click-to-copy coordinates
assets/       images, Great Meadow loop, résumé PDF
```

## View locally
In VS Code, right-click `index.html` → *Open with Live Server*. Or:
```
cd ~/Projects/portfolio/site
python3 -m http.server 8000     # then open http://localhost:8000
```

## Great Meadow video
`assets/great-meadow-cut.mp4` is a silent 3-minute excerpt (opening + the 1775-map answer). After the December 15, 2026 review, swap in the full video link and delete the "Draft" line in `index.html`.

## Links still to fill in
Search `data-todo` in `index.html`. Until a URL is added, those links can't be clicked, and the ones in link rows are hidden.
For each one, replace `href="#"` with the real URL and delete `data-todo="…"`.

| data-todo | What |
|---|---|


## Publish on GitHub Pages
```
cd ~/Projects/portfolio/site
git init && git add . && git commit -m "Portfolio"
git branch -M main
git remote add origin https://github.com/madgallop/madgallop.github.io.git
git push -u origin main
```
If the repo is named `madgallop.github.io`, the site goes live at https://madgallop.github.io.
On GitHub, open Settings → Pages and set the source to the `main` branch, `/ (root)` folder.
