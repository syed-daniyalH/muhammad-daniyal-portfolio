# Portfolio Improvement Plan

**Site:** https://muhammad-daniyal-portfolio-6l6f.vercel.app/
**Owner:** Muhammad Daniyal — AI Automation & Systems Engineer
**Audited:** 23 September 2026
**Stack (confirmed from the build):** Next.js 15 (App Router) · Tailwind CSS v4 · Framer Motion · Lenis smooth scroll · `next/font` (Google)

---

## How to use this document

Everything below is ordered by impact. If you only have a weekend, do **P0** and stop — that is where almost all of the gain is. P1 is the polish that makes it look senior. P2 is optional refinement.

| Priority | Theme | Effort |
|---|---|---|
| **P0** | Homepage positioning, proof, and the missing Voice AI story | 1–2 days |
| **P1** | Type system, colour, hero scale | 1 day |
| **P2** | Light mode, heading hierarchy, micro-fixes | Half a day |

---

## 0. The one-sentence diagnosis

> **Your homepage is the weakest page on the site, and every piece of proof you have is buried on `/about` and `/services` where a first-time visitor will never reach it.**

Your homepage currently contains **zero numbers**. No metric, no outcome, no client result, no testimonial. Your `/about` page contains at least six strong ones. That is backwards.

Second, you are positioned as **GoHighLevel + Voice Agents + Chatbots**, but the homepage's three featured case studies are chatbot, CRM, and chatbot. **Voice AI — your strongest differentiator — does not appear in your featured work at all.** Retell AI, Synthflow (50+ production releases), ElevenLabs, and bilingual after-hours voice intake are mentioned only on `/about` and `/services`.

Everything in P0 follows from those two facts.

---

# P0 — Positioning and proof

## 0.1 Rewrite the H1

**Current H1:**

> "Technology is useful only when it makes work clearer, more dependable, and easier for people to own."

This is a good sentence and it is in the wrong place. It is a *philosophy statement*. A visitor who lands on your site cold learns from it: nothing about what you do, nothing about who you do it for, nothing about why you specifically.

**Move it** to `/about` as an opening pull-quote, or keep it on the homepage as a small italic line *below* the fold in the process section. It earns its place there.

**Replace the H1** with a positioning line. The formula that works for a specialist engineer is `[what you build] + [for whom] + [the failure you prevent]`. Pick one of these or write your own to the same shape:

```
Option A — outcome-led (recommended)
H1:  GoHighLevel, voice agent, and chatbot systems that don't drop leads.
Sub: I design and implement the CRM workflows, AI voice intake, and webhook
     pipelines that sit between your tools — with validation, idempotency,
     and retries built in from the first commit.

Option B — audience-led
H1:  I build the automation layer service businesses actually run on.
Sub: GoHighLevel pipelines, AI voice and chat intake, and Python/n8n
     integrations — architected so that nothing silently fails at 2am.

Option C — problem-led
H1:  Most automation breaks quietly. Mine is built to fail loudly.
Sub: CRM workflow architecture, AI voice agents, and webhook orchestration
     for teams who can't afford a dropped booking or a duplicate charge.
```

Keep the eyebrow (`AI Automation & Systems Engineer`) exactly as it is — it is doing its job.

## 0.2 Put proof above the fold

Immediately under the hero CTAs, add a single row of hard numbers. You already own all of these — they are sitting on `/about`:

```
  70%              4hrs → 20min        50+              20/20
  manual           lead response       production       chatbot test
  processing       time                voice agent      scenarios
  reduced          reduced             releases         passed
```

This replaces nothing — the existing "Operational Profile" four-card strip can stay, but it currently says *Core Specialization / Core Stack / Implementation Standard / Case Studies*, which are **categories, not evidence**. Numbers first, categories second.

## 0.3 Feature a Voice AI case study

Your three homepage cards are Venzo (chatbot + booking), VenAI (CRM onboarding), Brouss (chatbot + Dynamics 365).

**Swap one — or add a fourth — for a voice agent build.** From your own About page you have at least two candidates:

