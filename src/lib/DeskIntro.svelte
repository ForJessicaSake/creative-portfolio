<script lang="ts">
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import { person, projects } from '#lib/data.ts';
	import Seo from '#lib/Seo.svelte';
	import { pageMeta } from '#lib/site.ts';

	let progress = $state(0);
	let play = $state(1);
	let frame = 0;

	const beats = ['Opening the case…', 'Setting the knight…', 'Spinning the record…', 'Desk is ready.'];
	const beat = $derived(beats[Math.min(beats.length - 1, Math.floor(progress / 28))]);

	const shortcuts = [
		{ label: 'Swapr FX', project: projects[0] },
		{ label: 'Oriel Gallery', project: projects[1] },
		{ label: 'Shop.co', project: projects[2] },
		{ label: 'Goal Tracker', project: projects[3] }
	];

	const objects = [
		['/objects/workstation.jpg', 'left-[6%] top-[18%]', '-140px', '-90px', '-28deg'],
		['/objects/camera.jpg', 'left-[24%] top-[16%]', '0px', '-160px', '24deg'],
		['/objects/player.jpg', 'left-[42%] top-[14%]', '80px', '-150px', '-18deg'],
		['/objects/vinyl.jpg', 'left-[58%] top-[16%]', '160px', '-40px', '80deg'],
		['/objects/globe.jpg', 'right-[8%] top-[16%]', '180px', '-120px', '36deg'],
		['/objects/chess.jpg', 'left-[8%] top-[40%]', '-180px', '20px', '-40deg'],
		['/objects/floppy.jpg', 'left-[20%] top-[42%]', '-80px', '140px', '22deg'],
		['/objects/mug.jpg', 'left-[8%] top-[62%]', '-160px', '120px', '-16deg'],
		['/objects/keycaps.jpg', 'right-[18%] top-[40%]', '150px', '30px', '30deg'],
		['/objects/notebook.jpg', 'right-[8%] top-[42%]', '190px', '80px', '-24deg'],
		['/objects/lamp.jpg', 'right-[6%] top-[58%]', '120px', '160px', '18deg'],
		['/objects/headphones.jpg', 'right-[16%] top-[60%]', '40px', '180px', '-32deg'],
		['/objects/hourglass.jpg', 'right-[6%] top-[72%]', '-20px', '200px', '48deg']
	];

	function start() {
		cancelAnimationFrame(frame);
		progress = 0;
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reduced) {
			progress = 100;
			return;
		}
		const begun = performance.now();
		const tick = (now: number) => {
			progress = Math.min(100, ((now - begun) / 4200) * 100);
			if (progress < 100) frame = requestAnimationFrame(tick);
		};
		frame = requestAnimationFrame(tick);
	}

	function replay() {
		play += 1;
		start();
	}

	onMount(() => {
		start();
		return () => cancelAnimationFrame(frame);
	});

</script>

<Seo title={pageMeta('/desk').title} description={pageMeta('/desk').description} />

