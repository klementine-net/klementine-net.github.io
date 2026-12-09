import{$ as e,B as t,R as n,Z as r,kt as i}from"./BScSIbir.js";import"./N9OKGIar.js";import{n as a}from"./B42gcRhn.js";var o=t(`<p>svelte-board is a kanban board for Svelte: the engine of one, and a component to put it on a
page. Columns stand side by side with their cards; a column folds into a pill that keeps its
count. A card is moved with a mouse, with a finger or with the keys, to any place in any
column, and every move can be undone. Columns and cards are records in a store, so a board is
saved and synced record by record, and a person and a script can work in the same one.</p> <p>The engine is plain TypeScript. It runs without Svelte and without a browser, so a server, a
test or an AI agent’s tool reads and changes the same board the screen shows, with the same
methods the component uses.</p> <!> <h2>What it is made of</h2> <p>Two layers, structured like the <a href="https://tanstack.com" rel="nofollow">TanStack</a> libraries: a core in plain
TypeScript that knows no framework, and a Svelte layer on top. A Svelte app imports one thing,
and the core also comes on its own:</p> <div class="table-scroll"><table><thead><tr><th>Import</th><th>What it is</th></tr></thead><tbody><tr><td><code>@klementine/svelte-board</code></td><td>everything for a Svelte app: the board on screen, and the whole engine</td></tr><tr><td><code>@klementine/svelte-board/core</code></td><td>the engine alone: the board, the kinds of cards and the editor, in plain TypeScript with no UI framework</td></tr></tbody></table></div> <p><a href="./concepts/">How it is built</a> explains the engine in five ideas.</p> <h2>Where it stands</h2> <ul><li><strong>Tested in Node and in Chrome, nowhere else.</strong> The engine has its own tests, which need no
browser, and the board is worked in Chrome with a pointer, a touch and keys, all sent by a
test. Nobody has tried it in another browser, on a real phone or with a screen reader. <a href="./features/">What is built</a> says which is which, line by line.</li> <li><strong>Built with AI.</strong> The code, the tests and these pages are written by AI coding agents
(Claude Code), directed by the project’s maintainers. The pages are not finished: not all of
them have been reviewed by a person yet.</li> <li><strong>The UI around it is yours.</strong> The library provides the engine and the board, in plain CSS.
A field that adds a card, undo buttons and a card’s menu you build in your own design, on
the editor, or by adapting the ones in the example. <a href="./start/">Getting started</a> shows both.</li> <li><strong>A small board.</strong> Columns and cards, one kind of card built in (a task with a tick). No
groups inside a column, no limits as a setting, no layout of its own for a phone.</li> <li><strong>No sync in the box.</strong> Every change is announced as a diff of records with where it came
from, and the library sends nothing anywhere. A sync is a listener you write; <a href="./saving/">Saving and syncing</a> shows the seam.</li></ul> <h2>Credits</h2> <p>The columns and cards are kept in the record store of <a href="https://www.npmjs.com/package/@klementine/svelte-draw" rel="nofollow">svelte-draw</a>, an infinite canvas for
Svelte, and the undo history, the editor’s signals and the indexes that order the cards are
that library’s too. The indexes come from <a href="https://www.npmjs.com/package/fractional-indexing" rel="nofollow">fractional-indexing</a>. The board’s look, and
the way it behaves under a pointer and the keys, are drawn after
Fizzy by 37signals. svelte-board is an independent project and is not
affiliated with 37signals.</p> <h2>Licence</h2> <p><a href="https://github.com/klementine-net/svelte-board/blob/main/LICENSE" rel="nofollow">MIT</a>. Use it, change it, ship
it; keep the copyright notice.</p>`,1);function s(t){var s=o(),c=e(r(s),4);a(c,{}),i(20),n(t,s)}export{s as default};