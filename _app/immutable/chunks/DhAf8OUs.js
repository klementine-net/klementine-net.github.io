var e=`<p>What svelte-sheet can do, feature by feature, measured against Google Sheets, the reference
for how a spreadsheet and its formulas behave. This is the one list of what is built and what
is not; it changes with the code.</p>
<p>The library is the engine and the grid. The controls this list names (the toolbar, the formula
bar, the File menu) are the spreadsheet example&#39;s (<code>examples/spreadsheet/src/lib/ui</code>): an app
copies them or builds its own.</p>
<p><strong>Yes</strong>: built. <strong>Partly</strong>: the core of it works, the rest of the line says what is missing.
<strong>No</strong>: not built. Yes does not mean proven in daily use: the last section says how each part
was checked.</p>
<h2>The sheet</h2>
<div class="table-scroll"><table>
<thead>
<tr>
<th>Feature</th>
<th>Sheet</th>
<th>What is there, what is missing</th>
</tr>
</thead>
<tbody><tr>
<td>Cells by address</td>
<td>Yes</td>
<td><code>B3</code>, <code>$B$3</code>, <code>A1:C3</code>. A cell keeps what was typed; only cells that hold something are stored.</td>
</tr>
<tr>
<td>Size of a sheet</td>
<td>Partly</td>
<td>1,000 rows by 52 columns (A to AZ), fixed. Sheets holds 10 million cells.</td>
</tr>
<tr>
<td>Length of a cell</td>
<td>Partly</td>
<td>5,000 characters. Sheets holds 50,000.</td>
</tr>
<tr>
<td>Numbers, text, booleans</td>
<td>Yes</td>
<td><code>12</code>, <code>-1.5</code>, <code>.5</code>, <code>1e3</code>, <code>12%</code>, <code>TRUE</code>; a leading apostrophe keeps text as text (<code>&#39;0123</code>).</td>
</tr>
<tr>
<td>Dates and times</td>
<td>No</td>
<td>A date is text. No date arithmetic, no date formats.</td>
</tr>
<tr>
<td>Several sheets (tabs)</td>
<td>No</td>
<td>One grid per sheet; no <code>Sheet2!A1</code>.</td>
</tr>
<tr>
<td>Named ranges</td>
<td>No</td>
<td></td>
</tr>
<tr>
<td>Merged cells</td>
<td>No</td>
<td></td>
</tr>
<tr>
<td>Notes, links, pictures</td>
<td>No</td>
<td>A cell holds a value and a style.</td>
</tr>
<tr>
<td>Checkboxes, dropdowns</td>
<td>No</td>
<td>No data validation.</td>
</tr>
<tr>
<td>Insert and delete</td>
<td>No</td>
<td>Rows and columns cannot be inserted, deleted or moved; references are never rewritten for that.</td>
</tr>
<tr>
<td>Sort and filter</td>
<td>No</td>
<td></td>
</tr>
<tr>
<td>Find and replace</td>
<td>No</td>
<td></td>
</tr>
<tr>
<td>Charts, pivot tables</td>
<td>No</td>
<td></td>
</tr>
</tbody></table></div>
<h2>Formulas</h2>
<div class="table-scroll"><table>
<thead>
<tr>
<th>Feature</th>
<th>Sheet</th>
<th>What is there, what is missing</th>
</tr>
</thead>
<tbody><tr>
<td>Operators</td>
<td>Yes</td>
<td><code>+ - * / ^ &amp;</code>, the six comparisons, a sign in front, <code>%</code> behind. Sheets&#39; order: <code>2^3^2</code> is 64, <code>-2^2</code> is 4.</td>
</tr>
<tr>
<td>Coercions</td>
<td>Yes</td>
<td>A blank is 0, <code>&quot;&quot;</code> or FALSE by its neighbour; text that reads as a number counts in arithmetic.</td>
</tr>
<tr>
<td>References and ranges</td>
<td>Partly</td>
<td>Cells and ranges, with <code>$</code> anchors. Missing: whole columns and rows (<code>A:A</code>, <code>1:1</code>), other sheets.</td>
</tr>
<tr>
<td>Functions</td>
<td>Partly</td>
<td>33, listed below. Sheets has more than 400.</td>
</tr>
<tr>
<td>Lookup functions</td>
<td>No</td>
<td>No VLOOKUP, XLOOKUP, INDEX, MATCH.</td>
</tr>
<tr>
<td>Date and time functions</td>
<td>No</td>
<td></td>
</tr>
<tr>
<td>Array formulas</td>
<td>No</td>
<td>A formula gives one value. A range where one value is expected is <code>#VALUE!</code>; nothing spills. No <code>{1,2}</code>.</td>
</tr>
<tr>
<td>Errors</td>
<td>Yes</td>
<td><code>#DIV/0!</code>, <code>#VALUE!</code>, <code>#REF!</code>, <code>#NAME?</code>, <code>#NUM!</code>, <code>#N/A</code>, <code>#ERROR!</code> for a formula that does not parse.</td>
</tr>
<tr>
<td>Circular references</td>
<td>Yes</td>
<td>Every cell of the circle shows <code>#CYCLE!</code> (Sheets: <code>#REF!</code>), whichever cell is asked first.</td>
</tr>
<tr>
<td>Precision</td>
<td>Yes</td>
<td>Full double precision inside; 15 significant digits where a number is shown or compared. <code>=0.1+0.2=0.3</code> is TRUE.</td>
</tr>
<tr>
<td>Long chains</td>
<td>Yes</td>
<td>A running total down all 1,000 rows works out; a chain of cells is not a deep call stack.</td>
</tr>
<tr>
<td>Recalculation</td>
<td>Partly</td>
<td>The whole sheet is worked out again after a change, each cell on first asking. No dependency graph.</td>
</tr>
<tr>
<td>Copying a formula</td>
<td>Yes</td>
<td>Relative references move, anchored ones stay; one that leaves the sheet becomes <code>#REF!</code>.</td>
</tr>
<tr>
<td>Language of formulas</td>
<td>Partly</td>
<td>English function names and a decimal point for everyone; arguments split by <code>,</code> or <code>;</code>. No localized names.</td>
</tr>
<tr>
<td>Formula help</td>
<td>No</td>
<td>No suggestions while typing, no argument hints, no coloured references, no picking cells with the pointer.</td>
</tr>
</tbody></table></div>
<p>The functions: <code>ABS</code> <code>AND</code> <code>AVERAGE</code> <code>AVERAGEIF</code> <code>CONCAT</code> <code>CONCATENATE</code> <code>COUNT</code> <code>COUNTA</code>
<code>COUNTIF</code> <code>IF</code> <code>IFERROR</code> <code>INT</code> <code>LEFT</code> <code>LEN</code> <code>LOWER</code> <code>MAX</code> <code>MEDIAN</code> <code>MID</code> <code>MIN</code> <code>MOD</code> <code>NOT</code> <code>OR</code>
<code>POWER</code> <code>PRODUCT</code> <code>RIGHT</code> <code>ROUND</code> <code>ROUNDDOWN</code> <code>ROUNDUP</code> <code>SQRT</code> <code>SUM</code> <code>SUMIF</code> <code>TRIM</code> <code>UPPER</code>.</p>
<p>Where a formula behaves differently from Sheets, beyond what is missing above:</p>
<ul>
<li>Text is compared letter by letter without regard to case, not in a language&#39;s alphabet.</li>
<li>The criteria of <code>SUMIF</code>, <code>COUNTIF</code> and <code>AVERAGEIF</code> know no wildcards (<code>*</code>, <code>?</code>).</li>
<li><code>CONCAT</code> takes any number of arguments, ranges too (in Sheets: two values).</li>
<li>An argument cannot be left out between two separators (<code>=IF(A1,,1)</code> does not parse).</li>
<li>Of the errors, only <code>#REF!</code> can be written into a formula (<code>=#N/A</code> does not parse).</li>
<li>Brackets and calls nest 64 deep at most.</li>
<li><code>IF</code> does not hand a range on.</li>
</ul>
<h2>How cells are shown</h2>
<div class="table-scroll"><table>
<thead>
<tr>
<th>Feature</th>
<th>Sheet</th>
<th>What is there, what is missing</th>
</tr>
</thead>
<tbody><tr>
<td>Bold, italic</td>
<td>Yes</td>
<td></td>
</tr>
<tr>
<td>Underline, strikethrough</td>
<td>No</td>
<td></td>
</tr>
<tr>
<td>Typeface, size, colour</td>
<td>No</td>
<td>One typeface (the page&#39;s), one size, one ink. No fill colour, no borders.</td>
</tr>
<tr>
<td>Alignment</td>
<td>Partly</td>
<td>Left, centre, right; by content when not set (numbers right, text left). No vertical alignment.</td>
</tr>
<tr>
<td>Text that does not fit</td>
<td>Partly</td>
<td>Text runs on over empty cells to its right; numbers are cut at the cell&#39;s edge. No wrapping.</td>
</tr>
<tr>
<td>Number formats</td>
<td>Partly</td>
<td>Automatic, number, percent, euro, US dollar, with 0 to 10 decimal places. No custom formats.</td>
</tr>
<tr>
<td>Numbers by language</td>
<td>Yes</td>
<td>Shown with the reader&#39;s separators; a number typed with a decimal comma is one where that is usual.</td>
</tr>
<tr>
<td>Conditional formatting</td>
<td>No</td>
<td></td>
</tr>
<tr>
<td>Column width</td>
<td>Yes</td>
<td>48 to 640 px, by dragging the edge of a column&#39;s letter or from code. No fit to content.</td>
</tr>
<tr>
<td>Row height</td>
<td>No</td>
<td>Every row is 30 px high; that is what lets the grid draw only the rows in view.</td>
</tr>
<tr>
<td>Freezing, hiding, grouping</td>
<td>No</td>
<td>The column letters and row numbers stay in view; no frozen rows or columns of cells.</td>
</tr>
<tr>
<td>Light and dark</td>
<td>Yes</td>
<td><code>scheme</code> on the grid: light, dark, or the system&#39;s.</td>
</tr>
</tbody></table></div>
<h2>The grid</h2>
<div class="table-scroll"><table>
<thead>
<tr>
<th>Feature</th>
<th>Sheet</th>
<th>What is there, what is missing</th>
</tr>
</thead>
<tbody><tr>
<td>Drawing only what shows</td>
<td>Partly</td>
<td>Only the rows in view, and of those only cells with something in them. All columns are drawn (there are 52 at most).</td>
</tr>
<tr>
<td>Selecting</td>
<td>Partly</td>
<td>A cell or one range: pointer, drag, Shift click, arrows, Shift arrows. Missing: whole rows and columns, several ranges.</td>
</tr>
<tr>
<td>Moving by key</td>
<td>Partly</td>
<td>Arrows, Tab, Page Up and Down, Home, Ctrl Home, Ctrl A (the used part). Missing: End, Ctrl with an arrow.</td>
</tr>
<tr>
<td>Typing into a cell</td>
<td>Yes</td>
<td>Typing opens the cell; Enter or F2 opens it with what is in it; Enter, Tab, Escape close it. Double click too.</td>
</tr>
<tr>
<td>Input methods</td>
<td>Partly</td>
<td>One entry field holds the focus the whole time, so composed and dictated text arrives like typed text. Not tried.</td>
</tr>
<tr>
<td>Formula bar</td>
<td>Yes</td>
<td>In the example: the selection&#39;s name and what is typed in the cell.</td>
</tr>
<tr>
<td>Undo, redo</td>
<td>Yes</td>
<td>Only your own changes; one action is one step.</td>
</tr>
<tr>
<td>Copy, cut, paste</td>
<td>Partly</td>
<td>As text through the system clipboard (what the cells show, tab separated). Inside one sheet, formulas and styles come along. Missing: formats to and from other programs, paste special.</td>
</tr>
<tr>
<td>Fill handle</td>
<td>No</td>
<td>No dragging a cell&#39;s corner to fill.</td>
</tr>
<tr>
<td>Right-click menu</td>
<td>No</td>
<td></td>
</tr>
<tr>
<td>Touch</td>
<td>Partly</td>
<td>The grid scrolls, a tap selects and two taps open a cell, in Chrome&#39;s emulation of a touch screen. Not tried on a phone.</td>
</tr>
<tr>
<td>Screen readers</td>
<td>Partly</td>
<td>A grid with row and column counts; the entry field says the selected cell and what it shows. Not audited.</td>
</tr>
<tr>
<td>Words in other languages</td>
<td>Yes</td>
<td>What the grid says is passed as <code>labels</code>; English by default.</td>
</tr>
</tbody></table></div>
<h2>Files</h2>
<div class="table-scroll"><table>
<thead>
<tr>
<th>Feature</th>
<th>Sheet</th>
<th>What is there, what is missing</th>
</tr>
</thead>
<tbody><tr>
<td>A sheet file</td>
<td>Yes</td>
<td>Plain JSON by address, with formulas, styles and column widths; a file read back gives the same sheet.</td>
</tr>
<tr>
<td>CSV out</td>
<td>Yes</td>
<td>The values as worked out. Text another program would run as a formula gets a leading apostrophe.</td>
</tr>
<tr>
<td>CSV and TSV in</td>
<td>Yes</td>
<td>Comma, semicolon or tab, found from the file; quotes; a semicolon file&#39;s decimal commas are read as numbers.</td>
</tr>
<tr>
<td>Excel files</td>
<td>No</td>
<td>No <code>.xlsx</code>, no <code>.ods</code>.</td>
</tr>
<tr>
<td>Print, PDF</td>
<td>No</td>
<td></td>
</tr>
</tbody></table></div>
<h2>More than one person, and agents</h2>
<div class="table-scroll"><table>
<thead>
<tr>
<th>Feature</th>
<th>Sheet</th>
<th>What is there, what is missing</th>
</tr>
</thead>
<tbody><tr>
<td>Changes cell by cell</td>
<td>Yes</td>
<td>Every change is a diff of records with its source (<code>user</code>, <code>remote</code>); two writers of different cells both keep their work.</td>
</tr>
<tr>
<td>A sync</td>
<td>No</td>
<td>The library sends nothing anywhere. An app listens to the store and puts in what arrives; the README shows how.</td>
</tr>
<tr>
<td>Conflicts</td>
<td>No</td>
<td>That is the sync&#39;s to decide. With records per cell, the usual rule is last write wins per cell.</td>
</tr>
<tr>
<td>The others&#39; cells</td>
<td>Yes</td>
<td>The grid draws each peer&#39;s range, cell and name flag in their colour. Where they are is the app&#39;s to know.</td>
</tr>
<tr>
<td>Comments, history</td>
<td>No</td>
<td></td>
</tr>
<tr>
<td>Edits from code</td>
<td>Yes</td>
<td><code>applySheetOps</code>: clear, write, format and widths by address, from unchecked JSON, refused with a code when wrong.</td>
</tr>
<tr>
<td>Reading from code</td>
<td>Yes</td>
<td><code>readSheet</code> gives what is typed and what it shows; <code>sheetErrors</code> lists the cells that show an error.</td>
</tr>
<tr>
<td>Working it from code</td>
<td>Yes</td>
<td><code>Editor</code> is part of the engine: selecting, typing, every key, copy and paste and undo run in a script or a test, no grid.</td>
</tr>
</tbody></table></div>
<h2>How it was checked</h2>
<p>In Node (<code>pnpm test</code>), 132 tests:</p>
<ul>
<li><strong>The formula engine</strong>: 59 tests, written against what Google Sheets does: operators and
their order, coercions, every function, errors, circles, a thousand-row chain, copying.</li>
<li><strong>The sheet, files, CSV, number formats, edits from code</strong>: 39 tests, among them two sheets
kept in step through the store&#39;s diffs, and undo that takes back only one&#39;s own changes.</li>
<li><strong>The editor</strong>: 26 tests drive it as the grid and a toolbar do, on the source with no Svelte
and no browser: typing and keeping an entry, the selection, every key, the reader&#39;s
language, formats, copy, cut and paste, undo steps, a document loaded whole, and that a
reader of the sheet follows one signal however many cells it looked at.</li>
<li><strong>The package as it ships</strong>: 5 tests read the built package the way an app does: the list of
what the engine exports, a sheet and an editor worked from <code>dist</code> without Svelte, and that
the engine imports nothing from outside but the store.</li>
<li><strong>The grid&#39;s markup</strong>: 3 tests render <code>Grid</code> to HTML on the server and read it.</li>
</ul>
<p>In a browser (<code>pnpm test:browser</code>), 18 tests work the built example in Chrome, with a pointer
and keys, and save pictures of what they saw to <code>pictures/</code>. A change redrawn is checked here
too: the editor&#39;s values are signals, and only a browser shows that the grid follows them:</p>
<ul>
<li><strong>The page</strong>: the grid fills the page under the tools and never makes the page scroll; a
cell, the ring and the open cell&#39;s field have the measures the grid counts with; light and
dark, by the system&#39;s setting.</li>
<li><strong>An app&#39;s colours</strong>: a rule of an app&#39;s that stands before the library&#39;s stylesheet still
wins over the defaults, the selection follows the app&#39;s ink, and what the app did not set
keeps its default.</li>
<li><strong>Only what shows</strong>: about a screenful of rows is in the page, at the top of a sheet and 400
and 900 rows down; the letters and numbers stay in view while the cells scroll.</li>
<li><strong>Selecting</strong>: a click, a drag, a Shift click; arrows, Shift with arrows, Tab, Home, Ctrl
Home, Page Down, Ctrl A, Escape; the sheet scrolls to the selected cell and grows with it.</li>
<li><strong>Typing</strong>: typing opens the cell, Enter, Tab and Escape close it, Enter, F2 and a double
click open it with what is in it; a formula works out and what depends on it follows;
Delete, undo and redo; a number with a decimal comma in German.</li>
<li><strong>The clipboard</strong>: Ctrl C, X and V through the browser&#39;s clipboard: what the cells show
goes out, cells pasted in the sheet bring formulas and formats, text from elsewhere is typed
in; in an open cell they are the field&#39;s own.</li>
<li><strong>A column&#39;s width</strong>: dragged by the edge of its letter, shown while dragged, kept on
release, held at the least width, undone.</li>
<li><strong>The example&#39;s controls</strong>: the toolbar formats the selection and leaves the keys with the
grid, its menu hands them back, a tool names itself when pointed at; the formula bar writes
into the cell; the File menu opens a CSV as the sheet, refuses a file that is none, and
downloads the sheet and a CSV; the sheet is kept in the browser over a reload.</li>
<li><strong>Other people</strong>: their cell, range and flag in their colour, out of the pointer&#39;s way.</li>
<li><strong>A phone&#39;s width</strong> (Chrome&#39;s emulation of a touch screen): the page fits, the tools scroll
sideways and are larger, a tap selects, two taps open a cell.</li>
<li><strong>A grid with almost no room</strong>: a cell wider or taller than the grid is shown from its
start, and the sheet is not scrolled when it appears.</li>
<li><strong>A full sheet</strong>: with 12,000 cells (1,000 rows by 12 columns, a twelfth of them formulas,
and one cell that adds up all of them) a change and a jump to the last row are each drawn
within a frame or two, and about a screenful of rows is in the page.</li>
</ul>
<p>The documentation site has 9 tests of its own in the same run, on the built pages: every page
opens with its title, and at a phone&#39;s width none is wider than the screen; the sheet on the
home page does not take the keys when the page opens,
and works when pressed (a number typed, the totals following, undo from the toolbar); light,
dark and a phone&#39;s width with the pages behind Menu; every example on the scripting page runs
the code it shows; the formulas page works its examples out and lists the engine&#39;s own
functions; the reference has the editor, the sheet and the grid from the source; the demo
opens beside the site; an address with no page says so. Three more tests read the built pages
as files, with no browser: every page says where to change it, and every link into the
repository names a file that is there.</p>
<p><strong>Types and build</strong>: the package, the example and the site type-check (<code>pnpm check</code>), the
package is built by svelte-package and passes publint, and the example and the site build with
Vite.</p>
<p>Not checked:</p>
<ul>
<li>Any browser but Chrome on Linux. No Firefox, no Safari.</li>
<li>A real phone or tablet: the on-screen keyboard, a finger&#39;s drag, pinch zoom.</li>
<li>Input methods and dictation (the entry field is built for them; nobody composed text in it).</li>
<li>A screen reader, and an accessibility audit.</li>
<li>The clipboard to and from another program (the tests copy and paste within one page).</li>
<li>Daily use: nobody has worked in a sheet with this for a day.</li>
</ul>
`;export{e as default};