- **Brouss Elevators voice agent** — Synthflow, iterated through 50+ production releases, resolving call flow, language handling, confirmation logic, and noise sensitivity. The "50+ releases" detail is *excellent* proof of real production work; almost nobody can claim that honestly.
- **Retell AI inbound/outbound agents** (MetaViz) — custom prompt engineering, dynamic variable injection, low-latency call handling.

A voice agent case study is also the one that most clearly separates you from the thousands of people who list "GoHighLevel" on a portfolio.

**If you can embed a call recording or a sanitised transcript on that case study page, do it.** For voice work, a 30-second audio clip is worth more than three paragraphs.

## 0.4 Add social proof — this is the single biggest gap

There is currently **no testimonial, no client quote, and no client logo anywhere on the site.**

You have named clients on the site already: Venzo / VenAI, Brouss Elevators, SM2 Racing, and employers MetaViz and Hysentra. For someone selling engagements, the absence of a single human voice vouching for the work is the most expensive omission on the page.

Minimum viable version:
- **2–3 short quotes** with name, role, and company. Two sentences each is plenty.
- A **logo strip** of platforms *and* clients (you already have `/logos/` set up for GoHighLevel, Dynamics 365, Power Automate).
- If you genuinely cannot get quotes yet, use **outcome callouts attributed to the project** instead — e.g. *"Brouss Elevators — bilingual intake, 10+ case types, 20/20 scenarios passed before handoff."* It is weaker than a quote but far better than silence.

## 0.5 Fix the mixed positioning in the hero CTAs

Current: `View Selected Work` and `Download Resume` at equal visual weight.

`Download Resume` is a **job-seeker** signal. `Book an audit` (your header CTA) is a **consultant** signal. Right now the page is asking the visitor to decide what you are.

Decide who your primary buyer is:

- **Selling client engagements** → primary CTA = `Book an audit`, secondary = `View Selected Work`, and move `Download Resume` to the footer only.
- **Seeking employment** → keep the resume prominent, but then soften "Book an audit" in the header.
- **Both** (legitimate) → make the *client* path primary on `/`, and keep the resume prominent on `/about`, which is where a recruiter naturally goes.

## 0.6 Surface your Insights articles on the homepage

You have four well-titled, credible articles on `/insights`:

1. Webhook Idempotency and State Synchronization in Multi-CRM Pipelines
2. AI Voice Agents vs. Rule-Based Chatbots: Choosing the Right Interface
3. Preventing Ghost Bookings in Cal.com and GoHighLevel Integrations
4. Building Resilient n8n and Make.com Production Pipelines

**None of them are linked from the homepage.** These titles do a lot of credibility work — they read like someone who has actually been burned by a duplicate webhook at 2am. Add a three-card "Writing" section before the final CTA band.

## 0.7 Fix the case study count contradiction

- Hero stat card says **7** documented systems
- Selected Work intro says **7** featured deployments
- Footer says **"Selected Work (9 Systems)"**

Pick the true number and make it a single constant in the codebase so it can never drift again:

```ts
// lib/site-config.ts
export const CASE_STUDY_COUNT = 9; // ← single source of truth
```

## 0.8 Give every case study card an outcome

Only **one of three** cards currently shows a metric, and it is `20/20 after fixes` labelled *"Critical chatbot re-test"*. That is internal QA language. A client reads it and does not know whether it is good.

Every card needs one line in *business* terms. Same fact, reframed:

| Instead of | Write |
|---|---|
| `20/20 after fixes` — Critical chatbot re-test | **100% pass rate** across 20 production scenarios before client handoff |
| *(no metric)* — Venzo | **Zero double-bookings** across reschedule and cancellation paths |
| *(no metric)* — VenAI Stage 0 | **Agreement → payment → kickoff** with no manual CRM entry |

---

# P1 — Design system

## 1.1 Fonts — there is a real bug here

You are loading **three** font families, and five `.woff2` files are preloaded in `<head>`:

```css
--font-inter:      Inter, ui-sans-serif, system-ui, sans-serif
--font-fraunces:   "Fraunces", ui-serif, Georgia, serif
--font-plex-mono:  "IBM Plex Mono", ui-monospace, "SFMono-Regular", monospace

--font-sans:    var(--font-inter)
--font-display: var(--font-fraunces)
```

