# Agents: Klementine Docs

One documentation website for Klementine's open-source libraries. The libraries' docs are not
in this repository: each library keeps a `docs/` folder in its own, and this site pulls them by
a written standard. Read README.md, then STANDARD.md.

- **The standard is a contract.** STANDARD.md, the manifest's schema
  (`static/schema/docs.schema.json`) and the parts in `src/lib/kit` (`#docs`) are what every
  library's docs folder is written against, in another repository. Add to them; never change
  what an existing folder means. A new field is optional, a new part is new. Change the page,
  the schema and the tests together.
- **The site decides the frame, a library decides its content.** Header, sidebar, type,
  colours, the home page's layout and the page for a missing address are here
  (`src/`, decided in DESIGN.md). Words, pages, examples and the home page's sections are the
  library's. Nothing about one library is written in `src/`: if a page needs something, it is
  either in its docs folder or a part of the standard for all.
- **Every library is the package from npm.** `content/` is copied, never linked, so a page
  finds the library in this repository's `node_modules`, in the version `package.json` pins.
  Never point a page at a library's checkout, and never install a library from a path.
- **`content/` and `.cache/` are made by `scripts/sync.ts`** and git ignores them. Do not edit
  them: change the library's docs folder (or `proposed/<name>/docs` while the library does not
  carry one) and pull again.
- **`proposed/` is a copy for a move that is not done.** It holds the docs folders proposed for
  svelte-draw and svelte-sheet, made from the sites inside their repositories. Those
  repositories are public and their sites are live: nothing in them is changed from here, and
  nothing is published from here, without the maintainer's word.
- **Every address of the old sites stays.** `/svelte-draw/…` and `/svelte-sheet/…` are what
  people have links to. `tests/build.test.ts` holds the build against the list of the old
  sites' files and names each address that changes, with its reason: an address may join that
  list only with one.
- **Checks:** `pnpm check`, `pnpm lint`, `pnpm build` then `pnpm test`, and `pnpm test:browser`
  (Node 24, pnpm 11). The browser tests run the built site in the Chrome installed on the
  machine (Playwright with `channel: 'chrome'`, no browser download, no server, no port) and
  write pictures to `pictures/`: run them after a change to the frame or to a library's pages,
  and look at the pictures. Where Node and pnpm are installed through asdf, call them by the
  absolute path of the install: the shims fail outside an interactive shell.
- **Publishing is the maintainer's step.** `scripts/publish.sh` is a dry run unless it is told
  to push. The source is `main`; the built pages are the one commit of `gh-pages`, which GitHub
  Pages serves, and the script refuses to push to `main` of this repository. It adds the visit counter (Cloudflare Web Analytics, no cookies) to the published
  pages; the counter is in no source file, and the pages say that visits are counted. A test in
  a browser must never reach it: the test helpers let no request leave the machine.
- **The docs read as published.** No local paths or anything private in code, docs or commit
  messages. Code, comments and docs in English.
- Commits: `<gitmoji> <type>(<scope>): <subject>`, e.g. `✨ feat(standard): …`.
