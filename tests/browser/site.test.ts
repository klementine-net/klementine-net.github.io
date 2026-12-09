import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import type { Browser, BrowserContextOptions, Page } from 'playwright';
import { launch, open, picture, problems } from './chrome.ts';

/*
 * The built site in a real browser (`pnpm build`, then `pnpm test:browser`): every page of
 * every library opens at the address it had on its own site, the live examples are the
 * libraries and work, the examples run the code they show, and the way from one library to
 * another is there. Each test saves pictures of what it saw to pictures/.
 */

const LIBRARIES: Record<string, [path: string, title: string][]> = {
	'svelte-draw': [
		['', 'Introduction'],
		['start/', 'Getting started'],
		['concepts/', 'How it is built'],
		['scripting/', 'Driving the editor'],
		['plugins/', 'Writing a plugin'],
		['saving/', 'Saving and sharing'],
		['styling/', 'Look and controls'],
		['reference/', 'API'],
		['features/', 'What is built']
	],
	'svelte-sheet': [
		['', 'Introduction'],
		['start/', 'Getting started'],
		['concepts/', 'How it is built'],
		['scripting/', 'Driving the editor'],
		['formulas/', 'Formulas'],
		['saving/', 'Saving and syncing'],
		['styling/', 'Look and controls'],
		['reference/', 'API'],
		['features/', 'What is built']
	]
};

const PHONE: BrowserContextOptions = {
	viewport: { width: 390, height: 844 },
	hasTouch: true,
	isMobile: true
};
const DARK: BrowserContextOptions = { colorScheme: 'dark' };

let browser: Browser;
before(async () => {
	browser = await launch();
});
after(async () => {
	await browser?.close();
});

/** Runs `work` on a page of the site; a page that logged an error fails the test. */
async function on(
	path: string,
	options: BrowserContextOptions,
	work: (page: Page) => Promise<void>
) {
	const page = await open(browser, path, options);
	try {
		await work(page);
		assert.deepEqual(problems.get(page), [], `${path} logged errors`);
	} finally {
		await page.context().close();
	}
}

/** The words the drawn cells of the page's (first) sheet show. */
const cells = (page: Page) =>
	page
		.locator('.ks-root')
		.first()
		.locator('.ks-cell')
		.evaluateAll((all) => all.map((cell) => cell.textContent?.trim() ?? ''));

/** Presses the middle of a cell of the page's first sheet, given where its column starts. */
async function press(page: Page, left: number, width: number, row: number) {
	const body = (await page.locator('.ks-body').first().boundingBox())!;
	await page.mouse.click(body.x + left + width / 2, body.y + row * 30 + 15);
}

/** The shadows of the page's buttons that are more than a fine line around them. */
const raised = (page: Page) =>
	page.locator('.button').evaluateAll((buttons) =>
		buttons
			.map((button) => getComputedStyle(button).boxShadow)
			.filter((shadow) => shadow !== 'none')
			// Without its colour, a fine line is no way off, not blurred, and 1px wide.
			.filter((shadow) => shadow.replace(/^[a-z-]+\([^)]*\)\s*/, '') !== '0px 0px 0px 1px')
	);

/** True when the page is wider than the screen, which it must never be. */
const scrollsSideways = (page: Page) =>
	page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);

/** What reaches past the screen, unless it scrolls inside something of its own. */
const reachesPast = (page: Page) =>
	page.evaluate(() => {
		const screen = document.documentElement.clientWidth;
		const inScroller = (element: Element) => {
			for (let at = element.parentElement; at; at = at.parentElement) {
				const overflow = getComputedStyle(at).overflowX;
				if (overflow === 'auto' || overflow === 'scroll' || overflow === 'hidden') return true;
			}
			return false;
		};
		return [...document.querySelectorAll('main *')]
			.filter((element) => element.getBoundingClientRect().right > screen + 1)
			.filter((element) => !inScroller(element))
			.map(
				(element) => `${element.tagName.toLowerCase()}: ${element.textContent?.trim().slice(0, 40)}`
			)
			.slice(0, 5);
	});

