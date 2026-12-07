<script lang="ts">
	import ChannelLinks from '#lib/ChannelLinks.svelte';
	import Seo from '#lib/Seo.svelte';
	import { pageMeta } from '#lib/site.ts';
	import CountRule from '#lib/CountRule.svelte';
	import Icon from '#lib/Icon.svelte';
	import { channels, pages, person } from '#lib/data.ts';
	import {
		deskGrid,
		directoryCompanies as companies,
		entries,
		fallback,
		homeSkills,
		independents,
		mobileDesk,
		notes
	} from '#lib/home.ts';
	import { linkAttrs } from '#lib/links.ts';

	let query = $state('');
	let selected = $state<string | null>(null);

	const needle = $derived(query.trim().toLowerCase());
	const shown = $derived(selected ? entries[selected] : fallback);
	const visibleCompanies = $derived(companies.filter((item) => item.name.toLowerCase().includes(needle)));
	const visibleIndependents = $derived(independents.filter((item) => item.name.toLowerCase().includes(needle)));
	const visibleNotes = $derived(notes.filter((item) => item.name.toLowerCase().includes(needle)));

	function pick(id: string) {
		selected = id;
		document.getElementById('inspector')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
	}
</script>

<Seo title={pageMeta('/archive').title} description={pageMeta('/archive').description} />

