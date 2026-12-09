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
<td>100,000 rows by 702 columns (A to ZZ), fixed. Sheets holds 20 million cells.</td>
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
<td>A cell holds a value, a style and a kind.</td>
</tr>
<tr>
<td>Checkboxes</td>
<td>Partly</td>
<td>A cell of the kind <code>checkbox</code> is TRUE or FALSE; a press on the box or Space ticks it. A box nobody ticked yet is blank. Missing: values of your own for ticked and unticked.</td>
</tr>
<tr>
<td>Dropdowns</td>
<td>Partly</td>
<td>A cell of the kind <code>dropdown</code> takes one of up to 500 options, picked from a list at the cell. What is typed instead is kept and marked, where Sheets refuses it unless it is set to warn. The options are the cell&#39;s own settings, not read from a range, and a cell holds one of them.</td>
</tr>
<tr>
<td>Small graphs in a cell</td>
<td>Partly</td>
<td>A cell of the kind <code>sparkline</code> draws the numbers of a range as a line with a wash under it, coloured by its trend when asked to. Its range is shown and typed in the formula bar as <code>=SPARKLINE(B2:B5)</code>, and that typed into a plain cell makes a graph; it is not read inside a formula. In Sheets this is a function, <code>SPARKLINE</code>, with bars, columns and options; here it is a kind, and a line.</td>
</tr>
<tr>
<td>Kinds of your own</td>
<td>Yes</td>
<td>An app writes its own kinds of cells on the seam the three above use: a class in the engine, a view on the screen, a plugin.</td>
</tr>
<tr>
<td>Data validation</td>
<td>Partly</td>
<td>A kind says which values its cell holds, and a cell that holds another is marked. A kind is set cell by cell: no rule over a range, no rule by a formula.</td>
</tr>
<tr>
<td>Insert, delete, move</td>
<td>Partly</td>
<td>Rows and columns are put in, taken out and moved, and every formula, range and small graph keeps pointing at its cells. A row is who it is wherever it stands: putting one in writes one record, names no cell anew and rewrites no formula. A formula that named a cell of a row taken out reads <code>#REF!</code>, a range reaches what is left, undo brings it all back. From code; by keys, with whole rows or whole columns selected (Ctrl Alt = puts as many in before them, Ctrl Alt − takes them out); and in the example from the toolbar&#39;s menu and from a right-click menu, at the selection. Missing: moving from the screen (dragging a row&#39;s number or a column&#39;s letter). A row or column that was taken out leaves one small record in the store for good; a sheet file has none of them.</td>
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
<td>A running total down all 100,000 rows works out; a chain of cells is not a deep call stack.</td>
</tr>
<tr>
<td>Recalculation</td>
<td>Partly</td>
<td>After a change every value is worked out again, each cell on first asking: the cells in view and what they read. A range is read only where the sheet is used. No dependency graph.</td>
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
<li><code>=SPARKLINE(B2:B5)</code> typed into a cell makes a small graph there (a kind of cell), but it is
no function: inside a formula, or with options, it is <code>#NAME?</code>, and a pasted or opened one
is text.</li>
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
<td>Text runs on over the cells to its right that show nothing and ends where the next cell that shows something begins; numbers are cut at the cell&#39;s edge. No wrapping.</td>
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
<td>Partly</td>
<td>A kind can colour its cells by a condition: it names how a cell stands (its tone), and the stylesheet colours by that. The sparkline does, by its trend. No rules a person sets on a range, and none for plain cells.</td>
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
<td>Light, dark, contrast</td>
<td>Yes</td>
<td><code>scheme</code> on the grid: light, dark, or the system&#39;s. In a contrast theme (the system&#39;s forced colours) the grid is drawn in the person&#39;s own colours: a tick, a marked option, the selection and the lines between the cells all show, and what a shade says elsewhere a frame says there.</td>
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
<td>Yes</td>
<td>Only the rows and the columns in view, and of those only cells with something in them.</td>
</tr>
<tr>
<td>Selecting</td>
<td>Partly</td>
<td>A cell or one range: pointer, drag, Shift click, arrows, Shift arrows. Whole rows and whole columns: a press on a row&#39;s number or a column&#39;s letter (Shift click and a drag stretch them), Shift Space and Ctrl Space, Shift with an arrow. A style or a kind set on them reaches as far as the sheet is used, and a cell typed beyond that later does not have it. Missing: several ranges, a style of a row or column itself, the corner that selects everything.</td>
</tr>
<tr>
<td>Moving by key</td>
<td>Partly</td>
<td>Arrows, Tab, Page Up and Down, Home, Ctrl Home, Ctrl A or Ctrl Shift Space (the used part). Missing: End, Ctrl with an arrow.</td>
</tr>
<tr>
<td>Typing into a cell</td>
<td>Yes</td>
<td>Typing opens the cell; Enter or F2 opens it with what is in it; Enter, Tab, Escape close it. Double click too.</td>
</tr>
<tr>
<td>Working a cell&#39;s kind</td>
<td>Yes</td>
<td>A button in a kind&#39;s view takes a press itself, and the keys stay with the grid. Enter opens a dropdown&#39;s list at its cell (above it where there is no room below); arrows, Enter, Escape work it. Delete empties, and on empty cells takes the kind off.</td>
</tr>
<tr>
<td>Input methods</td>
<td>Partly</td>
<td>One entry field holds the focus the whole time, so composed and dictated text arrives like typed text. Not tried.</td>
</tr>
<tr>
<td>Formula bar</td>
<td>Yes</td>
<td>In the example: the selection&#39;s name and what is typed in the cell; for a small graph, <code>=SPARKLINE(B2:B5)</code>, which is typed there.</td>
</tr>
<tr>
<td>Undo, redo</td>
<td>Yes</td>
<td>Only your own changes; one action is one step.</td>
</tr>
<tr>
<td>Copy, cut, paste</td>
<td>Partly</td>
<td>As text through the system clipboard (what the cells show, tab separated). Inside one sheet, formulas, styles and kinds come along. Missing: formats to and from other programs, paste special.</td>
</tr>
<tr>
<td>Fill handle</td>
<td>No</td>
<td>No dragging a cell&#39;s corner to fill.</td>
</tr>
<tr>
<td>Right-click menu</td>
<td>Partly</td>
<td>The grid takes what an app puts around it (<code>around</code>, a menu&#39;s trigger) and selects what a right-click landed on first: the cell, or the whole row or column on a number or a letter, unless it is selected already. The example&#39;s menu puts rows and columns in and takes them out, each row of it with an icon; it opens from the keys too (Shift F10, the menu key; checked in Chrome alone) and by a long press. In a cell that is open for typing the browser&#39;s own menu stays. Missing: cut, copy and paste in it.</td>
</tr>
<tr>
<td>Touch</td>
<td>Partly</td>
<td>The grid scrolls, a tap selects and two taps open a cell (the grid counts them itself); a tap ticks a box and opens and picks from a list; a tap on a row&#39;s number selects the row. In Chrome&#39;s and Firefox&#39;s emulation of a touch screen. A long press opens the example&#39;s menu, in Chrome&#39;s emulation alone. Not tried on a phone.</td>
</tr>
<tr>
<td>Screen readers</td>
<td>Partly</td>
<td>A grid with row and column counts; the entry field says the selected cell and what it shows. While a list is open the field names the list and the option the arrows are on, though the focus stays in the field. A list opened on a cell that holds none of its options has no marked option to name, and the list has no name of its own. Not audited, and nobody listened to it.</td>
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
<td>Plain JSON by address, with formulas, styles, kinds and column widths; a file read back gives the same sheet.</td>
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
<td>Every change is a diff of records with its source (<code>user</code>, <code>remote</code>); two writers of different cells both keep their work. A row put in is one record: two who put a row in at once both keep theirs, and what one types further down meanwhile is still in its cell.</td>
</tr>
<tr>
<td>A sync</td>
<td>No</td>
<td>The library sends nothing anywhere. An app listens to the store and puts in what arrives; the README shows how.</td>
</tr>
<tr>
<td>Conflicts</td>
<td>No</td>
<td>That is the sync&#39;s to decide. With records per cell, the usual rule is last write wins per cell. A row one person takes out while another types into it is out for both; what was typed stays in the store, in no cell.</td>
</tr>
<tr>
<td>The others&#39; cells</td>
<td>Yes</td>
<td>The grid draws each peer&#39;s range, cell and name flag in their colour. Where they are is the app&#39;s to know.</td>
</tr>
<tr>
<td>Pins on cells</td>
<td>Yes</td>
<td>What an app pinned to a cell or a range (<code>editor.pins</code>) shows as a flag at its corner and a frame around a range; a press tells the app. Nothing moves a pin: an app that keeps the cells by their id (<code>rangeId</code>) and asks where they stand (<code>whereRange</code>) has it stay on them, as a formula&#39;s range does. A pin on whole rows has its flag at the sheet&#39;s far end.</td>
</tr>
<tr>
<td>Comments, history</td>
<td>No</td>
<td></td>
</tr>
<tr>
<td>Edits from code</td>
<td>Partly</td>
<td><code>applySheetOps</code>: rows and columns taken out and put in, then clear, write, format and widths by address, from unchecked JSON, refused with a code when wrong. It cannot move a row or set a cell&#39;s kind; <code>Sheet.moveRows</code>, <code>Sheet.setKind</code> and the editor&#39;s do.</td>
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
<p>In Node (<code>pnpm test</code>), 231 tests:</p>
<ul>
<li><strong>The formula engine</strong>: 63 tests, written against what Google Sheets does: operators and
their order, coercions, every function, errors, circles, a chain down all 100,000 rows,
copying. Every function over a range is worked out twice on sheets made by chance, reading
every cell it names and reading only the used part, and gives the same.</li>
<li><strong>The sheet, files, CSV, number formats, edits from code</strong>: 48 tests, among them two sheets
kept in step through the store&#39;s diffs, undo that takes back only one&#39;s own changes, and
that a file&#39;s rows become the same records, with the same refusals, as writing them to an
empty sheet, and that whoever follows a sheet&#39;s values hears of a cell typed outside the
part that was used. For kinds: a kind kept as data on the record, every way its name and
settings are refused (<code>kind_invalid</code>), the trip into a file and back, CSV unchanged by a
kind, a kind synced between an app that has it and one that has not, and a range&#39;s name
moved like a formula&#39;s references. A byte order mark in front of text from outside is left
out by the one reader that CSV, a paste and a sheet file go through.</li>
<li><strong>The editor</strong>: 60 tests drive it as the grid and a toolbar do, on the source with no Svelte
and no browser: typing and keeping an entry, the selection, every key, the reader&#39;s
language, formats, copy, cut and paste, undo steps, a document loaded whole, the cells of
the columns in view, pins found by cell and selected as a press does (on whole rows too,
which a pressed pin makes cells again), and that a reader of the sheet follows one signal
however many cells it looked at. Eight are whole rows and columns: selected by number, letter and key and
stretched; everything that makes them cells again (a press, an arrow, typing, a paste, a
list opened, a document loaded); what a right-click selects and what it leaves selected;
the keys that put them in and take them out, what a Mac makes of those keys, and
<code>sheet_full</code>; that whole rows count as one column where columns are put in; and that a
style, a kind, a copy, Delete and a cut on a whole column write three records on a sheet
of five cells, not a hundred thousand. Twenty-one of them are the kinds: a kind set and taken off as one step, the
three refusals (<code>kind_unknown</code>, <code>kind_invalid</code>, <code>value_invalid</code>), a value kept and marked,
Space on boxes, a list worked by keys and everything that closes it, a list holding every one of its own options however the option is written (<code>007</code>, <code>10%</code>, <code>=x</code>), Delete twice, kinds
through copy, cut and paste, a formula reading a cell of a kind, the values of a range, the sparkline&#39;s line, a kind&#39;s tone (a graph up or down by its trend, a tone of a kind&#39;s own), a graph&#39;s range as what its entry reads and takes, <code>=SPARKLINE(…)</code> typed into a plain cell and everything that is not one, a kind written in the test file, and a kind the editor does not know.
One is where words run on to: the editor says for each drawn cell the column its words end
at, the next cell in the row that shows something, and for which cells that is (plain
words written from the left, never a cell of a kind). A graph without a range has an
empty entry, so a range typed into its opened cell is its range, and a list says which of
its options is marked through the hook every kind has.</li>
<li><strong>What the editor reads</strong>: 4 tests. The editor keeps what it reads up to date change by
change. After each of 2,400 steps taken by chance (typing, emptying, cutting, pasting,
styles, widths, kinds set and taken off, values written through a kind, Space and Enter,
undo and redo, a script&#39;s block, someone else&#39;s change, someone else&#39;s kind (known, not
known, and with settings its kind refuses), a document loaded) it reads the same as an
editor handed the same records fresh, and the same as the store read record by record.
Typing into a sheet of 36,000 cells takes no snapshot of the store, and neither does
working cells through their kinds. The steps taken by chance include rows and columns put
in, taken out and moved, by the person at the editor and by someone else.</li>
<li><strong>Where a row stands</strong>: 5 tests of the list that knows it (<code>core/axis.ts</code>), with no sheet:
after rows put in, taken out and moved by chance it has every row where a plain list
spliced the same way has it; a row that is gone keeps the place it had; two rows put in at
one spot at one moment stand in the same order for both who put them in, and a third
goes between them.</li>
<li><strong>Rows and columns</strong>: 35 tests. On the sheet: a row put in moves what is below it and
writes one record; a row taken out takes its cells, a formula that named one reads
<code>#REF!</code>, a range reaches what is left; columns the same, a width going with its column;
rows and columns moved; <code>sheet_full</code>; a cell&#39;s id and where it stands; that nothing typed
is read as the name of a row; every record checked as what it is; a file and an agent&#39;s
edit by place. On a sheet of 90,000 cells, twenty rows and columns put in at the top are
40 records and no snapshot of the store. Two sheets that exchange their changes in either
order end up the same when one puts a row in while the other types below it, when both
put a row in at the same place, and when one takes a row out while the other types into
it. On the editor: rows put in at the selection, as many as it has, each one undo step;
the selection, an entry being typed and an open list staying with their cells when
someone else puts a row in, and whole rows staying whole rows; what was copied pasted as it stands now; a graph&#39;s range
following its cells; a graph and a file saved by the version before, read as they are (that
graph&#39;s range stays words until it is set again). A range held by its id (<code>rangeId</code>,
<code>whereRange</code>): it moves with its cells, takes in a row put in between its ends, reaches as
far as what is left when an end is taken out and stands nowhere once nothing is left; it
follows rows and columns that are moved as its two corners do; whole rows have an id too;
what is no range&#39;s id stands nowhere, on a fresh sheet and on a changed one alike; two
people who hold the same id have the same cells, whoever put a row in meanwhile; and
whoever asked the sheet or the editor is told when the cells move (the sheet tells nothing
when a value is typed). Last, two editors are taken through the same 1,500 steps by chance
(everything a person does, rows and columns put in, taken out and moved among it, whole
rows and columns selected by number and key, a right-click and what a menu does, a range
held by its id and a pin pressed), one on
a fresh sheet, one on a sheet whose rows and columns were put in, taken out and moved
while it was still empty: after every step both read the same by place (cells, what is
drawn, widths, the selection and whether it is whole rows or columns, where every held
range stands, the pins, the file, CSV, an agent&#39;s read).</li>
<li><strong>The package as it ships</strong>: 5 tests read the built package the way an app does: the list of
what the engine exports, a sheet and an editor worked from <code>dist</code> without Svelte, and that
the engine imports nothing from outside but the store.</li>
<li><strong>A kind from outside</strong>: 2 tests write a kind against the built package and its public names only: its class worked in Node (with an entry of its own), and its view drawn by the grid from the plugin the editor
was given.</li>
<li><strong>The grid&#39;s markup</strong>: 9 tests render <code>Grid</code> to HTML on the server and read it: the sheet,
the words, the others, the pins (a flag, a framed range, the one being looked at, a title
said on its cell), the library&#39;s own kinds with their views, a list open at its cell (named
on the entry field, with the option that is marked, and no longer once it is closed) and
a marked cell, a kind without a view and a kind nobody brought, whole rows and columns with
their numbers and letters marked, and a grid rendered by what an app put around it.</li>
</ul>
<p>In a browser (<code>pnpm test:browser</code>), 44 tests work the built example in Chrome, with a pointer
and keys, and save pictures of what they saw to <code>pictures/</code>. All but four pass in Firefox, where
they run only when asked for (<code>pnpm test:browsers</code>), and the four are not run there: the long
press, which is sent through Chrome&#39;s own protocol, the menu opened from the keys, because
the Firefox the test tool brings hands Shift F10 and the menu key to the page and makes no
menu event from them, the contrast theme, which is put on in Chrome, and the cells standing
still, which is tried with scrollbars that Chrome is asked to give room. A change redrawn is
checked here too: the editor&#39;s values are signals, and only a browser shows that the grid
follows them:</p>
<ul>
<li><strong>The page</strong>: the grid fills the page under the tools and never makes the page scroll; a
cell, the ring and the open cell&#39;s field have the measures the grid counts with; light and
dark, by the system&#39;s setting.</li>
<li><strong>An app&#39;s colours</strong>: a rule of an app&#39;s that stands before the library&#39;s stylesheet still
wins over the defaults, the selection follows the app&#39;s ink, and what the app did not set
keeps its default.</li>
<li><strong>The cells stand still</strong>: in a Chrome whose scrollbars take room, as on a desk with a
mouse, at 640, 1024 and 1280 px, and on a page the size of a phone with touch (390 px,
where a tool is larger): every tool, the formula bar&#39;s row and the top of the cells
are in the same place whichever cell is selected (plain, money, a share, a box, a list,
stars, a graph, a whole row) and while the line that says what was refused shows, which
lies over the foot of the cells; a list&#39;s options are typed inside the formula bar&#39;s row;
and two presses near the top of a list&#39;s cell, coming from a plain cell, open that cell.
On the controls before, the tools&#39; row grew with a list&#39;s options and with the longer
names, got a scrollbar at 1024 px, and the second press landed a cell higher: the same
test fails there in 32 places.</li>
<li><strong>A contrast theme</strong>: with the system&#39;s forced colours on (Chrome&#39;s own emulation of them,
light and dark), read off pictures of the page, point by point: a ticked box is filled and
its tick shows, a star that is given differs from one that is not, the lines between the
rows are there, the letter and the number of the selected cell are framed, a whole row&#39;s
number, a list&#39;s marked option, a tool that is switched on and the row of a menu the keys
are on stand out from their neighbours and are still letters, the mark of a cell whose
kind does not hold its value is a corner, a pin&#39;s flag is filled and its label read, a
list and a menu have a line around them, and an app&#39;s own palette changes none of it. The
same test on the stylesheets before this fails in fifteen places.</li>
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
downloads the sheet and a CSV; the sheet is kept in the browser over a reload, also one made at once after a change or after an undo, before the moment it is written down in has passed, and when the page is put in the background (said by a script: the test tool cannot hide a page); the links to
the documentation and to the code stand at the far end of the tools, each names itself, and
a press on one leaves the keys with the grid.</li>
<li><strong>Kinds of cells</strong>: a box, a list, the example&#39;s stars and a small graph drawn in their cells, in light and dark; the graph follows the cells it reads, and its colour follows its trend. A press on a box ticks it, two presses are two, a press beside it only selects, and with Shift a press on a box stretches the selection and ticks nothing; Space ticks the selection&#39;s boxes; the
keys stay with the grid. A list opens under its cell by its caret and by Enter, picks by
pointer and by keys, closes by Escape, by its caret, by a press elsewhere and when the keys
leave the grid; at the bottom of the view it opens above its cell, at the right edge it
stays inside, a long one scrolls in itself without moving the sheet. What a kind does not
hold shows as words with the mark. The toolbar names a cell&#39;s kind and sets one on a selection, and a dropdown&#39;s options are typed at the end of the formula bar&#39;s row; in its menu a kind&#39;s row has the icon of what it draws in a cell, a plain cell none, and the names stand in one line (the File menu&#39;s rows have no icons). A graph&#39;s range is shown in the formula bar as <code>=SPARKLINE(…)</code> and taken from it, from F2 and from typing over the cell (a graph with no range yet has an empty entry, and what is typed into it opened by F2 is its range), and <code>=SPARKLINE(B2:B5)</code> typed into a plain cell makes a graph; text that is no range shows, marked, until Delete brings the graph back; a dropdown made of cells that hold prices offers the numbers, and holds them. A kind is copied, cut and pasted with its cell, a cell that shows nothing too (but not when the clipboard holds a file instead);
Delete empties, then takes the kind off. A kind the page does not have shows as a plain
cell and stays in the file.</li>
<li><strong>A list, for a screen reader</strong>: while a list is open the entry field keeps the focus and
names the list as what it controls and the marked option as where the keys are; the names
are found on the page, follow the arrows, are gone when the list closes, and no option is
named while none is marked. In Chrome the same is read from the tree a screen reader gets:
the field is a text box that controls a list box, and its active one is the option
&quot;Arrived&quot;, then &quot;Sent&quot; after an arrow up.</li>
<li><strong>Rows and columns</strong>: the example&#39;s menu puts a row in above the selection and hands the
keys back: the rows below stand a row lower, every formula still names its own cells, the
total whose range the row went into holds it, the new row is selected and typed into at
once, and the small graph draws its cells where they stand now. The menu says how many
rows and columns the selection has; two rows taken out are one undo step; a column put in
leaves each width with its column, and is taken out again.</li>
<li><strong>Whole rows and columns</strong>: a press on a row&#39;s number selects the row across the sheet, with
its number marked (in dark too), a Shift click and a drag over the letters stretch, and the
grid is no taller and no wider for it; a press on a number does not send the grid sideways;
Shift Space, Ctrl Space and Shift with an arrow do the same from the keys and type no
space; bold on whole columns reaches the last row that is used and no further.</li>
<li><strong>The right-click menu</strong>: it opens where the pointer is, for the cell that was pressed; a
right-click elsewhere moves it and the selection; on a cell of the selection the selection
stays and the menu counts it; on a row&#39;s number it is the whole row and what is done to
rows, with the keys that do the same named, and on a column&#39;s letter the same for
columns; what it does is one undo step and the keys are the grid&#39;s again; Shift F10 opens
it at the selected cell, and the arrows and Enter work it, and the menu key opens it too
(both in Chrome alone); in a cell open for typing no menu of the example&#39;s opens. With
whole rows or columns selected, Ctrl Alt = puts as many in and Ctrl Alt − takes them out,
and with cells selected they do nothing; with no room at the end of the sheet the page says
so until the sheet next changes.</li>
<li><strong>Other people</strong>: their cell, range and flag in their colour, out of the pointer&#39;s way.</li>
<li><strong>Pins</strong>: a flag at the top right corner of one cell, a frame around a range in the pin&#39;s
colour, a labelled flag on the line above its cell and inside it in the first row; a press on
a flag selects the pin&#39;s cells, tells the app and leaves the keys with the grid; with Shift
it stretches the selection and tells nothing; the rest of a pinned cell is pressed as any
cell. A labelled flag reaches over the line into the row above: a press with Shift and a
right-click on that part mean the flag&#39;s own cell all the same, the menu opens for it and
the app is told of no press; two presses on a flag are two presses and open no cell.</li>
<li><strong>A phone&#39;s width</strong> (the browser&#39;s emulation of a touch screen): the page fits, the tools
scroll sideways and are larger (44 px, and the formula bar&#39;s field as tall), a tap selects,
two taps open a cell. A tap on the cell beside it first, or a second tap a moment later,
do not. A tap ticks a box, two taps tick and
untick it and open no cell; a tap on a caret opens the list on the screen, with rows 44 px
high, and a tap picks from it; a tap on a star gives that many. A tap on a row&#39;s number selects the
row; a finger held on a cell or on a number opens the menu there, which names no keys. A
tap on a pin&#39;s flag presses the pin; a finger held on it opens the menu for the flag&#39;s cell
and presses no pin (held: in Chrome&#39;s emulation alone).</li>
<li><strong>A grid with almost no room</strong>: a cell wider or taller than the grid is shown from its
start, and the sheet is not scrolled when it appears.</li>
<li><strong>A sheet of 12,000 cells</strong> (1,000 rows by 12 columns, a twelfth of them formulas, and one
cell that adds up all of them): a change and a jump to the last row are each drawn within a
frame or two, and about a screenful of rows is in the page.</li>
<li><strong>A wide sheet</strong> (200 rows by 600 columns): fourteen columns&#39; letters and about 400 cells
are in the page, at the start and at the far end; a jump across is drawn within a frame or
two, and a press there selects the cell under it. Words in a cell left of the columns in
view run on into view, and end at the next cell that holds something: their cell is as wide
as the way there, and words longer than that way and the cell together do not come out
again on its far side.</li>
<li><strong>The last of 100,000 rows</strong>: the grid is three million px tall, the last row is reached,
shown at the bottom with its number, and typed into.</li>
<li><strong>A sheet the size of a 5 MB file</strong> (33,000 rows by 20 columns, 660,000 cells): loading it
into the editor takes one to two seconds; a total over a whole column, a change to one of
its numbers and a jump to the last row are each drawn in the next frame, with fewer than
400 cells in the page.</li>
</ul>
<p>The documentation pages are tested where they are built, in the repository of the
documentation site, on the built pages in Chrome: every page opens at its address with its
title, and at a phone&#39;s width none is wider than the screen, with the pages behind Menu; the
sheet on the home page does not take the keys when the page opens, and works when pressed (a
number typed, the totals following, undo from the toolbar); every example on the scripting
page runs the code it shows; so does every example on the page about kinds, where the kind
the page writes is drawn and worked on the page&#39;s own sheet; the formulas page works its
examples out and lists the engine&#39;s own functions; the reference has the editor, the sheet,
the class a kind extends and the grid from the source; the demo opens beside the pages; an
address with no page says so. More tests there read the built pages as files, with no
browser: every page says where to change it, and every link inside the site leads to a file
that is there.</p>
<p><strong>Types and build</strong>: the package and the example type-check (<code>pnpm check</code>), the package is
built by svelte-package and passes publint, and the example builds with Vite.</p>
<p>Not checked:</p>
<ul>
<li>Safari, and any browser on another system or on a phone. Besides Chrome, the example&#39;s tests
were run in Firefox 159 as the test tool builds it, on Linux and without a window; touch
there, as in Chrome, is the browser&#39;s emulation. WebKit, Safari&#39;s engine, was not run. The
number of rows a sheet holds comes from how tall an element a browser lays out; that 100,000
rows fit was seen in Chrome and in Firefox.</li>
<li>The right-click menu opened from the keys (Shift F10, the menu key) in any browser but
Chrome. The event a menu opens on is the browser&#39;s own answer to those keys, and the test
tool&#39;s Firefox does not give it; a right-click there opens the menu and Escape hands the
keys back.</li>
<li>Pins that follow their cells, in a page. That <code>whereRange</code> tells whoever asked when the
cells move is held in Node, on the signal it reads; the documentation&#39;s few lines that set
the pins again from an effect were not run in a browser, and no test puts a row in above a
pin on the screen.</li>
<li>Memory in a browser. In Node a sheet takes a little under 400 bytes for each filled cell
(256 MB for 660,000 cells, 743 MB for two million), most of it the store&#39;s record and
signal per cell.</li>
<li>What works on a range cell by cell and is not held back by the size of a sheet any more:
a style set on a range writes a record for every cell of it, an agent&#39;s read gives every
cell of the range it names, a copy takes every cell of the selection. On all 660,000 cells
of a sheet, in Node: a copy takes 1.5 seconds, a style 5, emptying it 4, and the undo of
either 3. The last three are a write to the store per cell.</li>
<li>A kind on a large range, in a browser. In Node, a dropdown set on a column of 100,000 cells
takes 0.5 to 0.6 seconds and is 100,000 records; a value written to each of them, emptying
them and taking the kind off again take about as long each, the undo of one 0.35 seconds. A
dropdown&#39;s options are kept on every one of its cells: in memory once, in the file each
time (8.6 MB for that column with three options).</li>
<li>Dragging from a button in a kind&#39;s view: a press that starts on a box, a caret or a star is
the button&#39;s, so a selection cannot be dragged out from there (Shift with a press, or the
keys, stretch it).</li>
<li>A dropdown with hundreds of options on a screen: the list scrolls, and 30 were tried.</li>
<li>A real phone or tablet: the on-screen keyboard, a finger&#39;s drag, pinch zoom.</li>
<li>Input methods and dictation (the entry field is built for them; nobody composed text in it).</li>
<li>A contrast theme on a real system (Windows&#39; contrast themes, whose colours a person
picks), and in any browser but Chrome. What is checked is Chrome&#39;s emulation of forced
colours, with the two palettes it has.</li>
<li>A screen reader, and an accessibility audit. The buttons in the library&#39;s own views (a box,
a caret) are for the pointer and hidden from a screen reader, which hears the cell through
the entry field; nobody listened to that. That the field names an open list and its
marked option was read in the tree Chrome hands a screen reader, where both are found and
the second follows the arrows; what a screen reader says of it was not heard. A list opened
on a cell that holds none of its options marks none, so the field names only the list, and
a screen reader may say nothing of the opening; the list has no name of its own.</li>
<li>The clipboard to and from another program (the tests copy and paste within one page).</li>
<li>Daily use: nobody has worked in a sheet with this for a day.</li>
</ul>
`;export{e as default};