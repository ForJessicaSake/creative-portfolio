export const person = {
	name: 'Jessica',
	email: 'jessicajoseph1807@gmail.com',
	github: 'https://github.com/ForJessicaSake',
	linkedin: 'https://www.linkedin.com/in/jessica-ekpo/',
	x: 'https://x.com/forjessicasake',
	instagram: 'https://www.instagram.com/forjessicasake/',
	resume:
		'https://docs.google.com/document/d/1jq3GaEUt7BW1rr0THMsSVst2qijhFLw98pjOKQ3BTDE/view',
	hashnode: 'https://forjessicasake.hashnode.dev/',
	lichess: 'https://lichess.org/@/Forjessica_sake',
	spotify: 'https://open.spotify.com/playlist/2vcI66RRMqeBrf53TS3hlA',
	kanye: 'https://open.spotify.com/playlist/2vcI66RRMqeBrf53TS3hlA'
};

export type Channel = {
	name: string;
	home: string;
	contact: string;
	href: string;
};

export const channels: Channel[] = [
	{
		name: 'Email',
		home: `Email · ${person.email}`,
		contact: person.email,
		href: `mailto:${person.email}`
	},
	{
		name: 'GitHub',
		home: 'GitHub · @ForJessicaSake',
		contact: 'github.com/ForJessicaSake',
		href: person.github
	},
	{
		name: 'LinkedIn',
		home: 'LinkedIn · /in/jessica-ekpo',
		contact: 'linkedin.com/in/jessica-ekpo',
		href: person.linkedin
	},
	{
		name: 'X',
		home: 'X · @forjessicasake',
		contact: 'x.com/forjessicasake',
		href: person.x
	},
	{
		name: 'Instagram',
		home: 'Instagram · @forjessicasake',
		contact: 'instagram.com/forjessicasake',
		href: person.instagram
	},
	{
		name: 'Resume',
		home: 'Resume · Google Doc',
		contact: 'View Resume / CV',
		href: person.resume
	}
];

export const pages = [
	{ href: '/desk', label: '00 · Cover / Desk', short: 'Cover' },
	{ href: '/work', label: '01 · Work Archive', short: 'Work' },
	{ href: '/writing', label: '02 · Writing', short: 'Writing' },
	{ href: '/about', label: '03 · About', short: 'About' },
	{ href: '/contact', label: '04 · Contact', short: 'Contact' }
] as const;

export const companies = [
	{
		dates: 'Nov 2026 — Present',
		name: 'Nefer',
		role: 'Frontend · Cross-border FX',
		summary:
			'Cross-border payments, foreign exchange conversions, and stablecoin settlement.',
		tags: ['Next.js', 'TypeScript', 'React', 'React Query', 'React Hook Form', 'Zod'],
		href: ''
	},
	{
		dates: 'Feb 2026 — Present',
		name: 'EventFlutter',
		role: 'Backend Engineer · Booking to payout',
		summary:
			'An event becomes a contract the moment people start hiring each other. A creator books a vendor or a venue, a deposit and milestones are agreed, and the money sits in escrow until the work is accepted. I build for the gap between the booking and the payout.',
		tags: ['NestJS', 'Fastify', 'Redis', 'MongoDB', 'RabbitMQ'],
		href: 'https://www.eventflutter.com/'
	},
	{
		dates: 'Apr 2026 — Nov 2026',
		name: 'Peerless',
		role: 'Frontend Engineer · Mizan',
		summary:
			'What I took from Peerless is the life of a financing deal, in a system I had never worked in. I used to think core banking was the interesting job, and Islamic finance was further still. Seven months on Mizan, the part that stayed was showing the deal as it is, at every step.',
		tags: ['React', 'TypeScript', 'Tailwind', 'Zod', 'RTK Query', 'React Hook Form'],
		href: 'https://bepeerless.co/product/mizan'
	},
	{
		dates: 'Nov 2023 — Apr 2026',
		name: 'KiaKia Finance',
		role: 'Frontend Engineer · Payment ops',
		summary:
			'What I took from KiaKia is how a payments company works once the customer has left the screen. Someone has to find the client, flag a discrepancy, close it, and later say who did what. I learned to build for that person, and to put tests on the flows that keep money moving.',
		tags: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Jotai', 'React Query', 'React Hook Form', 'Zod', 'Playwright'],
		href: 'https://www.kiakiafinance.com/'
	},
	{
		dates: 'May 2024 — Apr 2026',
		name: 'Daply',
		role: 'Fullstack Engineer · Remote US SaaS',
		summary:
			'A remote SaaS team. The lesson was how a product stays one product: a subscription, a digest in the tenant’s own timezone, a sales tool people already live in. Private product. No public site.',
		tags: ['React', 'Node.js', 'MongoDB'],
		href: ''
	},
	{
		dates: 'Mar 2023 — Nov 2023',
		name: 'Brimble',
		role: 'Frontend · Developer cloud',
		summary:
			'My first real stretch in developer tooling. The upgrade has to finish. The domain has to be configurable without sending someone to another site. The note after a deploy has to be plain. Those small flows were the product.',
		tags: ['React', 'Next.js', 'Tailwind'],
		href: 'https://www.brimble.io/'
	}
];

