# Launch runbook

**Status:** Live since December 28, 2026 (about 10:47 PM CT). Mike approved the switch at 10:43 PM CT, on condition that every redirect passed testing.

Canonical address: https://mikemontesforprecinctchair.com/ (the same host the WordPress site used).

## How it is hosted

- Cloudflare Pages project `mikemontes-precinct-chair` in Mike's Cloudflare account, production branch `main`.
- The project uses **direct upload**. Pushing to GitHub updates only the GitHub preview. To update the live site, redeploy (see below).
- `mikemontesforprecinctchair.com` and `www.mikemontesforprecinctchair.com` are both attached as Pages custom domains.
- A zone Single Redirect rule, "www to apex (canonical)", sends `www` to the apex with a 301 and keeps the path and query string.
  - Expression: `(http.host eq "www.mikemontesforprecinctchair.com")`
  - Target: `concat("https://mikemontesforprecinctchair.com", http.request.uri.path)`
- Cloudflare "Always Use HTTPS" was already on and sends http to https.
- The `.pages.dev` address sends `X-Robots-Tag: noindex`. The custom domain sends none. The GitHub Pages copy keeps its noindex meta tag.

## DNS changes and rollback values

All records below are proxied with automatic TTL.

| Name | Before (WP Engine) | Now (Cloudflare Pages) |
|---|---|---|
| mikemontesforprecinctchair.com | A 141.193.213.10 | CNAME mikemontes-precinct-chair.pages.dev |
| mikemontesforprecinctchair.com | A 141.193.213.11 | (removed; the single CNAME above replaces both) |
| www.mikemontesforprecinctchair.com | CNAME wp.wpenginepowered.com | CNAME mikemontes-precinct-chair.pages.dev |

Everything else in the zone was left alone, including the two WP Engine `_cf-custom-hostname` TXT records and the legacy `admin`, `mail`, `cpanel`, `webdisk` and `whm` records. There were no MX records. Nothing at WP Engine was cancelled or changed.

### Roll back to WP Engine

This works only while the WP Engine site still exists with its domain attached.

1. In Cloudflare DNS, delete the apex CNAME to `mikemontes-precinct-chair.pages.dev`.
2. Recreate `A @ 141.193.213.10` and `A @ 141.193.213.11`, both proxied.
3. Change the `www` CNAME back to `wp.wpenginepowered.com`, proxied.
4. Optional: disable the "www to apex" redirect rule. WP Engine did the same redirect itself.
5. Purge the Cloudflare cache and confirm the old home page loads.
6. Remove both custom domains from the Pages project when you are sure you won't switch back.

## Launch steps performed

1. Passed `_launch/test-redirects.py` against https://mikemontes-precinct-chair.pages.dev (`redirect-test.txt`).
2. Built the production copy, which swaps the preview noindex tag for `index, follow`.
3. Added both hostnames under Pages > Custom domains.
4. Replaced the DNS records in the table above and waited for both domains to show Active.
5. Created the www redirect rule and purged the zone cache.
6. Repeated the full redirect test on the live domain and checked http, www, robots.txt and every sitemap URL (`redirect-test-live.txt`).

## Search engines: still to do

1. **Verify Google Search Console.** The Domain property `sc-domain:mikemontesforprecinctchair.com` has been added but is unverified, because the Search Console API cannot issue a verification token. Open https://search.google.com/search-console with Mike's Google account, choose the property and use the Cloudflare automatic verification, or copy the `google-site-verification=...` value into a TXT record on `@` in Cloudflare DNS. Then click Verify.
2. **Submit the sitemap.** In Sitemaps, enter `https://mikemontesforprecinctchair.com/sitemap.xml`.
3. **Request indexing** with URL Inspection for:
   - https://mikemontesforprecinctchair.com/
   - https://mikemontesforprecinctchair.com/guide-how-to-run-for-precinct-chair-in-denton-county/
   - https://mikemontesforprecinctchair.com/denton-county-precinct-chairs/
   - https://mikemontesforprecinctchair.com/what-does-a-precinct-chair-do/
   - https://mikemontesforprecinctchair.com/precinct-4196/
   - https://mikemontesforprecinctchair.com/about/
   - https://mikemontesforprecinctchair.com/register-to-vote/
4. **Bing Webmaster Tools.** At https://www.bing.com/webmasters choose Import from Google Search Console and import this site with its sitemap.
5. Watch Page indexing and 404 reports weekly for the first month.

## Redeploy after a change

```
python3 _launch/make-redirects.py            # only needed if redirects.csv or the page list changed
python3 _launch/make-launch-build.py ../launch-site
npx wrangler pages deploy ../launch-site --project-name mikemontes-precinct-chair --branch preview
python3 _launch/test-redirects.py https://preview.mikemontes-precinct-chair.pages.dev
npx wrangler pages deploy ../launch-site --project-name mikemontes-precinct-chair --branch main
python3 _launch/test-redirects.py https://mikemontesforprecinctchair.com
```

`make-launch-build.py` refuses to overwrite an existing folder. Use Wrangler or the API rather than dashboard drag-and-drop, so that `_worker.js`, which handles `/?p=` links, is included.

To undo a bad deployment, open Pages > Deployments and roll back to the previous one.

## Redirect coverage

- `redirects.csv` has the 188 original WordPress URLs plus three: `/become-a-precinct-chair/`, `/page/2/` and `/comments/feed/`.
- 170 rows are 301s. The other 21 are kept pages at the same address, which must return 200. Their slashless forms 301 to the slashed form.
- Patterns cover `/category/`, `/tag/`, `/author/`, `/page/N`, feeds and any other file under `/wp-content/uploads/`. Unknown uploads go to `/news/`.
- `worker.js` maps the 34 published WordPress `?p=` and `?page_id=` IDs in `wp-ids.json`. The project fails open, so if the Workers free quota ever ran out the home page would still be served.
- The two held posts redirect to `/news/`.
