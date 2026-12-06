<script lang="ts">
	/**
	 * Box: a box around what it is given.
	 */
	let { children } = $props();
</script>

<div>{@render children?.()}</div>
