export function linkAttrs(href: string): { target?: '_blank'; rel?: 'noreferrer' } {
	if (!href.startsWith('http')) return {};
	return { target: '_blank', rel: 'noreferrer' };
}
