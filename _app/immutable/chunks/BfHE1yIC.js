var e=`<p>What svelte-draw can do, feature by feature. This is the one list of what is built and
what is not; it changes with the code.</p>
<p>The library is the engine and the canvas. The controls this list names (the toolbar, the style
panel, the page menu, the zoom control, the right-click menu) are the whiteboard example&#39;s
(<code>examples/whiteboard/src/lib/ui</code>): the demo shows them, and an app copies them or builds its
own.</p>
<p><strong>Yes</strong>: built. <strong>Partly</strong>: the core of it works, the rest of the line says what is missing.
<strong>No</strong>: not built. Yes does not mean proven in daily use: the last section says how each part
was checked, and nobody has worked on a board with this for a day yet.</p>
<h2>Shapes</h2>
<div class="table-scroll"><table>
<thead>
<tr>
<th>Feature</th>
<th>Draw</th>
<th>What is there, what is missing</th>
</tr>
</thead>
<tbody><tr>
<td>Freehand drawing</td>
<td>Yes</td>
<td>Pen pressure, hand-drawn stroke (<code>perfect-freehand</code>).</td>
</tr>
<tr>
<td>Highlighter</td>
<td>Yes</td>
<td>Key M.</td>
</tr>
<tr>
<td>Geometric shapes</td>
<td>Yes</td>
<td>19 kinds. Eight are in the toolbar; the others are made from code (<code>geoTool(&#39;octagon&#39;)</code>).</td>
</tr>
<tr>
<td>Text inside shapes</td>
<td>Partly</td>
<td>Double click and type; left, centre, right and top, middle, bottom. Plain text; the shape does not grow with it.</td>
</tr>
<tr>
<td>Text</td>
<td>Yes</td>
<td>Key T. As wide as its words, or wrapping once resized. Resizing does not scale the type.</td>
</tr>
<tr>
<td>Arrows</td>
<td>Partly</td>
<td>Straight, bent or right-angled, attached to shapes, with words, a head at either end. Missing: a chosen point on the shape, other head styles.</td>
</tr>
<tr>
<td>Lines</td>
<td>Partly</td>
<td>Two ends and a bend. Missing: more than two points.</td>
</tr>
<tr>
<td>Sticky notes</td>
<td>Partly</td>
<td>In the package now (key N), text shrinks to fit. Missing: the buttons that add the next note beside one.</td>
</tr>
<tr>
<td>Frames</td>
<td>Yes</td>
<td>Hold shapes, cut them off, have a name, sit in other frames. Missing: fit to content.</td>
</tr>
<tr>
<td>Groups</td>
<td>Yes</td>
<td>Ctrl G, Ctrl Shift G; double click steps in.</td>
</tr>
<tr>
<td>Images</td>
<td>Partly</td>
<td>Drop, paste or pick a file (the toolbar&#39;s Image button). An image keeps its proportions when resized; one whose file does not load shows its empty place. Missing: crop, animated pictures are shown as they are, no video files.</td>
</tr>
<tr>
<td>Bookmarks and embeds</td>
<td>Partly</td>
<td>A pasted web address becomes a link card; YouTube and Vimeo addresses a player. Missing: page titles and previews, players for other sites.</td>
</tr>
</tbody></table></div>
<h2>Tools and editing</h2>
<div class="table-scroll"><table>
<thead>
<tr>
<th>Feature</th>
<th>Draw</th>
<th>What is there, what is missing</th>
</tr>
</thead>
<tbody><tr>
<td>Select, move, resize, marquee</td>
<td>Yes</td>
<td>Shift keeps proportions or one axis, Alt resizes from the middle.</td>
</tr>
<tr>
<td>Lasso select</td>
<td>Yes</td>
<td>Alt-drag from the empty canvas.</td>
</tr>
<tr>
<td>Hand, zoom tool</td>
<td>Yes</td>
<td>Keys H and Z.</td>
</tr>
<tr>
<td>Eraser</td>
<td>Yes</td>
<td>Key E.</td>
</tr>
<tr>
<td>Laser pointer</td>
<td>Yes</td>
<td>Key K. Other tabs see it.</td>
</tr>
<tr>
<td>Rotate</td>
<td>Partly</td>
<td>Handle above the selection, Shift for 15° steps. Several shapes turned differently cannot be resized together.</td>
</tr>
<tr>
<td>Snapping</td>
<td>Partly</td>
<td>Edges and middles of other shapes; the grid, when switched on in the right-click menu. Missing: equal gaps, a line&#39;s ends.</td>
</tr>
<tr>
<td>Undo, redo</td>
<td>Yes</td>
<td>Only your own changes.</td>
</tr>
<tr>
<td>Copy, cut, paste</td>
<td>Yes</td>
<td>Shapes (with their pictures) between canvases; pasted text, pictures and web addresses; copy as a picture in the menu.</td>
</tr>
<tr>
<td>Duplicate</td>
<td>Yes</td>
<td>Ctrl D, or Alt while dragging.</td>
</tr>
<tr>
<td>Align, space evenly, flip</td>
<td>Yes</td>
<td>In the right-click menu. Missing: stretch, stack.</td>
</tr>
<tr>
<td>Order, lock</td>
<td>Yes</td>
<td></td>
</tr>
<tr>
<td>Typing into shapes</td>
<td>Partly</td>
<td>Plain text. Missing: rich text (bold, lists, links).</td>
</tr>
<tr>
<td>Crop</td>
<td>No</td>
<td></td>
</tr>
<tr>
<td>Scrolling at the edge</td>
<td>Yes</td>
<td>A drag that reaches the canvas&#39;s edge moves the view.</td>
</tr>
</tbody></table></div>
<h2>Styles</h2>
<div class="table-scroll"><table>
<thead>
<tr>
<th>Feature</th>
<th>Draw</th>
<th>What is there, what is missing</th>
</tr>
</thead>
<tbody><tr>
<td>Colour (13)</td>
<td>Yes</td>
<td>12. No orange, on purpose.</td>
</tr>
<tr>
<td>Fill (none, semi, solid, pattern)</td>
<td>Yes</td>
<td>None, light, full, hatched.</td>
</tr>
<tr>
<td>Dash (draw, solid, dashed, dotted)</td>
<td>Yes</td>
<td></td>
</tr>
<tr>
<td>Size (S, M, L, XL)</td>
<td>Yes</td>
<td></td>
</tr>
<tr>
<td>Font (draw, sans, serif, mono)</td>
<td>Yes</td>
<td>The app loads the handwriting font (<code>--kd-font-hand</code>).</td>
</tr>
<tr>
<td>Text alignment</td>
<td>Yes</td>
<td>Left, centre, right; in shapes also top, middle, bottom.</td>
</tr>
<tr>
<td>Opacity</td>
<td>Yes</td>
<td>Five steps.</td>
</tr>
</tbody></table></div>
<h2>Canvas</h2>
<div class="table-scroll"><table>
<thead>
<tr>
<th>Feature</th>
<th>Draw</th>
<th>What is there, what is missing</th>
</tr>
</thead>
<tbody><tr>
<td>Pan, zoom, fit, zoom to selection</td>
<td>Yes</td>
<td></td>
</tr>
<tr>
<td>Pinch and two-finger pan</td>
<td>Partly</td>
<td>Built; not tried on a touch screen yet.</td>
</tr>
<tr>
<td>Pages</td>
<td>Yes</td>
<td>The menu in the top left: go to, add, rename, delete. Each page keeps its view.</td>
</tr>
<tr>
<td>Minimap</td>
<td>Yes</td>
<td><code>Minimap</code>, placed above the canvas. Press or drag in it to go there.</td>
</tr>
<tr>
<td>Right-click menu</td>
<td>Yes</td>
<td></td>
</tr>
<tr>
<td>Light and dark</td>
<td>Yes</td>
<td></td>
</tr>
<tr>
<td>Grid</td>
<td>Yes</td>
<td>Show and snap, in the right-click menu.</td>
</tr>
<tr>
<td>Skipping shapes off screen</td>
<td>Yes</td>
<td>Only what is in or near the view is drawn.</td>
</tr>
<tr>
<td>Read-only mode</td>
<td>Yes</td>
<td><code>editor.setReadOnly(true)</code>: the view moves, nothing changes. A canvas without controls is the canvas alone.</td>
</tr>
<tr>
<td>Links to a place on the canvas</td>
<td>Yes</td>
<td><code>deepLink(editor)</code> keeps page and view in the address.</td>
</tr>
<tr>
<td>Keyboard shortcuts</td>
<td>Partly</td>
<td>Tools, clipboard, group, order, nudge. Missing: keys for the rarer commands, a list of the shortcuts.</td>
</tr>
<tr>
<td>Accessibility</td>
<td>Partly</td>
<td>Controls are named and keyboard-reachable; shapes are not reachable without a pointer.</td>
</tr>
<tr>
<td>Languages</td>
<td>Partly</td>
<td>Tool names are English and travel with the plugins; the example&#39;s controls take one <code>labels</code> object. No translations come with it.</td>
</tr>
</tbody></table></div>
<h2>Data and platform</h2>
<div class="table-scroll"><table>
<thead>
<tr>
<th>Feature</th>
<th>Draw</th>
<th>What is there, what is missing</th>
</tr>
</thead>
<tbody><tr>
<td>Reactive store, diffs, history</td>
<td>Yes</td>
<td></td>
</tr>
<tr>
<td>Own shapes and tools</td>
<td>Yes</td>
<td>A plugin is a list of classes.</td>
</tr>
<tr>
<td>Bindings</td>
<td>Partly</td>
<td>A line keeps its ties in itself (<code>ties</code>, <code>retie</code> on a util). Missing: ties as records of their own, which a plugin could add kinds of.</td>
</tr>
<tr>
<td>Storage in the browser</td>
<td>Yes</td>
<td><code>persist</code> with <code>indexedDbStorage</code>: IndexedDB, written record by record.</td>
</tr>
<tr>
<td>Sync across tabs</td>
<td>Yes</td>
<td>Same key: tabs of one browser stay in step.</td>
</tr>
<tr>
<td>Cursors of others</td>
<td>Partly</td>
<td>Pointer, selection and laser of the other tabs, with the name from <code>persist</code>&#39;s <code>user</code>. Missing: following someone, cursor chat.</td>
</tr>
<tr>
<td>Collaboration over a server</td>
<td>No</td>
<td>The seam is a <code>Channel</code> (post and listen); tabs use it today. A Convex channel and storage are not written: they need a deployed backend.</td>
</tr>
<tr>
<td>Checking and migrating stored documents</td>
<td>Partly</td>
<td>A version is saved with every document, bad records are left out on load, <code>migrate</code> is the place for steps. No step exists yet.</td>
</tr>
<tr>
<td>Save and load files</td>
<td>Yes</td>
<td>Page menu: save to a file, open a file.</td>
</tr>
<tr>
<td>Export</td>
<td>Partly</td>
<td>Page menu: save as a picture (PNG of the page or the selection); <code>toSvg</code>, <code>toPng</code> in code. Images whose files are kept elsewhere go into it; one from a website that does not allow it is left out.</td>
</tr>
<tr>
<td>Assets</td>
<td>Yes</td>
<td><code>AssetStore</code>: <code>upload</code> stores a file, <code>resolve</code> (optional) says what a stored name is shown from. By default a file stays in the document as a data URL.</td>
</tr>
<tr>
<td>Hooks before and after a change</td>
<td>Partly</td>
<td>After: <code>store.listen</code>. Before: none.</td>
</tr>
<tr>
<td>Replacing parts of the UI</td>
<td>Yes</td>
<td>The library brings no controls: <code>Canvas</code> takes yours as its children, and <code>around</code> its surface (a menu&#39;s trigger). The example has a full set to copy.</td>
</tr>
<tr>
<td>Helpers for AI agents</td>
<td>No</td>
<td></td>
</tr>
<tr>
<td>Licence</td>
<td>MIT</td>
<td>Free to use, change and ship, in commercial products too.</td>
</tr>
</tbody></table></div>
<h2>Decisions made while building</h2>
<ol>
<li><strong>Files stay in the document by default.</strong> An image is kept as a data URL in an asset
record, so it is saved, synced and exported with everything else and needs no server. It
makes documents large. An app passes <code>assets: { upload }</code> to the editor to keep files
elsewhere (Convex file storage), and <code>resolve</code> to keep its own names for them instead of
links; nothing else changes.</li>
<li><strong>Saving is IndexedDB plus a channel between tabs</strong>, behind two small interfaces
(<code>DocumentStorage</code>, <code>Channel</code>). A Convex version implements the same two.</li>
<li><strong>Pictures are made from the screen</strong> (the shapes&#39; own elements inside an SVG), so a
picture looks exactly like the canvas, fonts included. The price: it only works in a
browser, and a picture loaded from another website can be missing from it.</li>
<li><strong>A text&#39;s size is not stored as truth.</strong> Every screen measures its own text; the document
keeps the last size only for places that cannot measure.</li>
<li><strong>Sticky notes are part of the package</strong>, as a plugin like every other kind of shape.</li>
<li><strong>Sizes, colours and fills are small fixed sets</strong>, not free values, and there is no orange.</li>
</ol>
<h2>Known limits of what is built</h2>
<ul>
<li>A diff carries whole records, so two people changing the same shape at the same moment
overwrite each other&#39;s fields. A server sync has to decide this.</li>
<li>An undo in one tab can take back something another tab changed in the same shape since.</li>
<li>Deleted pictures stay in the document as asset records (so an undo can bring them back);
nothing cleans them up yet.</li>
</ul>
<h2>How it was checked</h2>
<p><strong>Engine tests</strong> (<code>packages/draw/tests</code>, 40, no browser) cover the store, undo, tools, every
shape kind&#39;s geometry, attached, bent and right-angled lines, text, eraser, rotation, groups,
frames, clipboard, arranging, snapping, the grid, pages, saving and tabs (with stand-ins for
IndexedDB and the channel), cursors, files and assets, read-only, scrolling at the edge.</p>
<p><strong>Browser tests</strong> (<code>pnpm test:browser</code>, in Chrome) cover what only a browser can show. For the
canvas (22, <code>packages/draw/tests/browser</code>): typing into a note and a text shape (every key
written, the caret kept), a note&#39;s writing fitting its paper, a text shape&#39;s measured size, the
wheel, the canvas following its size, its own light and dark; pictures of the page (size,
ground, the shapes&#39; colours as on screen, dark, without a ground, of chosen shapes), the
minimap, links to a view, shapes off screen not drawn, copy, cut and paste through clipboard
events, pasted words and addresses, a pasted and a dropped picture file, saving to a file,
IndexedDB, the line between tabs, a board kept in the browser coming back and staying in step
with a second one, and the package&#39;s two entries (the main one holds the whole engine, and its
built-in plugins are the ones with views). For the example&#39;s controls (13,
<code>examples/whiteboard/tests</code>): picking tools from the bar and a group&#39;s menu, the right-click
menu with a sub-menu and a switch, a resting finger opening that menu, the keys coming back to
the canvas when a menu closes, renaming and adding pages, the style panel, undo and redo, zoom,
hints, and menus and hints following the board&#39;s scheme.</p>
<p><strong>No test at all:</strong> the file picker (opening a file, adding a picture from the toolbar), copy
as a picture, the hatched fill&#39;s look, players for videos.</p>
<p><strong>Tried in a browser (Chrome, desktop), with the pointer and the keys:</strong> text tool, text in
shapes, right-click menu and Duplicate, rotating by the handle, frames taking in shapes, eraser, a pen stroke kept across
a reload, attached, bent and right-angled arrows with words and two heads, all 19 shape kinds,
an image added and kept across a reload, a new page and a page rename from the page menu,
picture export (compared by eye), two tabs in step with each other&#39;s cursor, laser, minimap,
links to a view, shapes off screen not drawn, a link card, a hatched fill, text position.</p>
<p><strong>Not tried in a browser by a person</strong> (covered by tests only, or not at all): real Ctrl+C and
Ctrl+V, the file picker, Alt-drag, lasso, grouping, lock, align, snapping guides, the grid,
deleting a page from the menu, opening a file, copy as a picture, players for videos,
read-only, scrolling at the edge. <strong>Only in emulation:</strong> pinch and the phone arrangement; no
real touch screen yet.</p>
`;export{e as default};