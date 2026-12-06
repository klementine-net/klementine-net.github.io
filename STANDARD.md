# The docs standard

What a library keeps in its own repository so that the documentation website can show it. The
documentation lives beside the code it describes; the website pulls it, checks it against this
page, and builds every library into one site. This is version 1.

## The folder

A library has one folder, `docs/`, at the root of its repository:

```
docs/
  docs.json     the manifest: what the library is, and its pages in order
  pages/        the pages, one file each
  examples/     the live examples the pages show
  home.md       the sections of the library's home page (optional)
  static/       files served as they are, at /<name>/<file> (optional)
```

The folder is no package: it has no `package.json` and installs nothing. The website compiles
its files with its own tools.

## The manifest

`docs/docs.json` follows a schema the website publishes,
[`docs.klementine.net/schema/docs.schema.json`](static/schema/docs.schema.json). A manifest
that does not follow it stops the build and says what is wrong. Paths are from the docs folder
unless a field says they are from the repository's root.

| Field          | What it is                                                                                        |
| -------------- | ------------------------------------------------------------------------------------------------- |
| `standard`     | `1`: the version of this page the folder follows                                                  |
| `name`         | the library's name, which is its address: `/<name>/`                                              |
| `tagline`      | what it is in one short sentence: the headline of its home page                                   |
| `description`  | one or two sentences, for the list of libraries and for search engines                            |
| `package`      | its name on npm: the website installs this package, and every example runs it                     |
| `repository`   | where the code is, on GitHub                                                                      |
| `navigation`   | the pages in reading order, in groups: each with a `path`, a `title` and a one-sentence `summary` |
| `license`      | optional: its licence                                                                             |
| `branch`       | optional: the branch "Edit this page" leads to (`main`)                                           |
| `icon`         | optional: the icon of its pages, a file in `static/`                                              |
| `notice`       | optional: the one warning a reader should see where they arrive, with a `title` and a `text`      |
| `home`         | optional: the home page (see below)                                                               |
| `api`          | optional: what the API reference is read from (see below)                                         |
| `demo`         | optional: the demo app, `{ "app": "examples/whiteboard" }`, from the repository's root            |
| `dependencies` | optional: the packages the examples and the demo import besides the library itself                |

## Pages

A page of the manifest with the path `start` is the file `pages/start.md`, served at
`/<name>/docs/start/`. The page with the empty path is the introduction, `pages/index.md`, at
`/<name>/docs/`.

- A page is **Markdown** with Svelte in it ([mdsvex](https://mdsvex.pngwn.io)): prose, code
  fences, tables, and components where something is live. A page that is mostly live parts can
  be a Svelte component instead, `pages/<path>.svelte`.
- A page is its body only. Its title and the sentence under it come from the manifest; the
  frame, the list of pages, the way to the next page and "Edit this page" are the website's.
- Every address is a folder, so a link from one page to another is relative: `../start/`, and
  `../../demo/` for the demo.
- Code in a fence is highlighted by the website.

## Live examples

Whatever runs on a page is a file in `examples/`, which the page imports by its path
(`../examples/live-sheet.svelte`). An example may import:

1. the library's own **package**, by its name on npm, and its published entries
   (`@klementine/svelte-sheet`, `…/core`, `…/sheet.css`);
2. the packages its manifest lists under `dependencies`, and `svelte`;
3. other files of the docs folder;
4. the website's parts, `#docs` and `#api` (below);
5. the **demo app's own exports**, by the app's package name
   (`svelte-sheet-example-spreadsheet/ui`). The libraries bring no controls, so their examples
   borrow the demo's. The demo app is not on npm: it is taken from the same repository at the
   same ref, and it is itself compiled against the package from npm.

Nothing else: not the library's source by a path, and nothing outside the docs folder. The
library a page shows is therefore always the one a reader gets from `npm install`. **An example
cannot show what is not published**: one that uses something unreleased does not compile, and a
repository whose version is not the installed one stops a published build.

## What the website makes for a page

Four things are made when the site is built, each declared where it is used:

- **The API reference**, read from the source. The manifest's `api` lists what to read: the
  public members of a class with their documentation comments
  (`{ "id": "Editor", "class": "Editor", "file": "packages/sheet/src/lib/core/editor.ts" }`,
  with `"sections": true` to group them by the `// ── Name ──` comments in the class), or the
  components an entry file exports (`{ "id": "components", "components": true, "file": … }`).
  A page takes it with `import api from '#api'` and shows an entry with
  `<Api of={api.Editor} />`, between its own words.
- **A page from a file of the repository.** A page with `"from": "FEATURES.md"` has no file in
  `pages/`: it is that Markdown file as it stands, without its title, with its links into the
  repository leading to GitHub.
- **The source of a file, highlighted**: `import code from '../examples/fill.ts?highlight'`
  gives the file as HTML, for a page that shows the very code it runs.
- **The demo app**, built from the folder `demo.app` names (a Vite app with an `index.html`)
  and served at `/<name>/demo/`. It is built with the website's own configuration; the app's
  own Vite config is not used.

## The home page

`/<name>/` is laid out by the website from the manifest's `home`: the tagline as the headline,
`lead` under it, "Get started" (to the page `start` names), the component `example` to try,
with `caption` under it, and the sections of the file `sections` names.

That file is Markdown. Each `##` heading starts a section, and the sections stand two to a
row. The first one spans the row; when it ends with a code block, the code stands beside its
text. A paragraph that is nothing but a link is the way on from its section. A library without
`home` gets a home made from its tagline and description.

## What a page may use of the website

- **`#docs`**: `Notice` (the manifest's `notice`), `Runner` (an example's code with a button
  that runs it: `<Runner code={fillCode} run={() => fill(editor)} />`) and `Api`.
- **The theme.** Pages are set in the website's type and colours. Its properties are there for
  an example's own styles: `--paper`, `--ink`, `--ink2`, `--ink3`, `--recess`, `--layer`,
  `--key`, `--line`, `--line-strong`, `--font-sans`, `--font-mono`, `--radius-xs` to
  `--radius-xl`, `--site-margin`, `--site-header`. Tailwind's utility classes work in a page,
  with these as its theme (`text-ink2`, `bg-recess`, `rounded-md`).
- A class or a custom property that an example defines for the whole page carries the
  library's own prefix (`kd-`, `ks-`, `live-sheet`): every library's styles are in one site.

Everything else is the website's and not for a page to rely on: its components, its markup,
its other class names.

## Changing the standard

A library's docs folder and the website are in different repositories, so this page is a
contract. It grows by adding: a new optional field, a new part in `#docs`. What a folder
written for version 1 means does not change; what would break one becomes version 2, which the
website reads beside version 1 until every library has moved.
