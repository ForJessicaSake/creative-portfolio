<script lang="ts">
	import { channels, companies, projects, skillGroups } from '#lib/data.ts';
	import Seo from '#lib/Seo.svelte';
</script>

<Seo
	title="Journal — Jessica Ekpo"
	description="An alternate journal view of Jessica Ekpo's portfolio."
	index={false}
/>

<div class="min-h-screen bg-page px-5 py-6 text-ink sm:px-8">
	<header class="mx-auto flex max-w-[1120px] items-end justify-between gap-4 border-b border-ink/25 pb-4">
		<div>
			<p class="font-mono text-[12px] text-muted">Frontend & product systems · 4+ yrs</p>
			<h1 class="font-mono text-[32px] leading-[38px] font-medium tracking-[-0.8px] sm:text-[48px] sm:leading-[54px] sm:tracking-[-1.3px]">
				JESSICA
			</h1>
		</div>
		<a href="/work" class="rounded-full border border-ink px-3 py-1 font-mono text-[12px] hover:bg-button hover:text-card">
			Surprise entry
		</a>
	</header>

	<nav class="mx-auto mt-4 flex max-w-[1120px] flex-wrap gap-2">
		{#each [['Company', '/work'], ['Swapr FX', '/swapr'], ['Chess', '/about'], ['Oriel', 'https://oriel-1j.vercel.app/'], ['Builds', '/work'], ['Feast', '/writing']] as [label, href] (label)}
			<a href={href} class="font-script text-[16px] italic hover:underline">{label}</a>
		{/each}
	</nav>

	<main class="mx-auto mt-6 flex max-w-[1120px] flex-col gap-4">
		<article class="rounded-2xl border border-ink bg-card p-5 sm:p-6">
			<p class="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">Curator’s note · Archive 04</p>
			<h2 class="mt-2 max-w-[18ch] font-mono text-[28px] leading-[34px] font-medium tracking-[-0.5px]">
				Software engineer building real products people actually use.
			</h2>
			<p class="mt-3 max-w-[42rem] text-[18px] leading-[25px] text-muted">
				I like complicated problems, especially the kind that look simple once they’ve been solved well.
				Fintech, SaaS, events, and developer tools. When the laptop is closed, Lichess.
			</p>
			<a href="/work" class="mt-4 inline-block font-mono text-[14px] hover:underline">Open full work archive →</a>
		</article>

		<section class="rounded-2xl border border-ink bg-card p-5 sm:p-6">
			<h2 class="font-mono text-[18px] font-medium">01 · Career journey</h2>
			<ul class="mt-4 divide-y divide-ink/10">
				{#each companies as job (job.name)}
					<li class="grid gap-1 py-3 sm:grid-cols-[160px_1fr]">
						<p class="font-mono text-[12px] text-muted">{job.dates}</p>
						<div>
							<p class="font-mono text-[16px] font-medium">{job.name}</p>
							<p class="text-[15px] leading-[22px] text-muted">{job.role}</p>
						</div>
					</li>
				{/each}
			</ul>
		</section>

		<section>
			<div class="mb-3 flex items-baseline justify-between">
				<h2 class="font-mono text-[18px] font-medium">02 · Independent</h2>
				<p class="font-script text-[16px] italic">Solo builds</p>
			</div>
			<div class="grid gap-4 sm:grid-cols-2">
				{#each projects as project (project.name)}
					<a href={project.href} class="rounded-2xl border border-ink bg-card p-5 hover:-translate-y-0.5">
						<h3 class="font-mono text-[18px] font-medium">{project.name}</h3>
						<p class="mt-2 text-[15px] leading-[22px] text-muted">{project.summary}</p>
					</a>
				{/each}
			</div>
		</section>

		<section class="rounded-2xl border border-ink bg-card p-5 sm:p-6">
			<h2 class="font-mono text-[18px] font-medium">03 · Skills & stack</h2>
			<div class="mt-4 grid gap-4 sm:grid-cols-3">
				{#each skillGroups as group (group.title)}
					<div>
						<h3 class="font-mono text-[14px]">{group.title}</h3>
						<p class="mt-1 text-[14px] leading-[20px] text-muted">{group.items}</p>
					</div>
				{/each}
			</div>
		</section>

		<footer class="flex flex-wrap items-center justify-between gap-3 border-t border-ink/20 py-4 font-mono text-[13px]">
			<p>
				{#each channels as channel, index (channel.name)}
					{#if index > 0}
						·
					{/if}
					<a class="hover:underline" href={channel.href}>{channel.name}</a>
				{/each}
			</p>
			<a href="/contact" class="hover:underline">Open contact →</a>
		</footer>
	</main>
</div>
