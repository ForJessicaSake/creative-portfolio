import { person, projects } from '#lib/data.ts';

export type Entry = {
	tag: string;
	meta: string;
	stack: string;
	image: string;
	title: string;
	body: string;
	href: string;
	linkText: string;
};

export const entries: Record<string, Entry> = {
	mizan: {
		tag: 'COMPANY WORK · PEERLESS',
		meta: 'Apr 2026 — Nov 2026 · Frontend Engineer',
		stack: 'React · Tailwind · Zod',
		image: '/objects/workstation.jpg',
		title: 'Peerless · Mizan',
		body: 'What I took from Peerless is the life of a financing deal, in a system I had never worked in. I used to think core banking was the interesting job, and Islamic finance was further still. Seven months on Mizan, the part that stayed was showing the deal as it is, at every step.',
		href: '/work',
		linkText: 'See all company collaborations →'
	},
	eventflutter: {
		tag: 'COMPANY WORK · EVENTFLUTTER',
		meta: 'Feb 2026 — Present · Backend Engineer',
		stack: 'NestJS · Fastify · Redis · MongoDB',
		image: '/objects/workstation.jpg',
		title: 'EventFlutter',
		body: 'An event becomes a contract the moment people start hiring each other. A deposit and milestones are agreed, and the money sits in escrow until the work is accepted. I build for the gap between the booking and the payout.',
		href: '/work',
		linkText: 'See all company collaborations →'
	},
	nefer: {
		tag: 'COMPANY WORK · NEFER / 9JA SETTLEMENT',
		meta: 'Present · Frontend Engineer',
		stack: 'Next.js · React Query · React Hook Form · Zod',
		image: '/objects/workstation.jpg',
		title: 'Cross-Border FX & Stablecoin',
		body: 'Cross-border payments, foreign exchange conversions, and stablecoin settlement.',
		href: '/work',
		linkText: 'See all company collaborations →'
	},
	kiakia: {
		tag: 'COMPANY WORK · KIAKIA FINANCE',
		meta: 'Nov 2023 — Apr 2026 · Frontend Engineer',
		stack: 'Next.js · Jotai · React Query · Zod',
		image: '/objects/workstation.jpg',
		title: 'Payment Operations Tooling',
		body: 'What I took from KiaKia is how a payments company works once the customer has left the screen. Someone has to find the client, flag a discrepancy, close it, and later say who did what.',
		href: '/work',
		linkText: 'See all company collaborations →'
	},
	daply: {
		tag: 'COMPANY WORK · DAPLY',
		meta: 'May 2024 — Apr 2026 · Fullstack',
		stack: 'React · Node.js · MongoDB',
		image: '/objects/workstation.jpg',
		title: 'SaaS Platform & Integrations',
		body: 'A remote SaaS team. The lesson was how a product stays one product: a subscription, a digest in the tenant’s own timezone, a sales tool people already live in.',
		href: '/work',
		linkText: 'See all company collaborations →'
	},
	brimble: {
		tag: 'COMPANY WORK · BRIMBLE',
		meta: 'Mar 2023 — Nov 2023 · DevTools',
		stack: 'React · Next.js · Tailwind',
		image: '/objects/workstation.jpg',
		title: 'Developer Tooling',
		body: 'My first real stretch in developer tooling. The upgrade has to finish. The domain has to be configurable without leaving the product. The note after a deploy has to be plain.',
		href: '/work',
		linkText: 'See all company collaborations →'
	},
	swapr: {
		tag: 'INDEPENDENT PROJECT · CASE STUDY',
		meta: 'Designed & Built Solo',
		stack: 'Next.js · TypeScript · TanStack Query',
		image: '/objects/swapr.jpg',
		title: 'Swapr — Multi-Currency FX Wallet',
		body: projects[0].summary,
		href: '/swapr',
		linkText: 'Read full Swapr case study →'
	},
	oriel: {
		tag: 'INDEPENDENT PROJECT',
		meta: 'Exhibition Showcase · Ikoyi',
		stack: 'React · Tailwind CSS',
		image: '/objects/oriel.jpg',
		title: 'Oriel — Ikoyi Gallery',
		body: projects[1].summary,
		href: 'https://oriel-1j.vercel.app/',
		linkText: 'Open Oriel →'
	},
	shopco: {
		tag: 'INDEPENDENT PROJECT',
		meta: 'Fullstack Commerce',
		stack: 'Next.js · Node.js · MongoDB · Paystack',
		image: '/objects/shop.jpg',
		title: 'Shop.co — Storefront',
		body: projects[2].summary,
		href: 'https://github.com/ForJessicaSake/Shop.co-ecommerce-store',
		linkText: 'Open Shop.co →'
	},
	goals: {
		tag: 'INDEPENDENT PROJECT',
		meta: 'Productivity Tool',
		stack: 'React · Firebase',
		image: '/objects/goal.jpg',
		title: 'Goal Tracker',
		body: projects[3].summary,
		href: 'https://goal-tracker-seven-beta.vercel.app/',
		linkText: 'Open Goal Tracker →'
	},
	chess: {
		tag: 'OFF THE KEYBOARD',
		meta: 'Personal Note',
		stack: 'Lichess · Bullet',
		image: '/objects/chess.jpg',
		title: 'Chess',
		body: 'When the laptop is closed I am on Lichess, mostly bullet. I play it for fun, and it helps me clear my head.',
		href: person.lichess,
		linkText: 'Challenge me on Lichess →'
	},
	about: {
		tag: 'THE PERSON BEHIND THE SCREEN',
		meta: 'Lagos, Nigeria · 4+ Years',
		stack: 'Frontend · Product systems',
		image: '/about.jpg',
		title: 'Jessica — Software Engineer',
		body: 'I like complicated problems, especially the kind that look simple once they have been solved well. Four-plus years across fintech, SaaS, events, and developer tools, owning the feature from the conversation with product through to production.',
		href: '/about',
		linkText: 'Open About page →'
	},
	exploring: {
		tag: 'CURRENTLY EXPLORING',
		meta: 'Ongoing Journal',
		stack: 'Python',
		image: '/objects/mug.jpg',
		title: 'Python',
		body: 'Currently exploring Python.',
		href: '/about',
		linkText: 'See Currently Exploring →'
	},
	smashing: {
		tag: 'NOTES FROM THE DESK',
		meta: 'Smashing Magazine · May 2023',
		stack: 'Technical Writing · React Security',
		image: '/objects/notebook.jpg',
		title: 'The Safest Way To Hide Your API Keys When Using React',
		body: 'Environment variables, backend proxy servers, and practical key management. Client bundles are never a secret.',
		href: '/writing',
		linkText: 'Open Writing archive →'
	}
};

