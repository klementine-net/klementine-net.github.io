import{$ as e,B as t,R as n,Z as r,kt as i}from"./BScSIbir.js";import"./N9OKGIar.js";import{n as a}from"./B42gcRhn.js";var o=t(`<p>Hyades is headless logic for desktop apps built with <a href="https://tauri.app" rel="nofollow">Tauri</a>: the rules of
the things a desktop window is made of, in plain TypeScript. It draws nothing. It keeps no
state and knows no framework: you keep the state and you build the screen.</p> <!> <h2>The tools</h2> <p>Hyades is a set of small tools, one per job. Each has an import path of its own, so an app
loads only the tools it imports. A tool never imports another.</p> <div class="table-scroll"><table><thead><tr><th>Tool</th><th>Import</th><th>What</th></tr></thead><tbody><tr><td><a href="./tabs/">Tabs</a></td><td><code>@klementine/hyades/tabs</code></td><td>a row of tabs as data, and dragging a tab to another place as numbers</td></tr><tr><td><a href="./optical/">Optical middle</a></td><td><code>@klementine/hyades/optical</code></td><td>where a thing’s ink lies, and the move that makes it look centred in its box</td></tr></tbody></table></div> <p><code>@klementine/hyades</code> alone has no entry: a name like <code>moved</code> only says what it means beside its
tool’s name.</p> <h2>How it grows</h2> <p>A tool comes in when a real app needs it, never from a list drawn up in advance. Tabs came
from a desktop app’s window; the optical middle from lines that have to look centred under an
icon. What a window needs that is already done well elsewhere (keyboard
shortcuts, a window’s size and place, a single instance) is left to the libraries and plugins
that do it.</p> <h2>Where it stands</h2> <ul><li><strong>Tested in Node.</strong> Every function has its tests, run straight from the source. The demo is
worked in Chrome. Nobody has tried it in a real Tauri window, in another browser, on a touch
screen or with a screen reader.</li> <li><strong>Built with AI.</strong> The code, the tests and these pages are written by AI coding agents
(Claude Code), directed by the project’s maintainers.</li> <li><strong>Plain TypeScript, no dependencies.</strong> ES modules with their types. It compiles without the
DOM’s types and without Node’s, so it also runs where there is no window: in a test, a
worker, a script.</li></ul> <h2>The name</h2> <p>The Hyades are a star cluster in the constellation Taurus: separate stars that belong
together. So are the tools in here, each on its own and all under one name. The brightest
stars of the cluster are called Theta Tauri and Epsilon Tauri, and that is the nod to Tauri.</p> <p><a href="./start/">Getting started</a></p>`,1);function s(t){var s=o(),c=e(r(s),2);a(c,{}),i(22),n(t,s)}export{s as default};