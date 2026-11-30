# Firefox line-width fixes: before / after screenshots

Screenshots for dnbexperience/eufemia #11206, #11207, #11208, #11209, #11210 and #11211.

Controlled environment (no docs portal):

- `harness/entry.tsx` renders the real components from `packages/dnb-eufemia/src` to static markup (React SSR, bundled with esbuild).
- CSS is compiled with Sass from each PR's base commit (before) and head commit (after), all six themes (`harness/compile-all2.cjs`). Images use the `ui` theme.
- `harness/shots.cjs` loads the same markup with the before and after CSS in Playwright Chromium 157, Firefox 158 and WebKit 27.2, at device pixel ratio 2, and takes element screenshots. `harness/compose.py` builds the grids (crops enlarged 3–4x, nearest neighbour).
- In every PR, the Chromium and WebKit screenshots are pixel-identical before and after. Only Firefox changes.
