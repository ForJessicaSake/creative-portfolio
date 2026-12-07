<script lang="ts">
	import { page } from '$app/state';
	import { channels, pages } from '#lib/data.ts';
	import { linkAttrs } from '#lib/links.ts';
	import type { Snippet } from 'svelte';

	let {
		eyebrow,
		title,
		script,
		children
	}: {
		eyebrow: string;
		title: string;
		script?: string;
		children: Snippet;
	} = $props();

	const path = $derived(page.url.pathname);
</script>

<div class="min-h-screen bg-page text-ink">
	<div class="mx-auto flex min-h-screen max-w-[1280px]">
		<aside class="hidden w-[220px] shrink-0 flex-col border-r border-ink/20 px-7 py-8 lg:flex">
			<p class="font-mono text-[11px] tracking-[0.14em] uppercase">Archive Index</p>
			<p class="mt-1 text-right font-mono text-[11px] text-muted">Lagos, NG</p>
			<div class="mt-8 border-t border-ink/30 pt-4">
				<p class="font-mono text-[12px]">
					Archive Pages
					<span class="float-right text-muted">({pages.length})</span>
				</p>
				<nav class="mt-3 flex flex-col gap-2">
					{#each pages as item (item.href)}
						<a
							href={item.href}
							class="nav-link font-mono text-[13px] leading-5 {path === item.href ? 'is-current' : ''}"
						>
							{item.label}
						</a>
					{/each}
				</nav>
			</div>
			<div class="mt-8 border-t border-ink/30 pt-4">
				<p class="font-mono text-[12px]">
					Direct Links
					<span class="float-right text-muted">({channels.length})</span>
				</p>
				<nav class="mt-3 flex flex-col gap-2 font-mono text-[13px]">
					{#each channels as channel (channel.name)}
						<a class="nav-link" href={channel.href} {...linkAttrs(channel.href)}>{channel.name}</a>
					{/each}
				</nav>
			</div>
			<a href="/archive" class="mt-auto pt-10 font-mono text-[13px] hover:underline">
				Switch to Journal View →
			</a>
		</aside>

		<main class="min-w-0 flex-1 px-5 py-6 sm:px-8 lg:px-10 lg:py-8">
			<nav class="mb-6 flex flex-wrap gap-2 lg:hidden" aria-label="Archive">
				{#each pages as item (item.href)}
					<a
						href={item.href}
						class="pressable rounded-full border border-ink px-3 py-1 font-mono text-[12px] {path === item.href
							? 'bg-button text-card'
							: 'hover:bg-button hover:text-card'}"
					>
						{item.short}
					</a>
				{/each}
			</nav>

			<header class="border-b border-ink/25 pb-4">
				<div class="flex items-start justify-between gap-4">
					<div>
						<p class="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">{eyebrow}</p>
						<h1
							class="page-title mt-2 font-mono text-[32px] leading-[38px] font-medium tracking-[-0.6px] sm:text-[40px] sm:leading-[46px] sm:tracking-[-1px]"
						>
							{title}
						</h1>
					</div>
					{#if script}
						<p class="hidden font-script text-[16px] leading-[22px] italic sm:block">{script}</p>
					{/if}
				</div>
			</header>

			<div class="pt-6">
				{@render children()}
			</div>
		</main>
	</div>
</div>
