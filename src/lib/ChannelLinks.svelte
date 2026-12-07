<script lang="ts">
	import { channels } from '#lib/data.ts';
	import { linkAttrs } from '#lib/links.ts';

	let { variant }: { variant: 'nav' | 'home' | 'names' } = $props();
</script>

{#each channels as channel (channel.name)}
	{#if variant === 'nav'}
		<a class="nav-link" href={channel.href} {...linkAttrs(channel.href)}>{channel.name}</a>
	{:else if variant === 'home'}
		<a
			href={channel.href}
			{...linkAttrs(channel.href)}
			class="link-move py-1 font-mono text-[11px] leading-4 tracking-[0.4px] break-words hover:underline"
		>
			{channel.home}
		</a>
	{:else}
		<a href={channel.href} {...linkAttrs(channel.href)} class="font-mono text-[11px] underline">
			{channel.name}
		</a>
	{/if}
{/each}