Measured usage on the homepage:

| Font | Utility class | Occurrences |
|---|---|---|
| Inter | (default) | everything |
| **Fraunces** | `font-display` | **3** |
| IBM Plex Mono | `font-mono` | **114** |

**Zero headings use `font-display`.** Your H1 is:

```html
<h1 id="hero-title" class="mt-5 text-[2rem] font-semibold leading-[1.12]
    tracking-[-0.025em] text-foreground sm:text-[2.75rem] lg:text-[3.25rem]">
```

No `font-display` class — so it renders in Inter. **You are shipping an entire Fraunces variable font to style a logo wordmark.** Meanwhile IBM Plex Mono, used 114 times, is carrying your entire visual personality.

### Decision: drop Fraunces. Go two families.

Reasoning, since you asked me to choose:

1. **It isn't being used.** A display face that appears three times and on no heading is not part of your design system; it is dead weight in the critical render path.
2. **A serif fights your message.** Your entire value proposition is reliability engineering — idempotency, retries, validated webhooks, "fail loudly". A humanist serif signals *editorial / studio / brand consultancy*. Inter + IBM Plex Mono signals *engineer*. The type should agree with the copy.
3. **Mono is already your identity.** 114 uses is not an accent, that is a system. Lean into it deliberately instead of accidentally.
4. **You get the budget back.** Dropping Fraunces removes two preloaded `.woff2` files from the critical path, which directly helps your LCP.

### Implementation

**`app/layout.tsx`** — remove the Fraunces import and its variable:

```tsx
import { Inter, IBM_Plex_Mono } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

// <html className={`dark ${inter.variable} ${plexMono.variable}`}>
```

**`app/globals.css`** — repoint `--font-display` at Inter rather than deleting it, so no component breaks:

```css
@theme {
  --font-sans:    var(--font-inter);
  --font-display: var(--font-inter);   /* was var(--font-fraunces) */
  --font-mono:    var(--font-plex-mono);
}
```

Then delete the Fraunces `@font-face` / import entirely once you've confirmed nothing visually regressed.

### Now build an actual type hierarchy

Removing a font only helps if you replace it with *contrast*. Right now your scale is stock Tailwind, topping out at `--text-5xl: 3rem`. Add a real display scale:

```css
@theme {
  /* Display scale — for H1/H2 only */
  --text-display-sm:  clamp(2.25rem, 4vw,  3rem);      /* 36 → 48 */
  --text-display-md:  clamp(2.75rem, 6vw,  4.25rem);   /* 44 → 68 */
  --text-display-lg:  clamp(3.25rem, 8vw,  5.5rem);    /* 52 → 88 */
}
```

And define three roles so it stays consistent:

| Role | Font | Treatment |
|---|---|---|
| **Display** (H1, section H2) | Inter | 600–700 weight, `tracking-[-0.03em]`, `leading-[1.05]` |
| **Body** | Inter | 400, `leading-relaxed`, `text-muted` |
| **Signal** (eyebrows, labels, metrics, tags) | IBM Plex Mono | 500, `uppercase`, `tracking-[0.18em]`, `text-accent` |

The mono-as-signal rule is what you're already doing instinctively — write it down so it doesn't drift.

## 1.2 The hero H1 is too small

Current max size is `lg:text-[3.25rem]` = **52px**. Confident portfolios in this category run **64–80px** on desktop. At 52px with a long sentence, your hero reads as a paragraph rather than a statement.

```diff
- class="mt-5 text-[2rem] font-semibold leading-[1.12] tracking-[-0.025em]
-        text-foreground sm:text-[2.75rem] lg:text-[3.25rem]"
+ class="mt-5 font-semibold leading-[1.05] tracking-[-0.03em] text-foreground
+        text-[clamp(2.5rem,7vw,4.5rem)]"
```

This pairs with 0.1 — a shorter H1 can afford to be much bigger.

## 1.3 Colour — you're wearing the uniform

Your current tokens:

