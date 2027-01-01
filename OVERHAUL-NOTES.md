# HarborLink Partners — Total Site Overhaul (STAGING)

**Status:** Built and staged for Neo's verdict on Dec 31, 2026. **NOT live.**
The live site (branch `main`) is untouched. This build sits on branch
`overhaul-staging-2026-12-31` of `SKRS-ai/solomonkin-realaiid_Port` and in
`~/workspace/harborlink-overhaul-2026-12-31/site/`.

**Preview:** Vercel is connected to this repo; pushing the staging branch
produces a Vercel *Preview Deployment* for the branch (Vercel dashboard →
this project → Deployments, or the branch's preview URL). The exact preview
URL is assigned by Vercel at deploy time and could not be read back from
the build environment — check the Vercel dashboard / GitHub branch checks.

## What the new site is

A ground-up recreation (Neo authorized a full overhaul — an explicit
exception to the enhance-never-redesign rule), repositioning HarborLink
Partners from the old cruise-terminal IT/IAM concept to its actual
business: **the port & maritime equipment arm of Solomon Kin LLC** —
forklifts and material-handling equipment for ports and government
buyers, prime contractor, Philadelphia.

Design: deep harbor navy / steel / signal-cyan system drawn from the
anchor logo, gold reserved for the award and primary calls to action,
Archivo display type + Inter body + IBM Plex Mono for procurement data.
Fully responsive with a working mobile menu; favicon from the site's own
logo; content is never visibility-gated (no scroll-reveal hiding).

## Page inventory (10 pages)

| Page | Purpose |
|---|---|
| `index.html` | Home — hero, award strip, fact band, services preview, award proof card, how-we-work, CTA |
| `about.html` | HarborLink story + Solomon Kin LLC parentage, company data table |
| `services.html` | Four service lines: port & terminal equipment supply; forklifts & material handling; sourcing/delivery/logistics; government contracting (prime) |
| `past-performance.html` | PhilaPort IFB #26-152-P award record — $333,745.00, NOI Dec 21, 2026, vendor #571212 |
| `capability-statement.html` | Print-ready capability statement (Print / Save as PDF button) |
| `contact.html` | Procurement Gateway — contact data + inquiry form (composes a pre-addressed email to the procurement desk) |
| `register.html` | Account registration (Supabase platform, see below) |
| `login.html` | Sign-in with session-aware account panel |
| `email-confirmed.html` | Post-confirmation landing (noindex; excluded from sitemap) |
| `404.html` | Styled not-found page |

Plus `assets/site.css`, `assets/site.js`, `assets/hlp-config.js`,
`assets/hlp-auth.js`, `sitemap.xml` (8 indexable URLs), `robots.txt`.

## SEO / enhancement layer (built in, not bolted on)

Unique titles + meta descriptions per page; canonicals; full Open
Graph/Twitter set; Organization + WebSite JSON-LD (public JFK Blvd
address, (267) 326-0268, parentOrganization Solomon Kin LLC, UEI);
exactly one H1 per page; alt text on all content images; Solomon Kin
network cross-links in every footer; lazy-loading n/a (the new design
carries no below-fold photography — see imagery note).

## Registration plumbing

`assets/hlp-config.js` mirrors the Cast `cas-config.js` / AI-IPVB
pattern: unified Supabase platform project `vdppesvpnhoqxfjniplf`,
anon/publishable key only (no service-role key anywhere client-side).
Sign-up passes `app_domain=harborlinkpartners.com` in user metadata so
the platform's per-domain confirmation-email system brands the
confirmation for HarborLink, and `emailRedirectTo` returns the user to
`https://harborlinkpartners.com/email-confirmed.html`.

**Dependency for go-live:** that confirm URL must be present in the
platform project's Supabase redirect allowlist (Authentication → URL
Configuration) — owned by the parallel platform pass. Until then,
sign-up itself works but the confirmation link's redirect target is
not guaranteed.

## Salvaged vs rebuilt

- **Salvaged:** the anchor logo `HarborLinkPartners1.png` (unchanged,
  inherited from `main`; used as header/footer mark, favicon, and
  og:image). The domain, repo, and Vercel project.
- **Rebuilt:** everything else — all copy, structure, design, and code.
- **Not carried over:** the old site's AI-generated concept renders
  (they carry baked-in gibberish text and a "Meta AI" watermark —
  not credible on a procurement-facing site) and the cruise-terminal
  IT/IAM/biometrics positioning, which does not describe the business.
  Real port/equipment photography is the recommended swap-in later.
- **Retired for good:** the broken `kinsense.png` reference (asset never
  existed) does not appear anywhere in the new build.

## URL changes at swap time

Same paths kept: `/`, `/about.html`, `/services.html`, `/contact.html`.
New paths: `/past-performance.html`, `/capability-statement.html`,
`/register.html`, `/login.html`, `/email-confirmed.html`.

The other ~55 legacy pages (ais, audit, biometrics, embarkation,
porte-express, philaport-*, wallet, etc.) still exist on the staging
branch because the push tooling cannot delete files in a snapshot push.
**At swap time they must be deleted from `main`** (or the branch merged
with deletions) — otherwise the retired pages stay reachable. The new
sitemap lists only the 8 indexable URLs of the new site, and no new
page links to any legacy page.

## Claim discipline

Copy claims only what is documented: minority-owned small business
(never MBE/SBC/8(a) certified); the PhilaPort award facts as issued;
DBA presented as a trade name of Solomon Kin LLC with **no** statement
that the DBA filing is approved (it is filed, pending review); the
26-160-1 pursuit is not mentioned anywhere (only the award is public
proof).
