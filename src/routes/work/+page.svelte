<script lang="ts">
	import ArchiveShell from '#lib/ArchiveShell.svelte';
	import Seo from '#lib/Seo.svelte';
	import { companies, projects } from '#lib/data.ts';
	import { linkAttrs } from '#lib/links.ts';
	import { pageMeta } from '#lib/site.ts';
</script>

<Seo title={pageMeta('/work').title} description={pageMeta('/work').description} />

<ArchiveShell eyebrow="Archive 01 · Work & experience" title="Company Collaborations">
	<section>
		<div class="mb-4 flex items-end justify-between gap-4">
			<div class="flex items-center gap-3">
				<img src="/objects/workstation.jpg" alt="" class="h-14 w-14 rounded-xl object-contain" />
				<img src="/objects/lamp.jpg" alt="" class="hidden h-14 w-14 rounded-xl object-contain sm:block" />
				<img src="/objects/camera.jpg" alt="" class="hidden h-14 w-14 rounded-xl object-contain sm:block" />
				<h2 class="font-mono text-[22px] leading-[28px] font-medium tracking-[-0.4px]">
					01 · Collaborative Company Engineering
				</h2>
			</div>
			<p class="hidden font-script text-[16px] italic sm:block">My individual engineering scope</p>
		</div>
		<div class="flex flex-col gap-4">
			{#each companies as job (job.name)}
				<article class="card-lift rounded-2xl border border-ink bg-card p-5 sm:p-6">
					<div class="grid gap-3 sm:grid-cols-[180px_1fr] sm:gap-8">
						<div>
							{#if job.dates}
								<p class="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">{job.dates}</p>
							{/if}
							<h3 class="mt-1 font-mono text-[22px] leading-[28px] font-medium tracking-[-0.4px]">
								{#if job.href}
									<a href={job.href} {...linkAttrs(job.href)} class="hover:underline">{job.name}</a>
								{:else}
									{job.name}
								{/if}
							</h3>
							<p class="mt-1 text-[15px] leading-[22px] text-muted">{job.role}</p>
						</div>
						<div>
							<p class="text-[18px] leading-[25px] text-muted">{job.summary}</p>
							<div class="mt-3 flex flex-wrap gap-2">
								{#each job.tags as tag (tag)}
									<span class="rounded-full bg-chip px-2.5 py-1 font-mono text-[11px]">{tag}</span>
								{/each}
							</div>
						</div>
					</div>
				</article>
			{/each}
		</div>
	</section>

	<section class="mt-10">
		<div class="mb-4 flex items-end justify-between gap-4">
			<h2 class="font-mono text-[22px] leading-[28px] font-medium tracking-[-0.4px]">
				02 · Independent Projects
			</h2>
			<p class="font-script text-[16px] italic">Designed, architected & shipped solo</p>
		</div>
		<div class="grid gap-4 sm:grid-cols-2">
			{#each projects as project (project.name)}
				<article class="card-lift flex flex-col rounded-2xl border border-ink bg-card p-5 sm:p-6">
					<img src={project.image} alt="" class="mb-4 h-[180px] w-full rounded-xl object-cover" />
					<div class="flex items-start justify-between gap-3">
						<h3 class="font-mono text-[20px] leading-[26px] font-medium tracking-[-0.4px]">
							<a href={project.href} {...linkAttrs(project.href)} class="hover:underline">
								{project.name}
							</a>
						</h3>
						<span class="shrink-0 rounded-full bg-chip px-2 py-1 font-mono text-[10px] tracking-[0.08em] uppercase">
							{project.kind}
						</span>
					</div>
					<p class="mt-2 text-[15px] leading-[22px] text-muted">{project.summary}</p>
					{#if project.caseStudy}
						<div class="mt-3 flex flex-wrap items-center justify-between gap-2">
							<a href={project.caseStudy} class="link-move font-mono text-[12px] underline">Read case study →</a>
							<a href={project.external} {...linkAttrs(project.external)} class="font-mono text-[12px] text-muted hover:underline">
								{project.liveLabel} ↗
							</a>
						</div>
					{/if}
					<p class="mt-3 font-mono text-[12px] text-muted">{project.tags.join(' · ')}</p>
				</article>
			{/each}
		</div>
	</section>
</ArchiveShell>
