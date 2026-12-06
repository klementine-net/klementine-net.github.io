# Proposed docs folders

The docs folder of each library as [the standard](../STANDARD.md) asks for it, made from the
documentation site the library has inside its repository today (`site/`). They are here, and
the website builds from them, until each library carries its own `docs/` folder: then the
library's is used and the one here is deleted. Nothing in a library's repository was changed
to make them.

## Made by rule

`node scripts/propose.ts` makes these again from a checkout of each library, so a page that
changes there before the move is not lost:

| In the library today                   | In its docs folder   |
| -------------------------------------- | -------------------- |
| `site/src/routes/docs/<path>/+page.md` | `pages/<path>.md`    |
| `site/src/lib/examples/**`             | `examples/**`        |
| `site/src/lib/home-*.ts`               | `examples/home-*.ts` |
| `site/static/*`                        | `static/*`           |

A Markdown page changes in one place only: its warning is `<Notice />` from `#docs`, with the
words in the manifest.

## Written by hand

| File                                               | Made from                                                         | What changed                                                                                          |
| -------------------------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `docs.json`                                        | `site/src/lib/nav.ts`, the notice, the home page                  | the page list, the warning's words and the home page's words as data; what the reference is read from |
| `home.md`                                          | `site/src/routes/+page.svelte`                                    | the three sections under the example, as Markdown; the layout is the website's                        |
| `examples/home.svelte`                             | the example on `site/src/routes/+page.svelte`                     | a component of its own                                                                                |
| `examples/live-sheet.svelte`, `live-canvas.svelte` | `site/src/lib/components/`                                        | they import the library's stylesheet and the demo's themselves                                        |
| `examples/live-sheet.css`, `live-canvas.css`       | the library's rules in `site/src/app.css`                         | moved out of the site's stylesheet                                                                    |
| `pages/scripting.svelte`                           | `site/src/routes/docs/scripting/+page.svelte` and its server file | the code shown comes from `?highlight`, the buttons are `Runner`                                      |
| `pages/reference.svelte`                           | `site/src/routes/docs/reference/` (page and server file)          | the members come from `#api` through `Api`; the reading of the source moved into the website          |
| `pages/formulas.svelte` (svelte-sheet)             | `site/src/routes/docs/formulas/`                                  | the function list is imported from the package                                                        |
| `pages/plugins.svelte` (svelte-draw)               | `site/src/routes/docs/plugins/`                                   | the code shown comes from `?highlight`                                                                |

The feature list has no file: its page is the repository's `FEATURES.md` (`"from"` in the
manifest).
