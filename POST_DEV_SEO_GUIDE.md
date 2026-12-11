# Post-Deployment SEO Setup, Indexing, Crawling & Growth Guide

**Portfolio:** Osinachi Michael (`DevMyke`) — Senior Full-Stack & Backend Engineer  
**Canonical Subdomain:** `https://osinachi-michael.techclimesolutions.com`  
**Partner Organization Domain:** `https://techclimesolutions.com`

This guide walks you step by step through everything you need to do **after code development** to deploy, verify, index, crawl, validate, and grow search visibility across **Google, Bing, DuckDuckGo, and AI search engines (ChatGPT Search, Perplexity, Copilot)**.

---

## Phase 0 — Pre-Deployment Final Checks (5 Minutes)

Before pushing to production, complete these quick checks in your repository:

- [ ] **Fill in your real social profile URLs** in `src/lib/seo.ts` (`siteConfig.socials`):
  - Replace `YOUR_FACEBOOK_USERNAME`, `YOUR_INSTAGRAM_USERNAME`, and `YOUR_TIKTOK_USERNAME` with your real public profile URLs.
  - *Note:* Any URL still containing `YOUR_` is automatically skipped in `JsonLd.tsx` so placeholder URLs never leak into Google's structured data.
- [ ] **Verify your resume PDF** (`public/resume.pdf`) contains a clickable link to `https://osinachi-michael.techclimesolutions.com`.
- [ ] **Commit and push** your branch (`pre-deploy` → `main` or your Vercel production branch) and confirm the Vercel build succeeds with zero errors.

---

## Phase 1 — Subdomain DNS, Vercel Configuration & Live Endpoint Verification (10 Minutes)

### 1.1 Connect the Subdomain in Vercel
1. Open your project in the **Vercel Dashboard** → **Settings** → **Domains**.
2. Add `osinachi-michael.techclimesolutions.com`.
3. **Do NOT add a `www.` variant** (subdomains should use a single canonical host: `https://osinachi-michael.techclimesolutions.com`).

### 1.2 Configure DNS on `techclimesolutions.com`
At your DNS provider for `techclimesolutions.com` (e.g., Cloudflare, Namecheap, GoDaddy, Hostinger):
1. Add a **CNAME** record:
   - **Type:** `CNAME`
   - **Name / Host:** `osinachi-michael`
   - **Target / Value:** `cname.vercel-dns.com` *(or the exact CNAME target Vercel displays)*
   - **TTL:** Auto / 300s
2. **If using Cloudflare:** Keep Proxy status set to **DNS only (grey cloud)** while Vercel issues the SSL certificate (or use **Full (Strict)** SSL mode).
3. Ensure `techclimesolutions.com` has **no wildcard redirect rule** intercepting `osinachi-michael.techclimesolutions.com`.
4. Wait until Vercel shows **Valid Configuration** with an active HTTPS/SSL certificate.

### 1.3 Set Production Environment Variables in Vercel
1. Go to **Vercel Dashboard** → **Settings** → **Environment Variables**.
2. Add the following for **Production** (see `.env.example` for reference):
   ```env
   NEXT_PUBLIC_SITE_URL=https://osinachi-michael.techclimesolutions.com
   ```
3. Click **Save**, then go to **Deployments** → click the `...` menu on the latest deployment → **Redeploy** so Next.js bakes the variable into the static build.

### 1.4 Verify All 6 Live SEO Endpoints
Open each URL below in an incognito browser window and confirm every one returns **HTTP 200** with no redirects to `localhost` or `your-domain.com`:

1. `https://osinachi-michael.techclimesolutions.com/` — Page loads cleanly over HTTPS; browser tab shows your circular photo favicon.
2. `https://osinachi-michael.techclimesolutions.com/robots.txt` — Shows `Allow: /`, `Host: https://osinachi-michael.techclimesolutions.com`, and `Sitemap: https://osinachi-michael.techclimesolutions.com/sitemap.xml`.
3. `https://osinachi-michael.techclimesolutions.com/sitemap.xml` — Valid XML listing `https://osinachi-michael.techclimesolutions.com`.
4. `https://osinachi-michael.techclimesolutions.com/manifest.webmanifest` — Valid JSON with `short_name: "DevMyke"` and icon URLs.
5. `https://osinachi-michael.techclimesolutions.com/opengraph-image` — Renders your `1200×630` branded dark social preview card with your portrait.
6. `https://osinachi-michael.techclimesolutions.com/icon.png` — Renders your crisp `512×512` circular favicon.

---

## Phase 2 — Google Search Console (GSC) Setup & Instant Indexing (10 Minutes)

