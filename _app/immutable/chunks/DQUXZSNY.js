var e=`<p>What svelte-board can do, feature by feature. This is the one list of what is built and what
is not; it changes with the code.</p>
<p>The library is the engine and the board. The controls this list names (a field that adds a
card, undo buttons) are the example&#39;s (<code>examples/kanban</code>): an app copies them or builds its own.</p>
<p><strong>Yes</strong>: built. <strong>Partly</strong>: the core of it works, the rest of the line says what is missing.
<strong>No</strong>: not built. Yes does not mean proven in daily use: the last section says how each part
was checked.</p>
<h2>The board</h2>
<div class="table-scroll"><table>
<thead>
<tr>
<th>Feature</th>
<th>Board</th>
<th>What is there, what is missing</th>
</tr>
</thead>
<tbody><tr>
<td>Columns</td>
<td>Yes</td>
<td>Added, renamed, moved, removed (with their cards). A name holds 120 characters.</td>
</tr>
<tr>
<td>Cards</td>
<td>Yes</td>
<td>A title of up to 500 characters, in a column, at a place among its cards. Added, renamed, moved, removed.</td>
</tr>
<tr>
<td>Order</td>
<td>Yes</td>
<td>A card stands at any place in any column. A move writes one record.</td>
</tr>
<tr>
<td>A column&#39;s height</td>
<td>Yes</td>
<td>As tall as its cards, between a least and a most height the app may set (<code>--kb-column-min-height</code>, <code>--kb-column-max-height</code>); past the most, its cards scroll. A folded column&#39;s pill is taller by a step the app may set for each card (<code>--kb-pill-card-height</code>).</td>
</tr>
<tr>
<td>Folded columns</td>
<td>Yes</td>
<td>A column folds into a pill with its count and opens again. A card can be dropped on a pill and lands at the column&#39;s end.</td>
</tr>
<tr>
<td>Kinds of cards</td>
<td>Partly</td>
<td>A kind is a plugin: its settings, where it may go, its tone, its view. One is built in, <code>task</code> (a tick). No dates, people, labels or pictures.</td>
</tr>
<tr>
<td>Rules</td>
<td>Yes</td>
<td>The app refuses a move at the drop (<code>allow</code>), and so can a kind. A refused card stays, and it is said.</td>
</tr>
<tr>
<td>Limits on a column</td>
<td>No</td>
<td>A limit is a rule the app writes with <code>allow</code>; the board draws none.</td>
</tr>
<tr>
<td>Groups inside a column</td>
<td>No</td>
<td>Left out on purpose: a board is columns and cards.</td>
</tr>
<tr>
<td>A card&#39;s text beyond a title</td>
<td>No</td>
<td>No description, comments or checklist. A kind of your own can hold more in its settings.</td>
</tr>
<tr>
<td>Search, filters, sorting</td>
<td>No</td>
<td></td>
</tr>
<tr>
<td>Several boards</td>
<td>No</td>
<td>One board per editor.</td>
</tr>
</tbody></table></div>
<h2>Moving a card</h2>
<div class="table-scroll"><table>
<thead>
<tr>
<th>Feature</th>
<th>Board</th>
<th>What is there, what is missing</th>
</tr>
</thead>
<tbody><tr>
<td>With a mouse</td>
<td>Yes</td>
<td>A press becomes a drag after 5px. A copy follows the pointer, a line shows where the card would land, the column it is over is ringed.</td>
</tr>
<tr>
<td>With a finger</td>
<td>Partly</td>
<td>The card lifts after a still press of 350ms; moving sooner scrolls. Checked with touch events sent by a test, not on a phone.</td>
</tr>
<tr>
<td>With the keys</td>
<td>Yes</td>
<td>Space or Enter picks a card up, the arrows choose its place (across columns too, folded ones included), Space or Enter puts it down, Escape puts it back.</td>
</tr>
<tr>
<td>Scrolling while carrying</td>
<td>Yes</td>
<td>The board and a column scroll near their edges under a pointer; carried with the keys, the landing place is brought into view.</td>
</tr>
<tr>
<td>Escape, and letting go nowhere</td>
<td>Yes</td>
<td>The card goes back to where it was and nothing is written.</td>
</tr>
<tr>
<td>A press on a control in a card</td>
<td>Yes</td>
<td>A button, a link or a field in a card takes the press; it does not start a drag.</td>
</tr>
<tr>
<td>Several cards at once</td>
<td>No</td>
<td></td>
</tr>
<tr>
<td>Dragging a column</td>
<td>No</td>
<td><code>editor.moveColumn</code> moves one from code; there is nothing to drag.</td>
</tr>
<tr>
<td>Motion</td>
<td>Partly</td>
<td>The dropped card&#39;s copy flies to where the card now stands, and a column narrows into its pill as it folds and widens as it opens, the columns beside it coming along. The other cards do not slide to make room.</td>
</tr>
</tbody></table></div>
<h2>Around the board</h2>
<div class="table-scroll"><table>
<thead>
<tr>
<th>Feature</th>
<th>Board</th>
<th>What is there, what is missing</th>
</tr>
</thead>
<tbody><tr>
<td>Undo and redo</td>
<td>Yes</td>
<td>One step per thing a person does. Ctrl or ⌘ with Z on a card; a button is the app&#39;s.</td>
</tr>
<tr>
<td>Saving</td>
<td>Partly</td>
<td>A board as data (<code>toFile</code>, <code>load</code>, checked on the way in) and a listener on every change. Where it is kept is the app&#39;s.</td>
</tr>
<tr>
<td>Syncing</td>
<td>Partly</td>
<td>Every change is a diff with its source, and what arrives is put in as <code>remote</code>. No server, no connection, no merge of one card&#39;s two titles.</td>
</tr>
<tr>
<td>Other people shown</td>
<td>Yes</td>
<td><code>editor.peers</code>: each one&#39;s card ringed in their colour, their name on a flag. Where they are is the app&#39;s to know.</td>
</tr>
<tr>
<td>Without Svelte</td>
<td>Yes</td>
<td>The engine, editor included, runs in Node: <code>@klementine/svelte-board/core</code>.</td>
</tr>
<tr>
<td>Light and dark</td>
<td>Yes</td>
<td><code>scheme</code>: light, dark, or as the system is set. Colours are custom properties.</td>
</tr>
<tr>
<td>Other languages</td>
<td>Yes</td>
<td>The board&#39;s own words are one object (<code>labels</code>), English by default.</td>
</tr>
<tr>
<td>A narrow screen</td>
<td>No</td>
<td>The board scrolls sideways on a phone; it has no layout of its own for one.</td>
</tr>
<tr>
<td>Controls</td>
<td>No</td>
<td>On purpose. A field that adds a card and undo buttons are in the example.</td>
</tr>
</tbody></table></div>
<h2>For people who do not see the screen or use a mouse</h2>
<div class="table-scroll"><table>
<thead>
<tr>
<th>Feature</th>
<th>Board</th>
<th>What is there, what is missing</th>
</tr>
</thead>
<tbody><tr>
<td>Everything by keys</td>
<td>Yes</td>
<td>One card is the tab stop; the arrows go from card to card. Folding and opening are buttons.</td>
</tr>
<tr>
<td>Focus</td>
<td>Yes</td>
<td>Follows a card to where it lands; goes to the pill when a column folds, and back to the fold button when it opens.</td>
</tr>
<tr>
<td>What is said</td>
<td>Partly</td>
<td>Each step of a carry is put into a polite live region, with the place as &quot;2 of 4&quot;. Checked as text; not heard with a screen reader.</td>
</tr>
<tr>
<td>Reduced motion</td>
<td>Yes</td>
<td>Nothing flies, nothing tilts.</td>
</tr>
</tbody></table></div>
<h2>How it was checked</h2>
<ul>
<li><strong>The engine:</strong> tests under Node, with no browser: order and moves, a carry by keys and by
places, rules, kinds, undo, files.</li>
<li><strong>The board on screen:</strong> tests in Chrome, through Playwright, with keys, a mouse and a touch
sent by the test.</li>
<li><strong>Not checked:</strong> Firefox, Safari, a real phone or tablet, a screen reader, daily use, a board
of thousands of cards.</li>
</ul>
`;export{e as default};