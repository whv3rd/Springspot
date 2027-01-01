# The Ball Family

A family-made web game starring the Ball family — Redy, Bluey, Mom, Dad, Ash, Nana and Grandpap — created by our son, built with Claude. Part of **Springspot Labs**.

Plain HTML, CSS and JavaScript on a 2D canvas. No engines, no Three.js, no build step.

## Play it

- **Quickest:** double-click `index.html`.
- **With the whole site:** from the repo root, `npm run dev`, then open http://localhost:4321/labs/ball-family/ (add `--host` to open it on a phone on the same Wi-Fi).
- **Online:** https://www.willvinton.com/springspot/labs/ball-family/

## How the game works

1. **Pick your Ball** — choose a family member (remembered on this device).
2. **Pick a game** — the hub. Hill Roll is game #1; more slots are waiting.
3. **Hill Roll** — roll down the hill and tap (or press Space) to jump over rocks, logs, bushes and stumps.
   - 3 hearts per hill. Run out and you restart that hill.
   - Every flag is a **checkpoint**: answer a question to start the next hill. Wrong answers just mean "try again", and after 2 tries the right answer glows. **Read it to me** reads the question out loud.
   - Reach the finish line for up to 3 stars.

## Make changes

| I want to… | Edit |
| --- | --- |
| Make it easier/harder, faster/slower, more hills | `js/config.js` |
| Add or change questions | `js/data/questions.js` |
| Pick which kinds of questions show up | `questionCategories` and `questionLevel` in `js/config.js` |
| Add a family member | export from Figma to `assets/characters/<id>.svg`, add a line in `js/data/characters.js` |
| Change the scenery or obstacles | `js/games/hill-roll/render.js` |
| Add a new game | copy `js/games/hill-roll/`, register it, add its `<script>` tags in `index.html` |

## Folder map

```
index.html              all screens (title, pick your Ball, game hub, play, results)
css/style.css
assets/characters/      the family, exported from the "Ball Family Game" Figma file
js/config.js            difficulty settings
js/data/                characters + questions
js/core/                shared pieces: saving, sound, art loading, input, game loop, screens, quiz
js/games/registry.js    the list of games in the hub
js/games/hill-roll/     game #1: logic.js (rules), render.js (drawing), hill-roll.js (game flow)
```

## Tests

The rule tests live in the repo's `tests/ball-family.test.mjs` (kept out of `public/` so they aren't published). Run `npm test` from the repo root.

## Where it lives

This folder sits in the Springspot site repo at `public/labs/ball-family/`. Astro copies everything in `public/` to the live site as is, so there is no build step for the game: merge to `main` and it ships with the site. The live copy at willvinton.com/springspot is built by the willvinton.com repo's deploy, which picks up Springspot's `main` daily at 10:17 UTC, or straight away if you run that workflow by hand. The repo's ESLint and Prettier skip `public/labs/`.