export const directoryCompanies = [
	{ id: 'nefer', icon: 'currency_exchange', name: 'Nefer / 9ja Settlement', dates: 'Present', body: entries.nefer.body },
	{ id: 'eventflutter', icon: 'event', name: 'EventFlutter', dates: 'Feb 2026 — Present', body: entries.eventflutter.body },
	{ id: 'mizan', icon: 'account_balance', name: 'Peerless', dates: 'Apr 2026 — Nov 2026', body: entries.mizan.body },
	{ id: 'kiakia', icon: 'payments', name: 'KiaKia Finance', dates: 'Nov 2023 — Apr 2026', body: entries.kiakia.body },
	{ id: 'daply', icon: 'hub', name: 'Daply', dates: 'May 2024 — Apr 2026', body: entries.daply.body },
	{ id: 'brimble', icon: 'terminal', name: 'Brimble', dates: 'Mar 2023 — Nov 2023', body: entries.brimble.body }
];

export const independents = [
	{ id: 'swapr', icon: 'swap_horiz', name: 'Swapr — FX Wallet' },
	{ id: 'oriel', icon: 'palette', name: 'Oriel — Ikoyi Gallery' },
	{ id: 'shopco', icon: 'shopping_bag', name: 'Shop.co' },
	{ id: 'goals', icon: 'check_circle', name: 'Goal Tracker' }
];

