# GreenHR SEO growth plan (Dec 2026 – Mar 2027)

Goal: more organic visits, demo requests and trial sign-ups for GreenHR in 4 months.
Written 2026-12-01. Only real numbers from Search Console and the lead inbox count as results.

## 1. Audit of the current site (greencall.in), checked 2026-12-01

| # | Problem | Why it hurts |
|---|---|---|
| 1 | GreenHR has no site of its own. `greenhr.in` 301-redirects to `greencall.in/human-resource-management-software.aspx` | Google sees GreenHR as one page of an IT services company, not a product. The brand domain earns nothing. |
| 2 | One page tries to rank for every HR keyword. Its H1 is "HR Simplified" with no keyword in it | Google can't tell which search the page is for, so it ranks for none. |
| 3 | There is no Login link anywhere on the site | Existing customers searching "GreenHR login" find nothing, and branded searches look weak. |
| 4 | Template leftovers in the code: `tel:+11111111111`, `somewebmedia@gmail.com`, `skype:niwax.company` | These hurt trust signals (E-E-A-T) and look like spam. |
| 5 | Claims conflict: "Established in 2021" next to "15+ Year In Business" | Visitors and Google lose trust. |
| 6 | The sitemap is stale: all 37 URLs show lastmod 2024-11-09. It leaves out `hrms-landing.aspx`. It lists `product.aspx` and `career.aspx`, but the menu links to `products.aspx` and `careers.aspx` | Pages are crawled less, and some URLs may 404 or duplicate. |
| 7 | No pricing, comparison or industry pages, and no free HR tools | Competitors get their traffic from exactly these pages. |

## 2. What this repo fixes

- A dedicated product site on **greenhr.in**: Next.js 16, server-rendered, 28 static pages.
- One page per search phrase:
  - home: "HRMS software India"
  - 7 feature pages, such as "payroll software India" and "attendance management software"
  - 10 industry pages, such as "HRMS for manufacturing" and "HRMS for hospitals"
- Per-page title, description, canonical, Open Graph image, and JSON-LD: Organization, SoftwareApplication, FAQPage and BreadcrumbList.
- `sitemap.xml`, `robots.txt`, internal links from the footer to every page, and FAQs in plain HTML.
- Login and Start trial go to the real GreenHR links, set in `src/lib/site.ts` or `.env.local`.
- A Book demo form whose leads go to `LEAD_WEBHOOK_URL` (for example the GreenCRM lead API).

## 3. Month-by-month plan

### Month 1 (December): launch and clean up
- Deploy on greenhr.in and remove the 301 to greencall.in.
- Add 301 redirects from the old greencall.in URLs to the new pages:

  | Old URL on greencall.in | New URL on greenhr.in |
  |---|---|
  | `human-resource-management-software.aspx` | `/` |
  | `payroll-software.aspx` | `/features/payroll-software` |
  | `attendance-management-software.aspx` | `/features/attendance-management-software` |
  | `employee-self-service-portal.aspx` | `/features/employee-self-service-portal` |
  | `hrms-landing.aspx` | `/` |