test('the first page lists the libraries, each with its ways in, in light and in dark', async () => {
	await on('/', {}, async (page) => {
		assert.equal(await page.title(), 'Documentation · Klementine');
		assert.equal(await page.locator('h1').textContent(), 'Documentation');
		// Each library's ways in are named as its own header names them.
		assert.deepEqual(await page.locator('main li').first().getByRole('link').allTextContents(), [
			'svelte-draw',
			'Docs',
			'Demo',
			'GitHub'
		]);
		assert.deepEqual(await page.locator('main h2').allTextContents(), [
			'svelte-draw',
			'svelte-sheet',
			'svelte-board',
			'hyades'
		]);
		// What the examples run: the version of each package the site has installed.
		const text = (await page.locator('main').textContent()) ?? '';
		assert.match(text, /@klementine\/svelte-draw\s+0\.1\.2/);
		assert.match(text, /@klementine\/svelte-sheet\s+0\.6\.0/);
		assert.match(text, /@klementine\/svelte-board\s+0\.3\.1/);
		assert.match(text, /@klementine\/hyades\s+0\.2\.0/);
		assert.equal(await scrollsSideways(page), false);
		await picture(page, 'front-light');
		await page.getByRole('link', { name: 'svelte-sheet', exact: true }).click();
		await page.waitForURL('**/svelte-sheet/');
		assert.equal(await page.locator('h1').textContent(), 'A spreadsheet for Svelte.');
	});
	await on('/', DARK, async (page) => {
		const ground = await page.evaluate(
			() => getComputedStyle(document.documentElement).backgroundColor
		);
		assert.equal(ground, 'rgb(27, 25, 22)');
		await picture(page, 'front-dark');
	});
	await on('/', PHONE, async (page) => {
		assert.equal(await scrollsSideways(page), false, 'the first page is wider than a phone');
		// A way in is a word; what a finger can hit is 44px high.
		const docs = (await page
			.getByRole('link', { name: 'Docs', exact: true })
			.first()
			.boundingBox())!;
		assert.ok(docs.height >= 44, `"Docs" can be hit on ${docs.height}px`);
		await picture(page, 'front-phone');
	});
});

test('from one library the header leads to the other, and back to the list of all', async () => {
	await on('/svelte-sheet/docs/start/', {}, async (page) => {
		await page.getByRole('button', { name: 'Libraries' }).click();
		const menu = page.getByRole('menu');
		await menu.waitFor();
		assert.deepEqual(
			(await menu.getByRole('menuitem').allTextContents()).map((text) =>
				text.replace(/\s+/g, ' ').trim()
			),
			[
				'svelte-draw An infinite canvas for Svelte.',
				'svelte-sheet A spreadsheet for Svelte.',
				'svelte-board A kanban board for Svelte.',
				'hyades Headless logic for desktop apps built with Tauri.',
				'All libraries'
			]
		);
		// The one the reader is in is marked.
		assert.equal(
			await menu.getByRole('menuitem', { name: /svelte-sheet/ }).getAttribute('aria-current'),
			'true'
		);
		await picture(page, 'switcher-light');
		await menu.getByRole('menuitem', { name: /svelte-draw/ }).click();
		await page.waitForURL('**/svelte-draw/');
		assert.equal(await page.locator('h1').textContent(), 'An infinite canvas for Svelte.');
		// The header is that library's now: its name, and its own places.
		assert.equal(
			await page
				.locator('header nav[aria-label="Site"]')
				.getByRole('link', { name: 'GitHub' })
				.getAttribute('href'),
			'https://github.com/klementine-net/svelte-draw'
		);
		// With the keys: the menu opens, the arrows walk it, Enter goes.
		await page.getByRole('button', { name: 'Libraries' }).focus();
		await page.keyboard.press('Enter');
		await page.getByRole('menu').waitFor();
		// The list has the keys once it is open; a key pressed before that would be the button's.
		await page.waitForFunction(() => document.activeElement?.closest('[role="menu"]') !== null);
		await page.keyboard.press('End');
		await page
			.locator('[role="menuitem"][data-highlighted]', { hasText: 'All libraries' })
			.waitFor();
		await page.keyboard.press('Enter');
		await page.waitForURL((url) => url.pathname === '/');
		assert.equal(await page.locator('h1').textContent(), 'Documentation');
	});
});

