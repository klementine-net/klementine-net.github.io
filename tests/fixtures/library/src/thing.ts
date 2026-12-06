/** A thing with a name. */
export class Thing {
	/** The thing's name, as `text`. */
	readonly name: string;
	#secret = 1;

	constructor(name: string) {
		this.name = name;
	}

	// ── Reading ─────────────────────────────────────────────────────────────────────────────

	/**
	 * Says the name.
	 *
	 * A second paragraph, with a <tag>.
	 *
	 * @example thing.say()
	 */
	say(loud = false): string {
		return loud ? this.name.toUpperCase() : this.name;
	}

	private hidden() {
		return this.#secret;
	}

	// ── Writing ─────────────────────────────────────────────────────────────────────────────

	/** Renames it. */
	rename(name: string): Thing {
		return new Thing(name + this.hidden());
	}
}
