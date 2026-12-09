<script lang="ts">
	import CaseStudy from '#lib/CaseStudy.svelte';
	import Seo from '#lib/Seo.svelte';
	import { pageMeta } from '#lib/site.ts';
</script>

<Seo title={pageMeta('/oriel').title} description={pageMeta('/oriel').description} />

<CaseStudy
	eyebrow="Archive 02 · Independent case study"
	title="Oriel — Ikoyi Gallery"
	script="Exhibition site"
	image="/objects/oriel.jpg"
	imageAlt="Oriel Ikoyi Gallery exhibition preview"
	lede="A website for a gallery in Ikoyi. The current exhibition is the front door, and a shortlist stays in the browser so a visitor can take it into the room."
	role="Software engineer"
	stack="React · Tailwind"
	links={[{ href: 'https://oriel-1j.vercel.app/', label: 'View the gallery →' }]}
	sections={[
		{
			kicker: '01 · Problem',
			title: 'The visit starts before the room',
			body: 'A gallery site that leads with a menu makes the visitor hunt for what is on now. Oriel had to open on the current exhibition, then let someone keep a short list of works to carry into the room.'
		},
		{
			kicker: '02 · Approach',
			title: 'The exhibition is the front door',
			body: 'The current show is the first thing on the page. From there a visitor can set aside works they want to see in person. The shortlist is for that visit, not for an account or a mailing list.'
		},
		{
			kicker: '03 · Technical decisions',
			title: 'The shortlist stays on the device',
			body: 'The site is React and Tailwind. The shortlist lives in the browser, so it is still there when someone looks up from the phone inside the gallery. No login stands between the page and the room.'
		},
		{
			kicker: '04 · Trade-offs',
			title: 'One visit, one device',
			body: 'A shortlist kept in the browser does not follow someone onto another phone. That was the right scope. The product is a walk through a show, not a membership that has to sync.'
		}
	]}
	takeaway={{
		kicker: '05 · Key takeaway',
		title: 'The shortlist is for the room.',
		body: 'The exhibition leads. The list is something you can hold while you are there. Anything that asked for an account would have got in the way of that.'
	}}
/>
