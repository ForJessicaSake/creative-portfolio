import { routes, siteUrl } from '#lib/site.ts';

export const prerender = true;

export function GET() {
	const urls = routes
		.map(
			(route) => `  <url>
    <loc>${siteUrl}${route.path}</loc>
  </url>`
		)
		.join('\n');

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

	return new Response(body, {
		headers: {
			'Content-Type': 'application/xml'
		}
	});
}
