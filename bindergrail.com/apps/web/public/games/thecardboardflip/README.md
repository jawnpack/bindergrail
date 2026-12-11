# The Cardboard Flip (playable demo)

Static copy of the game from github.com/jawnpack/tcgscalper (main branch).
Served at bindergrail.com/games/thecardboardflip via a rewrite in next.config.ts.
To update: copy main.html (as index.html, keeping the <base> tag, canonical and
GAME_HOME lines), css/ and js/{market,rules,intro,game,progress}.js from that repo.

Then, from apps/web, run `npm run build:flip` — index.html loads one deferred
js/game.bundle.js (generated from those five files), not the files directly.

## Look (Dec 2026 restyle, Binder Grail design system v2)

The game wears the site's games palette (rose, light), Inter + JetBrains Mono
at 400/500, 12px minimum, 1px hairlines, no shadows, no blinking, and a
prefers-reduced-motion block. Game logic (js/) is untouched by the restyle.

- `css/tokens.css` is GENERATED. Colors and font stacks come from the site's
  tokens in apps/web/app/globals.css. Regenerate after any token change, from
  the `bindergrail.com/` folder: `node scripts/contrast.mjs --emit-flip`.
  Never edit it by hand and never type a color in the other stylesheets.
- `css/gamestyle.css` and `css/intro.css` read only those variables.
- Fonts are self-hosted in `css/fonts/` (`inter-latin.woff2`,
  `jetbrains-mono-latin.woff2`, Latin subset variable files, SIL OFL).
  Inter is preloaded from index.html. Press Start 2P is retired.
- index.html has a thin site header (`#sitebar`: Binder Grail home, Games).

## Keep these local changes when copying from tcgscalper

The tcgscalper repo still has the old black-and-white pixel look. Copying its
css/ or main.html over this folder will undo the restyle. Until the restyle
is ported to tcgscalper, copy only js/ and keep from this folder:
- css/tokens.css, css/gamestyle.css, css/intro.css, css/fonts/*;
- in index.html: the tokens.css link, the Inter preload, the #sitebar nav,
  and no theme-color meta;
- analytics via the site's GTM container (GTM-WB2SCKMX, after load), not the
  game's own gtag/GA4 property.
