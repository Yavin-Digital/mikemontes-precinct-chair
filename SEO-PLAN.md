# SEO plan

## Baseline (December 28, 2026)

**Google Search Console:** mikemontesforprecinctchair.com was not in the connected Search Console account, so there is no query, impression or position data.

**Analytics:** The site has a GA4 property. The home page, About page and the running-for-precinct-chair guide are the main organic landing pages. Traffic figures are kept privately, outside this public repository.

**Current site**

- 34 WordPress URLs (16 pages, 18 posts), plus archive URLs. Newest post: January 5, 2025.
- Home title: "Denton County Texas - Dr. Mike Montes, Precinct Chair - 4196". Two meta descriptions and no H1.
- 26 of 34 URLs have no H1; 27 have no meta description.
- Default Yoast schema only (WebSite, WebPage, BreadcrumbList, Article on posts). No profile linking Mike to the office.
- Social image is a 2023 screenshot. Stale 2022 events, empty and sample pages in the sitemap, an empty contact form, and dead outbound links (2015 Texas GOP PDF and the DCRP clubs page).
- `robots.txt` starts with a stray `Crawl-delay: 10`.
- Indexation: a web search for the domain returns the home page, several posts and the guide.

**Lighthouse (mobile)**

| Home page | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| Current WordPress | 34 | 95 | 61 | 92 | 21.1 s | 0.149 | 600 ms |
| New, GitHub Pages preview | 99 | 100 | 100 | 66* | 2.0 s | 0 | 90 ms |
| New, launch build (local) | 99 | 100 | 100 | 100 | 2.3 s | 0 | 0 ms |

\*The preview's only failing SEO check is the intentional noindex tag. About and Voter Help scored 100 on performance, accessibility and best practices.

## Keyword map

No search-volume data was available. These targets come from local intent and existing organic landings. Validate them after launch.

| Page | Primary | Secondary |
|---|---|---|
| / | precinct chair 4196; Denton County precinct chair; Mike Montes precinct chair | Republican precinct chair Denton County; precinct chair Argyle TX |
| /about/ | Mike Montes | Dr. Mike Montes; Mike Montes Argyle; Denton County precinct chair |
| /denton-county-precinct-chairs/ | Denton County precinct chairs | Denton County Republican precinct chairs; Denton precinct chairs; find my precinct chair Denton County; how many precincts in Denton County |
| /precinct-4196/ | precinct 4196 | Harvest Argyle precinct; Denton County precinct 4196 map; what precinct is Harvest in |
| /what-does-a-precinct-chair-do/ | what Denton County precinct chairs do | what does a precinct chair do Texas; what does a precinct chair do in Denton County; precinct chair duties; how long is a precinct chair term |
| /register-to-vote/ | Denton County voter registration help | deputy voter registrar Denton County; where to vote Precinct 4196 |
| /guide-how-to-run-for-precinct-chair-in-denton-county/ | how to become a precinct chair Denton County | run for precinct chair Denton County; precinct chair filing deadline 2028; precinct chair filing fee Texas; become a precinct chair Texas |
| /get-involved/ | Republican volunteer Denton County | block walking Argyle |
| /events/ and groups page | Denton County Republican events | Denton County Republican clubs |
| /contact/ | contact precinct chair 4196 | |
| Articles | their own topics | long-tail civic queries |

**Northlake:** "Northlake TX Republican precinct chair" is not targeted. County GIS shows The Ridge and Prairie View Farms moved to Precinct 4195 in 2026. The change is explained on /precinct-4196/, which serves people searching the old association honestly.

Head terms such as "Denton County voter registration" are dominated by votedenton.gov. The realistic wins are precinct-specific, name and how-to searches.

## What changed and why

