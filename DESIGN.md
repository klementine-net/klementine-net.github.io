# The documentation website: design

How the site is decided. It is the site svelte-draw and svelte-sheet each had for themselves,
made one: the same grid, type and paper, so every library reads as one family. Change it here
first, then the code.

## The moment

A Svelte developer arrives from a link, almost always at one library, and decides whether to
try it. In three seconds they need to know what it is, see that it works (they can use it
right there), and find where to start. Later they come back to look something up while
building. That there are other libraries is worth one small sign, not a second navigation.

## The organising idea

**Paper and ink.** The site is a quiet page; what a library shows on it is the library
itself. There is no colour but what a live example brings (what someone draws on a canvas).

## Grid, type, colour

- **Rhythm:** a 4px base, spaced in steps of 8.
- **Regular** (tablets and up): a 224px sidebar, 48px gap, a text column of at most 680px
  (about 70 characters), the whole held left within 1180px. A home page's example spans the
  sidebar and the column.
- **Compact** (phones): one column, 20px side margins.
- **Type:** Instrument Sans for text, JetBrains Mono for code, both self-hosted (no request to
  anyone else's server). Sizes: display 30/36 for a page's title, headline 22/28 for a section,
  title 17/23 for a subsection, body 16/24, label 13/16 for navigation and captions. Two
  weights, 400 and 600.
- **Colour:** paper (`--paper`) and ink (`--ink`, quieter `--ink2` for what is secondary,
  `--ink3` for captions), defined once in `src/app.css`, light and dark. No accent: a link is
  ink and underlined, the one button that matters is filled with ink. Light and dark follow
  the system.
- **Flat:** nothing on the page is raised. A button is a fill with a fine line around it; a
  shadow is cast only by what floats over the page, the phone's menu and the list of libraries.
- **Buttons:** 36px high with 14px at the sides, and what a finger can hit is 44px high. The
  key is the small one, 28px.

## Elements and their jobs

| Element      | Its job, which nothing else does                                                                                                  |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| First page   | every library, each with what it is and its ways in, named as its own header names them; a list, in the order of `libraries.json` |
| Header       | in a library: its name (its home), the key to the other libraries, and its three places, Docs, Demo, GitHub                       |
| Library key  | one small key beside the name: a list of the libraries, the current one marked, and the way to all of them                        |
| Sidebar      | a library's pages, in reading order; where you are                                                                                |
| Page         | a title, one sentence on what the page is for, then the sections                                                                  |
| Live example | proves it works; on a home page you use it, in the docs the code shown runs                                                       |
| Page footer  | what comes next, and where to change this page                                                                                    |
| Notice       | a library's one warning, early development: on its home page, its introduction and Getting started; outlined, with a sign, in ink |

The name in the header stays the library's, as it was on its own site: a reader is in a
library, not in a site of libraries. The first page is the only place that speaks for all. Its
own title is a page's title, no larger: what stands out on it is the libraries' names.

## Left out on purpose

Search (a library's pages fit in the sidebar), a contents list per page (pages are short), a
version picker (one version: the one on npm), cards, badges, an illustration, a newsletter, a
cookie banner (no cookie is set; the published pages count visits without them, and the pages
say so). On the first page: logos, categories, download counts.

## Compact

The sidebar is a list on a sheet opened from the header. The key beside the name stays, the one
way to another library at every width; what a finger can hit around it is 44px. Code scrolls
sideways inside its block, never the page.

## A live example in a page

It does not take the keys or the wheel when the page opens: the reader came to read. A press
on it makes it the reader's; a press elsewhere gives the page back. How that is done is each
library's (its docs folder holds the example).

## Honesty

The site says what is true of each library: early development (the notice), built with AI,
what is not built. Every example on a page runs the code it shows, in the version a reader
installs from npm. What a library says about itself is its own (its manifest and pages); the
site adds no claim of its own.
