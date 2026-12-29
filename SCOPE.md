# Scope

A static, search-first website for Mike Montes, sitting Republican Precinct Chair for Denton County Precinct 4196. Nothing in this repository changes the live site.

## What works now

- **Navigation.** Sticky header with a desktop menu from 1240px and a Menu button below that. Escape closes it. Skip link and breadcrumbs are included.
- **Contact links.** `tel:` and `mailto:` links throughout. `/contact/?topic=vote|team|coffee|events` preselects a topic.
- **FAQs.** Native `<details>` elements, visible on the page and mirrored in FAQPage structured data.
- **Motion.** A short entrance on the hero, a line drawing of the precinct outline and gentle reveals on scroll. All motion is off under `prefers-reduced-motion`. The footer has a Pause motion button that is remembered in the browser.
- **Map.** A static SVG drawn from Denton County GIS "Voter Precincts (Effective 1/1/2026)". It is illustrative and links to the official maps.
- **404.** GitHub Pages serves `404.html` automatically.

## Forms

All form submissions go to **mike.montes@gmail.com**, the inbox Mike confirmed on December 28, 2026. The site has two forms:

| Page | Fields |
|---|---|
| /get-involved/ | First name*, last name, email*, phone, interests (Victory Team) |
| /contact/ | Name*, email*, phone, topic, message* |

With JavaScript, submitting a form validates the fields and opens the visitor's email app with a prefilled subject and message addressed to Mike. The visitor must review the draft and press Send. The page never says the message was sent, and it shows the same prefilled email as a link if the email app does not open. The website stores and transmits no form data, and no third-party form service is used.

Both forms always show a direct email link to mike.montes@gmail.com. Without JavaScript, the form action is a `mailto:` address with the subject set; native mailto form submission varies by browser, so the direct email link is the dependable fallback.

Labels are associated with every field. Custom errors appear next to the field, are linked with `aria-describedby`, and are listed in a focusable error summary with links to each invalid field. Inputs, buttons, checkbox labels and form links are at least 48px tall.

### Production option for automatic delivery

If Mike wants visitors to send messages without opening their own email app, the recommended production option is a **Cloudflare Worker or Pages Function**:

1. Add the site to Cloudflare Pages or Workers and create an endpoint such as `POST /api/contact`.
2. Use a Worker email binding (`send_email`) with mike.montes@gmail.com as a verified destination address in Cloudflare Email Routing. The sender must be an address on a domain configured for sending in that Cloudflare account. Do not add or change MX records without preserving existing mail delivery.
3. Accept only POST requests from the site's origin. Limit request size, add rate limiting and a honeypot or Cloudflare Turnstile, and validate every field on the server.
4. Fix the recipient on the server to mike.montes@gmail.com. Use the visitor's validated email only as Reply-To. Send both the contact and Victory Team forms to this endpoint, distinguishing them by form type.
5. Set each form's `action` to the endpoint and `method="post"`, remove `data-mail`, and adapt or remove the `form[data-mail]` handler in `assets/js/site.js`. Keep accessible errors and the direct email fallback.
6. Update the privacy page to describe the service, and send a test from both forms to confirm delivery to Mike's inbox. Never collect driver license or Social Security numbers.

Alternative: **Formspree**, which requires creating an account, creating a form, verifying mike.montes@gmail.com, and pointing both forms to its HTTPS endpoint. Use its spam protection and update the privacy page. Netlify Forms is another option if the site is hosted on Netlify. The current email-draft approach can remain at launch if Mike prefers not to add a service.

## Phone, events and voter registration

- **Phone.** Mike confirmed (817) 812-8946. Every link for this number uses `tel:+18178128946`.
- **Events.** Mike has no precinct events to list right now. /events/ says so and links to the Denton County Republican Party calendar and Denton County Elections dates. Add events only when Mike provides confirmed details.
- **Voter registration.** Denton County volunteer deputy registrar appointments expire on December 31 of even-numbered years; the current term ends December 31, 2026. Mike has served as a Volunteer Deputy Voter Registrar and is renewing his appointment. Until he confirms the renewal, the home and voter-help pages direct people to Denton County Elections (votedenton.gov, 940-349-3200, 701 Kimberly Dr, Suite A100, Denton) and offer contact with Mike for questions. Update this copy only after Mike confirms his new appointment.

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
2. Decide whether to keep the email-draft forms or add automatic delivery, and test both forms. Finalize the privacy and terms pages and remove their draft notes.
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
2. **Answered, December 28, 2026:** Will your deputy registrar appointment continue after December 31, 2026? Mike needs to renew his appointment. The site describes past service and a renewal in progress. A later content update is needed once the renewal is confirmed.
3. **Partly answered, December 28, 2026:** Keep (817) 812-8946 and the Facebook group? Add other profiles? Yes, keep the phone number. Still open: the Facebook group and any other profiles.
4. **Partly answered, December 28, 2026:** Which inbox should receive form submissions? Do you want an email list? Form submissions go to mike.montes@gmail.com. The email list was not addressed and remains optional.
5. Restore or retire the two held posts and the 2024 endorsements? Keep the ChatGPT post and the other dated archive posts?
6. Update the bio with current work and confirm the family details shown.
7. Is the October 2026 disclaimer wording still right?
8. **Answered, December 28, 2026:** Any precinct events to list? No. The Events page says no precinct events are scheduled right now.

## Limits of the preview

- GitHub Pages cannot set headers, so noindex uses a meta tag. `robots.txt` allows crawling so that tag can be read. An `X-Robots-Tag` example for other hosts is in `_launch/_headers.staging`.
- Canonical and social image URLs point to the production domain, so link previews won't show an image until launch.
