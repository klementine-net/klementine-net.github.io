# Klementine Docs

One documentation website for Klementine's open-source libraries, at
[docs.klementine.net](https://docs.klementine.net). Each library keeps its documentation in its
own repository, beside the code. This repository is the website: it pulls every library's docs
by a written standard and builds one folder of static files. Its source is the branch `main`;
the built files are the branch `gh-pages`, which GitHub Pages serves.

> [!WARNING]
> **Early development.** The site and its standard are new. The libraries it shows are
> [svelte-draw](https://github.com/klementine-net/svelte-draw),
> [svelte-sheet](https://github.com/klementine-net/svelte-sheet),
> [svelte-board](https://github.com/klementine-net/svelte-board) and
> [hyades](https://github.com/klementine-net/hyades). Built with AI coding agents (Claude
> Code), directed by the project's maintainers.

## How it works

- **[STANDARD.md](STANDARD.md)** says what a library keeps in its `docs/` folder: a manifest
  (`docs.json`), its pages in Markdown, its live examples, and what the site makes from its
  sources (the API reference, the feature list, the demo app). The manifest's schema is
  published with the site, at `/schema/docs.schema.json`.
- **`libraries.json`** lists the libraries: a name, a repository on GitHub, and the ref (a tag,
  a branch or a commit) their docs are taken from.
- **`scripts/sync.ts`** pulls each library into `content/`: from a checkout beside this one
  while developing, from GitHub at the ref otherwise.
- **The site** is one SvelteKit app (`src/`) that prerenders every page: the list of libraries
  at `/`, a library's home at `/<name>/`, its pages at `/<name>/docs/…`. `scripts/build.ts`
  builds each library's demo app beside them, at `/<name>/demo/`.
- **Every library is the package from npm**, in the pages and in the demos. The site installs
  each one as a dependency, so an example cannot show what is not published, and a repository
  whose version is not the installed one stops a published build.

## Running it

Node 24 and pnpm 11.

```sh
pnpm install
pnpm dev          # pulls the docs, then serves the site at localhost:5203 (no demos)
pnpm build        # the whole site with the demos, into build/
pnpm preview      # serves build/ at localhost:5202, as a static host would
```

`pnpm dev` and `pnpm build` take a library's docs from a checkout of its repository when there
is one beside this folder, named like the repository (`../svelte-draw`). A checkout under
another name is named in `libraries.local.json`, which git ignores:

```json
{ "svelte-draw": "../my-checkout-of-svelte-draw" }
```

Without a checkout, and always with `pnpm build --github`, the repository is fetched from
GitHub at the ref in `libraries.json`. While it prerenders, the build reports `404` for each
library's demo and icon: those are put in place right after, and a test checks that every link
of the built site leads somewhere.

## Checks

```sh
pnpm check          # types: the site, and every library's pages and examples
pnpm lint
pnpm test           # the standard, the sync, what was pulled, and the built site (build first)
pnpm test:browser   # the built site in the Chrome installed on the machine; pictures in pictures/
```

`pnpm test` reads `build/`, so build first. Among its tests: every address of the sites this
one replaces is still there (`tests/fixtures/live-sites.json` is their list of files), a
library's docs import only what the standard allows, and the library an example runs is the
one installed from npm.

## Adding a library

1. In the library's repository, write `docs/` as [STANDARD.md](STANDARD.md) says.
2. Here, add it to `libraries.json` and install its package (`pnpm add --save-exact <package>`)
   with whatever its manifest lists under `dependencies`.
3. `pnpm build`, `pnpm test`, `pnpm test:browser`.

A new release of a library is the same two changes: the version in `package.json` and the ref
in `libraries.json`.

## Publishing

```sh
scripts/publish.sh                 # a dry run: builds what would go out, pushes nothing
scripts/publish.sh --push origin   # pushes the built folder as the one commit of gh-pages
```

The pages are never on `main`: a publish replaces its branch with one commit, so the script
refuses `main` of this repository. Another remote or branch can be named
(`--push <remote> [branch]`).

What goes out is always built from the libraries' repositories on GitHub, at their refs (and,
for a library that has no `docs/` folder yet, from `proposed/` here). The published pages count
visits without cookies
(Cloudflare Web Analytics, no personal data); the counter is added by this script and is in no
source file, and the pages say that visits are counted.

## The docs folders in `proposed/`

svelte-draw and svelte-sheet each had a documentation site of their own, inside their
repository. `proposed/<name>/docs` is each one's docs folder as the standard asks for it, made
from that site (`scripts/propose.ts` makes the part that follows a rule; `proposed/README.md`
lists what was written by hand). The site builds from these while the libraries do not carry a
`docs/` folder yet; when one does, its own folder is used and the proposed one is deleted.

## Licence

[MIT](LICENSE).