<div class="min-h-screen bg-page font-mono text-ink antialiased">
	<div class="mx-auto grid min-h-screen max-w-[1440px] grid-cols-1 lg:grid-cols-12">
		<aside class="hidden min-w-0 flex-col gap-6 border-r border-line bg-page p-6 lg:col-span-3 lg:flex">
			<label class="flex items-center justify-between gap-2 border-b border-ink pb-1">
				<input
					bind:value={query}
					placeholder="Search"
					aria-label="Search portfolio archive"
					class="w-full bg-transparent font-mono text-[13px] leading-[18px] font-medium text-ink outline-none placeholder:text-muted"
				/>
				<Icon name="search" hidden />
			</label>

			<nav aria-label="Archive Pages" class="flex flex-col gap-1">
				<CountRule title="Archive Pages" count={pages.length} />
				{#each pages as item (item.href)}
					<a
						href={item.href}
						class="nav-link font-mono text-[11px] leading-4 tracking-[0.4px]"
					>
						{item.label}
					</a>
				{/each}
			</nav>

			<div class="flex flex-col gap-1">
				<CountRule title="Company Collaborations" count={companies.length} />
				{#each visibleCompanies as item (item.id)}
					<button type="button" onclick={() => pick(item.id)} class="dir-row flex items-center gap-2 text-left">
						<Icon name={item.icon} class="text-secondary" />
						<span class="nav-label font-mono text-[11px] leading-4 tracking-[0.4px]">{item.name}</span>
					</button>
				{/each}
			</div>

			<div class="flex flex-col gap-1">
				<CountRule title="Independent" count={independents.length} />
				{#each visibleIndependents as item (item.id)}
					<button type="button" onclick={() => pick(item.id)} class="dir-row flex items-center gap-2 text-left">
						<Icon name={item.icon} class="text-secondary" />
						<span class="nav-label font-mono text-[11px] leading-4 tracking-[0.4px]">{item.name}</span>
					</button>
				{/each}
			</div>

			<div class="flex flex-col gap-1">
				<CountRule title="Writing" count={notes.length} />
				{#each visibleNotes as item (item.name)}
					<a href={item.href} {...linkAttrs(item.href)} class="dir-row flex items-center gap-2">
						<Icon name={item.icon} class="text-secondary" />
						<span class="nav-label font-mono text-[11px] leading-4 tracking-[0.4px]">{item.name}</span>
					</a>
				{/each}
			</div>

			<div class="mt-auto border-t border-line pt-4">
				<a href="/journal" class="link-move font-mono text-[11px] leading-4 tracking-[0.4px] hover:underline">Switch to Journal View →</a>
			</div>
		</aside>

		<main class="flex min-w-0 flex-col gap-6 px-6 py-6 lg:col-span-9 lg:gap-8 lg:p-8">
			<header class="flex items-center justify-between gap-4 border-b border-line pb-4 lg:hidden">
				<div>
					<h1 class="font-mono text-[30px] leading-[34px] font-medium tracking-[-0.4px]">JESSICA</h1>
					<p class="font-mono text-[11px] leading-4 tracking-[0.4px] text-muted">Jessica Ekpo · Lagos</p>
				</div>
				<a href="/about" class="pressable rounded-full border border-ink bg-card px-4 py-1.5 font-mono text-[11px] hover:bg-button hover:text-card">
					About
				</a>
			</header>

			<nav aria-label="Archive" class="flex flex-wrap gap-1 border-b border-line pb-2 lg:hidden">
				{#each pages as item (item.href)}
					<a
						href={item.href}
						class="pressable rounded-full px-2 py-1 font-mono text-[11px] {item.href === '/desk' ? 'bg-button text-card' : 'border border-line bg-card hover:bg-button hover:text-card'}"
					>
						{item.short}
					</a>
				{/each}
			</nav>

			<header class="hidden flex-wrap items-center justify-between gap-4 border-b border-line pb-4 lg:flex">
				<div class="flex flex-col gap-1">
					<h1 class="font-mono text-[48px] leading-[54px] font-medium tracking-[-0.8px]">JESSICA</h1>
					<span class="font-mono text-[13px] leading-[18px] font-medium text-muted">
						Jessica Ekpo · Software Engineer · Lagos
					</span>
				</div>
				<div class="flex flex-wrap items-center gap-2">
					<a href="/work" class="pressable rounded-full border border-line bg-page px-4 py-2 font-mono text-[11px] tracking-[0.4px] hover:border-ink hover:bg-card">
						Work Archive
					</a>
					<a
						href="/about"
						class="pressable rounded-full border border-ink bg-card px-8 py-2 font-mono text-[13px] leading-[18px] font-medium hover:bg-button hover:text-card"
					>
						About Jessica
					</a>
				</div>
			</header>

			<section class="grid grid-cols-3 items-center gap-2 xl:hidden">
				{#each mobileDesk as item (item.id)}
					{#if item.href}
						<a href={item.href} {...linkAttrs(item.href)} class="group flex flex-col items-center gap-1 text-center">
							<img src={item.src} alt="" class="w-full rounded-xl object-contain" />
							<span class="scribble font-script text-[18px] leading-[22px]">{item.label}</span>
						</a>
					{:else}
						<button type="button" onclick={() => pick(item.id)} class="group flex flex-col items-center gap-1 text-center">
							<img src={item.src} alt="" class="w-full rounded-xl object-contain" />
							<span class="scribble font-script text-[18px] leading-[22px]">{item.label}</span>
						</button>
					{/if}
				{/each}
			</section>

			<section class="hidden items-center gap-4 xl:grid xl:grid-cols-12">
				<button type="button" onclick={() => pick('mizan')} class="group col-span-4 flex min-w-0 flex-col items-center gap-1 text-center">
					<img src="/objects/workstation.jpg" alt="Portable mechanical workstation representing company engineering" class="w-full max-w-xs rounded-xl object-contain transition-transform duration-150 group-hover:-translate-y-1.5 group-hover:-rotate-1" />
					<span class="scribble font-script text-[22px] leading-[26px]">01 · Company Work</span>
					<span class="max-w-full text-balance font-mono text-[11px] leading-4 tracking-[0.4px] text-muted">Nefer · EventFlutter · Peerless · KiaKia · Daply · Brimble</span>
				</button>

				<div class="col-span-5 grid min-w-0 grid-cols-3 items-center gap-2">
					{#each deskGrid as item (item.id)}
						<button type="button" onclick={() => pick(item.id)} class="group flex min-w-0 flex-col items-center gap-1 text-center">
							<img src={item.src} alt="" class="w-full rounded-xl transition-transform duration-150 group-hover:-translate-y-1 {item.fit}" />
							<span class="scribble max-w-full text-balance font-script text-[18px] leading-[22px]">{item.label}</span>
						</button>
					{/each}
				</div>

				<div class="col-span-3 grid min-w-0 grid-cols-2 items-center gap-2">
					<button type="button" onclick={() => pick('swapr')} class="group col-span-2 flex min-w-0 flex-col items-center gap-1 text-center">
						<img src="/objects/player.jpg" alt="Cornflower blue pocket music player" class="w-full max-w-36 rounded-xl object-contain transition-transform duration-150 group-hover:-translate-y-1.5" />
					</button>
					<a href={person.linkedin} {...linkAttrs(person.linkedin)} class="group flex min-w-0 flex-col items-center gap-1 text-center">
						<img src="/objects/globe.jpg" alt="Desk globe" class="w-full rounded-xl object-contain transition-transform duration-150 group-hover:-translate-y-1" />
						<span class="max-w-full font-mono text-[11px] leading-4 tracking-[0.4px] underline">LinkedIn ↗</span>
					</a>
					<a href={person.spotify} target="_blank" rel="noreferrer" class="group flex min-w-0 flex-col items-center gap-1 text-center">
						<img src="/objects/headphones.jpg" alt="Retro cream and navy headphones" class="w-full rounded-xl object-contain transition-transform duration-150 group-hover:-translate-y-1" />
						<span class="max-w-full font-mono text-[11px] leading-4 tracking-[0.4px] underline">Spotify ↗</span>
					</a>
				</div>
			</section>

			<section id="inspector" class="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
				{#key selected}
				<div class="card-lift flex flex-col justify-between gap-4 rounded-xl border border-ink bg-card p-4 lg:col-span-8 lg:p-6">
					<div class="flex flex-col gap-4">
						<div class="flex flex-wrap items-center justify-between gap-2 border-b border-line-soft pb-1">
							<span class="rounded-full bg-chip px-2 py-0.5 font-mono text-[11px] leading-4 tracking-[0.4px]">{shown.tag}</span>
							<span class="font-mono text-[11px] leading-4 tracking-[0.4px] text-muted">{shown.meta}</span>
						</div>
						<div class="grid items-start gap-4 sm:grid-cols-12">
							{#if shown.image}
								<div class="overflow-hidden rounded-lg border border-line-soft bg-low sm:col-span-4">
									<img src={shown.image} alt="" class="aspect-[4/3] w-full object-cover" />
								</div>
							{/if}
							<div class={shown.image ? 'flex flex-col gap-2 sm:col-span-8' : 'flex flex-col gap-2 sm:col-span-12'}>
								<h2 class="font-mono text-[26px] leading-8 font-medium tracking-[-0.25px] text-balance lg:text-[28px] lg:leading-[34px]">
									{shown.title}
								</h2>
								<p class="text-pretty text-[14px] leading-[21px] text-muted lg:text-[16px] lg:leading-[25px]">{shown.body}</p>
							</div>
						</div>
					</div>
					<div class="flex flex-wrap items-center justify-between gap-4 border-t border-line-soft pt-2">
						<a href={shown.href} {...linkAttrs(shown.href)} class="link-move font-mono text-[13px] leading-[18px] font-medium underline hover:text-secondary">
							{shown.linkText}
						</a>
						<span class="font-mono text-[11px] leading-4 tracking-[0.4px] text-muted">{shown.stack}</span>
					</div>
				</div>
				{/key}

				<div class="card-lift flex flex-col justify-between gap-4 rounded-xl border border-line bg-warm p-6 lg:col-span-4">
					<div class="flex flex-col gap-1">
						<CountRule title="Contact" count={channels.length} />
						<ChannelLinks variant="home" />
					</div>
					<span class="font-script text-[18px] leading-[22px] text-secondary">Open to thoughtful product teams</span>
				</div>
			</section>

			<section class="flex flex-col gap-4 rounded-xl border border-ink bg-card p-4 sm:p-6">
				<div class="flex flex-wrap items-center justify-between gap-2 border-b border-ink pb-1">
					<div class="flex items-center gap-2">
						<span class="font-mono text-[13px] leading-[18px] font-medium text-secondary">01</span>
						<h2 class="font-mono text-[22px] leading-7 font-medium tracking-[-0.25px] lg:text-[28px] lg:leading-[34px]">Career Journey & Company Work</h2>
					</div>
					<span class="font-mono text-[11px] leading-4 tracking-[0.4px] text-muted">Collaborative engineering · 2023 — 2026</span>
				</div>
				<div class="flex flex-col gap-1">
					{#each companies as item (item.id)}
						<button type="button" onclick={() => pick(item.id)} class="row-pad flex w-full flex-col gap-1 text-left sm:grid sm:grid-cols-12 sm:items-start sm:gap-4">
							<div class="flex flex-col sm:col-span-3">
								<span class="text-[14px] leading-5 font-bold">{item.name}</span>
								<span class="font-mono text-[11px] leading-4 tracking-[0.4px] text-secondary">{item.dates}</span>
							</div>
							<p class="text-[14px] leading-[21px] text-muted sm:col-span-9">{item.body}</p>
						</button>
					{/each}
				</div>
			</section>

			<section class="flex flex-col gap-4">
				<div class="flex flex-wrap items-center justify-between gap-2 border-b border-ink pb-1">
					<div class="flex items-center gap-2">
						<span class="font-mono text-[13px] leading-[18px] font-medium text-secondary">02</span>
						<h2 class="font-mono text-[22px] leading-7 font-medium tracking-[-0.25px] lg:text-[28px] lg:leading-[34px]">Independent Projects</h2>
					</div>
					<span class="font-script text-[22px] leading-[26px]">Designed, architected & shipped solo</span>
				</div>
				<div class="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
					<article class="card-lift flex flex-col justify-between gap-4 rounded-xl border border-ink bg-card p-4">
						<div class="flex flex-col gap-2">
							<img src="/objects/swapr.jpg" alt="Swapr FX Wallet interface preview" class="aspect-video w-full rounded-lg border border-line-soft object-cover" />
							<div class="flex flex-wrap items-center justify-between gap-2">
								<h3 class="font-mono text-[22px] leading-7 font-medium tracking-[-0.25px] lg:text-[28px] lg:leading-[34px]">Swapr — FX Wallet</h3>
								<span class="rounded-full bg-chip px-2 py-0.5 font-mono text-[11px]">CASE STUDY</span>
							</div>
							<p class="text-[14px] leading-[21px] text-muted">{entries.swapr.body}</p>
						</div>
						<div class="flex flex-wrap items-center justify-between gap-2 border-t border-line-soft pt-2">
							<a href="/swapr" class="link-move font-mono text-[11px] underline hover:text-secondary">Read case study →</a>
							<span class="font-mono text-[11px] text-muted">Next.js · Tailwind · TanStack Query</span>
						</div>
					</article>
					<article class="card-lift flex flex-col justify-between gap-4 rounded-xl border border-ink bg-card p-4">
						<div class="flex flex-col gap-2">
							<img src="/objects/oriel.jpg" alt="Oriel Ikoyi Gallery exhibition preview" class="aspect-video w-full rounded-lg border border-line-soft object-cover" />
							<div class="flex flex-wrap items-center justify-between gap-2">
								<h3 class="font-mono text-[22px] leading-7 font-medium tracking-[-0.25px] lg:text-[28px] lg:leading-[34px]">Oriel — Ikoyi Gallery</h3>
								<span class="rounded-full bg-chip px-2 py-0.5 font-mono text-[11px]">EXHIBITION</span>
							</div>
							<p class="text-[14px] leading-[21px] text-muted">{entries.oriel.body}</p>
						</div>
						<div class="flex flex-wrap items-center justify-between gap-2 border-t border-line-soft pt-2">
							<button type="button" onclick={() => pick('oriel')} class="font-mono text-[11px] underline hover:text-secondary">Inspect notes</button>
							<span class="font-mono text-[11px] text-muted">React · Tailwind CSS</span>
						</div>
					</article>
					<article class="card-lift flex flex-col justify-between gap-2 rounded-xl border border-line bg-low p-4">
						<img src="/objects/shop.jpg" alt="Shop.co Storefront preview" class="aspect-[16/10] w-full rounded-lg border border-line-soft object-cover" />
						<h3 class="pt-1 text-[16px] leading-6 font-bold">Shop.co Storefront</h3>
						<p class="text-[14px] leading-[21px] text-muted">{entries.shopco.body}</p>
						<a href={entries.shopco.href} {...linkAttrs(entries.shopco.href)} class="font-mono text-[11px] text-secondary hover:underline">Next.js · Node.js · MongoDB</a>
					</article>
					<article class="card-lift flex flex-col justify-between gap-2 rounded-xl border border-line bg-low p-4">
						<img src="/objects/goal.jpg" alt="Goal Tracker dashboard preview" class="aspect-[16/10] w-full rounded-lg border border-line-soft object-cover" />
						<h3 class="pt-1 text-[16px] leading-6 font-bold">Goal Tracker</h3>
						<p class="text-[14px] leading-[21px] text-muted">{entries.goals.body}</p>
						<a href={entries.goals.href} {...linkAttrs(entries.goals.href)} class="font-mono text-[11px] text-secondary hover:underline">React · Firebase</a>
					</article>
				</div>
			</section>

			<section class="flex flex-col gap-4 rounded-xl border border-ink bg-card p-4 sm:p-6">
				<div class="flex flex-wrap items-center justify-between gap-2 border-b border-ink pb-1">
					<div class="flex items-center gap-2">
						<span class="font-mono text-[13px] font-medium text-secondary">03</span>
						<h2 class="font-mono text-[22px] leading-7 font-medium tracking-[-0.25px] lg:text-[28px] lg:leading-[34px]">Skills & Stack</h2>
					</div>
					<span class="font-mono text-[11px] text-muted">9 core disciplines</span>
				</div>
				<div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
					{#each homeSkills as [title, items] (title)}
						<div class="skill-cell flex flex-col gap-1">
							<span class="text-[14px] leading-5 font-bold">{title}</span>
							<span class="font-mono text-[11px] leading-4 tracking-[0.4px] text-muted">{items}</span>
						</div>
					{/each}
				</div>
			</section>

			<section class="grid items-stretch gap-6 lg:grid-cols-12">
				<div class="card-lift flex flex-col justify-between gap-2 rounded-xl border border-line bg-card p-4 sm:p-6 lg:col-span-7">
					<div class="flex items-center justify-between gap-2 border-b border-line-soft pb-1">
						<span class="font-mono text-[13px] font-medium">04 · Technical Writing</span>
						<a href="/writing" class="shrink-0 font-mono text-[11px] underline">All articles →</a>
					</div>
					<div class="flex flex-col gap-1">
						<a href="https://www.smashingmagazine.com/2023/05/safest-way-hide-api-keys-react/" target="_blank" rel="noreferrer" class="link-move text-[14px] leading-[21px] hover:underline">
							Smashing Magazine — The Safest Way To Hide Your API Keys When Using React
						</a>
						<a href="https://blog.openreplay.com/you-dont-need-a-state-management-library--use-ustate-plus-context/" target="_blank" rel="noreferrer" class="link-move text-[14px] leading-[21px] hover:underline">
							OpenReplay — You Don't Need a State Management Library
						</a>
					</div>
				</div>
				<div class="card-lift flex flex-col justify-between gap-2 rounded-xl border border-line bg-warm p-4 sm:p-6 lg:col-span-5">
					<div class="flex items-center justify-between gap-2 border-b border-line-soft pb-1">
						<span class="font-mono text-[13px] font-medium">Off-Keyboard · Chess & Music</span>
						<a href={person.spotify} target="_blank" rel="noreferrer" class="shrink-0 font-mono text-[11px] underline">Spotify ↗</a>
					</div>
					<div class="flex items-center gap-2">
						<img src="/objects/chess.jpg" alt="Chess knight" class="h-12 w-12 shrink-0 rounded-lg object-contain" />
						<img src="/objects/vinyl.jpg" alt="Vinyl record" class="spin-record h-12 w-12 shrink-0 rounded-lg object-contain" />
						<p class="text-pretty text-[14px] leading-[21px] text-muted">
							Mostly bullet on <a href={person.lichess} class="underline" target="_blank" rel="noreferrer">Lichess</a>. Ayra Starr on repeat. The tracks I show people are SZA, <a href={person.spotify} class="underline" target="_blank" rel="noreferrer">I Hate U</a>, and Kanye, <a href={person.kanye} class="underline" target="_blank" rel="noreferrer">Runaway</a>.
						</p>
					</div>
				</div>
			</section>
		</main>
	</div>
</div>
