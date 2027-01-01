# Letras Viajeras / Key Quest

A typing game for young kids, in Latin American Spanish with an English switch. A silly wind blew the letters away. Kids type to bring them home.

- 40 levels in 8 lands, in Girl mode and Boy mode, on one path that gets harder
- Two new keys at a time, lots of practice, then play games
- Every level has a goal: each right key carries something to it (eggs to a nest, seeds to a pantry)
- Each land ends with a big job, a bonus game and a hidden photo
- Letters, words, sentences, then short paragraphs, with words a minute and accuracy
- Rhymes, letter sounds, fables, myths, great works, classical music and a museum of treasures
- Real scores: percent, up to 3 stars, and 70% needed to pass
- Five recorded voices: two in Spanish, three in English

## Play

Open `docs/index.html` in a browser. Nothing to install.

Scores stay in the browser. In Chrome or Edge on a computer, a grown-up can also pick a save file once, and the game keeps it up to date. Other browsers can save and load a file by hand. Both are under "¿Quién juega?", then "Para mamá y papá".

## Put it on GitHub Pages

Settings, then Pages. Pick "Deploy from a branch", branch `main`, folder `/docs`.

## Tests

```
npm test            # lessons, scoring, saving, badges, both languages
npm install         # needed once for the two below
npx playwright install chromium
npm run test:ui     # plays every level and stop in a real browser
npm run test:perf   # speed and memory
```

## Credits

Drawings are made by the code in `src/`. Photos and paintings are listed in `docs/js/credits.js` and in the game's museum page. Voices were made with Kokoro-82M (Apache 2.0). Fonts are from Google Fonts.