> **Important Subdomain Rule:** Even though `techclimesolutions.com` is already registered in Google Search Console, **you MUST still add `https://osinachi-michael.techclimesolutions.com/` as its own separate URL-Prefix Property**. This isolates your portfolio's search analytics, lets you submit its own standalone sitemap, and gives you dedicated URL Inspection and crawl diagnostics.

### 2.1 Add & Verify the Subdomain Property
1. Go to [Google Search Console](https://search.google.com/search-console).
2. Open the property dropdown (top-left) → click **+ Add property**.
3. Choose **URL prefix** (right-hand box) — **not** Domain.
4. Enter the exact URL:
   ```text
   https://osinachi-michael.techclimesolutions.com/
   ```
5. Click **Continue**:
   - **Path A (Automatic — Most Likely):** If your Google account already owns the `techclimesolutions.com` Domain Property, GSC will verify `osinachi-michael.techclimesolutions.com` **instantly**.
   - **Path B (HTML Meta Tag Fallback):** If GSC asks you to verify:
     1. Expand **HTML tag**.
     2. Copy **only the token** inside `content="YOUR_TOKEN_HERE"` (do not copy the full `<meta>` tag).
     3. Add `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=YOUR_TOKEN_HERE` in **Vercel → Settings → Environment Variables**.
     4. **Redeploy** in Vercel, wait ~60 seconds, then click **Verify** in GSC.

### 2.2 Submit Your Standalone Sitemap
1. Inside the `https://osinachi-michael.techclimesolutions.com/` property, click **Sitemaps** in the left sidebar.
2. Under **Add a new sitemap**, type:
   ```text
   sitemap.xml
   ```
3. Click **Submit**. Refresh after 1–2 minutes and verify Status shows **Success** (1 discovered URL).
4. **Never** add `osinachi-michael.techclimesolutions.com` URLs into `techclimesolutions.com/sitemap.xml` — each host must own its own sitemap.

### 2.3 Trigger Immediate Crawling via URL Inspection
1. In the top search bar of GSC (**Inspect any URL...**), enter:
   ```text
   https://osinachi-michael.techclimesolutions.com/
   ```
2. Click **Test Live URL** (top-right).
3. Once finished, click **View Tested Page** → **Screenshot** and **More Info**:
   - Confirm Googlebot renders your Hero headline, studio portrait, navigation, and sections cleanly.
   - Confirm **Indexing allowed: Yes**, **User-declared canonical: `https://osinachi-michael.techclimesolutions.com`**, and zero blocked critical resources.
4. Click **Request Indexing**.

### 2.4 Google Search Favicon Timeline
- Google uses a separate crawler (`Googlebot-Image`) for search-result favicons.
- Because `src/app/icon.png` (`512×512`) and `src/app/favicon.ico` (`48×48`) are both multiples of `48px` and not blocked by `robots.txt`, your circular photo favicon will appear next to your listing in Google Search within **3–14 days** of initial indexing.

---

## Phase 3 — Bing Webmaster Tools & AI Search Indexing (5 Minutes)

Indexing in Bing is critical in 2026 because Bing's index powers **Bing, DuckDuckGo, Yahoo, Ecosia, Microsoft Copilot, and ChatGPT Search**.

1. Go to [Bing Webmaster Tools](https://www.bing.com/webmasters) and sign in.
2. Click **Add a site**:
   - **Fastest Method:** Click **Import your sites from Google Search Console** and select `https://osinachi-michael.techclimesolutions.com/`. It auto-verifies and imports your sitemap in seconds.
   - **Manual Fallback:** Add `https://osinachi-michael.techclimesolutions.com/` manually → choose **HTML Meta Tag** → copy only the token inside `content="..."` → set `NEXT_PUBLIC_BING_VERIFICATION=<token>` in Vercel → Redeploy → click **Verify**.
3. Go to **Sitemaps** → confirm `https://osinachi-michael.techclimesolutions.com/sitemap.xml` is listed and `Success`.
4. Go to **URL Submission** → click **Submit URLs** → paste `https://osinachi-michael.techclimesolutions.com/` → **Submit**.

---

## Phase 4 — Technical, Rich Results, Speed & Social Card Validation (15 Minutes)

Run your live production URL through these 5 free tools right after deployment to catch any issues early:

### 4.1 Structured Data (JSON-LD) Validation
1. **Google Rich Results Test:** https://search.google.com/test/rich-results
   - Enter `https://osinachi-michael.techclimesolutions.com/` → **Test URL**.
   - Confirm **Profile page** is detected with **0 critical errors**.
2. **Schema.org Validator:** https://validator.schema.org/
   - Enter `https://osinachi-michael.techclimesolutions.com/`.
   - Confirm all 4 `@graph` entities parse cleanly:
     - `Person` (`Osinachi Michael`, `alternateName: ["DevMyke", "D3v_Myk3"]`, `affiliation` partnerships, `contactPoint`, `sameAs`)
     - `WebSite`
     - `ProfilePage`
     - `ItemList` (your featured projects)

### 4.2 Core Web Vitals & Lighthouse Audit
1. **PageSpeed Insights:** https://pagespeed.web.dev/
   - Test `https://osinachi-michael.techclimesolutions.com/` on **both Mobile and Desktop**.
   - **Target scores:**
     - Performance: **90+** (Mobile), **95+** (Desktop)
     - Accessibility: **95–100**
     - Best Practices: **100**
     - SEO: **100**
   - Because all project cards now load local optimized `.webp` snapshots instead of eager external `<iframe>`s, your LCP and Total Blocking Time should stay fast.

### 4.3 Social Preview Card Cache Priming
Social platforms aggressively cache link previews. Run these once after deploying so every share shows your new `1200×630` card immediately:
- **LinkedIn Post Inspector:** https://www.linkedin.com/post-inspector/ → enter your URL → **Inspect**.
- **OpenGraph Preview:** https://www.opengraph.xyz/ → verify title, description, and portrait card.
- **Facebook Sharing Debugger:** https://developers.facebook.com/tools/debug/ → **Debug** → **Scrape Again**.
- **WhatsApp Test:** Send `https://osinachi-michael.techclimesolutions.com` to yourself in WhatsApp and confirm the thumbnail, title, and description render cleanly.

---

## Phase 5 — Keyword Architecture & Optimization Strategy

Your site is already architected around 4 keyword tiers. Never stuff keywords unnaturally — keep copy readable for founders, CTOs, and recruiters.

| Tier | Search Intent | Target Keywords | Where It Lives On-Page |
| :--- | :--- | :--- | :--- |
| **1. Branded** *(Goal: Rank #1)* | People searching you directly | `Osinachi Michael`, `DevMyke`, `D3v_Myk3`, `Osinachi Michael portfolio` | `<title>`, Hero eyebrow, Header, Footer, JSON-LD `Person.name` + `alternateName` |
| **2. Core Role** *(High Intent)* | Hiring managers & founders | `Senior Full-Stack & Backend Engineer`, `Backend Software Engineer`, `Software Architect` | `<title>`, Meta description, Hero `<h1>` & subheading, About `<h3>` |
| **3. Stack & Architecture** *(Long-Tail)* | Technical leads & niche clients | `NestJS Backend Developer`, `Next.js TypeScript Engineer`, `Modular Monolith`, `Turborepo Monorepo`, `Python AI Automation`, `PostgreSQL Redis` | Skills, Architecture pillars, Project descriptions, JSON-LD `knowsAbout` |
| **4. Location + Remote** | Local & global contract roles | `Software Engineer Lagos Nigeria`, `Backend Engineer Nigeria`, `Remote Full-Stack Developer Worldwide` | Hero eyebrow, Meta description, Contact section, JSON-LD `Person.address` |

### How to Optimize Keywords Using Real Data (After Day 30)
1. Open **GSC → Performance → Search results**.
2. Click the **Queries** tab and sort by **Impressions**.
3. Look for queries where your **Average Position is between `8` and `25`** (Google already considers you relevant, you're just slightly off page 1).
4. Naturally weave those exact phrasings into your **About bio**, **Architecture summary**, or **Project descriptions**, deploy, and re-request indexing in GSC.

---

## Phase 6 — Reciprocal Entity Linking & Off-Page Authority (Week 1)

Google's Knowledge Graph trusts a `Person` entity when **authoritative external profiles link back** to your canonical URL (`https://osinachi-michael.techclimesolutions.com`) — creating a verified two-way `sameAs` loop.

### 6.1 Update Your Canonical URL Everywhere (Exact Match)
Always use `https://osinachi-michael.techclimesolutions.com` (consistent HTTPS, no random UTM parameters):

- [ ] **GitHub** (`github.com/Edimike501`):
  - Set **Website** in Profile Settings to `https://osinachi-michael.techclimesolutions.com`.
  - Add a Profile `README.md` (`Edimike501/Edimike501`) with a short bio, your stack, and a prominent link to your portfolio.
  - Add your portfolio URL in the description/README of your public repos (e.g., `afritrade-public`).
- [ ] **LinkedIn** (`linkedin.com/in/osinachi-michael/`):
  - Add `https://osinachi-michael.techclimesolutions.com` in **Contact Info → Website**.
  - Add a **Featured** link card pointing to your portfolio (displays your custom `1200×630` OpenGraph card!).
  - Mention `Osinachi Michael (DevMyke)` and your core stack (`NestJS, Next.js, TypeScript, Python`) in your Headline & About section.
- [ ] **X / Twitter** (`x.com/D3v_Myk3`):
  - Set Bio Website URL to `https://osinachi-michael.techclimesolutions.com`.
  - Pin a launch post showcasing your portfolio + live projects.
- [ ] **Facebook, Instagram & TikTok**:
  - Put `https://osinachi-michael.techclimesolutions.com` in your bio/website field on each public profile that you listed in `src/lib/seo.ts`.

### 6.2 Partner Backlink Boost (High-Value Domain Synergy)
- On **`techclimesolutions.com`** (which is already indexed and carries domain authority), add a clean link to `https://osinachi-michael.techclimesolutions.com` from a leadership/team/partner section or project credit.
- Because your portfolio lives on a subdomain of `techclimesolutions.com` and declares `affiliation: Techclime Solutions` in JSON-LD, a reciprocal link from the root domain is one of the strongest organic authority signals you can build.

### 6.3 Developer Directories (Optional Authority Multipliers)
Create matching profiles using the **exact same name (`Osinachi Michael`), headshot, role, and canonical link** on 2–3 high-authority developer platforms:
- **Dev.to** (`dev.to`)
- **Hashnode** (`hashnode.com`)
- **Peerlist** (`peerlist.io`)
- **Contra** (`contra.com`) or **Wellfound** (`wellfound.com`)

---

## Phase 7 — Scaling Past the Single-Page Ceiling (Month 2+ Growth)

A single-page portfolio can easily rank **#1** for your branded queries (`Osinachi Michael`, `DevMyke`) and select long-tail queries, **but Google ranks dedicated URLs much higher for competitive non-branded terms**.

When you're ready to 5–10× your organic search impressions:

1. **Add Dedicated Case Study Pages (`/projects/[slug]`):**
   - Example URLs:
     - `/projects/afritrade-connect` → targets *"NestJS modular monolith B2B marketplace case study"*, *"Turborepo Next.js Prisma architecture"*
     - `/projects/techclime-solutions` → targets *"Next.js Paystack PostgreSQL platform Lagos"*
   - Each page gets its own unique `<title>`, meta description, `SoftwareApplication` / `Article` JSON-LD, and architecture diagrams.
2. **Add Short Engineering Notes (`/writing/[slug]`):**
   - Even **3–5 real-world posts** (e.g., *"Why I Chose a NestJS Modular Monolith + Turborepo Over Microservices"*, *"Multi-Tier Caching with Redis & Memcached in Node.js"*) attract high-intent CTO/recruiter traffic and natural backlinks.
3. **Register New Routes in `src/app/sitemap.ts`:**
   - Whenever you add new routes, add them to `sitemap.ts` so Google and Bing discover and crawl them automatically.

---

## Phase 8 — Monthly Crawl Hygiene & Expected Timeline

### Expected SEO Timeline
| Timeframe | What to Expect |
| :--- | :--- |
| **Day 1** | Live endpoints verified, GSC & Bing submitted, social preview cards cached. |
| **Days 2–7** | Homepage indexed in Google & Bing. Verify by searching `site:osinachi-michael.techclimesolutions.com`. |
| **Days 3–14** | Circular photo favicon appears next to your listing in Google Search results. |
| **Weeks 2–4** | Ranking on Page 1 (often #1) for `"Osinachi Michael"` and `"DevMyke"` once reciprocal social backlinks are crawled. |
| **Months 2–3** | Impressions grow for long-tail stack & location queries (`NestJS`, `Next.js`, `Lagos`, `Remote Backend Engineer`). |

### 15-Minute Monthly Maintenance Checklist
- [ ] **GSC → Indexing → Pages:** Confirm `0` errors (`404`, `Soft 404`, `Duplicate without user-selected canonical`, `Crawled - currently not indexed`).
- [ ] **GSC → Performance:** Review top queries, impressions, and CTR; refine copy for positions `8–25`.
- [ ] **Vercel Analytics & Speed Insights:** Confirm real-user Core Web Vitals (LCP, INP, CLS) remain in the green zone.
- [ ] **Freshness Signal:** Whenever you ship a major new project, add its `.webp` snapshot to `public/projects/`, update `portfolio.ts`, deploy, and share the update on LinkedIn/X to trigger fresh crawls.
