import { defineMiddleware } from 'astro:middleware';
import { linkBrand } from './lib/brand-links';

/**
 * Runs at build time (static pages) as well as in development:
 * every HTML page goes through linkBrand, the other responses (robots.txt,
 * llms.txt, images...) are returned as they are.
 */
export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.includes('text/html')) return response;

  const html = linkBrand(await response.text());
  const headers = new Headers(response.headers);
  headers.delete('content-length');
  return new Response(html, { status: response.status, statusText: response.statusText, headers });
});
