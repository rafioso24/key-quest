# Key Quest

A typing game for young kids. It starts with F and J and builds up to full sentences.

- 34 levels in Girl mode and 34 in Boy mode, on one path that gets harder
- Each level teaches new keys, repeats them, then opens play games
- Letter rain, ice cream, pop, races, peekaboo, listening and word games
- Real scores: percent, up to 3 stars, and 70% needed to pass
- Badges, history, a key chart and extra practice on missed keys
- Three recorded voices, music and sound effects

## Play

Open `docs/index.html` in a browser. Nothing to install.

Scores stay in the browser. Use "Who is playing?", then "For grown-ups", to save them to a file.

## Put it on GitHub Pages

Settings, then Pages. Pick "Deploy from a branch", branch `main`, folder `/docs`.

## Tests

```
npm test            # lessons, scoring, saving, badges
npm install         # needed once for the two below
npx playwright install chromium
npm run test:ui     # plays every level in a real browser
npm run test:perf   # speed and memory
```

## Credits

Voices were made with Kokoro-82M (Apache 2.0). Fonts are from Google Fonts. All pictures are drawn by the code in `src/`.
