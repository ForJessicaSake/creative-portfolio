<script lang="ts">
	import ArchiveShell from '#lib/ArchiveShell.svelte';
	import Seo from '#lib/Seo.svelte';
	import { person, writings } from '#lib/data.ts';
	import { pageMeta } from '#lib/site.ts';
</script>

<Seo title={pageMeta('/writing').title} description={pageMeta('/writing').description} />

<ArchiveShell eyebrow="Archive 03 · Notes from the desk" title="Technical Writing">
	<div class="mb-4 flex gap-4">
		<img src="/objects/notebook.jpg" alt="" class="h-24 w-24 rounded-xl object-contain" />
		<img src="/objects/lamp.jpg" alt="" class="h-24 w-24 rounded-xl object-contain" />
	</div>
	<div class="flex flex-col gap-4">
		{#each writings as piece (piece.no)}
			<a
				href={piece.href}
				target="_blank"
				rel="noreferrer"
				class="card-lift block rounded-2xl border border-ink bg-card p-5 sm:p-6"
			>
				<div class="flex items-start justify-between gap-4">
					<p class="rounded-full bg-chip px-2.5 py-1 font-mono text-[11px] tracking-[0.08em] uppercase">
						No. {piece.no} · {piece.meta}
					</p>
					<span aria-hidden="true" class="font-mono text-[18px]">↗</span>
				</div>
				<h2 class="mt-4 font-mono text-[26px] leading-[32px] font-medium tracking-[-0.5px] sm:text-[30px] sm:leading-[36px]">
					{piece.title}
				</h2>
				<p class="mt-3 max-w-[46rem] text-[18px] leading-[25px] text-muted">{piece.summary}</p>
			</a>
		{/each}
	</div>

	<div class="mt-4 grid gap-4 md:grid-cols-3">
		<a
			href={person.hashnode}
			target="_blank"
			rel="noreferrer"
			class="card-lift rounded-2xl bg-button p-5 text-card"
		>
			<p class="font-mono text-[11px] tracking-[0.12em] uppercase">Ongoing</p>
			<h2 class="mt-2 font-mono text-[22px] leading-[28px] font-medium">Hashnode</h2>
			<p class="mt-2 text-[15px] leading-[22px] text-card/80">Notes at forjessicasake.hashnode.dev.</p>
			<p class="mt-4 font-mono text-[13px] underline">Read publication →</p>
		</a>
	</div>
</ArchiveShell>
