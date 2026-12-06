<script lang="ts">
	import Play from 'phosphor-svelte/lib/Play';

	/**
	 * Runner: an example's code, and a button that runs exactly that code. What it answers (or
	 * the error it throws) shows beside the button. `code` is the example's source, highlighted:
	 * `import code from './examples/fill.ts?highlight'`.
	 */
	let {
		code,
		run,
		label = 'Run'
	}: {
		code: string;
		run: () => string | void;
		label?: string;
	} = $props();

	let answer = $state('');
</script>

<div class="my-6">
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- highlighted at build time from the library's own file -->
	{@html code}
	<div class="-mt-2 flex items-center gap-3">
		<button
			type="button"
			class="button"
			data-kind="key"
			onclick={() => {
				try {
					answer = run() ?? '';
				} catch (error) {
					answer = `It stopped: ${(error as Error).message}`;
				}
			}}
		>
			<Play aria-hidden="true" weight="fill" />{label}
		</button>
		<p class="text-label font-normal text-ink2" aria-live="polite">{answer}</p>
	</div>
</div>
