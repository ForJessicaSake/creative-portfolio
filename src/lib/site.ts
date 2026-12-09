import { person } from '#lib/data.ts';

/** Live origin. Change this if the portfolio moves to a new domain. */
export const siteUrl = 'https://portfolio-jessicajoseph.vercel.app';

export const siteName = 'Jessica Ekpo';

export const sameAs = [
	person.linkedin,
	person.github,
	person.x,
	person.instagram,
	person.hashnode
];

export const defaultDescription =
	'Jessica Ekpo is a software engineer in Lagos building frontend and product systems for fintech, SaaS, events, and developer tools.';

export const routes = [
	{
		path: '/',
		title: 'Desk — Jessica Ekpo',
		description: 'The desk of Jessica Ekpo, a software engineer in Lagos.'
	},
	{
		path: '/desk',
		title: 'Desk — Jessica Ekpo',
		description: 'The desk of Jessica Ekpo, a software engineer in Lagos.'
	},
	{
		path: '/archive',
		title: 'Jessica Ekpo — Software Engineer',
		description: defaultDescription
	},
	{
		path: '/work',
		title: 'Work — Jessica Ekpo',
		description:
			'Company work and independent projects by Jessica Ekpo, including Nefer, EventFlutter, Peerless, KiaKia, and Swapr.'
	},
	{
		path: '/writing',
		title: 'Writing — Jessica Ekpo',
		description:
			'Technical writing by Jessica Ekpo for Smashing Magazine, OpenReplay, Frontend Mentor, and Turing.'
	},
	{
		path: '/about',
		title: 'About — Jessica Ekpo',
		description:
			'About Jessica Ekpo, a software engineer in Lagos with 4+ years across fintech, SaaS, events, and developer tools.'
	},
	{
		path: '/contact',
		title: 'Contact — Jessica Ekpo',
		description:
			'Contact Jessica Ekpo, a software engineer in Lagos, for frontend, fullstack, and technical writing work.'
	},
	{
		path: '/swapr',
		title: 'Swapr — Jessica Ekpo',
		description: 'Swapr, a multi-currency FX wallet case study by Jessica Ekpo.'
	},
	{
		path: '/oriel',
		title: 'Oriel — Jessica Ekpo',
		description: 'Oriel, an Ikoyi gallery site case study by Jessica Ekpo.'
	},
	{
		path: '/shop',
		title: 'Shop.co — Jessica Ekpo',
		description: 'Shop.co, a storefront, admin, and Paystack checkout case study by Jessica Ekpo.'
	}
] as const;

export function pageMeta(path: (typeof routes)[number]['path']) {
	const found = routes.find((route) => route.path === path);
	if (!found) throw new Error(`Missing SEO entry for ${path}`);
	return found;
}

export const personGraph = {
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'Person',
			'@id': `${siteUrl}/#jessica-ekpo`,
			name: siteName,
			alternateName: ['Jessica', 'Jessica Joseph'],
			jobTitle: 'Software Engineer',
			description: defaultDescription,
			url: `${siteUrl}/`,
			image: `${siteUrl}/portrait.jpg`,
			email: person.email,
			address: {
				'@type': 'PostalAddress',
				addressLocality: 'Lagos',
				addressCountry: 'NG'
			},
			sameAs
		},
		{
			'@type': 'WebSite',
			'@id': `${siteUrl}/#website`,
			name: siteName,
			url: `${siteUrl}/`,
			description: defaultDescription,
			author: { '@id': `${siteUrl}/#jessica-ekpo` }
		}
	]
};
