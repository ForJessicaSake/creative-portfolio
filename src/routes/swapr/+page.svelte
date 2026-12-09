<script lang="ts">
	import CaseStudy from '#lib/CaseStudy.svelte';
	import Seo from '#lib/Seo.svelte';
	import { pageMeta } from '#lib/site.ts';
</script>

<Seo title={pageMeta('/swapr').title} description={pageMeta('/swapr').description} />

<CaseStudy
	eyebrow="Archive 02 · Independent case study"
	title="Swapr — FX Wallet"
	script="Solo build"
	image="/objects/swapr.jpg"
	imageAlt="Still life for the Swapr case study"
	lede="A mock FX wallet for naira, dollars, pounds, euros, and yen. I scoped it as a four-hour build, and it had to be usable by the end of that window. A quote lasts thirty seconds, a failed poll keeps the last good rate, and confirming twice does not swap twice."
	role="Software engineer"
	stack="Next.js · TypeScript · Tailwind · TanStack Query"
	links={[{ href: 'https://swapr-chi.vercel.app/', label: 'View the build →' }]}
	sections={[
		{
			kicker: '01 · Problem',
			title: 'Rates move, polls fail, people click twice',
			body: 'Real FX workflows break in subtle ways. A rate can move while someone is still reading it. A poll can fail without saying so. A second click can convert the same money again. Swapr exists to hold those cases in the model, not to paper over them in the interface.'
		},
		{
			kicker: '02 · Approach',
			title: 'A usable wallet inside four hours',
			body: 'The scope was a mock wallet, not a licensed exchange. Naira, dollars, pounds, euros, and yen had to be swappable before the window closed. The screen only shows a state the model already allows: quoting, holding the last good rate, or confirming once.'
		},
		{
			kicker: '03 · Technical decisions',
			title: 'Expiry, minor units, and one confirm',
			body: 'A quote lasts thirty seconds, and the countdown comes from the server expiry rather than a timer started in the browser. Balances and fees stay in integer minor units so floating point cannot drift the money. TanStack Query keeps the last good rate when a poll fails. An idempotency key makes a second confirm a no-op.'
		},
		{
			kicker: '04 · Trade-offs',
			title: 'Stale for a moment, wrong never',
			body: 'A thirty-second quote is stricter than a live ticker. Someone can watch a rate expire and have to ask again. Keeping the last good rate means the screen can be briefly stale, which is better than a blank failure or a swap at a price the server no longer means.'
		}
	]}
	takeaway={{
		kicker: '05 · Key takeaway',
		title: 'The screen follows the state machine.',
		body: 'A quote expires. A poll fails. Someone confirms twice. Those cases belong in the model before they ever reach the screen.'
	}}
/>
