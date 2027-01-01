# Legal gate report — smarttirepicks.com (2027-01)

Branch: `legal-gate-2027-01`  
Repo: `joshuaofisrael/smarttirepicks`  
Scope: conservative safety / rights / privacy release gate. **No claim of zero risk or legal compliance.**  
Do not merge or deploy from this PR without owner approval.

## Overlapping open PRs (do not assume merged)

| PR | Title | Head |
| --- | --- | --- |
| [#27](https://github.com/joshuaofisrael/smarttirepicks/pull/27) (pending) | Step 2 SEO: highway commuting upgrade plus Florida hot climate | `cursor/highway-commuting-seo-30a9` |
| [#26](https://github.com/joshuaofisrael/smarttirepicks/pull/26) | Daily SEO (30 Dec 2026) | `cursor/smarttirepicks-seo-dec30-916e` |
| [#25](https://github.com/joshuaofisrael/smarttirepicks/pull/25) | Improve quality: sourced guides, About, titles, linking | `cursor/quality-improve-6ec9` |
| [#24](https://github.com/joshuaofisrael/smarttirepicks/pull/24) | Load GA4 on every page with Consent Mode v2 | `cursor/ga4-consent-mode-68d2` |
| [#23](https://github.com/joshuaofisrael/smarttirepicks/pull/23) | Add long tire guides / expand thin pages | `cursor/adsense-content-pass-b3ab` |

**Conflict note:** PR #24 moves toward loading `gtag.js` before Accept (analytics granted outside EEA). This legal-gate branch keeps the **more conservative** brief target: no `gtag` / `adsbygoogle` / Cloudflare insights beacon until Accept (or GPC → Reject).

## Live vs repo

Live Cloudflare Pages is **ahead** of `main` in places:

- Live home loads ungated `gtag.js`, ungated AdSense `adsbygoogle.js`, and Cloudflare beacon before any consent interaction.
- Live includes `/guides/tire-sealant-repair/` (not previously in repo) with “Often, yes” reassurance and shop procedure language.
- Live `ads.txt` already had `pub-5681559774142917`; repo `ads.txt` had been emptied (Nov 2026 queue note). Restored the live line on this branch and gated AdSense behind Accept.

**Port required after approval:** consent script + privacy text + plug/patch + sealant + related repair pages must be published to live; until then live remains ungated for ads/analytics.

## Issue table

| domain | exact URL | observed issue | priority | current evidence | fix made | test results | unresolved / owner |
| --- | --- | --- | --- | --- | --- | --- | --- |
| smarttirepicks.com | https://smarttirepicks.com/guides/tire-plug-vs-patch/ | P0 harm: plug/patch roadside guidance, interactive “repairable” checker, “Possibly repairable…” reassurance | P0 | Live+repo checker output: “Possibly repairable by a trained technician…”; compare table and repair-rules list; held copy `_legal_hold/guides/tire-plug-vs-patch/index.html` | Replaced with safety-first page: get to safety, spare/roadside help, tire maker + USTMA/NHTSA links, professional inspection; no procedures; URL kept 200 | Local page lacks checker/procedures; link check OK; axe: no violations on local URL | Live still serves old content until deploy — **Joshua** |
| smarttirepicks.com | https://smarttirepicks.com/guides/tire-sealant-repair/ | Live-only page reassures “Often, yes” and describes plug/patch shop procedure steps | P0 | Live HTML lede “Often, yes…”; FAQ “follows the normal plug and patch procedure”; held `_legal_hold/guides/tire-sealant-repair/live-2027-01-01.html` | Added safety-first repo page (temporary mobility only; no procedure) for port | Local 200; live still old | Port to live — **Joshua** |
| smarttirepicks.com | https://smarttirepicks.com/guides/shop-repair-or-replace/ | Shop checklist read as DIY/roadside repair procedure | P0/P1 | Prior “Repair only when all of these are true” ordered steps; string-plug “temporary measure” wording | Stripped procedure checklist; fail-closed professional inspection framing; FAQ/JSON updated | Link check OK | Counsel/qualified tech review of remaining shop wording — **counsel / qualified technician** |
| smarttirepicks.com | https://smarttirepicks.com/guides/puncture-repair-or-replace/ | Mechanic diagnosis page overlapped P0 plug/patch harm (limits + plug language) | P0/P1 | “Diagnose before you plug”; detailed USTMA limit list | Rewrote to safety-first + primary-source referral; FAQs no longer certify repairability | Link check OK | Live may still differ — **Joshua** |
| smarttirepicks.com | sitewide scripts on live `/` | Nonessential GA4 + AdSense + CF beacon before consent; live banner/consent mismatch vs policy | P0 | Playwright live-US first-load: gtag, adsbygoogle, beacon, doubleclick requests with no Accept; bannerPresent=false in automation | Repo: `js/consent-analytics.js` loads GA/AdSense/CF only after Accept; equal Accept/Reject; Cookie settings; GPC/`navigator.globalPrivacyControl` → Reject; `page_location` without query; AdSense NPA (`requestNonPersonalizedAds=1`); stripped inline CF beacons from HTML | Local US/EEA-like: 0 tracking before consent & after Reject; Accept loads scripts; GPC inject: 0 tracking, choice `no`. Live still ungated | Deploy port; Google-certified CMP for personalized EEA/UK/CH ads — **Joshua**; counsel on CMP — **counsel** |
| smarttirepicks.com | https://smarttirepicks.com/privacy/ | Repo policy duplicated AdSense sections; claimed behavior differed from live and from conservative gate | P1 | Duplicate “Google advertising cookies…” headings; live says GA loads every visit | Rewrote privacy to match conservative gate; removed duplicate block; dated 2027-01-01 | Manual review | Live privacy still ahead/different — port — **Joshua** |
| smarttirepicks.com | https://smarttirepicks.com/fitment/choose-tire-size/ | Fitment/compatibility guarantee risk | monitor | Placard callout already requires door label + owner’s manual; “no finding” on absolute fit guarantees | No content change required beyond gate; verified disclaimer/placard language | axe local: no violations | no finding (adequate) |
| smarttirepicks.com | https://smarttirepicks.com/reviews/* | Product review / affiliate disclosure | monitor | Review pages link Disclaimer + Affiliate Disclosure; affiliate page states no live affiliate links | Affiliate disclosure updated for consent-gated AdSense / NPA / no CMP yet | Manual review | no finding on affiliate links (none live); keep disclosures if links enabled later — **Joshua** |
| smarttirepicks.com | brand images / logos | Unlicensed brand logos/photos | monitor | Image policy + figcaptions label AI illustrations; `_content_rights.json` covers assets; nominative brand names in text | `license-manifest.csv` generated; no third-party brand logo files found | Manifest 71 rows; missing proof 0 for inventoried local assets | Trademark clearance still for counsel — **counsel**; AI likeness risk residual — **Joshua** |
| smarttirepicks.com | `/`, `/about.html`, `/contact/` | Operator LLC naming weak on About/Contact | P1 | About/Contact lacked “Joshua Israel Ventures LLC” in main copy | Named LLC on About and Contact | Legal-pages check OK | no finding after fix |
| smarttirepicks.com | home + key pages a11y | WCAG automation gaps | P1 | axe-core: home local color-contrast 3 nodes; live home 4; live plug/fitment 1 each; local plug+fitment 0 | Not a visual redesign sprint; recorded | axe results in `_legal_hold/test-results-2027-01-01.json` | Contrast fixes — **Joshua** / design |
| smarttirepicks.com | legal pages set | Inventory | monitor | privacy, terms, disclaimer, affiliate, editorial, contact, image-policy, ads.txt present; LLC on core legal pages | ads.txt restored to live publisher line | Legal-pages check: OK | no finding (adequate) |

## Tests actually run

1. **Local static server** `python3 -m http.server 8765` on branch files (not a deploy).
2. **Consent / Playwright** (US `en-US`/`America/New_York`, EEA-like `de-DE`/`Europe/Berlin`; **real geo-IP cannot be simulated**):
   - Local first load / after Reject: **0** nonessential tracking requests; Accept and Reject equally present; Cookie settings present.
   - Local Accept: GA + AdSense + CF beacon load.
   - Local GPC: `Sec-GPC: 1` header **plus** `navigator.globalPrivacyControl=true` inject (header alone is not visible to page JS): **0** tracking; stored choice `no`; Accept forced to Reject.
   - Live US/EEA-like: ungated gtag/AdSense/beacon on first load (live-only; fix must be ported).
3. **axe-core** on `/`, `/guides/tire-plug-vs-patch/`, `/fitment/choose-tire-size/` (local + live). Local plug/fitment: no violations. Home contrast issues remain.
4. **Link checks** on changed local pages (`tire-plug-vs-patch`, `shop-repair-or-replace`, `privacy`): no broken same-origin links. Live plug + sealant internal checks: no broken same-origin links found in crawl of those pages’ local links.
5. **Legal pages check**: required pages present; `ads.txt` restored; privacy contact email present.
6. **License manifest**: `license-manifest.csv` at repo root from `_content_rights.json` + asset inventory.

Artifacts: `_legal_hold/test-results-2027-01-01.json`, `_legal_hold/consent-recheck-2027-01-01.json`.

## Unresolved (owners)

| Item | Owner |
| --- | --- |
| Deploy/port this branch to live Cloudflare Pages (out of scope; do not deploy here) | Joshua |
| Google-certified CMP before personalized ads in EEA/UK/CH | Joshua + counsel |
| Counsel review of remaining shop/repair wording and trademark/brand use | counsel |
| Qualified technician review before any return of detailed repair content | qualified technician |
| Home page color-contrast axe findings | Joshua |
| PR #24 consent approach conflicts with this conservative gate | Joshua |

## What remains unverified

- Whether live Cloudflare edge HTML matches any unpublished generator outside this repo for pages not fetched here.
- Whether FormSubmit retention/processors meet every jurisdiction’s requirements (not re-audited beyond privacy text).
- Full WCAG 2.2 AA conformance (automation only; no guarantee).
- Third-party license grants beyond records in `_content_rights.json` (attribution ≠ permission; AI assets are labeled but not a legal opinion).
