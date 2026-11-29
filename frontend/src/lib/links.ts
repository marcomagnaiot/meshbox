// Enlaces destacados del sitio (`site.links`): los carga quien administra en Sitio y mapa.
// Una ruta del sitio (/…) suele ser una página propia (ADR 0021), que no es de la aplicación:
// se abre con una navegación normal. Una dirección de afuera se abre en otra pestaña.

export function isExternal(url: string): boolean {
	return /^https?:\/\//i.test(url);
}

/** Atributos del enlace: otra pestaña para lo de afuera, navegación completa para lo propio. */
export function linkAttrs(url: string): Record<string, string> {
	return isExternal(url)
		? { target: '_blank', rel: 'noopener noreferrer' }
		: { 'data-sveltekit-reload': '' };
}