test('a button is flat, and what a finger can hit of it is 44px high', async () => {
	// The one that matters and the key in the header, then the keys that run an example.
	for (const path of ['/svelte-sheet/', '/svelte-sheet/docs/scripting/']) {
		for (const scheme of [{}, DARK]) {
			await on(path, scheme, async (page) => {
				assert.ok((await page.locator('.button').count()) > 0, `${path} has no button`);
				assert.deepEqual(await raised(page), [], `a button on ${path} is raised`);
			});
		}
	}
	await on('/svelte-sheet/', PHONE, async (page) => {
		assert.deepEqual(await raised(page), [], 'a button on a phone is raised');
		for (const button of [
			page.getByRole('link', { name: 'Get started' }),
			page.getByRole('button', { name: 'Menu' })
		]) {
			const reach = await button.evaluate(
				(element) =>
					element.getBoundingClientRect().height -
					2 * parseFloat(getComputedStyle(element, '::before').top)
			);
			assert.ok(reach >= 44, `a button can be hit on ${reach}px`);
		}
	});
});

test('every page of every library opens at its old address, with its title and its place in the list', async () => {
	for (const [name, pages] of Object.entries(LIBRARIES)) {
		for (const [path, title] of pages) {
			await on(`/${name}/docs/${path}`, {}, async (page) => {
				assert.equal(await page.locator('article h1').textContent(), title);
				assert.equal(await page.title(), `${title} · ${name}`);
				const current = page.locator('aside nav a[aria-current="page"]');
				assert.equal((await current.textContent())?.trim(), title);
				assert.equal(await scrollsSideways(page), false, `${path} is wider than the screen`);
			});
		}
	}
});

test('a library’s notice has its sign on its title’s line, on its home and in its pages', async () => {
	// svelte-board's notice stands in its home's sections, whose styles for a paragraph once
	// pushed the title below the sign; the others stand outside them.
	const where = [
		'/svelte-draw/',
		'/svelte-sheet/',
		'/svelte-board/',
		'/svelte-board/docs/',
		'/hyades/docs/'
	];
	for (const path of where) {
		await on(path, {}, async (page) => {
			const notice = page.locator('aside.notice');
			const sign = await notice.locator('.sign').boundingBox();
			const title = await notice.locator('.title').boundingBox();
			assert.ok(sign && title, `${path}: no notice`);
			const middle = (box: { y: number; height: number }) => box.y + box.height / 2;
			assert.ok(
				Math.abs(middle(sign) - middle(title)) <= 2,
				`${path}: the sign's middle is at ${middle(sign)}, the title's at ${middle(title)}`
			);
		});
	}
});

test('at a phone’s width no page is wider than the screen, and the pages are behind Menu', async () => {
	for (const [name, pages] of Object.entries(LIBRARIES)) {
		for (const [path, title] of pages) {
			await on(`/${name}/docs/${path}`, PHONE, async (page) => {
				assert.equal(await page.locator('article h1').textContent(), title);
				assert.deepEqual(await reachesPast(page), [], `${name}/${path} reaches past a phone`);
				assert.equal(await scrollsSideways(page), false, `${name}/${path} is wider than a phone`);
			});
		}
	}
	await on('/svelte-sheet/', PHONE, async (page) => {
		assert.equal(await scrollsSideways(page), false, 'the home page is wider than a phone');
		const sheet = (await page.locator('.live-sheet').boundingBox())!;
		assert.ok(sheet.x >= 0 && sheet.x + sheet.width <= 390, 'the sheet does not fit the phone');
		await picture(page, 'sheet-home-phone');
		await page.getByRole('button', { name: 'Menu' }).tap();
		const menu = page.getByRole('dialog');
		await menu.waitFor();
		assert.equal(await menu.getByRole('link', { name: 'Getting started' }).count(), 1);
		await picture(page, 'menu-phone');
		await menu.getByRole('link', { name: 'Formulas' }).tap();
		await page.waitForURL('**/svelte-sheet/docs/formulas/');
		assert.equal(await page.locator('article h1').textContent(), 'Formulas');
	});
	await on('/svelte-draw/', PHONE, async (page) => {
		assert.equal(await scrollsSideways(page), false, 'the home page is wider than a phone');
		await picture(page, 'draw-home-phone');
		// The key to the other libraries is the same on a phone, with room for a finger, and its
		// list fits the screen.
		const key = page.getByRole('button', { name: 'Libraries' });
		const reach = await key.evaluate((button) => {
			const around = getComputedStyle(button, '::before');
			return button.getBoundingClientRect().width - 2 * parseFloat(around.left);
		});
		assert.ok(reach >= 44, `the key can be hit on ${reach}px`);
		await key.tap();
		const list = page.getByRole('menu');
		await list.waitFor();
		const box = (await list.boundingBox())!;
		assert.ok(box.x >= 0 && box.x + box.width <= 390, 'the list of libraries leaves the screen');
		await picture(page, 'switcher-phone');
		await list.getByRole('menuitem', { name: /svelte-sheet/ }).tap();
		await page.waitForURL('**/svelte-sheet/');
	});
});