```css
--background:        #09090b   /* zinc-950 */
--surface:           #17171d
--surface-elevated:  #1f1f27
--border:            #26262f
--border-strong:     #383846
--foreground:        #f4f4f6
--muted:             #a1a1aa
--muted-subtle:      #71717a
--accent:            #f59e0b   /* amber-500 */
--accent-soft:       #fbbf24
--accent-strong:     #d97706
--accent-foreground: #09090b
--accent-glow:       #f59e0b24
```

The neutral ramp is genuinely well built — five steps, sensible gaps, proper `accent-foreground`. Keep all of it.

The problem is `#f59e0b` on `#09090b`. **Amber-500 on zinc-950 is currently the single most common palette in the AI/automation developer space.** It is not wrong; it is invisible. It also carries the wrong connotation — amber reads *warm, marketing, agency*. Your copy is about uptime, validation, and not losing data.

### Recommended: signal green

```css
--accent:            #00E5A0;
--accent-soft:       #5CFFC8;
--accent-strong:     #00B87E;
--accent-foreground: #04120C;
--accent-glow:       #00E5A024;
```

Why it fits *you* specifically: it is the colour of a passing health check. It sits naturally beside your `Systems Operational` status pill, `Verified Architecture` badges, and `zero dropped data` line. It is materially less used than amber in this niche, and it holds excellent contrast on `#09090b`.

### Conservative alternative: electric blue

```css
--accent:            #4D8DFF;
--accent-soft:       #7FADFF;
--accent-strong:     #2E6BE0;
--accent-foreground: #05080F;
--accent-glow:       #4D8DFF24;
```

Reads *infrastructure / enterprise*. Safer if your buyers are corporate.

**Whichever you pick, change it in one place.** The tokens are already centralised — this should be a five-line diff, which is a credit to how the site is built.

### Also: your theme-color doesn't match your background

```html
<meta name="theme-color" content="#0A0A0C" />   <!-- but --background is #09090b -->
```

A one-shade mismatch produces a faint visible seam between the mobile browser chrome and the page. Set both to `#09090b`.

---

# P2 — Polish

## 2.1 There is no light mode at all

Confirmed: **zero** `prefers-color-scheme` blocks in the compiled CSS, and `class="dark"` is hardcoded on `<html>` with `<meta name="color-scheme" content="dark">`.

Dark-only is a defensible choice and the site looks good dark. But be aware of the cost: some corporate buyers browse in bright offices, and anyone who prints or PDFs a case study page gets a wall of near-black.

Since your tokens are already centralised, light mode is cheap to add later:

```css
:root { /* light values */ }
:root.dark,
:root:not([data-theme="light"]) { /* your current values */ }
```

Treat this as optional. If you'd rather not maintain two themes, skip it — but at minimum add a print stylesheet so case studies print legibly.

## 2.2 Heading hierarchy is thin

Homepage structure: **3 `<h2>` against 18 `<h3>`.** Several visually-major section titles are marked up as `<h3>` or as plain `<div>`s.

Every top-level section on a page should be an `<h2>`, with `<h3>` reserved for items nested inside it. This costs nothing visually (keep the same classes) and improves both SEO and screen-reader navigation.

## 2.3 Every image is lazy-loaded

All **14** `<img>` tags on the homepage carry `loading="lazy"` — which almost certainly includes the first visible case-study screenshot. Lazy-loading anything in the initial viewport delays LCP.

For the first above-the-fold image, use Next's priority flag:

```tsx
<Image src="/media/venzo-chatbot/..." priority ... />
```

Everything below the fold stays lazy. This is correct as-is.

## 2.4 Micro-fixes

- **`Priority Intake Line`** (footer) links to `/contact`. The label promises a phone number. Either publish a real number/WhatsApp, or rename it to `Priority Intake Form`.
- **`Systems Operational • Q4 Slots Open`** is a hardcoded string that will silently go stale in January. Derive the quarter from the date, or move it to `site-config.ts` with a reminder.
- **Two concurrent "to Present" roles** on `/about` — MetaViz (Sep 2026 → Present) and Hysentra (Jun 2026 → Present). This is plausible, but a reader's first instinct is that one is a typo. Label one `Contract` or `Part-time` to remove the doubt.
- **Duplicated process blocks** — the five DELIVERY METHOD steps appear twice in the DOM (desktop + mobile variants). `aria-hidden` is present 107 times so this is likely handled correctly, but verify with a screen reader that the steps are announced once, not twice.
- **Consistent naming** — the hero says `Make`, the marquee says `Make.com`. Pick one.