export const projects = [
	{
		name: 'Swapr — FX Wallet',
		kind: 'Case study',
		summary:
			'A mock FX wallet for naira, dollars, pounds, euros, and yen, scoped as a four-hour build. A quote lasts thirty seconds. A failed poll keeps the last good rate. Confirming twice does not swap twice.',
		tags: ['Next.js', 'TypeScript', 'Tailwind', 'TanStack Query'],
		image: '/objects/swapr.jpg',
		href: '/swapr',
		caseStudy: '/swapr',
		external: 'https://swapr-chi.vercel.app/',
		liveLabel: 'Live demo'
	},
	{
		name: 'Oriel — Ikoyi Gallery',
		kind: 'Gallery',
		summary:
			'A website for a gallery in Ikoyi. The current exhibition is the front door, and a shortlist stays in the browser so a visitor can take it into the room.',
		tags: ['React', 'Tailwind'],
		image: '/objects/oriel.jpg',
		href: '/oriel',
		caseStudy: '/oriel',
		external: 'https://oriel-1j.vercel.app/',
		liveLabel: 'Live demo'
	},
	{
		name: 'Shop.co',
		kind: 'Commerce',
		summary:
			'A clothing store with a public shop and an inventory admin. Checkout is Paystack. Storefront, admin, and API live in one monorepo.',
		tags: ['Next.js', 'Node.js', 'MongoDB'],
		image: '/objects/shop.jpg',
		href: '/shop',
		caseStudy: '/shop',
		external: 'https://github.com/ForJessicaSake/Shop.co-ecommerce-store',
		liveLabel: 'GitHub'
	},
	{
		name: 'Goal Tracker',
		kind: 'Productivity',
		summary:
			'The home screen is the week in front of you. Progress lives in Firebase, so a refresh does not clear the week.',
		tags: ['React', 'Firebase'],
		image: '/objects/goal.jpg',
		href: 'https://goal-tracker-seven-beta.vercel.app/',
		caseStudy: '',
		external: 'https://goal-tracker-seven-beta.vercel.app/',
		liveLabel: 'Live demo'
	}
];

export const writings = [
	{
		no: '01',
		meta: 'Smashing Magazine · May 2023',
		title: 'The Safest Way To Hide Your API Keys When Using React',
		summary:
			'Environment variables, backend proxy servers, and practical key management. Client bundles are never a secret.',
		href: 'https://www.smashingmagazine.com/2023/05/safest-way-hide-api-keys-react/'
	},
	{
		no: '02',
		meta: 'OpenReplay · 2023',
		title: "You Don't Need A State Management Library — Use UseState Plus Context",
		summary:
			'When built-in React primitives are enough for predictable application state, and when Redux Toolkit or TanStack Query pays off.',
		href: 'https://blog.openreplay.com/you-dont-need-a-state-management-library--use-ustate-plus-context/'
	},
	{
		no: '03',
		meta: 'Frontend Mentor',
		title: 'Managing Complex Forms in React Using Formik and Yup',
		summary: 'Formik and Yup for forms that are too much for a handful of useState calls.',
		href: 'https://www.frontendmentor.io/articles/managing-complex-forms-in-react-using-formik-and-yup-C2DlPAsgp6'
	},
	{
		no: '04',
		meta: 'Turing',
		title: 'How to Create a Slider in JavaScript',
		summary: 'A JavaScript slider for content that should move, without a library in the way.',
		href: 'https://www.turing.com/kb/how-to-create-slider-in-js'
	},
	{
		no: '05',
		meta: 'Turing',
		title: 'TypeScript: How to Check the Type of Objects and Variables',
		summary: 'Narrowing union types so the code can do something specific with what it actually has.',
		href: 'https://www.turing.com/kb/check-type-of-objects-variables-in-typescript'
	}
];

export const skillGroups = [
	{
		title: 'Frontend',
		items: 'JavaScript, TypeScript, React.js, React Native, Next.js, Svelte, HTML5, CSS3, Tailwind'
	},
	{
		title: 'State Management',
		items: 'Context API, Zustand, Jotai, Redux Toolkit, TanStack Query'
	},
	{
		title: 'Backend & Services',
		items:
			'Node.js, NestJS, Fastify, Express, Python, MongoDB, Mongoose, PostgreSQL, Redis, RabbitMQ, Firebase, Supabase, Sanity'
	},
	{
		title: 'Testing & CI/CD',
		items: 'Playwright, Integration testing, GitHub Actions'
	},
	{
		title: 'Forms & Validation',
		items: 'React Hook Form, Formik, Yup, Zod'
	},
	{
		title: 'Payments',
		items: 'Stripe, Paystack, Fincra, Escrow'
	},
	{
		title: 'Messaging & Notifications',
		items: 'Twilio, WhatsApp API, OTP'
	},
	{
		title: 'Tools & Workflow',
		items: 'Git, GitHub, GitLab, Bitbucket, Figma, Jira, Notion, Trello, GoHighLevel'
	},
	{
		title: 'AI-Assisted Development',
		items: 'Cursor, GitHub Copilot, Claude'
	}
];
