/*
 * What the site does to a Markdown page's HTML tree (rehype plugins for mdsvex).
 */

interface Node {
	type?: string;
	tagName?: string;
	value?: string;
	properties?: Record<string, unknown>;
	children?: Node[];
}

const element = (tagName: string, className: string, children: Node[]): Node => ({
	type: 'element',
	tagName,
	properties: { className: [className] },
	children
});

const isBlank = (node: Node) => node.type === 'text' && !node.value?.trim();
/** A highlighted code block: the highlighter's HTML, set in by mdsvex as it is. */
const isCode = (node: Node) => node.type === 'raw' && /^\{@html `<pre/.test(node.value ?? '');

/**
 * Puts every table into a `div.table-scroll`, so a wide table scrolls inside itself and never
 * the page (prose.css).
 */
export const scrollTables = () => {
	const walk = (node: Node) => {
		if (!node.children) return;
		node.children = node.children.map((child) => {
			if (child.type === 'element' && child.tagName === 'table') {
				return element('div', 'table-scroll', [child]);
			}
			walk(child);
			return child;
		});
	};
	return walk;
};

/**
 * The sections of a library's home page (the manifest's `home.sections`): each `##` heading
 * and what follows it becomes a `section`, laid out two to a row. The first spans the row, and
 * when it ends with a code block, the code stands beside its text. A paragraph that is nothing
 * but a link is the way on from its section.
 */
export const homeSections = () => (tree: Node) => {
	const before: Node[] = [];
	const sections: Node[][] = [];
	for (const node of tree.children ?? []) {
		if (node.type === 'element' && node.tagName === 'h2') sections.push([node]);
		else if (sections.length > 0) sections.at(-1)!.push(node);
		else before.push(node);
	}
	for (const section of sections) {
		for (const node of section) {
			const parts = (node.children ?? []).filter((child) => !isBlank(child));
			if (node.tagName === 'p' && parts.length === 1 && parts[0].tagName === 'a') {
				node.properties = { ...node.properties, className: ['more'] };
			}
		}
	}
	tree.children = [
		...before,
		...sections.map((nodes, at) => {
			const last = nodes.findLastIndex((node) => !isBlank(node));
			if (at === 0 && last > 0 && isCode(nodes[last])) {
				return element('section', 'wide', [
					element('div', 'beside-text', nodes.slice(0, last)),
					element('div', 'beside-code', nodes.slice(last))
				]);
			}
			return element('section', at === 0 ? 'wide' : 'half', nodes);
		})
	];
};
