# SEO Action Plan: Annura AI (`eat_right_website`)

**Target:** [https://annura.ay7.me](https://annura.ay7.me)  
**Codebase:** `/mnt/Projects/eat_right/eat_right_website`  
**Last updated:** 22 Nov 2026 — every claim below was re-checked against the code, the built HTML in `.next/server/app/`, and the live Play listing on this date.

---

## Open work

### 1. Terms describe iOS purchase, cancellation and refund paths that cannot occur (Medium — legal, deferred by owner)

`terms-of-use.md` names the Apple App Store as a purchase channel, a cancellation path and a refund route:

- **§6.3.3** — "mobile operating system app stores (Google Play and Apple App Store) execute automated billing batches…"
- **§6.4.1** — "**Apple App Store (iOS)**: Open your device `Settings > tap your Apple ID…`"
- **§6.6.2** — a full paragraph on Apple's exclusive refund jurisdiction via `reportaproblem.apple.com`

There is no iOS app, so none of this can happen yet. iOS is planned but undated.

**Owner decision (22 Nov): leave as-is.** Treated as forward-looking boilerplate; the clauses become correct the day iOS ships. No text change made.

- [ ] Revisit when iOS ships — at that point the sections are simply correct.
- [ ] If a reviewer ever challenges it before then, reword to "if you purchased through the Apple App Store".

---

### 2. Legal review of the email-only notice channels (Medium, before 18 Dec launch)

The legal documents previously named a fabricated address (`123 Health Way, San Francisco`) as the Company's notice address, the GDPR controller mailing address, and the California §1789.3 service-provider address. That address does not exist. It was removed and replaced with `play.ay11@gmail.com` throughout.

This is coherent for a digital-only sole operator, but it changes binding terms and needs one read by someone qualified before launch.

- [ ] **Terms §15.2** — is email-only service acceptable for the mandatory pre-arbitration Informal Notice under JAMS rules?
- [ ] **Terms §15.10** — does "written notice" read as satisfied by email for the 30-day arbitration opt-out in the governing jurisdiction?
- [ ] **Terms §13.1** — does California Civil Code §1789.3 require a physical address for this specific consumer notice?
- [ ] **Privacy §13.1 / §14** — is an email-only controller contact sufficient for the GDPR controller record?

**If a physical address is required later**, it must be added to these places *together*: `privacy-policy.md` (§13.1, §14), `terms-of-use.md` (§13.1, §14.8, §15.2, §15.10) and `llms-full.txt` (the mirror). Never reinstate a placeholder — `src/lib/llms-content.test.ts` fails on a partial update.

---

### 3. Deferred — generate `llms-full.txt` from source (Low)

`llms-full.txt` is a hand-maintained mirror of the Terms and Privacy Policy. It drifted once already: the Terms were rewritten for the paid model while the file still promised the app was "free of charge" — a promise quoted directly to AI answer engines.

A drift test now guards the known bug classes (`src/lib/llms-content.test.ts`, 29 tests). The structural fix is to build the file from the markdown sources at build time so it cannot drift at all.

- [ ] Only worth doing if the file keeps growing. Not a launch blocker.

---

### 4. Deferred — legal entity and governing law (Low, on incorporation)

The Terms specify California governing law and San Francisco County courts, but no legal entity is named — "Annura AI" is a trade name and the operator is an individual in Uttar Pradesh, India. A governing-law clause naming a jurisdiction where the operator has no presence is largely unenforceable in practice.

- [ ] Revisit the party definition (§1) and governing law (§14.2) when the business is registered.
- [ ] At that point a registered address likely becomes available and item 2 resolves itself.

---

## Fixed 22 Nov — `macroInsights` were hardcoded constants

`post_meal_service.recalculate_insights()` returned four literals for every user, every time, with an always-empty trend list:

```python
carbSlumpThresholdGrams=75.0, carbSlumpAdverseRate=80.0,
highFatDelayThresholdGrams=35.0, caloricVolumeFullnessKcal=850.0,
weeklyEnergyTrend=[],
```

The app renders each of those as a personal finding — *"Energy slump observed with meals exceeding 75g carbs"* — for a user who may have logged two meals. That is the same copy-truth problem as the Apple Health claim, just in the app instead of the site.

**Now computed from the user's own meals.** `_find_macro_threshold()` sweeps candidate cutoffs and keeps one only when it clears the same bar as the ingredient engine: at least 3 meals above and 2 below, a lift of 20+ points, and a Wilson lower bound that clears the below-threshold rate. Each insight is anchored to the symptom its copy names:

| Field | Flagged by |
|---|---|
| `carbSlumpThresholdGrams` | meal reported **sluggish** |
| `highFatDelayThresholdGrams` | meal reported **heavy**, or gas / distension / cramps |
| `caloricVolumeFullnessKcal` | meal reported **full or stuffed** |

`weeklyEnergyTrend` is now a real 7-day series: per-day share of check-ins that were energised or good. Days with no check-in are omitted, not plotted as zero — a gap is not a bad day.

**When the data does not separate, the field is `null` and the client renders nothing.** That is the important half of the fix: silence is correct, a made-up threshold is not.

### Second bug found in the same function

The ingredient engine read `meal_doc.get("items")`, but saved consumptions persist **`consumedItems`** (`FoodLogService.save_consumption` writes that key; `items` is the AI-analysis document shape). Every meal therefore contributed zero ingredients, so the only associations that could ever form came from ingredients the user nominated themselves in `suspectedTriggerIds`.

That made the per-ingredient engine — the thing the `/about` page describes, and the product's main differentiator — mostly inert. Now reads `consumedItems` with an `items` fallback.

### Also

- `app/utils/meal_macros.py` — one canonical `consumption_macros()` / `extract_quantity()`. `meals_dashboard_service` now delegates to it instead of keeping a second copy, so the two services cannot disagree about a meal's macros.
- Client chart scaling fixed: `digestive_wellness_card.dart` guessed the score's unit with `rawVal > 5 ? /100 : /5`, which misread any day under 6%. Now treats `score` as a documented 0–100 percentage.
- Fat copy changed from *"Prolonged digestion"* to *"Heaviness or bloating"* to match the signal actually used.

**Guarded:** 8 new tests in `tests/services/test_post_meal_service.py` (47 in the file, 823 across the suite). Verified by reverting the `consumedItems` fix and confirming the guard fails.

**Not changed:** the `/about` page still describes only the per-ingredient engine. It is accurate, and the macro thresholds are now real but thin-data-prone — not worth marketing.

---

## Fixed 22 Nov — `/about` page added

The Oct audit asked for a founder / credentials signal on a YMYL health site. Added `src/app/about/page.tsx`, plus a footer link, a sitemap entry, and `mainEntityOfPage` on the `Person` node pointing at `/about#page`.

**The page is about the product, not the founder.** Its headline is "A food diary that tests itself" and it explains the actual mechanism: per-ingredient discomfort rate versus a without-the-ingredient baseline, a confidence interval, and three bands (significant / exploratory / tolerated). That is what `post_meal_service.recalculate_insights()` genuinely computes, so the page can be specific instead of vague.

Owner decision (22 Nov): **no nutrition credentials, no founder photo, text only.** The credential fact is one line in the "what it deliberately does not do" list — *"built by a software engineer, not a dietitian or a doctor"* — rather than the identity of the page. That keeps the honesty without making the site apologise for existing.

Guarded by test: the page must name Open Food Facts, must **not** mention EFSA or WHO (the app does not implement those scoring rules — it passes through Open Food Facts Nutri-Score and NOVA), must describe a baseline and a confidence interval, and must keep the diagnostic disclaimer.

---

## Fixed 22 Nov — copy nits

- `src/data/site.ts:62` — the "foods that elevate your life force" pillar is now about barcode scanning: "Know what is in the packet, not just what is on the label…". Concrete, and it matches the additive/purity feature the audit's own marquee refers to.
- `src/app/thank-you/page.tsx` — removed the redundant canonical. The page keeps `noindex, nofollow`.

---

## Decided, not changed — `offers.price: '0'` (Low)

`src/app/layout.tsx:94-100` emits `price: '0'`, `priceCurrency: 'USD'`, `availability: PreOrder`, `category: 'Pre-Registration & Open Testing'`.

**Owner decision (22 Nov): keep it.** The download is genuinely free, it keeps Rich Results eligibility, and every user currently arrives through Play. The availability fields are also correct — the Play listing serves an "Add to wishlist" control, so the app is still in pre-registration.

The residual risk is a "Free" badge on a trial-gated paid product. Revisit if organic search starts driving installs.

---

## Fixed 22 Nov — "Apple Health" claimed with no HealthKit support

The site advertised **"Google Health & Apple Health"** in the homepage marquee and "Health Connect / Apple Health sync records" on `/delete-account`, while the Android build was the only build. The app could not honour that on iOS:

- `ios/Runner.xcodeproj/project.pbxproj` — zero `HealthKit` references; capability not enabled
- `ios/Runner/Info.plist` — no `NSHealthShareUsageDescription` / `NSHealthUpdateUsageDescription`, both required before any read

**Fixed:** the marquee now reads **"Google Health Connect"**; `/delete-account` says "Cached Health Connect sync records"; its step 1 no longer says "iOS or Android device".

**Also corrected — iOS timeline.** The FAQ said *"We are working hard on an iOS version for the future"*, and the waitlist email promised notification *"as soon as our iOS version launches"*. iOS is planned but undated, so both now say so plainly: *"An iOS version is planned but has no release date yet."* Same for the homepage card ("Waiting for an iOS version…"), the form's fallback message, and `llms.txt` — which previously told AI agents to "sign up for iOS launch updates" and now states the app is Android-only with no iOS release date.

**Guarded:** `BANNED_CAPABILITY_CLAIMS` in `src/lib/llms-content.test.ts` fails the build on `Apple Health`, `HealthKit` or `Apple Watch` in any public document *or* in `siteConfig` copy, plus a test asserting the iOS FAQ carries no date promise. Verified by injecting both regressions and confirming two tests fail.

Three remaining "iOS" mentions are correct and stay: Cal AI genuinely ships on iOS, so `/best/photo-calorie-trackers` and `/alternatives/calorie-trackers` may say so, and `/vs/cal-ai` correctly lists Annura as "Android (Google Play)".

---

## One thing not to re-fix

**`llms.txt` cannot be declared in `robots.ts`.** The Oct audit asked for it. Next 16's `MetadataRoute.Robots` type exposes only `rules`, `sitemap` and `host` — there is no field for arbitrary directives, so this is unreachable through the typed API without replacing the route with a hand-written text response. The part that matters for discovery is done: `<link rel="alternate" type="text/markdown" href="/llms.txt">` is in `<head>` and confirmed in the built HTML. This is a framework limit, not an oversight.

---

## Verified healthy — do not re-audit

Checked against the code and the built output on 22 Nov 2026.

| Area | State |
|---|---|
| **Canonicals** | Root layout sets none, so no cascade leak. `/`, `/pricing`, `/delete-account`, `/thank-you`, `/legal/*` and all four competitor pages set their own. `/app` and `/app/[...slug]` set none but are `noindex,nofollow`, so it does not matter. |
| **Indexing** | `/thank-you` and `/app/[...slug]` are `noindex,nofollow`; `/app/r/[code]` is `noindex,follow`. Sitemap emits 9 URLs using real `fs.statSync().mtime`, with a fixed-date fallback. |
| **Headers** | All six present in `next.config.ts`: nosniff, frame-deny, referrer-policy, permissions-policy, HSTS with `preload`, and a CSP with **no** `unsafe-eval`. |
| **Schema** | One `@graph` in the root layout (WebSite, SoftwareApplication, Organization, Person) with `@id` cross-links. BreadcrumbList on `/pricing`, `/legal/*`, `/delete-account` and both competitor templates. FAQPage on `/`, `/pricing` and both competitor templates. `operatingSystem` says Android only — correct. |
| **AI discoverability** | `robots.ts` names **25** AI crawlers explicitly (OpenAI, Anthropic, Perplexity, Google AI, Apple, Meta, Bing/Copilot, Amazon, Cohere, Mistral, You.com, DuckDuckGo, ByteDance, DeepSeek). `llms.txt` and `llms-full.txt` both exist, and `llms.txt` is linked from `<head>`. |
| **Social metadata** | All four competitor/roundup pages emit `twitter:card`, `og:image` and `og:url` (added 22 Nov, confirmed in built HTML). The homepage carries the full Twitter card set. |
| **Images** | Every `<Image>` has a `sizes` attribute. All alt text is specific — no `alt="App interface"` style placeholders remain. No `picsum.photos` references. |
| **Contact details** | One reachable address (`play.ay11@gmail.com`) across all public documents and `siteConfig`. No placeholders, no dead domains. |
| **Copy truth (pricing)** | Zero "free forever" / "free of charge" claims on the website, legal documents, LLM documents or listing copy. |
| **Copy truth (platform)** | No claim of a platform the app does not support. "Apple Health" / "HealthKit" removed 22 Nov and guarded by test; iOS is described as planned with no release date. |
| **Fonts** | No `@fontsource/ibm-plex-sans` dependency and no `public/fonts/`. Fonts load through `next/font/google`. |
| **Testimonials** | The generic "Priya Patel" / "Lukas Wagner" quotes the audit flagged are gone; the marquee now carries real feature labels. |
| **E-E-A-T signal** | `/about` exists (added 22 Nov), linked from the footer, listed in the sitemap, and referenced by the `Person` node via `mainEntityOfPage`. It describes the product mechanism and states the builder's non-clinical background plainly. |

---

## Related

- [`FULL-AUDIT-REPORT.md`](./FULL-AUDIT-REPORT.md) — the 14 Oct 2026 audit this plan came from
- `src/lib/llms-content.test.ts` — the drift guards (29 tests)
- `../eat_right_app/docs/gtm/RISK_REGISTER.md` R-01 — the free-forever risk, now closed on every surface
- `../eat_right_app/docs/gtm/LAUNCH_RUNBOOK.md` G1 — the copy-truth gate