export const notes = [
	{ icon: 'article', name: 'Smashing Magazine', href: 'https://www.smashingmagazine.com/2023/05/safest-way-hide-api-keys-react/' },
	{ icon: 'article', name: 'OpenReplay', href: 'https://blog.openreplay.com/you-dont-need-a-state-management-library--use-ustate-plus-context/' },
	{ icon: 'rss_feed', name: 'Hashnode', href: person.hashnode }
];

export const fallback: Entry = {
	tag: "CURATOR'S NOTE · ARCHIVE NO. 04",
	meta: 'React · TypeScript · Next.js · Node.js',
	stack: 'Fintech · SaaS · DevTools',
	image: '',
	title: 'Software engineer building real products people actually use.',
	body: 'I like complicated problems, especially the kind that look simple once they have been solved well. The work is fintech, SaaS, events, and developer tools. Click an object on the desk, or a name in the directory, to open a chapter.',
	href: '/work',
	linkText: 'Open full work archive →'
};

export const mobileDesk = [
	{ id: 'mizan', src: '/objects/workstation.jpg', label: 'Company' },
	{ id: 'instagram', src: '/objects/player.jpg', label: 'Instagram', href: person.instagram },
	{ id: 'chess', src: '/objects/chess.jpg', label: 'Chess' },
	{ id: 'oriel', src: '/objects/camera.jpg', label: 'Oriel' },
	{ id: 'kiakia', src: '/objects/lamp.jpg', label: 'Builds' },
	{ id: 'daply', src: '/objects/headphones.jpg', label: 'Focus' }
];

export const deskGrid = [
	{ id: 'chess', src: '/objects/chess.jpg', label: 'Chess', fit: 'object-contain' },
	{ id: 'about', src: '/about.jpg', label: 'About me', fit: 'aspect-square object-cover border border-ink' },
	{ id: 'oriel', src: '/objects/camera.jpg', label: 'Oriel Gallery', fit: 'object-contain' },
	{ id: 'exploring', src: '/objects/mug.jpg', label: 'Exploring', fit: 'object-contain' },
	{ id: 'smashing', src: '/objects/notebook.jpg', label: 'Desk Notes', fit: 'object-contain' },
	{ id: 'kiakia', src: '/objects/lamp.jpg', label: 'Late Builds', fit: 'object-contain' }
];

export const homeSkills = [
	['Frontend', 'JavaScript (ES6+), TypeScript, React.js, React Native, Next.js, Svelte, HTML5, CSS3, Tailwind CSS'],
	['State Management', 'Context API, Zustand, Jotai, Redux Toolkit (RTK), TanStack Query'],
	['Backend & Services', 'Node.js, NestJS, Fastify, Express.js, Python, MongoDB, Mongoose, PostgreSQL, Redis, RabbitMQ, Firebase, Supabase, Sanity CMS'],
	['Testing & CI/CD', 'Playwright, Integration Testing, GitHub Actions'],
	['Forms & Validation', 'React Hook Form, Formik, Yup, Zod'],
	['Payments', 'Stripe, Paystack, Fincra, Escrow Systems'],
	['Messaging & Notifications', 'Twilio, WhatsApp API, OTP Auth'],
	['Tools & Workflow', 'Git, GitHub, GitLab, Bitbucket, Figma, Jira, Notion, Trello, GoHighLevel'],
	['AI-Assisted Development', 'Cursor, GitHub Copilot, Claude']
] as const;

export const mobileSkills =
	'React.js, Next.js, TypeScript, Svelte, Tailwind · Zustand, Jotai, RTK, TanStack Query · Node.js, NestJS, Fastify, Express, Python, PostgreSQL, MongoDB, Redis, RabbitMQ · Playwright, Stripe, Paystack, Fincra, Cursor, Claude';
