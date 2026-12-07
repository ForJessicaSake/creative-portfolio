<script lang="ts">
	import ArchiveShell from '#lib/ArchiveShell.svelte';
	import Seo from '#lib/Seo.svelte';
	import { pageMeta } from '#lib/site.ts';
</script>

<Seo title={pageMeta('/swapr').title} description={pageMeta('/swapr').description} />

<ArchiveShell eyebrow="Archive 02 · Independent case study" title="Swapr — FX Wallet" script="Solo build">
	<div class="grid gap-4 lg:grid-cols-[1.4fr_0.7fr]">
		<article class="rounded-2xl border border-ink bg-card p-5 sm:p-6">
			<img src="/objects/swapr.jpg" alt="Still life for the Swapr case study" class="mb-5 h-[220px] w-full rounded-xl object-cover sm:h-[280px]" />
			<p class="text-[18px] leading-[25px] text-muted">
				A mock FX wallet for naira, dollars, pounds, euros, and yen. I scoped it as a four-hour build,
				and it had to be usable by the end of that window. A quote lasts thirty seconds, a failed poll
				keeps the last good rate, and confirming twice does not swap twice.
			</p>
		</article>
		<aside class="rounded-2xl border border-ink bg-warm p-5 sm:p-6">
			<div class="mb-4 flex gap-3">
				<img src="/objects/player.jpg" alt="" class="h-16 w-16 rounded-xl object-contain" />
				<img src="/objects/hourglass.jpg" alt="" class="h-16 w-16 rounded-xl object-contain" />
			</div>
			<p class="font-mono text-[11px] tracking-[0.14em] uppercase">Project spec</p>
			<dl class="mt-4 space-y-4 border-t border-ink/20 pt-4 text-[15px] leading-[22px]">
				<div>
					<dt class="text-muted">Role</dt>
					<dd class="font-mono text-[16px]">Software engineer</dd>
				</div>
				<div>
					<dt class="text-muted">Stack</dt>
					<dd class="font-mono text-[16px]">Next.js · TypeScript · Tailwind · TanStack Query</dd>
				</div>
			</dl>
			<a
				href="https://swapr-chi.vercel.app/"
				target="_blank"
				rel="noreferrer"
				class="mt-8 inline-block font-mono text-[14px] hover:underline"
			>
				View the build →
			</a>
		</aside>
	</div>

	<div class="mt-4 grid gap-4 lg:grid-cols-2">
		<article class="rounded-2xl border border-ink bg-card p-5 sm:p-6">
			<p class="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">01 · Context & problem</p>
			<h2 class="mt-2 font-mono text-[28px] leading-[34px] font-medium tracking-[-0.6px]">
				Why realistic FX state matters
			</h2>
			<p class="mt-3 text-[18px] leading-[25px] text-muted">
				Real FX workflows break in subtle ways. Exchange rates move mid-read, network polls fail
				silently, or a double click triggers a duplicate conversion. Swapr models those failure modes
				directly.
			</p>
		</article>
		<article class="rounded-2xl border border-ink bg-card p-5 sm:p-6">
			<p class="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">02 · Architecture</p>
			<h2 class="mt-2 font-mono text-[28px] leading-[34px] font-medium tracking-[-0.6px]">
				Integer minor units
			</h2>
			<p class="mt-3 text-[18px] leading-[25px] text-muted">
				Balances and fees are calculated in integer minor units to prevent floating-point drift.
				Thirty-second countdowns derive from server expiry timestamps, and idempotency keys stop a
				second confirm from swapping twice.
			</p>
		</article>
	</div>

	<article class="mt-4 rounded-2xl bg-button p-5 text-card sm:p-6">
		<p class="font-mono text-[11px] tracking-[0.14em] uppercase opacity-80">03 · Key takeaway</p>
		<p class="mt-2 font-mono text-[26px] leading-[34px] font-medium tracking-[-0.5px] sm:text-[28px]">
			The screen follows the state machine.
		</p>
		<p class="mt-3 max-w-[46rem] text-[18px] leading-[25px] text-card/80">
			A quote expires. A poll fails. Someone confirms twice. Those cases belong in the model before
			they ever reach the screen.
		</p>
	</article>
</ArchiveShell>
