<script lang="ts">
	import ArchiveShell from '#lib/ArchiveShell.svelte';
	import { linkAttrs } from '#lib/links.ts';

	let {
		eyebrow,
		title,
		script,
		image,
		imageAlt,
		lede,
		role,
		stack,
		links,
		sections,
		takeaway
	}: {
		eyebrow: string;
		title: string;
		script?: string;
		image: string;
		imageAlt: string;
		lede: string;
		role: string;
		stack: string;
		links: { href: string; label: string }[];
		sections: { kicker: string; title: string; body: string }[];
		takeaway: { kicker: string; title: string; body: string };
	} = $props();
</script>

<ArchiveShell {eyebrow} {title} {script}>
	<div class="grid gap-4 lg:grid-cols-[1.4fr_0.7fr]">
		<article class="rounded-2xl border border-ink bg-card p-5 sm:p-6">
			<img src={image} alt={imageAlt} class="mb-5 h-[220px] w-full rounded-xl object-cover sm:h-[280px]" />
			<p class="text-[18px] leading-[25px] text-muted">{lede}</p>
		</article>
		<aside class="rounded-2xl border border-ink bg-warm p-5 sm:p-6">
			<p class="font-mono text-[11px] tracking-[0.14em] uppercase">Project spec</p>
			<dl class="mt-4 space-y-4 border-t border-ink/20 pt-4 text-[15px] leading-[22px]">
				<div>
					<dt class="text-muted">Role</dt>
					<dd class="font-mono text-[16px]">{role}</dd>
				</div>
				<div>
					<dt class="text-muted">Stack</dt>
					<dd class="font-mono text-[16px]">{stack}</dd>
				</div>
			</dl>
			<div class="mt-8 flex flex-col gap-2">
				{#each links as link (link.href)}
					<a href={link.href} {...linkAttrs(link.href)} class="font-mono text-[14px] hover:underline">
						{link.label}
					</a>
				{/each}
			</div>
		</aside>
	</div>

	<div class="mt-4 grid gap-4 lg:grid-cols-2">
		{#each sections as section (section.title)}
			<article class="rounded-2xl border border-ink bg-card p-5 sm:p-6">
				<p class="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">{section.kicker}</p>
				<h2 class="mt-2 font-mono text-[28px] leading-[34px] font-medium tracking-[-0.6px]">{section.title}</h2>
				<p class="mt-3 text-[18px] leading-[25px] text-muted">{section.body}</p>
			</article>
		{/each}
	</div>

	<article class="mt-4 rounded-2xl bg-button p-5 text-card sm:p-6">
		<p class="font-mono text-[11px] tracking-[0.14em] uppercase opacity-80">{takeaway.kicker}</p>
		<p class="mt-2 font-mono text-[26px] leading-[34px] font-medium tracking-[-0.5px] sm:text-[28px]">
			{takeaway.title}
		</p>
		<p class="mt-3 max-w-[46rem] text-[18px] leading-[25px] text-card/80">{takeaway.body}</p>
	</article>
</ArchiveShell>
