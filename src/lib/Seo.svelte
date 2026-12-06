<script lang="ts">
	import { page } from '$app/state';

	let {
		title,
		description,
		index = true
	}: {
		title: string;
		description: string;
		index?: boolean;
	} = $props();

	const canonical = $derived(`${page.url.origin}${page.url.pathname}`);
	const image = $derived(`${page.url.origin}/portrait.jpg`);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta name="author" content="Jessica Ekpo" />
	<meta name="robots" content={index ? 'index,follow' : 'noindex,follow'} />
	<link rel="canonical" href={canonical} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="Jessica Ekpo" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={image} />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />
	<meta name="twitter:creator" content="@forjessicasake" />
</svelte:head>