- Set up Google Search Console and Bing Webmaster for greenhr.in, submit the sitemap, and request indexing of the home and feature pages.
- On greencall.in, remove the template leftovers (#4), fix the claims (#5), and regenerate the sitemap (#6).
- Create a Google Business Profile for Green Call Technology, Noida, with GreenHR listed as a product.
- Get the real login URL, an official logo and 3–4 real product screenshots.

### Month 2 (January): free HR tools and formats
**Started 2026-12-01:** `/salary-calculator`, `/pf-calculator`, `/gratuity-calculator` and the `/tools` hub are built. All rates sit in `src/lib/calc.ts` (`RULES`) with tests (`npm test`). Before launch, confirm the ₹25,000 PF wage ceiling against the EPFO circular.
Also added: `/llms.txt` for AI search (ChatGPT, Perplexity, Gemini), WebSite schema, and GA4 events (`login_click`, `trial_click`, `demo_click`, `generate_lead`) once `NEXT_PUBLIC_GA_ID` is set.

This is the pattern that works for Talent/ShikshaVritti: free calculators and formats bring large search traffic, and each page links to the product.
- Calculators:
  - `/salary-calculator`: CTC to in-hand
  - `/pf-calculator`
  - `/esi-calculator`
  - `/gratuity-calculator`
  - `/professional-tax-slabs`, state by state
- Formats:
  - `/payslip-format`
  - `/offer-letter-format`
  - `/appointment-letter-format`
  - `/leave-policy-template`
  - `/experience-letter-format`
- Each tool page gets a FAQ and a "do this automatically in GreenHR" call to action.

### Month 3 (February): authority and comparisons
- List GreenHR on G2, Capterra, SoftwareSuggest, Techjockey and GoodFirms. Each listing brings backlinks and reviews. Ask 10 real customers for reviews.
- Write honest comparison pages, such as "greytHR alternative" and "Keka alternative". Use only facts that can be checked.
- Use the NICSI/HARTRON empanelment for government and PSU pages, once the certificates are on hand.
- Publish 2 guides a month from Search Console queries, for example "how to calculate PF", "new labour codes for HR".

### Month 4 (March): convert and double down
- Use Search Console to find pages on positions 5–20 and improve them first.
- Add case studies with customer permission and real numbers only.
- Add a pricing page once the business decides on plans. It is one of the strongest pages for buying intent.
- Year-end payroll content: Form 16, TDS declarations, and the April salary revision.

## 3b. Built on 2026-12-01 (second pass)
- **New keyword pages**, from the capabilities the GreenHR team confirmed:
  - face recognition attendance
  - geo-fencing attendance
  - leave management (custom types, carry forward, monthly auto-credit)
  - statutory compliance (labour codes, Form A–D registers)
  - one-click and provisional payroll
  - monthly KPI ratings in PMS
- **CSS-only animated demo** on every feature page and the home page. No video files and no JavaScript, so page speed and CLS are unaffected.
- **Inquiry form → SQL Server** (`dbo.greenhr_web_leads`), with first-touch landing page, referrer and UTM saved. Every lead can be traced to the page or campaign that brought it.
- **ESI calculator** and **professional tax pages for every state and UT**, including "no PT" states. Searches like "professional tax in Delhi" have intent too.
- **Hindi:**
  - `/hi` landing page
  - Hindi salary, PF, gratuity and ESI calculators
  - hreflang pairs in page metadata and in the sitemap
- **Video plan** for the team: `docs/video-plan.md`.

## 3c. State and city pages (built 2026-12-01)
- `/hrms-software` hub, 20 state pages and 29 city pages, each with content written for that place: local industries, business hubs, state professional tax, Shops & Establishments Act, Labour Welfare Fund where verified, and a section in the local language.
- `locations.test.ts` blocks near-duplicate pages. The most similar pair currently scores 0.055, against a limit of 0.15. Google demotes city pages that are templates with the name swapped, so keep this test passing when adding cities.
- Landmark photos are from Wikimedia Commons (CC BY / CC BY-SA), and each page shows the credit. Don't remove the credits; the licences require them.
- Before adding more cities, check the Search Console queries for "HRMS software in <city>" / "payroll software <city>". Add a city only when there is real local content to write.
- Have a native speaker check the local-language text, especially Assamese, Odia, Punjabi, Kannada and Malayalam.

## 4. Track every week
- Search Console: impressions, clicks, average position for "HRMS software", "payroll software" and tool keywords.
- Demo requests and trial registrations, with the page each one came from.
- Pages indexed, from the Search Console coverage report.

## 5. Decisions needed from management
1. Confirm greenhr.in becomes the main GreenHR site, and who can change its DNS.
2. The exact GreenHR login URL.
3. Where demo leads should go (GreenCRM API or email), and who calls them back, within how long.
4. Proof of the NICSI / HARTRON / MeitY empanelment before we show it prominently.
5. Whether pricing can be shown publicly.
