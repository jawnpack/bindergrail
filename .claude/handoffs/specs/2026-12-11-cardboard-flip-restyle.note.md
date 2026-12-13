---
id: 2026-12-11-cardboard-flip-restyle
kind: note
status: ready
from: frontend-design
to: Jonathan (via main session)
created: 2026-12-11
surface: arcade (games)
---

# The Cardboard Flip restyle: copy it to tcgscalper

Jonathan, the restyle lives only in this repo. **The same change must be copied to the separate tcgscalper repo** (github.com/jawnpack/tcgscalper), or the next time the game is copied from tcgscalper into bindergrail.com it overwrites the restyle and the game goes back to the black pixel look.

## What changed (game logic untouched)

All in `bindergrail.com/apps/web/public/games/thecardboardflip/`:

| File | Change |
|---|---|
| `css/tokens.css` | **New, generated.** The game's nine variables (`--bg --ink --muted --line --panel --accent --accent-ink --soft --font`) plus a few extras (`--line-strong`, `--accent-hover`, `--accent-text`, `--focus-ring`, `--status-ok`, `--status-error`, `--font-mono`), set to the site's Games palette (rose, light). |
| `css/gamestyle.css` | Rewritten on those variables: Inter for text, JetBrains Mono for labels and figures, weights 400/500, 12px minimum, 1px hairlines, 4 to 6px radius, no offset shadows, one filled action (NEXT DAY), focus ring, `prefers-reduced-motion` block. The prepared per-place palettes (hex) are removed. |
| `css/intro.css` | Light cut scene and coach marks: no black screen, no blinking, plain fades, 12px minimum. |
| `css/fonts/` | `inter-latin.woff2` and `jetbrains-mono-latin.woff2` added (SIL OFL); `press-start-2p-latin.woff2` deleted. |
| `index.html` | Thin site header (`#sitebar`: "Binder Grail" to `/`, "Games" to `/arcade`) replaces the old HOME box in the status bar; `tokens.css` link; Inter preload replaces the Press Start 2P preload; black `theme-color` removed. |
| `README.md` | Documents all of the above and what to keep when copying. |

`js/` was not touched, so `npm run build:flip` is not needed for this change.

## How to port it to tcgscalper

1. Copy `css/tokens.css`, `css/gamestyle.css`, `css/intro.css` and `css/fonts/*` into tcgscalper's `css/`. Delete the Press Start 2P file and any Google Fonts `@import` there.
2. In tcgscalper's `main.html`: add `<link rel="stylesheet" href="css/tokens.css">` before `gamestyle.css`, add the `#sitebar` nav before `#topbar` (point its links at `https://bindergrail.com/` and `https://bindergrail.com/arcade` if the game is also served elsewhere), remove the `#tb-home` link and the black `theme-color` meta.
3. Until that is done, when syncing from tcgscalper copy **only `js/`** into this repo (the README says so).

## Regenerating the colors

`tokens.css` is generated from the site tokens; do not edit it by hand. After any change to `apps/web/app/globals.css`, from `bindergrail.com/`:

```
node scripts/contrast.mjs --emit-flip
```

## Not done (product or copy decisions)

- Cut-scene and tutorial strings in `js/intro.js` and `js/game.js` contain em dashes and emoji (for example "HEAT KICKS — the last sneaker spot"), and the end screen in `index.html` shows "—" placeholders. They are game content in tcgscalper; fix them there (copywriter) and copy `js/` over.
- Keyboard focus is not trapped inside the game's sheets and modals (it reaches the board behind). That is game logic (`js/game.js`); fix in tcgscalper if wanted.

## Addendum, design pass 3 (2026-12-12)

- Done here (HTML and CSS only): a visually hidden `h2` "Locations" before `#places` (heading order h1 > h2 > h3), `color-scheme: light`, and `h1, th, strong, b` at weight 500 in `gamestyle.css`.
- **To do in the tcgscalper source (JS templates):** the market tables (`<table class="mk">` in `js/game.js`, market, online listings and shop shelf) have no header cells. Add `<thead><tr><th scope="col">Box</th><th scope="col">Price</th><th scope="col"><span class="vh">Actions</span></th></tr></thead>` (two columns for the listing tables), then rebuild `game.bundle.js`. Mirror the same change here.

## Addendum, phase 7 final fixes (2026-12-12): done here, port to tcgscalper

Both items below are applied in this repo. Copy them into the tcgscalper source so the next `js/` copy does not undo them. No game logic changed; only markup and CSS.

1. **`index.html`: hidden `h1` moved inside `<main id="board">`** (first child, before the hidden `h2` "Locations"), so it sits in a landmark (clears axe `region`). Same inline visually-hidden style as before; absolute, takes no grid slot.

2. **`js/game.js`, market tables get a header row** (clears Lighthouse `td-has-header`). Exact change:

   Add above `function renderCounter() {`:

   ```js
   // Column headers for the counter tables (a11y: every data cell has a header).
   // Markup only; no game logic reads these.
   const MK_HEAD3 = `<thead><tr><th scope="col">Box</th><th scope="col" class="num">Price</th><th scope="col"><span class="vh">Actions</span></th></tr></thead>`;
   const MK_HEAD2 = `<thead><tr><th scope="col">Box</th><th scope="col" class="num">Price</th></tr></thead>`;
   ```

   Then in `renderCounter()` wrap the rows in `<tbody>` and prepend the header (three tables):

   ```diff
   - body.innerHTML = `<table class="mk">${rows}${mystery}</table>`;
   + body.innerHTML = `<table class="mk">${MK_HEAD3}<tbody>${rows}${mystery}</tbody></table>`;

   - ? `<table class="mk">${list.map(l => `<tr>...</tr>`).join("")}</table>`        (online listings)
   + ? `<table class="mk">${MK_HEAD2}<tbody>${list.map(l => `<tr>...</tr>`).join("")}</tbody></table>`

   - ? `<table class="mk">${shelf.map(l => `<tr>...</tr>`).join("")}</table>`       (shop shelf)
   + ? `<table class="mk">${MK_HEAD2}<tbody>${shelf.map(l => `<tr>...</tr>`).join("")}</tbody></table>`
   ```

   The row templates (`<tr>...</tr>`) are unchanged.

3. **`css/gamestyle.css`**: `.mk th` joins the mono caps label selector group (with `.inv th`), plus:

   ```css
   .mk th { text-align: left; color: var(--muted); padding: 6px 4px; border-bottom: 1px solid var(--line-strong); }
   .mk th.num { text-align: right; padding-right: 8px; }
   .vh { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
   ```

Rebuild: `npm run build:flip --workspace=bindergrail.com` (writes `js/game.bundle.js` from market, rules, intro, game, progress). Verified: bundle equals the concatenated sources byte for byte, `node --check` passes on all six files.