---

# Suggested homepage section order

Current order, with proposed changes marked:

| # | Section | Change |
|---|---|---|
| 1 | Hero | **Rewrite H1 (0.1) · fix CTAs (0.5) · enlarge type (1.2)** |
| 2 | — | **NEW: proof bar — four hard numbers (0.2)** |
| 3 | Operational Profile (4 cards) | Keep, demote below the proof bar |
| 4 | Core Capabilities (01–04) | Keep as-is — this section is good |
| 5 | Platforms marquee | Keep — good energy, no changes needed |
| 6 | — | **NEW: testimonials / client logos (0.4)** |
| 7 | Selected Work | **Add a voice agent card (0.3) · outcome metric on every card (0.8)** |
| 8 | ROI Calculator | Move here, after proof — see note below |
| 9 | Delivery Method (5 steps) | Keep as-is — genuinely strong |
| 10 | — | **NEW: Insights — 3 article cards (0.6)** |
| 11 | Next Steps CTA | Keep |

### Note on the ROI calculator

The idea is good and it is a real differentiator — almost no engineer portfolio has one. The execution carries risk: a technical buyer sees **"$47,520 / year"** generated from a slider with a hardcoded `$45/hr blended operations labor` assumption and mentally discounts the whole page.

Two ways to de-risk it:

1. **Keep the dollars, show your work.** Add a visible, honest footnote: *"Assumes $45/hr fully-loaded ops cost and 80% task automation. Adjust to your figures."* Make the hourly rate a third slider. Transparency converts scepticism into engagement.
2. **Drop the dollars, keep the hours.** Lead with `88 hrs/month reclaimed` and mention cost only as a secondary line. Hours are defensible; dollars invite argument.

Either way, **move it below the proof and case studies.** Right now a calculator appears before you have established that you can build anything, which makes it feel like a lead-capture gimmick. After the proof, it feels like a tool.

---

# Change checklist

```
P0 — Positioning & proof
[ ] Rewrite H1; move philosophy line to /about                     (0.1)
[ ] Add four-metric proof bar under the hero                       (0.2)
[ ] Add a Voice AI case study to featured work                     (0.3)
[ ] Add 2–3 testimonials + client logo strip                       (0.4)
[ ] Resolve resume-vs-audit CTA conflict                           (0.5)
[ ] Link Insights articles from the homepage                       (0.6)
[ ] Fix 7 vs 9 case study count; extract to site-config.ts         (0.7)
[ ] Add a business-terms outcome to every case study card          (0.8)

P1 — Design system
[ ] Remove Fraunces; repoint --font-display to Inter               (1.1)
[ ] Add display type scale + document the 3 type roles             (1.1)
[ ] Enlarge hero H1 to clamp(2.5rem, 7vw, 4.5rem)                  (1.2)
[ ] Swap accent from amber to signal green (or electric blue)      (1.3)
[ ] Align meta theme-color with --background (#09090b)             (1.3)

P2 — Polish
[ ] Optional light mode / at minimum a print stylesheet            (2.1)
[ ] Promote section titles from h3 to h2                           (2.2)
[ ] Add priority to the first above-the-fold image                 (2.3)
[ ] Fix "Priority Intake Line" label or publish a real number      (2.4)
[ ] Make the "Q4 Slots Open" pill date-derived                     (2.4)
[ ] Clarify the two concurrent "to Present" roles                  (2.4)
[ ] Standardise "Make" vs "Make.com"                               (2.4)
```

---

# Appendix — audited state as of 23 Sep 2026

Recorded so you can diff against it later.

