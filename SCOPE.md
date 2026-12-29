# Scope

A static, search-first website for Mike Montes, sitting Republican Precinct Chair for Denton County Precinct 4196. The site went live on December 28, 2026. Changes here reach the live domain only after a redeploy.

## What works now

- **Navigation.** Sticky header with a desktop menu from 1240px and a Menu button below that. Escape closes it. "Become a Precinct Chair" is emphasized in red. To make room for it, the phone number in the header bar is hidden from 1240px to 1519px; it remains in the footer and on the Contact page. Skip link and breadcrumbs are included.
- **Contact links.** `tel:` and `mailto:` links throughout. `/contact/?topic=vote|chair|team|coffee|events` preselects a topic.
- **FAQs.** Native `<details>` elements, visible on the page and mirrored in FAQPage structured data.
- **Motion.** A short entrance on the hero, a line drawing of the precinct outline and gentle reveals on scroll. All motion is off under `prefers-reduced-motion`. The footer has a Pause motion button that is remembered in the browser.
- **Map.** A static SVG drawn from Denton County GIS "Voter Precincts (Effective 1/1/2026)". It is illustrative and links to the official maps.
- **Become a precinct chair.** The guide links to /contact/?topic=chair with its "Interested in serving? Talk to Mike" section. /become-a-precinct-chair/ is a 301 on Cloudflare Pages and an instant redirect page on the GitHub preview.
- **404.** GitHub Pages and Cloudflare Pages serve `404.html` automatically.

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

## Hosting and 301 redirects

Production hosting is prepared on **Cloudflare Pages** (project `mikemontes-precinct-chair`) and has served https://mikemontesforprecinctchair.com/ since December 28, 2026. The *.pages.dev address sends `X-Robots-Tag: noindex`. See `_launch/LAUNCH.md` for DNS, rollback and redeploy steps.

- `_launch/_redirects`: 301s generated from `redirects.csv` by `_launch/make-redirects.py`, including trailing-slash variants and patterns for archives, pagination, feeds and old uploads.
- `_launch/worker.js`: handles only `/` and `/index.php` to 301 old `?p=` and `?page_id=` links.
- `_launch/_headers`: security and caching headers, plus noindex on *.pages.dev only.
- If GA4 or any other third-party script is added, check that the Content-Security-Policy in `_launch/_headers` allows it. Standard GA4 hosts are already allowed.

Fallback: `_launch/htaccess.txt` for an Apache host. GitHub Pages alone cannot send 301s.

## Launch checklist

1. Mike approves the content and answers the open questions below.
2. Decide whether to keep the email-draft forms or add automatic delivery, and test both forms. Review the privacy and terms pages. The launch build leaves out their draft notes.
3. If wanted, add the existing GA4 tag and disclose it on the privacy page in the same deployment. No analytics ran at launch.
4. Keep a WP Engine backup until you are confident in the new site.
5. Follow `_launch/LAUNCH.md` to build, deploy and test the launch copy.
6. If redirects changed, rerun `_launch/make-redirects.py` and `_launch/test-redirects.py`.
7. DNS was switched on December 28, 2026 with Mike's approval.
8. Verify Search Console, submit the sitemap and import into Bing Webmaster Tools as described in `_launch/LAUNCH.md`.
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

- GitHub Pages cannot set headers, so noindex uses a meta tag. `robots.txt` allows crawling so that tag can be read. The Cloudflare Pages copy uses an `X-Robots-Tag` header on *.pages.dev instead.
- Canonical and social image URLs point to the production domain.
