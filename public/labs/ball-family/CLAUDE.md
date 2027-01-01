# CLAUDE.md — Ball Family game

## What this is
A kids' web game made by a dad and his son (Springspot Labs). Characters were invented by the son and drawn in the Figma file "Ball Family Game". A parent and a kid read this code, so keep it simple, commented and friendly.

## Stack (decided)
- Plain HTML + CSS + vanilla JavaScript, Canvas 2D. **No Three.js, no game engine, no framework, no build step.**
- Classic `<script>` tags loaded in order from `index.html`, sharing one global namespace `window.BF`. (Not ES modules, so `index.html` also works when opened straight from disk.)
- Hosting: lives in the Springspot repo at `public/labs/ball-family/`, copied as is into the site build by Astro. The live copy (willvinton.com/springspot/labs/ball-family/) is built by the whv3rd/willvinton.com deploy workflow, which runs on its own pushes, by hand, or daily at 10:17 UTC; that deploy's SEO check needs the description, canonical, Open Graph and Twitter tags in `index.html`'s head. Use relative paths only, so it works under any base path.
- Tests: `tests/ball-family.test.mjs` at the repo root (pure logic only), run with `npm test`. ESLint and Prettier ignore `public/labs/`.

## Structure and rules
- `js/core/*` = shared by all games (storage, audio, assets, input, loop, ui, quiz). Games must not reach into each other.
- A game lives in `js/games/<id>/` and calls `BF.registerGame({ id, name, blurb, create(env) })`. `create` returns `{ start, stop, restart, pause, resume }`. `env = { canvas, character, onFinish({stars, detail}), onQuit }`.
- Split each game into `logic.js` (rules, no DOM, testable), `render.js` (drawing) and `<id>.js` (state machine + wiring).
- All tunable numbers go in `js/config.js`. Questions in `js/data/questions.js`.
- Character art: `assets/characters/<id>.svg`, 240x300, exported from Figma. `body` in `js/data/characters.js` gives the body circle inside the art; games use it to line art up with hitboxes.
- Kid-friendly by design: no harsh fail states, wrong answers can always be retried, big touch targets (>= 48px), works with one tap.
- No backend, accounts, analytics, ads or trackers. Saves go to localStorage only.

## Characters
Redy (red, main character — spelled with one D), Bluey (blue, two pink bows), Mom (purple, brown hair), Dad (green, curly brown hair), Ash (yellow dog, red collar, floppy ear), Nana (white, curly black hair, glasses), Grandpap (orange, white beard, red Phillies hat with a P).

## Next up
Real graphics and sound (the kids' drawings and voices), more question packs, game #2.