**Working correctly — do not "fix" these:**
- `/resume.pdf` (1,015,123 bytes), `/og-image.png` (123,499 bytes, 1200×630), `/favicon.svg` — all HTTP 200
- All 14 homepage images and all `/logos/` assets — HTTP 200
- `/about`, `/services`, `/contact`, `/insights`, `/case-studies` — all HTTP 200
- Complete OpenGraph + Twitter card metadata, canonical URL, `robots: index, follow`
- Accessibility foundations: skip link to `#main-content`, `aria-label` on primary nav, `focus-visible` rings with `ring-offset`, 107 `aria-hidden` on decorative content
- UTF-8 encoding is correct throughout (verified at byte level — apostrophes and bullets render properly)

**Strongest existing content — reuse it, don't rewrite it:**
- `/about` professional experience section — the most persuasive copy on the site
- `/services` "What this solves" framing per service
- The five-step DELIVERY METHOD section
- The four `/insights` article titles

**Metrics available on `/about` for reuse on the homepage:**
- ~70% reduction in manual processing time (n8n/Make, 3+ clients)
- Lead response time cut from 4+ hours to 15–20 minutes
- SM2 Racing OCR: ~2 hours → under 5 minutes per race event
- 300+ active contacts routed via catch-all logic, Smart Lists, tags
- 50+ production releases on the Synthflow voice agent
- 100% pass rate across 20 internal chatbot test scenarios
- QuickBooks/FastAPI invoicing pipeline extended across 5+ clients

---

# PART 2 — Real case study material from the Voice Agent work

Added 23 Sep 2026, sourced from `C:\Users\Dell\Desktop\Voice Agnet\`.

This is the most important section in the document. **The work in that folder is substantially stronger than anything currently published on the portfolio**, and it is precisely the Voice AI evidence that section 0.3 says is missing.

---

## ⚠️ 2.0 Read this before publishing anything below

The source files contain **live production client data**:

- Real client company names, and the names, direct mobile numbers and email addresses of their staff
- LeadsHub/GHL sub-account IDs, agent IDs, datatable IDs, pipeline and calendar IDs, webhook IDs
- Retell phone numbers and API-level configuration
- A **competitor vendor's** name and one of their staff email addresses
- Internal commercial detail, and candid assessments of client-side gaps

**None of it can be published as-is.** Three rules:

1. **Anonymise every client** unless you have written permission to name them. Use trade + region + size: *"a Scottish renewables installer"*, *"an Oxfordshire air-conditioning firm"*, *"a UK plumbing, gas and electrical contractor"*. This costs almost nothing in credibility — buyers care about the *shape* of the problem.
2. **Strip every identifier.** No phone numbers, emails, staff names, account IDs, agent IDs, webhook IDs, calendar IDs. If you show a config block, redact the IDs.
3. **These were delivered through an agency.** Confirm with WBT/Hysentra what you may publish before you name any client, and never publish a client's internal weaknesses (unanswered weekend calls, a competing vendor on the account, gaps in their existing bot). Sell *your* engineering, not *their* problems.

Everything below is already written to these rules.

---

## 2.1 What this work actually proves — and why it beats what's on the site now

Your published case studies describe *what was built*. This folder shows *how you engineer*, and that is the harder thing to fake. Four things stand out as genuinely rare:

**1. You audit your own builds by reading the live API back.**

> *"Method: every row verified by reading the live API back — Retell, LeadsHub and n8n. Nothing below is assumed."*

You have a **15-point QA checklist** and you score builds against it honestly, including the failures. Almost nobody in this space does this, and it is exactly the proof a technical buyer needs.

**2. You catch defects that would otherwise have shipped.**

Three caught in one build, each of which would have reached a real caller:

| Default | What would have happened |
|---|---|
| `voice_model` unset | Audio tags read aloud to the caller as literal words |
| `timezone` = `America/Los_Angeles` | Every office-hours rule eight hours out |
| `max_call_duration_ms` = 3600000 | A stuck call billable for a full hour |

**3. You found a feedback loop most builders never see.**

Post-call analysis writes a summary into a CRM custom field. The *pre-call* lookup then harvests that same field as "customer context". The agent opens the next call reciting **its own previous summary back to the customer as though they had said it.** On one account this was worse — a second vendor's agent was writing to a parallel summary field, so the agent could have opened by reciting *a competitor's* account of a conversation.

The fix — explicitly excluding summary fields from the pre-call roll-up — is a two-line change that requires having understood the whole data path. **This is the single best story you have. It belongs in a case study and in an Insights article.**

**4. Your discovery process catches contradictions in the client's own brief.**

Your `ANALYSIS.md` files reconcile the meeting recording against the written requirement sheet and flag every place they disagree. Real examples, sanitised:

- A government grant figure stated **four different ways** across three minutes of a call — including one figure that was simply wrong and was verbally agreed to by both parties. You traced it to the authoritative timestamp and flagged the two wrong versions before they reached a prompt a customer would hear.
- A requirement sheet instructing *"take starting prices from the sheet"* — **where the sheet contained no prices.** A circular instruction that would have shipped an agent unable to answer its most common question.
- Escalation wording in a heat-pump bot referencing **flooding and burst pipes** — copy-paste residue from an unrelated plumbing client, which would have travelled into the new build if lifted.
- A requirement to *"confirm the booking"* in a flow that **had no booking step and no linked calendar.**
- A client who declined booking because *"none of the calendars are linked"* — where **twelve calendars were live**, including one per service. The decision was made on a false premise, and you caught it by reading the account rather than taking the statement at face value.

This is your `DISCOVER — find the real constraint` step with receipts. Right now that step is an unsupported claim on your homepage. **Make it the evidence.**

---

## 2.2 Three case studies to write

### Case Study — Inbound AI Voice Receptionist *(highest priority — write this one first)*

> **Client:** A Scottish renewables installer (heat pumps, air conditioning, solar, battery storage)
> **Stack:** Retell AI · GoHighLevel · n8n · ElevenLabs voice · GPT-4.1
> **Type:** 24/7 inbound receptionist with staff-first call routing

**The problem.** Calls outside office hours went unanswered. The existing chat assistant collected a name and a phone number but never established *which of four services* the enquiry was about — so the team received leads with no idea what they were for.

**What was built.** A 24/7 inbound voice agent behind a two-hop routing chain:

```
Customer dials local number
   → rings the named staff member for 10 seconds
   → no answer
   → forwards to the AI agent, which answers immediately
