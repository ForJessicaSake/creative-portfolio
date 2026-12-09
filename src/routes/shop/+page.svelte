<script lang="ts">
	import CaseStudy from '#lib/CaseStudy.svelte';
	import Seo from '#lib/Seo.svelte';
	import { pageMeta } from '#lib/site.ts';
</script>

<Seo title={pageMeta('/shop').title} description={pageMeta('/shop').description} />

<CaseStudy
	eyebrow="Archive 02 · Independent case study"
	title="Shop.co"
	script="Storefront and admin"
	image="/objects/shop.jpg"
	imageAlt="Shop.co storefront preview"
	lede="A clothing store with a public shop and an inventory admin. Checkout is Paystack. Storefront, admin, and API live in one monorepo."
	role="Software engineer"
	stack="Next.js · Node.js · MongoDB · Paystack"
	links={[{ href: 'https://github.com/ForJessicaSake/Shop.co-ecommerce-store', label: 'View the repository →' }]}
	sections={[
		{
			kicker: '01 · Problem',
			title: 'A shop that can also be stocked',
			body: 'A storefront on its own is a catalogue. Someone still has to add the clothes, change a price, and know what is left. Shop.co needed the public shop and the inventory admin to be the same product, and checkout had to take a real payment.'
		},
		{
			kicker: '02 · Approach',
			title: 'One monorepo, three surfaces',
			body: 'The storefront, the admin, and the API live in one monorepo. A product the shop shows is the product the admin edits. Checkout goes through Paystack rather than a pretend cart total.'
		},
		{
			kicker: '03 · Technical decisions',
			title: 'Next.js, Node, MongoDB, Paystack',
			body: 'Next.js carries the shop and the admin. Node serves the API. MongoDB holds the catalogue and the orders. Paystack is the payment step, so the money path is a provider the store already uses rather than a custom ledger.'
		},
		{
			kicker: '04 · Trade-offs',
			title: 'They ship together',
			body: 'Keeping the shop, the admin, and the API in one repo means a change to the product shape is visible in all three. It also means they release together. That was the point: the inventory and the storefront should not drift into two products.'
		}
	]}
	takeaway={{
		kicker: '05 · Key takeaway',
		title: 'The catalogue and the checkout are one product.',
		body: 'If the admin can describe a product the shop cannot sell, or the shop can sell a product the admin cannot find, the store is already two systems.'
	}}
/>
