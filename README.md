# Jatin Verma — Portfolio Website

A static website made of plain HTML, CSS and a little JavaScript. There is no build step: open `index.html` in a browser, or upload the folder to any static host.

## Folder structure

```
website/
├── index.html              ← all the content (text lives here)
├── css/style.css           ← design: colours, fonts, layout
├── js/main.js              ← animations, menu, counters, contact form
└── assets/
    ├── favicon.svg
    ├── Jatin_Verma_Resume.pdf      ← ADD THIS (resume download buttons point here)
    ├── logos/                      ← company logos (transparent PNG / SVG)
    └── img/
        ├── portrait.jpg, portrait-casual.jpg, about.jpg
        ├── work/                   ← internship and job photos
        ├── college/                ← DTU convocation photos
        ├── social/                 ← Instagram / Facebook profile screenshots
        └── travel/                 ← travel log photos
```

**Logos.** Every file in `assets/logos/` has a transparent background and is trimmed tight. Logos keep their original colours on off-white cards in the logo strip and in lists. The only white versions are the large logos on the dark work-card panels, and those are recoloured by CSS. Use a transparent PNG or SVG for any new logo.

Keep images under about 400 KB each (use https://squoosh.app to compress them).

## Things to fill in later

- **Social media snapshots.** The profile screenshots in `assets/img/social/` are from Dec 2026. Replace them whenever the follower counts change, and update the numbers in the `feed__stats` blocks in `index.html`.
- **Dates for internships.** Add them to each `xp__role` line, for example `Sales & Marketing Intern · 2024`.
- **Social preview image.** After publishing, change `og:image` in the `<head>` to the full URL of your portrait.

## Publishing

### Option A: GitHub Pages (free, you already use it)
1. Create a new repo, or open your existing `jatinverma373.github.io` repo if you want to replace the old site.
2. Upload everything inside this folder (not the folder itself) to the repo root.
3. Go to **Settings → Pages**, set the source to the `main` branch and the `/ (root)` folder, then save.
4. The site goes live at `https://jatinverma373.github.io/` (or `/<repo-name>/` for a new repo) within a minute or two.

### Option B: Netlify Drop (fastest, no account setup needed)
Go to https://app.netlify.com/drop and drag this whole folder onto the page. You get a live link right away, and you can attach a custom domain later.

## Preview locally

```powershell
python -m http.server 8080
```

Then open http://localhost:8080.