```

Out of hours, the staff ring is skipped entirely and the agent answers directly. The CRM owns the ring-and-fallback; the voice platform only answers what reaches it — **the AI agent has no number the customer ever sees.**

**Engineering detail worth naming:**
- A **pre-call webhook** enriches each call with CRM contact context before the agent speaks — returning in **~1.5s**, with summary fields explicitly excluded to prevent the agent reciting its own previous call summary back to the customer
- **11 structured post-call analysis fields**, with a single routing field matched exactly to the CRM's existing picklist values
- A knowledge base covering four services, eight service areas, and a government grant scheme — with a **guard restricting grant information to the one eligible service**, since quoting it for the other three would have been actively misleading
- Mid-call human transfer, **gated to office hours**
- `en-GB` / `Europe/London` throughout, with an accurate-mode speech-to-text and 20 boosted keywords for trade and place names

**Outcome.** Published to production after **7 iterations**, verified against a 15-point checklist by reading the live API back rather than by assumption. Three platform defaults corrected that would otherwise have shipped.

---

### Case Study — Outbound AI Setter

> **Client:** An Oxfordshire air-conditioning company
> **Stack:** Retell AI · Twilio · GoHighLevel · n8n
> **Type:** Outbound speed-to-lead setter

**The distinction that matters:** an outbound setter is a different system from an inbound receptionist, not a configuration of one. The trigger is a **CRM pipeline stage change**, not a ringing phone. There is no pre-call lookup, because the contact is already known. It runs **five workflows** instead of the inbound pattern's set.

**Detail worth naming:**
- A local-area-code caller ID, because an unrecognised region prefix suppresses answer rates
- A **deliberate pre-dial wait before calling a fresh lead** — not an arbitrary delay, but a window for the human team to reach genuinely hot leads first
- The outbound caller ID forwards to the client's main line, so anyone who calls the number back reaches a human
- Mid-call transfer to the same main line

---

### Case Study — Out-of-Hours Overflow Receptionist

> **Client:** A UK plumbing, gas, electrical and EV-charger contractor
> **Stack:** Retell AI · GoHighLevel · n8n

**The problem.** Two office staff answered leads quickly during the day, so speed-to-lead was not the constraint — **weekend and evening calls going unanswered** was.

**What was built.** An overflow receptionist on the same 10-second-ring-then-AI pattern, plus **removal of an existing IVR menu** that was adding friction ahead of a system that no longer needed it.

**Why this one is worth publishing:** it shows you diagnosing rather than order-taking. The client initially described the job using outbound language; the reasoning in the same sentence was entirely inbound. You built what the reasoning implied, not what the label said — and documented why.

---

## 2.3 A fourth asset: your build methodology is itself portfolio material

You have written two full reproducible build guides — **Inbound** (35KB, 12 parts) and **Outbound** (29KB) — covering infrastructure, prompt construction, post-call analysis, a naming rule that silently breaks builds, webhook design with explicit reason codes, booking, transfer, go-live, a 15-point QA checklist, and a collected gotchas appendix.

Very few freelance automation engineers have a documented, repeatable method. **Say so on the site.** Not the guide itself — that is your competitive advantage and should stay private — but its existence:

> *"Every voice agent I build follows a documented 15-step process, from pre-call context enrichment through post-call analysis to go-live call forwarding. Each build is audited against it by reading the live platform APIs back — not by assuming the configuration took."*

This single paragraph does more for your positioning than another case study card would.

---

## 2.4 Add a CloseBot / chatbot capability line

Your `/about` page mentions CloseBot under the MetaViz role, and the onboarding-sheet tooling in your other project folder extracts bot configurations directly from CloseBot by name. But **CloseBot appears nowhere in the site's technology lists** — not in the homepage marquee, not in the `/services` "Core Technologies" blocks.

Add it alongside GoHighLevel Conversational AI in Service 02. It is a named platform that buyers search for, and you have production experience with it.

---

## 2.5 Four Insights articles you can write today from this material

You already have four good articles. These would be stronger, because they come from scars rather than reading:

1. **"Your voice agent is quoting itself back to the customer"** — the post-call summary → pre-call context feedback loop, why it is invisible in testing, and the one-line exclusion that fixes it. *Publish this first; it is genuinely novel.*
2. **"The voice platform can't ring a human first — and why that changes your architecture"** — why ring-then-fallback belongs in the CRM rather than the voice platform, and why the AI agent's number should be one the customer never sees.
3. **"Three Retell defaults that will reach your caller"** — unset voice model, default timezone, hour-long max call duration. Short, specific, immediately useful.
4. **"Read the account before you accept the requirement"** — the discovery discipline: reconciling the recording against the written brief, and five real contradictions caught before they shipped (all anonymised, per 2.0).

---

## 2.6 Updated homepage proof bar

Section 0.2 proposed four metrics from `/about`. With this material you can do better — swap in numbers that are specific to voice, since that is the differentiator:

```
  3                24/7              15-point           7
  production       inbound           QA checklist,      published
  voice agents     receptionists     verified against   iterations to
  shipped          + outbound        the live API       production
                   setters
```

Pair it with one line of copy: *"Every build audited against the live platform APIs — not assumed."*

---

## 2.7 Additions to the change checklist

```
P0 — Voice AI evidence (do these with 0.3)
[ ] Anonymise all three builds per the rules in 2.0                (2.0)
[ ] Confirm with WBT/Hysentra what may be published               (2.0)
[ ] Write the Inbound AI Voice Receptionist case study            (2.2)
[ ] Write the Outbound AI Setter case study                       (2.2)
[ ] Write the Out-of-Hours Overflow case study                    (2.2)
[ ] Add the "documented 15-step method" paragraph                 (2.3)
[ ] Add CloseBot to the tech lists and Service 02                 (2.4)
[ ] Replace the proof bar with the voice-specific version         (2.6)

P1 — Writing
[ ] Publish "Your voice agent is quoting itself back"             (2.5)
[ ] Queue the remaining three article outlines                    (2.5)
```

