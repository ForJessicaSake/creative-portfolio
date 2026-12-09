<script lang="ts">
	import ArchiveShell from '#lib/ArchiveShell.svelte';
	import Seo from '#lib/Seo.svelte';
	import { person, skillGroups } from '#lib/data.ts';
	import { pageMeta } from '#lib/site.ts';
</script>

<Seo title={pageMeta('/about').title} description={pageMeta('/about').description} />

<ArchiveShell eyebrow="Archive 04 · The person behind the screen" title="About Jessica" script="Software Engineer · 4+ Years">
	<div class="grid items-start gap-6 lg:grid-cols-12">
		<article class="card-lift rounded-xl border border-ink bg-card p-6 lg:col-span-7">
			<p class="inline-block rounded-full bg-chip px-2 py-0.5 font-mono text-[11px] tracking-[0.4px] uppercase">
				Origin & craft
			</p>
			<h2 class="mt-4 font-mono text-[28px] leading-[34px] font-medium tracking-[-0.25px]">
				Technically sound, without making anyone think about the engineering.
			</h2>
			<p class="mt-4 text-[16px] leading-[25px] text-muted">
				I’m a software engineer with 4+ years of production software behind me, across fintech, SaaS,
				event platforms, and developer tools. Financial and reconciliation workflows, RBAC dashboards,
				subscriptions, booking systems, and the tools other engineers ship with.
			</p>
			<p class="mt-4 text-[16px] leading-[25px] text-muted">
				I like complicated problems, especially the kind that look simple once they’ve been solved well.
				That means owning a feature from the conversation with product and design through the tests and
				the fix in production.
			</p>
		</article>
		<figure class="card-lift flex flex-col gap-2 rounded-xl border border-ink bg-warm p-4 lg:col-span-5">
			<img
				src="/about.jpg"
				alt="Jessica in a navy vest"
				class="h-auto w-full rounded-lg border border-line-soft"
			/>
			<figcaption class="font-script text-[22px] leading-[26px]">Jessica · Lagos</figcaption>
		</figure>
	</div>

	<div class="mt-6 grid items-stretch gap-6 md:grid-cols-2">
		<article class="card-lift flex items-center gap-4 rounded-xl border border-line bg-card p-6">
			<img src="/objects/chess.jpg" alt="" class="h-24 w-24 shrink-0 rounded-xl object-contain" />
			<div>
				<p class="font-mono text-[11px] leading-4 tracking-[0.4px] text-secondary uppercase">Off the keyboard</p>
				<h2 class="mt-1 text-[16px] leading-6 font-bold">Chess</h2>
				<p class="mt-1 text-[14px] leading-[21px] text-muted">
					When I’m not writing or shipping, I’m on
					<a href={person.lichess} class="link-move underline" target="_blank" rel="noreferrer">Lichess</a>,
					mostly bullet. I play it for fun, and it helps me clear my head.
				</p>
			</div>
		</article>
		<article class="card-lift flex items-center gap-4 rounded-xl border border-line bg-card p-6">
			<img src="/objects/mug.jpg" alt="" class="h-24 w-24 shrink-0 rounded-xl object-contain" />
			<div>
				<p class="font-mono text-[11px] leading-4 tracking-[0.4px] text-secondary uppercase">Currently exploring</p>
				<h2 class="mt-1 text-[16px] leading-6 font-bold">Python</h2>
			</div>
		</article>
	</div>

	<section class="mt-4 rounded-2xl border border-ink bg-card p-5 sm:p-6">
		<div class="flex items-baseline justify-between gap-4">
			<h2 class="font-mono text-[28px] leading-[34px] font-medium tracking-[-0.5px]">Skills & Stack</h2>
			<p class="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">{skillGroups.length} categories</p>
		</div>
		<div class="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{#each skillGroups as group (group.title)}
				<div class="skill-cell">
					<h3 class="font-mono text-[15px] font-medium">{group.title}</h3>
					<p class="mt-1 text-[15px] leading-[22px] text-muted">{group.items}</p>
				</div>
			{/each}
		</div>
	</section>
</ArchiveShell>
