<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import { personGraph } from '#lib/site.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
	const jsonLd = JSON.stringify(personGraph);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	{@html `<script type="application/ld+json">${jsonLd}</script>`}
</svelte:head>

{@render children()}