1. **One page per intent.** Chair duties, the precinct and voter help each get a URL. Before, these were fragments on the home page or links off-site.
2. **Unique titles, descriptions and one H1 per page**, leading with the topic and place.
3. **Preserved URLs.** Every ranking WordPress path that still has content is unchanged. Four `/elementor-NNN/` slugs get descriptive names with 301s. Thin and expired URLs redirect to the nearest match.
4. **Current, cited facts.** The 2022 geography and a dead duties PDF are replaced with checked Texas GOP, VoteTexas and Denton County sources.
5. **Structured data.** One JSON-LD graph: WebSite, Person, WebPage/ProfilePage/ContactPage, BreadcrumbList, Blog, Article and FAQPage. Person `memberOf` points to the Denton County Republican Party (dentongop.org). Schema.org has no `areaServed` on Person, so a Service node provided by Mike carries Precinct 4196 as its `areaServed`. The guide adds Article and HowTo markup. There is no Organization for Mike's own campaign, because no filed committee was confirmed. No `sameAs`, because the only social link is a Facebook group. Google shows FAQ rich results only for a narrow set of sites now; the markup is still accurate.
6. **Answer-ready copy.** Each main page opens with a short, self-contained answer, and `llms.txt` summarizes the site.
7. **Internal links.** Breadcrumbs, descriptive anchors and related-reading links. No orphan pages.
8. **Speed.** Static HTML, inline CSS, about 2 KB of JavaScript, self-hosted fonts, responsive WebP.

## Precinct chair cluster

Mike's goal (December 28, 2026) is to show up for "Denton precinct chairs" searches and to make becoming a precinct chair prominent.

- **Guide.** /guide-how-to-run-for-precinct-chair-in-denton-county/ keeps its URL and is the target for becoming and running for chair. /become-a-precinct-chair/ 301s to it.
- **County overview.** /denton-county-precinct-chairs/ targets plural and "find my chair" searches. It links to the official party list and does not copy other chairs' names or contact details. dentongop.org will likely stay first for navigational searches such as "Denton County precinct chair list"; this page competes on the explainer angle.
- **Links.** The guide is in the top navigation, high on the home page, in the footer, and linked from the role, About, Get Involved and related article pages.
- **Claims.** Every rule and date cites the Texas Secretary of State, the Texas Election Code or a party source. The Secretary of State marks its 2028 dates as subject to change in the 2027 session.

## After launch

1. **Measure.** Verify Search Console and Bing Webmaster Tools. Review queries after 4 and 8 weeks and retitle pages with impressions but few clicks.
2. **Skip Google Business Profile.** Eligibility requires a business with in-person customer contact during stated hours, which doesn't fit a volunteer precinct chair ([Google's guidelines](https://support.google.com/business/answer/13763036)).
3. **Earn relevant links.** Ask DCRP whether chair listings can link to chair websites. Offer the become-a-precinct-chair guide and the voter-help page to neighboring chairs and local Republican clubs. Pitch Harvest community newsletters only where political links are welcome. Do not buy links.
4. **Consistent identity.** Use the same name, title and URL on profiles Mike approves, then add them as `sameAs`. Consider a link from mikemontes.com only if he wants those identities connected.
5. **Publish on a rhythm.** One or two useful posts a month: election reminders, what happened at county executive committee meetings, convention explainers. Re-check the 2028 dates and Form 2-3 after the 2027 legislative session. Plan a content push in August 2027, before precinct chair filing opens on September 14, 2027, and another before the December 13, 2027 deadline.
6. **Maintain.** Refresh election links and dates each cycle and re-check precinct boundaries yearly.

## Open questions for Mike

These items affect local identity, structured data and page content.

### Answered on December 28, 2026

- **Form and contact email: answered.** Use mike.montes@gmail.com. Forms open an email draft to this address.
- **Phone: answered.** Keep (817) 812-8946, with `tel:+18178128946` click-to-call links and the same number in Person structured data.
- **Events: answered.** There are no precinct events scheduled right now. /events/ points visitors to the Denton County Republican Party calendar and Denton County Elections dates. Do not add Event structured data unless a real event is published.
- **Deputy voter registrar: answered.** Mike is renewing his appointment. Voter-help content describes him as having served as a Volunteer Deputy Voter Registrar and renewing his appointment, and directs registration requests to Denton County Elections for now. The keyword target "deputy voter registrar Denton County" remains, but the copy must not claim a current appointment until renewal is confirmed.

### Still open

- Confirm the 2026 Precinct 4196 boundary description, including The Ridge and Prairie View Farms. The precinct boundary content is unchanged pending this confirmation.
- Confirm the Facebook group and any other profiles to add as `sameAs`.
- Decide on the held posts and older archive posts.