test('svelte-sheet’s home: its sheet is the library, and it works when pressed', async () => {
	await on('/svelte-sheet/', {}, async (page) => {
		assert.equal(await page.title(), 'svelte-sheet: a spreadsheet for Svelte');
		assert.equal(await page.locator('h1').textContent(), 'A spreadsheet for Svelte.');
		const shown = await cells(page);
		for (const text of ['Notebooks', '€540.00', '€1,075.00', '920']) {
			assert.ok(shown.includes(text), `${text} is not on the sheet: ${shown.join(' | ')}`);
		}
		// The reader came to read: the sheet has not taken the keys, and the arrows are the page's.
		assert.equal(
			await page.evaluate(() => document.activeElement === document.body),
			true,
			'something took the focus when the page opened'
		);
		await picture(page, 'sheet-home-light');
		// A press on a cell gives the sheet the keys: B2 (column A is 140 wide), then a number.
		await press(page, 140, 112, 1);
		await page.keyboard.type('240');
		await page.keyboard.press('Enter');
		await page.waitForFunction(() =>
			[...document.querySelectorAll('.ks-cell')].some(
				(cell) => cell.textContent?.trim() === '€1,615.00'
			)
		);
		const after = await cells(page);
		assert.ok(after.includes('€1,080.00') && after.includes('1040'), after.join(' | '));
		// The toolbar is the example's, and it works here too: undo takes the number back.
		await page.getByRole('button', { name: 'Undo' }).click();
		await page.waitForFunction(() =>
			[...document.querySelectorAll('.ks-cell')].some(
				(cell) => cell.textContent?.trim() === '€1,075.00'
			)
		);
		assert.equal(await scrollsSideways(page), false);
		// The sections under it: the first across the row with its code beside it.
		assert.deepEqual(await page.locator('.home-sections h2').allTextContents(), [
			'Start',
			'How it is built',
			'Where it stands'
		]);
		const text = (await page.locator('.beside-text').boundingBox())!;
		const code = (await page.locator('.beside-code').boundingBox())!;
		assert.ok(code.x > text.x + text.width, 'the code does not stand beside its section');
		await page.getByRole('link', { name: 'Getting started' }).first().click();
		await page.waitForURL('**/svelte-sheet/docs/start/');
	});
	await on('/svelte-sheet/', DARK, async (page) => {
		const sheet = await page.evaluate(
			() => getComputedStyle(document.querySelector('.ks-root')!).backgroundColor
		);
		assert.equal(sheet, 'rgb(38, 36, 32)');
		await picture(page, 'sheet-home-dark');
	});
});

