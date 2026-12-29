# Mike Montes, Precinct Chair 4196: site rebuild

Static HTML, CSS and JavaScript replacement for https://mikemontesforprecinctchair.com.

Preview: https://yavin-digital.github.io/mikemontes-precinct-chair/

Live since December 28, 2026: https://mikemontesforprecinctchair.com/, hosted on Cloudflare Pages.

The GitHub Pages copy and https://mikemontes-precinct-chair.pages.dev/ are both noindex. This repository does not deploy to the live site automatically; see `_launch/LAUNCH.md` to redeploy.

## Files

| Path | Purpose |
|---|---|
| `index.html`, `*/index.html` | 30 pages with clean URLs, plus a preview-only redirect at `/become-a-precinct-chair/` |
| `404.html` | Not-found page |
| `assets/` | Images, self-hosted fonts, JavaScript and the source stylesheet |
| `sitemap.xml`, `robots.txt`, `llms.txt` | Crawl and answer-engine files, written for the production domain |
| `redirects.csv` | Every known old URL and where it goes |
| `SCOPE.md` | Functionality and launch checklist |
| `SEO-PLAN.md` | Baseline, keyword map, changes and next steps |
| `_launch/` | Launch runbook (`LAUNCH.md`), production build, 301 redirects, headers and test results |

## Run locally

Any static server works. Pages use relative links; only `404.html` expects the `/mikemontes-precinct-chair/` prefix in the preview.

```
python3 -m http.server 8000
```

## Editing styles

CSS is inlined in every page to remove a render-blocking request. `assets/css/site.css` is the reference copy. If you change it, replace the `<style>` block in each page too (`../fonts/` becomes that page's relative path to `assets/fonts/`), or swap the block for a `<link rel="stylesheet">`.

## Pages

| URL | H1 |
|---|---|
| `/` | Mike Montes, Precinct Chair 4196 Denton County Republican, Argyle, Texas |
| `/about/` | About Mike Montes, Denton County Precinct Chair 4196 |
| `/precinct-4196/` | Precinct 4196 in Denton County, Texas |
| `/what-does-a-precinct-chair-do/` | What Do Denton County Precinct Chairs Do? |
| `/register-to-vote/` | Register to Vote in Denton County |
| `/get-involved/` | Join the Precinct 4196 Victory Team |
| `/events/` | Denton County Republican Events |
| `/denton-county-republican-party-groups-meetings/` | Denton County Republican Groups and Meetings |
| `/guide-how-to-run-for-precinct-chair-in-denton-county/` | How to Become a Precinct Chair in Denton County |
| `/denton-county-precinct-chairs/` | Denton County Precinct Chairs |
| `/contact/` | Contact Mike Montes, Precinct Chair 4196 |
| `/news/` | News and Articles |
| `/four-new-texans-join-the-119th-congress-including-our-own-brandon-gill/` | Four New Texans Join the 119th Congress, including our own Brandon Gill |
| `/saving-our-country-in-november-2024-a-call-to-action/` | Saving Our Country in November 2024: A Call to Action |
| `/potential-trump-endorsements-at-the-convention/` | Potential Trump Endorsements at the Convention |
| `/trumps-influence-on-the-2024-republican-party-platform/` | Trump’s Influence on the 2024 Republican Party Platform |
| `/a-look-ahead-the-2024-republican-national-convention/` | A Look Ahead: The 2024 Republican National Convention |
| `/update-from-the-texas-gop-convention-in-san-antonio/` | Update from the Texas GOP Convention in San Antonio |
| `/denton-countys-economic-boom-building-a-brighter-future-on-shared-values/` | Denton County’s Economic Boom: Building a Brighter Future on Shared Values |
| `/the-day-to-day-life-of-a-precinct-chair/` | The Day-to-Day Life of a Precinct Chair |
| `/what-does-chatgpt-have-to-say-about-conservatives-in-denton-county/` | What Does ChatGPT Have to Say About Conservatives in Denton County? |
| `/4-things-to-know-about-getting-involved-in-politics/` | 4 Things You Need to Know About Getting Involved in Politics |
| `/does-the-church-have-a-place-in-politics/` | Does the Church Have a Place in Politics? |
| `/important-things-to-know-if-youre-interested-in-learning-about-what-a-precinct-chair-does/` | Important Things to Know About What a Precinct Chair Does |
| `/politics-doesnt-have-to-be-a-dirty-word/` | Politics Doesn’t Have to Be a Dirty Word |
| `/where-do-the-states-get-their-authority-from/` | Where Do the States Get Their Authority From? |
| `/texas-independence-day-march-2-2022/` | Texas Independence Day: March 2 |
| `/precinct-chair-candidates-2ndfiling-period-ends-at-6-pm-on-12-feb-2022/` | Precinct Chair Filing Notice, February 2022 |
| `/privacy/` | Privacy Policy |
| `/terms/` | Terms of Use |
| `/404.html` | This page couldn’t be found |
