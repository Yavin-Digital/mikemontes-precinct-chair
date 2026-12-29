# Scope

A static, search-first website for Mike Montes, sitting Republican Precinct Chair for Denton County Precinct 4196. Nothing in this repository changes the live site.

## What works now

- **Navigation.** Sticky header with a desktop menu from 1240px and a Menu button below that. Escape closes it. Skip link and breadcrumbs are included.
- **Contact links.** `tel:` and `mailto:` links throughout. `/contact/?topic=vote|team|coffee|events` preselects a topic.
- **FAQs.** Native `<details>` elements, visible on the page and mirrored in FAQPage structured data.
- **Motion.** A short entrance on the hero, a line drawing of the precinct outline and gentle reveals on scroll. All motion is off under `prefers-reduced-motion`. The footer has a Pause motion button that is remembered in the browser.
- **Map.** A static SVG drawn from Denton County GIS "Voter Precincts (Effective 1/1/2026)". It is illustrative and links to the official maps.
- **404.** GitHub Pages serves `404.html` automatically.

## Forms (front end only)

| Page | Fields |
|---|---|
| /get-involved/ | First name*, last name, email*, phone, interests |
| /contact/ | Name*, email*, phone, topic, message* |

Submitting a form validates it in the browser, says that nothing was sent and offers a prefilled email link. **No data is stored or delivered.**

To connect them before launch:
1. Choose a handler (a Cloudflare Worker or Pages Function, Netlify Forms or a form service) and the inbox that receives submissions.
2. Set each form's `action`, remove `data-proto` and the "Preview only" note, and delete the prototype submit handler in `assets/js/site.js`.
3. Validate on the server, add a honeypot or Turnstile, fix the recipient on the server and use the visitor's address only as Reply-To.
4. Never collect driver license or Social Security numbers.
5. Update the privacy page to match.

## Disclaimer

Every footer carries:

> Political Advertising paid for by Mike Montes for Precinct Chair.
> Not the official website of the Denton County Republican Party.

Source: Mike's direction on October 21, 2026 that the line end in "... Mike Montes for Precinct Chair." Texas requires the words "political advertising" (Tex. Elec. Code 255.001). The live wording, "Political Website Paid for by Mike Montes for Precinct Chair 4196," omits them. Keep this text visible and unchanged unless Mike approves a revision.

## Hosting options

The live domain is served through Cloudflare from WP Engine.

1. **Cloudflare Pages or Workers static assets (recommended).** Free tier, real 301s through `_redirects`, simple DNS cutover if the zone is on Cloudflare.
2. **Netlify.** Same `_redirects` file and built-in forms.
3. **Existing Apache host.** Upload the files and use `_launch/htaccess.txt` as `.htaccess`.
4. **GitHub Pages.** Works with a custom domain but cannot send 301s without a proxy in front.

## Launch checklist

1. Mike approves the content and answers the open questions below.
2. Connect and test both forms. Finalize the privacy and terms pages and remove their draft notes.
3. Add the existing GA4 tag (`G-VG2K3FVDWN`) and disclose it on the privacy page.
4. Back up the WordPress site. Export redirects and note all MX, SPF and verification DNS records.
5. Build for production: `python3 _launch/make-launch-build.py ../launch-site`. This removes noindex, leaves out internal docs and fixes the 404 paths. Confirm no page except 404 says noindex and that no `X-Robots-Tag: noindex` header is sent.
6. Apply the 301s in `redirects.csv`. URLs marked `keep` stay at the same address with a 200. Add a pattern redirect for `/category/*`, `/tag/*` and `/author/*`. Force HTTPS and one hostname.
7. Spot-check redirects, every page and both forms on a staging URL that is noindexed. Then switch DNS, only with Mike's approval.
8. Verify a Domain property in Google Search Console, submit `https://mikemontesforprecinctchair.com/sitemap.xml` and request indexing for the main pages. Add Bing Webmaster Tools.
9. Confirm the disclaimer is on every page.
10. Watch 404s and coverage weekly for the first month. Re-check election links before each election.

## Open questions for Mike

1. Is the 2026 boundary change described correctly, including moving The Ridge and Prairie View Farms?
2. Will your deputy registrar appointment continue after December 31, 2026?
3. Keep (817) 812-8946 and the Facebook group? Add other profiles?
4. Which inbox should receive form submissions? Do you want an email list?
5. Restore or retire the two held posts and the 2024 endorsements? Keep the ChatGPT post and the other dated archive posts?
6. Update the bio with current work and confirm the family details shown.
7. Is the October 2026 disclaimer wording still right?
8. Any precinct events to list?

## Limits of the preview

- GitHub Pages cannot set headers, so noindex uses a meta tag. `robots.txt` allows crawling so that tag can be read. An `X-Robots-Tag` example for other hosts is in `_launch/_headers.staging`.
- Canonical and social image URLs point to the production domain, so link previews won't show an image until launch.