test('svelte-sheet: every example on the scripting page runs the code it shows', async () => {
	await on('/svelte-sheet/docs/scripting/', {}, async (page) => {
		const buttons = page.getByRole('button', { name: 'Run' });
		const answers = page.locator('article [aria-live="polite"]');
		assert.equal(await buttons.count(), 7);
		// The sheet keeps the height the page gives it (320px here) and scrolls inside itself.
		const sheet = (await page.locator('.live-sheet').boundingBox())!;
		assert.equal(sheet.height, 320);
		// The sheet stays at the top of the screen while the page scrolls under it, so an example
		// is brought to the bottom of the screen, where a reader has it, before its button is pressed.
		const run = async (at: number) => {
			await buttons.nth(at).evaluate((button) => button.scrollIntoView({ block: 'end' }));
			await buttons.nth(at).click();
		};
		assert.deepEqual(await cells(page), []);
		await run(0);
		await page.waitForFunction(() => document.querySelectorAll('.ks-cell').length === 15);
		assert.ok((await cells(page)).includes('€900.00'));
		await run(1);
		assert.equal(await answers.nth(1).textContent(), 'B2 is 240, and the selection went on to B3.');
		assert.ok((await cells(page)).includes('€1,440.00'));
		await run(2);
		assert.equal(await answers.nth(2).textContent(), 'D2:D4 is selected.');
		assert.ok((await cells(page)).includes('$1,440'));
		// A row put in above the pens: the totals move down a row, and their range grows with it.
		await run(3);
		assert.equal(
			await answers.nth(3).textContent(),
			'The totals stand in row 5 now, and B5 reads =SUM(B2:B4).'
		);
		assert.ok((await cells(page)).includes('Envelopes'));
		assert.ok((await cells(page)).includes('$1,615'));
		await run(4);
		assert.equal(await answers.nth(4).textContent(), '3 records written, 0 removed.');
		assert.ok((await cells(page)).includes('Average price'));
		await run(5);
		assert.match(
			(await answers.nth(5).textContent()) ?? '',
			/^A1:D7: 7 rows, kept as \d+ records\.$/
		);
		await picture(page, 'sheet-docs-scripting-light');
		await run(6);
		await page.waitForFunction(
			() =>
				![...document.querySelectorAll('.ks-cell')].some((cell) =>
					cell.textContent?.includes('Average')
				)
		);
		// The code shown is the file that ran.
		assert.match(
			(await page.locator('pre.shiki').first().textContent()) ?? '',
			/editor\.sheet\.setInputs\(/
		);
	});
});

test('svelte-sheet: every example on the kinds page runs the code it shows, and the page’s own kind is drawn', async () => {
	await on('/svelte-sheet/docs/kinds/', {}, async (page) => {
		const buttons = page.getByRole('button', { name: 'Run' });
		const answers = page.locator('article [aria-live="polite"]');
		assert.equal(await buttons.count(), 4);
		// An example is brought to the bottom of the screen, under the sheet, before it is run.
		const run = async (at: number) => {
			await buttons.nth(at).evaluate((button) => button.scrollIntoView({ block: 'end' }));
			await buttons.nth(at).click();
		};
		const sheet = page.locator('.ks-root').first();
		assert.deepEqual(await cells(page), []);
		// The library's own kinds: boxes, lists, and a graph copied down with its range.
		await run(0);
		assert.equal(await answers.nth(0).textContent(), 'G3 draws D3:F3.');
		await sheet.locator('.ks-check').first().waitFor();
		assert.equal(await sheet.locator('.ks-check').count(), 2);
		assert.equal(await sheet.locator('.ks-check[data-on]').count(), 1);
		assert.equal(await sheet.locator('.ks-drop-caret').count(), 2);
		assert.deepEqual(
			await sheet
				.locator('.ks-spark polyline')
				.evaluateAll((lines) => lines.map((line) => line.getAttribute('points'))),
			['0,100 50,0 100,66.67', '0,40 50,100 100,0']
		);
		// The sheet is the library: a press on a box ticks it, a list opens at its caret.
		await sheet.locator('.ks-check:not([data-on])').click();
		assert.equal(await sheet.locator('.ks-check[data-on]').count(), 2);
		await sheet.locator('.ks-drop-caret').last().click();
		await sheet.locator('.ks-picker').waitFor();
		await sheet.locator('.ks-option', { hasText: 'Done' }).click();
		assert.equal(await sheet.locator('.ks-picker').count(), 0);
		assert.ok((await cells(page)).includes('Done'));
		// The page's own kind, set on two cells: three stars each, two of them given in H2.
		await run(1);
		assert.equal(await answers.nth(1).textContent(), 'H2:H3 are ratings. H2 holds 2.');
		const stars = sheet.locator('.ks-cell[data-cell="rating"] button');
		await stars.first().waitFor();
		assert.equal(await stars.count(), 6);
		assert.equal(await sheet.locator('.ks-cell[data-cell="rating"] button.given').count(), 2);
		// Its view writes through the editor: a press on the third star gives three.
		await stars.nth(2).click();
		assert.equal(await sheet.locator('.ks-cell[data-cell="rating"] button.given').count(), 3);
		await picture(page, 'sheet-docs-kinds-light');
		// Nine stars of three: refused from code, kept and marked when typed.
		await run(2);
		assert.equal(
			await answers.nth(2).textContent(),
			'Written by code: value_invalid. Typed: kept, and H3 is marked (true).'
		);
		assert.equal(await sheet.locator('.ks-cell[data-invalid]').count(), 1);
		assert.equal(
			await sheet
				.locator('.ks-cell[data-invalid]')
				.textContent()
				.then((t) => t?.trim()),
			'9'
		);
		// Coloured by their trend: the first week ends above where it began, the second below.
		await run(3);
		assert.equal(await answers.nth(3).textContent(), 'G2 stands up, G3 stands down.');
		assert.deepEqual(
			await sheet
				.locator('.ks-cell[data-cell="sparkline"]')
				.evaluateAll((graphs) =>
					graphs.map((graph) => [
						graph.getAttribute('data-tone'),
						getComputedStyle(graph.querySelector('polyline')!).stroke
					])
				),
			[
				['up', 'rgb(47, 125, 82)'],
				['down', 'rgb(178, 58, 46)']
			]
		);
		// The code shown is the files that ran: the kind's class, its view, its plugin.
		const shown = (await page.locator('pre.shiki').allTextContents()).join('\n');
		assert.match(shown, /class RatingCellUtil extends CellUtil<RatingProps>/);
		assert.match(shown, /editor\.setValue\(cell, i \+ 1\)/);
		assert.match(shown, /views: \{ rating: RatingView \}/);
	});
});

test('svelte-sheet: the formulas work out, the functions are the engine’s, the reference is the source', async () => {
	await on('/svelte-sheet/docs/formulas/', {}, async (page) => {
		const shown = await cells(page);
		for (const text of ['64', 'Units: 120', '3.33', 'more', '#DIV/0!', 'none', '#CYCLE!']) {
			assert.ok(shown.includes(text), `${text} is not on the sheet: ${shown.join(' | ')}`);
		}
		assert.ok(shown.includes('=2^3^2'));
		assert.equal((await page.locator('.live-sheet').boundingBox())!.height, 440);
		const names = await page.locator('.functions code').allTextContents();
		assert.equal(names.length, 33);
		assert.ok(names.includes('SUMIF') && names.includes('IFERROR'));
		await picture(page, 'sheet-docs-formulas-light');
	});
	await on('/svelte-sheet/docs/formulas/', DARK, async (page) => {
		await picture(page, 'sheet-docs-formulas-dark');
	});
	await on('/svelte-sheet/docs/reference/', {}, async (page) => {
		const text = (await page.locator('article').textContent()) ?? '';
		for (const member of ['key(', 'type(text', 'loadDocument(', 'setInputs(', 'readonly anchor']) {
			assert.ok(text.includes(member), `${member} is not in the reference`);
		}
		assert.match(text, /Keeps the entry being typed\. True when there was one\./);
		assert.deepEqual(await page.locator('article h3').allTextContents(), [
			'State',
			'Reading',
			'Kinds',
			'Document',
			'Selecting',
			'Typing',
			'Changing',
			'Copying',
			'Rows and columns',
			'State',
			'Reading',
			'Writing',
			'Rows and columns'
		]);
		// The places a link can point at inside the page are the ones it had.
		for (const id of ['editor', 'sheet', 'cellutil', 'components', 'functions', 'component-Grid']) {
			assert.equal(await page.locator(`#${id}`).count(), 1, `#${id} is gone`);
		}
	});
	await on('/svelte-sheet/docs/features/', {}, async (page) => {
		const text = (await page.locator('article').textContent()) ?? '';
		assert.match(text, /How it was checked/);
		assert.equal(await scrollsSideways(page), false);
	});
});

/** The titles of the cards a page's (first) board shows, in the order they are drawn. */
const cardTitles = (page: Page) =>
	page.evaluate(() =>
		[...document.querySelectorAll('.kb-root .kb-card')].map((card) =>
			(card as HTMLElement).innerText.replace(/\s+/g, ' ').trim()
		)
	);

test('svelte-board’s home: its board is the library, and a card moves with the keys', async () => {
	await on('/svelte-board/', {}, async (page) => {
		assert.equal(await page.title(), 'svelte-board: a kanban board for Svelte');
		assert.equal(await page.locator('h1').textContent(), 'A kanban board for Svelte.');
		const before = await cardTitles(page);
		assert.equal(before[0], 'Drag me to Doing');
		// Picked up with Space, carried a column to the right, put down: the board draws it there.
		// (A board that is drawn once and never again is what a built app got from 0.1.1.)
		await page.locator('.kb-card').first().focus();
		await page.keyboard.press('Space');
		await page.keyboard.press('ArrowRight');
		await page.keyboard.press('Space');
		await page.waitForFunction(
			(first) => document.querySelector('.kb-root .kb-card')?.textContent?.trim() !== first,
			before[0]
		);
		const after = await cardTitles(page);
		assert.notDeepEqual(after, before);
		assert.deepEqual([...after].sort(), [...before].sort());
		await picture(page, 'board-home-light');
	});
});

test('svelte-board: the first example on the scripting page fills the board it shows', async () => {
	await on('/svelte-board/docs/scripting/', {}, async (page) => {
		assert.deepEqual(await cardTitles(page), []);
		await page.getByRole('button', { name: 'Run' }).first().click();
		await page.locator('.kb-root .kb-card').first().waitFor();
		assert.deepEqual(await cardTitles(page), ['Sketch', 'Build', 'Test']);
		await picture(page, 'board-docs-scripting-light');
	});
});

test('svelte-draw’s home: its board is the library, and a shape can be dragged', async () => {
	await on('/svelte-draw/', {}, async (page) => {
		assert.equal(await page.title(), 'svelte-draw: an infinite canvas for Svelte');
		assert.equal(await page.locator('h1').textContent(), 'An infinite canvas for Svelte.');
		await page.locator('.kd-shape').first().waitFor();
		assert.equal(await page.locator('.kd-shape').count(), 7);
		const text = (await page.locator('.kd-root').textContent()) ?? '';
		assert.match(text, /Draw on this page/);
		// The board is the page's own paper: the site's ground, not the library's default.
		const ground = await page.evaluate(() =>
			getComputedStyle(document.querySelector('.kd-root')!).getPropertyValue('--kd-ground')
		);
		assert.notEqual(ground.trim(), '');
		await picture(page, 'draw-home-light');
		// Drag the first note: it moves, so the board is alive.
		const note = page.locator('.kd-shape').first();
		const before = (await note.boundingBox())!;
		await page.mouse.move(before.x + before.width / 2, before.y + before.height / 2);
		await page.mouse.down();
		await page.mouse.move(before.x + before.width / 2 + 60, before.y + before.height / 2 + 30, {
			steps: 6
		});
		await page.mouse.up();
		const moved = (await note.boundingBox())!;
		assert.ok(Math.abs(moved.x - before.x - 60) < 4, `the note moved by ${moved.x - before.x}`);
		assert.deepEqual(await page.locator('.home-sections h2').allTextContents(), [
			'Start',
			'How it is built',
			'Where it stands'
		]);
		assert.equal(await scrollsSideways(page), false);
	});
	await on('/svelte-draw/', DARK, async (page) => {
		await page.locator('.kd-shape').first().waitFor();
		await picture(page, 'draw-home-dark');
	});
});

test('svelte-draw: the examples run the code they show, and the plugin on its page works', async () => {
	await on('/svelte-draw/docs/scripting/', {}, async (page) => {
		const buttons = page.getByRole('button', { name: 'Run' });
		assert.equal(await buttons.count(), 5);
		assert.equal(await page.locator('.kd-shape').count(), 0);
		await buttons.nth(0).evaluate((button) => button.scrollIntoView({ block: 'end' }));
		await buttons.nth(0).click();
		// Two shapes and the arrow between them.
		await page.waitForFunction(() => document.querySelectorAll('.kd-shape').length === 3);
		assert.match((await page.locator('pre.shiki').first().textContent()) ?? '', /createShape\(/);
		await picture(page, 'draw-docs-scripting-light');
	});
	await on('/svelte-draw/docs/plugins/', {}, async (page) => {
		await page.locator('.kd-shape').first().waitFor();
		const before = await page.locator('.kd-shape').count();
		// Three notes and three dots.
		assert.equal(before, 6);
		await page.getByRole('radio', { name: 'Vote' }).click();
		const board = (await page.locator('.live-canvas').boundingBox())!;
		await page.mouse.click(board.x + board.width / 2, board.y + 60);
		await page.waitForFunction(
			(count) => document.querySelectorAll('.kd-shape').length === count + 1,
			before
		);
		// The three files of the plugin are shown as they are.
		const shown = await page.locator('article pre.shiki').allTextContents();
		assert.ok(shown.some((code) => code.includes('class DotUtil extends ShapeUtil')));
		assert.ok(shown.some((code) => code.includes('fill="var(--kd-color)"')));
		assert.ok(shown.some((code) => code.includes('export const dotPlugin')));
		await picture(page, 'draw-docs-plugins-light');
	});
	await on('/svelte-draw/docs/plugins/', DARK, async (page) => {
		await page.locator('.kd-shape').first().waitFor();
		await picture(page, 'draw-docs-plugins-dark');
	});
	await on('/svelte-draw/docs/reference/', {}, async (page) => {
		const text = (await page.locator('article').textContent()) ?? '';
		for (const member of ['createShape(', 'defaultProps', 'onPointerDown']) {
			assert.ok(text.includes(member), `${member} is not in the reference`);
		}
		for (const id of ['editor', 'shape-util', 'state-node', 'components', 'component-Canvas']) {
			assert.equal(await page.locator(`#${id}`).count(), 1, `#${id} is gone`);
		}
	});
});

test('each demo is beside its library’s pages, and is the app', async () => {
	await on('/svelte-sheet/', {}, async (page) => {
		await page.getByRole('link', { name: 'Open the full demo' }).click();
		await page.waitForURL('**/svelte-sheet/demo/');
		await page.locator('.ks-root').waitFor();
		assert.ok((await cells(page)).includes('Notebooks'));
		// There the sheet is what the screen is for: it has the keys from the start.
		assert.equal(
			await page.evaluate(() => document.activeElement?.classList.contains('ks-entry')),
			true
		);
		await picture(page, 'sheet-demo');
	});
	await on('/svelte-draw/', {}, async (page) => {
		await page.getByRole('link', { name: 'Open the full demo' }).click();
		await page.waitForURL('**/svelte-draw/demo/**');
		await page.locator('.kd-root').waitFor();
		// (A shape's own element has no size: what is seen is drawn inside it.)
		await page.locator('.kd-shape').first().waitFor({ state: 'attached' });
		assert.ok((await page.locator('.kd-shape').count()) > 3, 'the demo’s first board is empty');
		await picture(page, 'draw-demo');
	});
});

test('an address with no page says so, and shows the way back: to the library below one, to the list otherwise', async () => {
	for (const [path, link] of [
		['/svelte-sheet/docs/nothing-here/', 'Introduction'],
		['/nothing-here/', 'All libraries']
	]) {
		const page = await open(browser, path);
		try {
			await page.locator('h1').waitFor();
			assert.equal(await page.locator('h1').textContent(), 'There is no page here.');
			assert.equal(await page.locator('main').getByRole('link', { name: link }).count(), 1);
		} finally {
			await page.context().close();
		}
	}
});
