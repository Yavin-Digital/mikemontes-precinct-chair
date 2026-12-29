// Cloudflare Pages advanced-mode worker. Handles only "/" and "/index.php" (see _routes.json).
// Turns old WordPress query links such as /?p=762 and /?page_id=736 into 301s.
// The launch build fills in the constants below from _launch/wp-ids.json and _launch/_headers.
const IDS = __IDS__;
const HEADERS = __HEADERS__;

function target(url) {
  const q = url.searchParams;
  for (const k of ['p', 'page_id']) {
    const v = q.get(k);
    if (v && Object.prototype.hasOwnProperty.call(IDS, v)) return IDS[v];
  }
  if (q.has('cat') || q.has('tag') || q.has('author') || q.has('feed') || q.has('paged') || q.has('s') || q.has('attachment_id')) return '/news/';
  if (url.pathname === '/index.php') return '/';
  return null;
}

export default {
  async fetch(request, env, ctx) {
    ctx.passThroughOnException();
    const url = new URL(request.url);
    const headers = new Headers();
    for (const [k, v] of Object.entries(HEADERS)) headers.set(k, v);
    if (url.hostname.endsWith('.pages.dev')) headers.set('X-Robots-Tag', 'noindex');
    const t = target(url);
    if (t) {
      headers.set('Location', t);
      headers.set('Cache-Control', 'public, max-age=3600');
      return new Response(null, { status: 301, headers });
    }
    const res = await env.ASSETS.fetch(request);
    const out = new Response(res.body, res);
    for (const [k, v] of headers) out.headers.set(k, v);
    return out;
  },
};
