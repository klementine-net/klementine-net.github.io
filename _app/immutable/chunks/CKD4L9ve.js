import{B as e,R as t,kt as n}from"./BScSIbir.js";import"./N9OKGIar.js";var r=e(`<h2>Two layers</h2> <div class="table-scroll"><table><thead><tr><th>Layer</th><th>Import</th><th>What</th></tr></thead><tbody><tr><td>Core (<code>src/lib/core</code>)</td><td><code>@klementine/svelte-sheet/core</code></td><td>the sheet as records, the formulas, the files, edits from code, the editor</td></tr><tr><td>Svelte (<code>src/lib/svelte</code>)</td><td><code>@klementine/svelte-sheet</code></td><td>the grid, and the bridge that makes the editor’s values reactive</td></tr></tbody></table></div> <p>The core never imports Svelte. It is plain TypeScript that Node runs as it is, so the tests
type into cells and press keys without a browser, and a server can open a sheet to read or
change it.</p> <p>The main import is the Svelte layer with the whole core in it, so an app takes everything from <code>@klementine/svelte-sheet</code>.</p> <p>The Svelte layer is small on purpose. The grid draws what the editor holds and tells it what
happened: a press, a key, text that arrived. What each of them means is decided in the core,
which is why it can be tested there and done from a script.</p> <h2>Six ideas</h2> <h3>1. Every cell is a record in one store</h3> <p>A cell is plain data: its <code>id</code> (<code>cell:B3</code>), what was typed into it (<code>input</code>), how it is
shown (<code>style</code>), and, where it has one, its <a href="../kinds/">kind</a> (<code>kind</code>, with the kind’s settings
in <code>props</code>). Only cells that hold something exist. A column that is not the usual width is
a record too (<code>col:A</code>). Every write lands in a diff, records <code>added</code>, <code>updated</code> (before and
after) and <code>removed</code>, and is announced with where it came from: this user, or <code>remote</code>.</p> <h3>2. A row is who it is, wherever it stands</h3> <p>On a sheet where nothing was ever put in, a row’s name is its number and a column’s its
letters: the record <code>cell:B3</code> is at B3. A row that is put in gets a name of its own and one
record that says where it stands (<code>row:~kfjqhzmt</code>); a cell in it is named by it, and a formula
keeps its references by those names too. So putting a row in at the top of a large sheet writes
one record: no cell below is named anew, no formula is rewritten, and what someone else types
further down meanwhile is still in its cell. A row that is taken out says so in its record;
what named its cells reads <code>#REF!</code>.</p> <p>The sheet and the editor are read and written by place all the same (a row and a column,
counted from zero), and a formula reads by place: <code>=SUM(B3:B9)</code>. Where an app holds on to a cell
while the sheet changes, it keeps the cell’s id: <code>editor.cellId(row, col)</code>, and <code>editor.where(id)</code> for where that cell stands now. A range has an id too
(<code>editor.rangeId(range)</code>, <code>editor.whereRange(id)</code>), and follows its cells as a formula’s range
does.</p> <h3>3. Undo is a listener on that stream</h3> <p>The history folds this user’s diffs into steps. The editor marks the history before and after
everything a person does, so one action is one step, however many cells it changed. Changes
from elsewhere are never recorded: undo takes back only what you did.</p> <h3>4. A cell keeps what was typed; its value is worked out</h3> <p><code>=B2*1.1</code> stays <code>=B2*1.1</code>. What the cell shows is worked out from what is typed in the sheet
now: each cell once, on first asking, and again after a change. A formula that needs a cell
which needs it back shows an error; nothing loops. Numbers are kept one way (a decimal point,
no separators) and shown and typed the reader’s way.</p> <h3>5. The editor is one person’s work on a sheet</h3> <p>The <code>Editor</code> holds the sheet, the selection and the entry being typed, and has a method for
everything a person does on a grid: selecting, typing, the keys, formats, rows and columns put
in and taken out, copy and paste, undo.
The grid calls those methods; a test or a script calls the same ones.</p> <h3>6. The grid draws, and reports</h3> <p><code>Grid</code> draws only the rows and columns in view, and of those only the cells with something in them: the
lines are a background, so an empty sheet costs nothing. It turns the pointer and the keys
into calls on the editor, and keeps only what needs a screen: pixels, scrolling, the caret.</p> <h2>Reactivity</h2> <p>What changes on the editor is held in small signals: <code>anchor</code>, <code>focus</code>, <code>whole</code>, <code>editing</code>, <code>peers</code>, <code>pins</code>.
A signal has <code>.get()</code>, <code>.peek()</code>, <code>.set()</code> and <code>.listen()</code>. The Svelte layer hooks their reads
into Svelte, so <code>editor.anchor.get()</code> in a template is reactive, with no stores and no
wrappers. What the editor reads from the sheet (<code>editor.shown(row, col)</code>, <code>editor.empty</code>)
follows one signal, the sheet’s version: a reader is told once per change, however many cells
it looked at.</p> <p>The signals are the store’s own, from svelte-draw. Another renderer hooks into them the same
way, with <code>setTracker</code>.</p> <h2>Where things are</h2> <div class="table-scroll"><table><thead><tr><th>File</th><th>What</th></tr></thead><tbody><tr><td><code>core/address.ts</code></td><td>where a cell is and what it is called</td></tr><tr><td><code>core/formula.ts</code></td><td>the formula language: parser, functions, the calculation</td></tr><tr><td><code>core/store.ts</code></td><td>the record store, the undo history and the signals, from svelte-draw</td></tr><tr><td><code>core/axis.ts</code></td><td>where a row or a column stands, whatever was put in or taken out</td></tr><tr><td><code>core/reading.ts</code></td><td>the cells by row, kept change by change; a formula as it reads</td></tr><tr><td><code>core/model.ts</code></td><td>the records, their checks, and <code>Sheet</code></td></tr><tr><td><code>core/editor.ts</code></td><td><code>Editor</code>: selection, entry, keys, clipboard, undo steps</td></tr><tr><td><code>core/display.ts</code></td><td>number formats, and typing a number the reader’s way</td></tr><tr><td><code>core/file.ts</code></td><td>the sheet file, CSV and delimited text</td></tr><tr><td><code>core/ops.ts</code></td><td>edits and reads from outside the screen</td></tr><tr><td><code>svelte/reactive.ts</code></td><td>the bridge from the signals to Svelte</td></tr><tr><td><code>svelte/grid.svelte</code></td><td><code>Grid</code></td></tr><tr><td><code>sheet.css</code></td><td>the grid’s styles</td></tr></tbody></table></div>`,1);function i(e){var i=r();n(46),t(e,i)}export{i as default};