<section class="relative min-h-screen overflow-hidden bg-page text-ink">
	<div class="flex gap-3 overflow-x-auto px-5 pb-2 lg:hidden">
		{#key play}
			{#each objects as [src], i (src)}
				<img
					src={src}
					alt=""
					class="desk-toss h-16 w-16 shrink-0 rounded-xl object-contain"
					style="--dx: 0px; --dy: 28px; --turn: 12deg; --in: {i * 0.08}s"
				/>
			{/each}
		{/key}
	</div>

	<header class="flex items-center justify-between px-5 py-5 sm:px-10">
		<div class="flex items-center gap-3">
			<span class="rounded-full border border-ink px-3 py-1 font-mono text-[11px] tracking-[0.12em]">
				ARCHIVE VOL. IV
			</span>
			<span class="hidden font-mono text-[12px] text-muted sm:inline">CURATED WORKSPACE · LAGOS, NG</span>
		</div>
		<a href="/archive" class="font-mono text-[13px] hover:underline">Skip intro →</a>
	</header>

	<div class="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
		{#key play}
			{#each objects as [src, place, dx, dy, turn], i (src)}
				<img
					src={src}
					alt=""
					class="desk-toss absolute h-16 w-16 object-contain {place} {src.includes('vinyl') ? 'desk-record' : ''}"
					style="--dx: {dx}; --dy: {dy}; --turn: {turn}; --in: {i * 0.16}s"
				/>
			{/each}
		{/key}
	</div>

	<div class="relative mx-auto flex min-h-[calc(100vh-140px)] max-w-[920px] items-center px-5">
		<div class="desk-card w-full rounded-2xl border border-ink bg-card px-6 py-8 sm:px-10 sm:py-10">
			<div class="flex flex-col items-center gap-5 sm:flex-row sm:items-center">
				<img
					src="/intro.jpg"
					alt="Jessica"
					class="size-36 shrink-0 rounded-full border border-ink object-cover object-[center_68%]"
				/>
				<div class="text-center sm:text-left">
					<p class="font-mono text-[11px] tracking-[0.14em] uppercase">Welcome to the desk of</p>
					<p class="font-script text-[20px] leading-[24px] italic">Jessica · Lagos</p>
				</div>
			</div>

			<h1
				class="mt-6 text-center font-mono text-[32px] leading-[38px] font-medium tracking-[-0.8px] sm:text-[48px] sm:leading-[54px] sm:tracking-[-1.3px]"
			>
				JESSICA
			</h1>
			<p class="mx-auto mt-4 max-w-[34rem] text-center text-[18px] leading-[25px] text-muted">
				Software engineer specialising in frontend and product systems across fintech, SaaS, and
				developer tooling.
			</p>

			<div class="mt-5 hidden justify-center gap-2 sm:flex">
				<a href={person.lichess} class="rounded-full border border-ink bg-card px-3 py-1 font-mono text-[12px] hover:underline">Lichess · Bullet</a>
				<a href={person.spotify} class="rounded-full bg-chip px-3 py-1 font-mono text-[12px] hover:underline">Ayra Starr · SZA</a>
				<a href={person.kanye} class="rounded-full bg-chip px-3 py-1 font-mono text-[12px] hover:underline">Kanye · Runaway</a>
			</div>

			<div class="mt-6">
				<div class="mb-2 flex justify-between font-mono text-[12px] text-muted">
					<span>{beat}</span>
					<span>{Math.round(progress)}%</span>
				</div>
				<div class="h-2 overflow-hidden rounded-full bg-chip">
					<div class="unpack h-full bg-button" style="width: {progress}%"></div>
				</div>
			</div>

			<div class="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
				<button
					type="button"
					class="rounded-full bg-button px-6 py-3 font-mono text-[14px] text-card hover:bg-press"
					onclick={() => goto('/archive')}
				>
					Enter Archive →
				</button>
				<button
					type="button"
					class="rounded-full border border-ink bg-card px-6 py-3 font-mono text-[14px] hover:bg-button hover:text-card"
					onclick={replay}
				>
					Replay Intro
				</button>
			</div>
		</div>
	</div>

	<footer class="flex items-center justify-between px-5 py-4 font-mono text-[12px] text-muted sm:px-10">
		<span>Click any object to inspect · 18 archive assets loaded</span>
		<span class="font-script text-[16px] text-ink italic">4+ years shipping production software</span>
	</footer>

	<nav class="mx-auto grid max-w-[920px] grid-cols-2 gap-3 px-5 pb-10 sm:grid-cols-4">
		{#each shortcuts as item (item.label)}
			<a href={item.project.href} class="card-lift rounded-2xl border border-ink bg-card p-3 text-center font-mono text-[13px]">
				<img src={item.project.image} alt="" class="mb-2 h-20 w-full rounded-lg object-cover" />
				{item.label}
			</a>
		{/each}
	</nav>
</section>

<style>
	.desk-card {
		animation: desk-card 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) both;
	}

	.desk-toss {
		animation: toss 0.85s cubic-bezier(0.18, 0.9, 0.24, 1.15) both;
		animation-delay: var(--in, 0s);
	}

	.desk-record {
		animation:
			toss 0.85s cubic-bezier(0.18, 0.9, 0.24, 1.15) both,
			spin-slow 7s linear calc(var(--in, 0s) + 0.85s) infinite;
	}

	@keyframes desk-card {
		from {
			transform: translateY(28px) rotate(-1deg);
		}
		to {
			transform: none;
		}
	}

	@keyframes spin-slow {
		to {
			transform: rotate(360deg);
		}
	}

	@keyframes toss {
		0% {
			opacity: 0;
			transform: translate3d(var(--dx), var(--dy), 0) rotate(var(--turn));
		}
		68% {
			opacity: 1;
			transform: translate3d(0, 12px, 0) rotate(7deg);
		}
		84% {
			transform: translate3d(0, -10px, 0) rotate(-5deg);
		}
		100% {
			opacity: 1;
			transform: none;
		}
	}
</style>
