<script lang="ts">
	import ArchiveShell from '#lib/ArchiveShell.svelte';
	import Seo from '#lib/Seo.svelte';
	import { channels, person } from '#lib/data.ts';
	import { linkAttrs } from '#lib/links.ts';
	import { pageMeta } from '#lib/site.ts';

	let copied = $state(false);

	async function copyEmail() {
		await navigator.clipboard.writeText(person.email);
		copied = true;
		setTimeout(() => (copied = false), 1600);
	}

</script>

<Seo title={pageMeta('/contact').title} description={pageMeta('/contact').description} />

<ArchiveShell eyebrow="Archive 05 · Get in touch" title="Contact & Collaborations">
	<div class="grid gap-4 lg:grid-cols-2">
		<article class="card-lift rounded-2xl border border-ink bg-card p-5 sm:p-6">
			<p class="inline-block rounded-full bg-chip px-2.5 py-1 font-mono text-[11px] tracking-[0.1em] uppercase">
				Availability
			</p>
			<h2 class="mt-4 font-mono text-[28px] leading-[34px] font-medium tracking-[-0.6px]">
				Open to thoughtful product teams & engineering collaborations.
			</h2>
			<p class="mt-4 text-[18px] leading-[25px] text-muted">
				Based in Lagos, Nigeria (WAT / UTC+1). Available for frontend, fullstack product engineering,
				and technical writing.
			</p>
			<p class="mt-3 font-mono text-[14px] text-muted">{person.phone}</p>
		</article>

		<article class="card-lift rounded-2xl border border-ink bg-card p-5 sm:p-6">
			<div class="mb-3 flex gap-3">
				<img src="/objects/notebook.jpg" alt="" class="h-16 w-16 rounded-xl object-contain" />
				<img src="/objects/mug.jpg" alt="" class="h-16 w-16 rounded-xl object-contain" />
			</div>
			<h2 class="font-mono text-[28px] leading-[34px] font-medium tracking-[-0.5px]">Start a Conversation</h2>
			<p class="mt-3 text-[18px] leading-[25px] text-muted">
				The fastest way to reach me is directly by email or LinkedIn. No forms.
			</p>
			<div class="mt-5 rounded-2xl border border-ink/20 bg-warm p-4">
				<p class="font-mono text-[11px] tracking-[0.12em] uppercase">Primary email</p>
				<p class="mt-1 font-mono text-[16px]">{person.email}</p>
				<div class="mt-4 flex flex-wrap gap-2">
					<button
						type="button"
						class="pressable rounded-full border border-ink px-4 py-2 font-mono text-[13px] hover:bg-button hover:text-card"
						onclick={copyEmail}
					>
						{copied ? 'Copied' : 'Copy email'}
					</button>
					<a
						href="mailto:{person.email}"
						class="pressable rounded-full bg-button px-4 py-2 font-mono text-[13px] text-card hover:bg-press"
					>
						Open mail app →
					</a>
				</div>
			</div>
		</article>
	</div>

	<div class="mt-4 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
		<article class="card-lift rounded-2xl border border-ink bg-warm p-5 sm:p-6">
			<div class="flex items-baseline justify-between">
				<h2 class="font-mono text-[18px] font-medium">Direct Channels</h2>
				<span class="font-mono text-[12px] text-muted">({channels.length})</span>
			</div>
			<ul class="mt-3 divide-y divide-ink/15">
				{#each channels as channel (channel.name)}
					<li>
						<a
							href={channel.href}
							{...linkAttrs(channel.href)}
							class="link-move flex items-center justify-between py-3 font-mono text-[14px] hover:underline"
						>
							<span>{channel.contact}</span>
							<span aria-hidden="true">↗</span>
						</a>
					</li>
				{/each}
			</ul>
		</article>

		<div>
			<p class="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">Best for</p>
			<div class="mt-3 grid gap-3 sm:grid-cols-2">
				<article class="card-lift rounded-2xl border border-ink bg-card p-4">
					<h3 class="font-mono text-[16px] font-medium">Frontend & fullstack roles</h3>
					<p class="mt-2 text-[15px] leading-[22px] text-muted">Fintech, SaaS, developer tooling, and product teams.</p>
				</article>
				<article class="card-lift rounded-2xl border border-ink bg-card p-4">
					<h3 class="font-mono text-[16px] font-medium">Technical writing</h3>
					<p class="mt-2 text-[15px] leading-[22px] text-muted">React, TypeScript, architecture, and practical guides.</p>
				</article>
			</div>
		</div>
	</div>
</ArchiveShell>
