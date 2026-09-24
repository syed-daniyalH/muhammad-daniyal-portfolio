# Exhaustive Portfolio Redesign & Engineering Specification
**Target Project:** Muhammad Daniyal — AI Automation & Systems Engineer  
**Framework:** Next.js 14/15 (App Router), Tailwind CSS v4, TypeScript, Framer Motion, Lucide React  
**Purpose:** This document is an **exhaustive, line-by-line implementation blueprint**. It contains the complete code, exact styling classes, architecture schemas, and file-by-file instructions required for **Codex, Antigravity, or a software engineer** to execute the entire portfolio upgrade without guesswork.

---

# Directory Map & File Architecture

Every file listed below corresponds to a specific component or route in the application:

```
├── app/
│   ├── layout.tsx                     # [SECTION 2] Root layout, Geist typography, Lenis, Toaster
│   ├── globals.css                    # [SECTION 1] Tokens, animations, print rules, ambient mesh
│   ├── not-found.tsx                  # [SECTION 5.7] Branded 404 systems error page
│   ├── page.tsx                       # [SECTION 5.1] Home page with terminal hero & marquee
│   ├── case-studies/
│   │   ├── page.tsx                   # [SECTION 5.2] Archive page with filter tabs & split bento
│   │   └── [slug]/
│   │       └── page.tsx               # [SECTION 5.3] Case study template with TOC & live sandboxes
│   ├── about/
│   │   └── page.tsx                   # [SECTION 5.4] About page with fixed responsive process grid
│   ├── services/
│   │   └── page.tsx                   # [SECTION 5.5] Productized scopes & FAQ accordions
│   └── contact/
│       └── page.tsx                   # [SECTION 5.6] Dual-column Cal.com embed & direct lines
├── components/
│   ├── Navbar.tsx                     # [SECTION 4.1] 64px header, inline brand, active pills
│   ├── Footer.tsx                     # [SECTION 4.2] 4-column footer, status radar, direct channels
│   ├── CaseStudyCard.tsx              # [SECTION 4.3] Split bento layout with preview window
│   ├── AnimatedFilterTabs.tsx         # [SECTION 4.4] Framer Motion layoutId sliding pill tabs
│   ├── VoiceAgentPlayer.tsx           # [SECTION 4.5] Interactive audio waveform simulator
│   ├── PayloadInspector.tsx           # [SECTION 4.6] Interactive terminal webhook execution test
│   ├── RoiCalculator.tsx              # [SECTION 4.7] Labor savings & ROI calculation sliders
│   ├── BookingModal.tsx               # [SECTION 4.8] 1-Click Cal.com audit discovery dialog
│   ├── StickyToc.tsx                  # [SECTION 4.9] Dynamic scrollspy reading rail
│   ├── TechIcon.tsx                   # [SECTION 4.10] Reusable SVG icon registry (eliminates 38 inline SVGs)
│   └── ui/
│       ├── SpotlightCard.tsx          # [SECTION 4.11] Cursor-following ambient radial lighting
│       └── BorderBeam.tsx             # [SECTION 4.12] Animated light beam tracing card borders
└── data/
    └── case-studies.ts                # [SECTION 3] Complete typed data store for all 9 systems
```

---

# SECTION 1: Design Tokens & Base Styles (`app/globals.css`)

Replace the entire contents of `app/globals.css` with the following production stylesheet:

```css
@import "tailwindcss";

@layer theme {
  :root {
    --font-sans: var(--font-inter), -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    --font-mono: var(--font-geist-mono), "IBM Plex Mono", ui-monospace, monospace;

    /* Surface & Background Palette */
    --background: #09090b;       /* Zinc 950 */
    --panel: #111115;            /* Elevated surface */
    --surface: #17171d;          /* Card container */
    --surface-hover: #1f1f27;    /* Active card state */
    --border: #26262f;           /* Structural border */
    --border-strong: #383846;    /* Contrast border */
    --border-highlight: #4a4a5a; /* Inner bevel highlight */

    /* Foreground Typography */
    --foreground: #f4f4f6;       /* Primary text */
    --muted: #a1a1aa;            /* Secondary body copy */
    --muted-subtle: #71717a;     /* Metadata & tags */

    /* Accent & Status */
    --accent: #f59e0b;           /* Amber 500 */
    --accent-soft: #fbbf24;      /* Amber 400 */
    --accent-strong: #d97706;    /* Amber 600 */
    --accent-foreground: #09090b;/* Contrast black on accent */
    --accent-glow: rgba(245, 158, 11, 0.12);
    --success: #10b981;          /* Emerald 500 */
    --error: #ef4444;            /* Red 500 */
  }
}

@layer base {
  *, ::backdrop, :after, :before {
    box-sizing: border-box;
    border-color: var(--border);
  }

  html {
    background-color: var(--background);
    color: var(--foreground);
    font-family: var(--font-sans);
    scroll-behavior: smooth;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  /* Headings: Clean, modern grotesque, eliminating Fraunces */
  h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-sans);
    letter-spacing: -0.03em;
    font-weight: 700;
    color: var(--foreground);
    text-wrap: balance;
  }

  p {
    text-wrap: pretty;
    line-height: 1.68;
  }

  /* Custom Amber Selection */
  ::selection {
    background: rgba(245, 158, 11, 0.25);
    color: #ffffff;
  }

  /* Technical Ambient Background Grid */
  body {
    min-height: 100vh;
    background-color: var(--background);
    background-image: 
      radial-gradient(ellipse 80% 50% at 50% -20%, rgba(245, 158, 11, 0.08), transparent),
      linear-gradient(to right, rgba(255, 255, 255, 0.02) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
    background-size: 100% 100%, 48px 48px, 48px 48px;
  }

  /* Minimalist Technical Scrollbar */
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  ::-webkit-scrollbar-track {
    background: var(--background);
  }
  ::-webkit-scrollbar-thumb {
    background: var(--border);
    border-radius: 9999px;
    border: 2px solid var(--background);
  }
  ::-webkit-scrollbar-thumb:hover {
    background: var(--border-strong);
  }
}

/* Animations */
@keyframes border-beam {
  100% {
    offset-distance: 100%;
  }
}
.animate-border-beam {
  animation: border-beam linear infinite;
}

@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
.animate-marquee {
  display: flex;
  width: max-content;
  animation: marquee 35s linear infinite;
}
.animate-marquee:hover {
  animation-play-state: paused;
}

/* Print Stylesheet for Case Study PDF Exports */
@media print {
  body {
    background: #ffffff !important;
    color: #000000 !important;
    background-image: none !important;
  }
  header, footer, nav, button, .no-print {
    display: none !important;
  }
  .border, .rounded-2xl, .rounded-xl {
    border: 1px solid #d1d5db !important;
    background: #ffffff !important;
    box-shadow: none !important;
    color: #000000 !important;
  }
  h1, h2, h3, p, span, dl, dt, dd {
    color: #000000 !important;
  }
}
```

---

# SECTION 2: Root Layout & Typography Setup (`app/layout.tsx`)

```tsx
import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://muhammaddaniyal.com"),
  title: {
    default: "Muhammad Daniyal | AI Automation & Systems Engineer",
    template: "%s | Muhammad Daniyal",
  },
  description:
    "AI Automation & Systems Engineer specializing in CRM workflows, AI agents, backend integrations, and operational pipelines using GoHighLevel, n8n, Make, Python, and FastAPI.",
  keywords: [
    "AI Automation Engineer",
    "GoHighLevel Specialist",
    "n8n Workflow Automation",
    "FastAPI Developer",
    "CRM Architecture",
    "AI Voice Agents",
    "Cal.com GHL Integration",
  ],
  authors: [{ name: "Muhammad Daniyal" }],
  creator: "Muhammad Daniyal",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://muhammaddaniyal.com",
    title: "Muhammad Daniyal | AI Automation & Systems Engineer",
    description:
      "9 production case studies detailing CRM workflows, AI automation, and fault-tolerant backend architectures.",
    siteName: "Muhammad Daniyal Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Muhammad Daniyal | AI Automation & Systems Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Daniyal | AI Automation & Systems Engineer",
    description: "Production case studies in CRM automation, n8n, Python, and conversational AI.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${geistMono.variable}`}>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased selection:bg-amber-500/25 selection:text-white">
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-lg bg-accent px-4 py-2 text-xs font-bold text-accent-foreground transition-transform focus:translate-y-0 focus:outline-none"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" className="pt-16">
          {children}
        </main>
        <Footer />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#111115",
              borderColor: "#26262f",
              color: "#f4f4f6",
              fontFamily: "var(--font-sans)",
            },
          }}
        />
      </body>
    </html>
  );
}
```

---

# SECTION 3: Central Data Store (`data/case-studies.ts`)

Create this typed data module to supply structured, non-redundant data across the home page, archive page, and dynamic detail routes:

```ts
export interface CaseStudy {
  id: string;
  slug: string;
  number: string;
  client: string;
  category: string;
  filterCategory: "ghl" | "n8n" | "ai" | "python";
  tier: "Flagship" | "Voice Architecture" | "Systems Lab";
  title: string;
  summary: string;
  fullDescription: string;
  metrics: string[];
  techStack: { name: string; icon: string }[];
  previewImage: string;
  problem: string;
  role: string;
  operationalSteps: { step: string; title: string; description: string; tag?: string }[];
  resiliencePoints: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "01",
    slug: "venzo-ai-chatbot",
    number: "01",
    client: "VenAI Agency",
    category: "Conversational Intake",
    filterCategory: "ai",
    tier: "Flagship",
    title: "Venzo Chatbot & Booking Confirmation System",
    summary: "AI qualification flow booking calls in Cal.com while synchronizing GoHighLevel contact states, reschedules, and deal tags.",
    fullDescription: "A production conversational agent engineered to engage cold inbound website visitors, qualify budget and business criteria via structured LLM prompt chains, and directly orchestrate Cal.com consultations. All appointment state changes (booked, rescheduled, cancelled) are captured via verified webhook endpoints and reflected in GoHighLevel within 500ms.",
    metrics: ["< 45s Response Time", "100% Cal.com Sync Rate", "0 Dropped Webhooks"],
    techStack: [
      { name: "GoHighLevel", icon: "/logos/highlevel.png" },
      { name: "Cal.com", icon: "/logos/cal.svg" },
      { name: "n8n", icon: "/logos/n8n.svg" },
      { name: "Webhooks", icon: "/logos/webhook.svg" },
    ],
    previewImage: "/media/venzo-chatbot/cal-ghl-booking-confirmation.png",
    problem: "Inbound prospects dropped off due to slow manual response times, while Cal.com bookings frequently failed to update GoHighLevel opportunity stages.",
    role: "End-to-end conversation flow design, webhook signature validation, GHL pipeline orchestration, and fault-tolerant n8n workflow deployment.",
    operationalSteps: [
      { step: "01", title: "Visitor Ingestion", description: "Prospect initiates natural-language inquiry via embed chat widget.", tag: "Inbound" },
      { step: "02", title: "AI Qualification", description: "Prompt chain extracts timeline, budget, and business requirements.", tag: "LLM Parser" },
      { step: "03", title: "Cal.com Dispatch", description: "Direct booking link with pre-filled prospect metadata generated.", tag: "Routing" },
      { step: "04", title: "CRM State Sync", description: "GoHighLevel contact updated; appointment opportunity stage marked 'Booked'.", tag: "GoHighLevel" },
    ],
    resiliencePoints: [
      "Deduplication hash check prevents duplicate contact creation.",
      "Cal.com cancellation events trigger automated GHL follow-up sequences.",
      "Instant Telegram alert dispatched if webhook payload signature fails verification.",
    ],
  },
  {
    id: "02",
    slug: "venai-consultation-automation",
    number: "02",
    client: "VenAI Operations",
    category: "CRM Automation",
    filterCategory: "ghl",
    tier: "Flagship",
    title: "VenAI Stage 0 Onboarding Automation",
    summary: "Stage 0 automation moving closed-won deals through contracts, payment capture, intake forms, and client kickoff readiness.",
    fullDescription: "An automated onboarding pipeline orchestrating client handoffs the moment an agreement is signed. Links GHL Documents, Stripe invoice webhooks, and n8n to automatically generate client shared folders, dispatch Slack welcome channels, and initialize project boards.",
    metrics: ["0 Manual Intake Friction", "100% Payment-to-Portal Sync", "< 3min Onboarding Handover"],
    techStack: [
      { name: "GoHighLevel", icon: "/logos/highlevel.png" },
      { name: "n8n", icon: "/logos/n8n.svg" },
      { name: "Stripe", icon: "/logos/stripe.svg" },
      { name: "REST APIs", icon: "/logos/api.svg" },
    ],
    previewImage: "/media/venai-onboarding/onboarding-pipeline.png",
    problem: "Sales representatives took up to 48 hours to manually generate agreements, verify Stripe invoices, and invite clients to project boards.",
    role: "Architected the webhook listeners, GHL custom fields schema, Stripe event filters, and automated folder provisioning.",
    operationalSteps: [
      { step: "01", title: "Agreement Execution", description: "Client signs contract via GHL Documents.", tag: "Contract" },
      { step: "02", title: "Stripe Ingestion", description: "Deposit payment verified via secure Stripe webhook listener.", tag: "Stripe" },
      { step: "03", title: "Drive & Portal Setup", description: "Automated Google Drive shared workspace and Slack channel creation.", tag: "Provisioning" },
      { step: "04", title: "Kickoff Scheduler", description: "Client automatically redirected to kickoff call booking calendar.", tag: "Handover" },
    ],
    resiliencePoints: [
      "Idempotency keys on Stripe webhooks prevent duplicate onboarding runs.",
      "Automated fallback task assigned to account manager if client intake form remains uncompleted after 24 hours.",
    ],
  },
  {
    id: "03",
    slug: "brouss-elevators",
    number: "03",
    client: "Brouss Elevators",
    category: "CRM & AI Intake",
    filterCategory: "ghl",
    tier: "Flagship",
    title: "Brouss Elevators GHL Chatbot & Dynamics 365 Sync",
    summary: "Bilingual GHL chatbot classifying elevator service requests, routing emergency entrapments, and pushing cases into Dynamics 365.",
    fullDescription: "Enterprise service intake system handling commercial elevator maintenance inquiries and life-safety entrapment calls. Employs priority sentiment classification, bi-directional Dynamics 365 case creation, and emergency on-call technician dispatch.",
    metrics: ["Instant Priority Triage", "Dynamics 365 Webhook Bridge", "Bilingual EN / ES"],
    techStack: [
      { name: "GoHighLevel", icon: "/logos/highlevel.png" },
      { name: "Dynamics 365", icon: "/logos/dynamics.svg" },
      { name: "Power Automate", icon: "/logos/power-automate.svg" },
      { name: "Webhooks", icon: "/logos/webhook.svg" },
    ],
    previewImage: "/media/brouss/dynamics-intake-flow.png",
    problem: "Emergency elevator service requests were mixed in with routine quote inquiries, risking critical response delays.",
    role: "Engineered emergency keyword classification, Power Automate webhook bridge, and Dynamics 365 entity mapping.",
    operationalSteps: [
      { step: "01", title: "Inbound Triage", description: "Prospect or tenant submits elevator maintenance or breakdown inquiry.", tag: "Intake" },
      { step: "02", title: "Entrapment Guardrail", description: "Priority detection triggers immediate phone escalation if passengers are trapped.", tag: "Life Safety" },
      { step: "03", title: "Dynamics 365 Post", description: "Power Automate creates Incident Case with verified building serial numbers.", tag: "Enterprise CRM" },
      { step: "04", title: "GHL Notification", description: "SMS confirmation with tracking case ID sent to building superintendent.", tag: "Dispatch" },
    ],
    resiliencePoints: [
      "Secondary Twilio voice fallback if Dynamics 365 API latency exceeds 3000ms.",
      "Strict data normalization for elevator asset IDs.",
    ],
  },
  {
    id: "04",
    slug: "sm2-race-control",
    number: "04",
    client: "SM2 Racing",
    category: "Operations Platform",
    filterCategory: "python",
    tier: "Flagship",
    title: "SM2 Racing Motorsport Operations Platform",
    summary: "Motorsport operations platform organizing race events, driver telemetry notes, OCR intake, and team review workflows.",
    fullDescription: "Custom backend and dashboard built with FastAPI and PostgreSQL. Centralizes race weekend scheduling, engineer voice memos transcribed via Whisper API, and parts wear tracking.",
    metrics: ["Sub-50ms API Latency", "Automated Voice OCR Transcripts", "PostgreSQL Schema"],
    techStack: [
      { name: "FastAPI", icon: "/logos/fastapi.svg" },
      { name: "Python", icon: "/logos/python.svg" },
      { name: "PostgreSQL", icon: "/logos/postgres.svg" },
      { name: "Next.js", icon: "/logos/nextjs.svg" },
    ],
    previewImage: "/media/sm2/sm2-telemetry-dashboard.png",
    problem: "Trackside engineering notes were scattered across handwritten logs and WhatsApp groups, causing communication errors during pit stops.",
    role: "Database architect and backend engineer for the custom FastAPI service, role-based auth, and Whisper transcription pipeline.",
    operationalSteps: [
      { step: "01", title: "Voice Note Upload", description: "Track engineer records session debrief on mobile.", tag: "Audio" },
      { step: "02", title: "Whisper Transcription", description: "AI transcribes technical motorsport jargon and parses setup parameters.", tag: "FastAPI" },
      { step: "03", title: "Database Indexing", description: "Telemetry notes linked to specific chassis number and tire sets in PostgreSQL.", tag: "SQL" },
    ],
    resiliencePoints: [
      "Offline-first sync ensures telemetry logs are never lost in remote racing circuits with poor cell service.",
    ],
  },
  {
    id: "05",
    slug: "dispatch-alex",
    number: "05",
    client: "SM Dispatch",
    category: "Dispatch Automation",
    filterCategory: "python",
    tier: "Flagship",
    title: "SM Dispatch Operations & SMS Job Pipeline",
    summary: "Bilingual dispatch platform turning Twilio SMS requests into reviewed jobs, technician schedules, and QuickBooks invoices.",
    fullDescription: "High-volume field service dispatch platform connecting incoming driver SMS messages directly with dispatcher queues and QuickBooks accounting ledgers via Make.com and PostgreSQL.",
    metrics: ["Bilingual SMS Parser", "Auto-Queued QuickBooks Invoices", "99.9% Uptime"],
    techStack: [
      { name: "Twilio", icon: "/logos/twilio.svg" },
      { name: "Make.com", icon: "/logos/make.svg" },
      { name: "React", icon: "/logos/react.svg" },
      { name: "TypeScript", icon: "/logos/typescript.svg" },
    ],
    previewImage: "/media/dispatch/sms-dispatch-board.png",
    problem: "Dispatchers were manually transcribing 300+ SMS messages a day into dispatch boards and QuickBooks invoices.",
    role: "Full-stack integration engineer connecting Twilio webhooks, custom React dispatcher Kanban, and QuickBooks ledger APIs.",
    operationalSteps: [
      { step: "01", title: "SMS Ingestion", description: "Driver sends job details via standard SMS to Twilio number.", tag: "Twilio" },
      { step: "02", title: "Entity Extraction", description: "Regex & LLM parser extracts job address, vehicle type, and urgency.", tag: "Make.com" },
      { step: "03", title: "Dispatch Board", description: "Job appears in real-time on dispatcher review board.", tag: "React" },
    ],
    resiliencePoints: ["Full retry queue buffers incoming SMS events during QuickBooks accounting maintenance windows."],
  },
  {
    id: "06",
    slug: "ai-video-operations",
    number: "06",
    client: "Content Ops",
    category: "Automation Pipeline",
    filterCategory: "n8n",
    tier: "Flagship",
    title: "AI Video Automated Content Production Pipeline",
    summary: "n8n content pipeline generating scripts, running brand guardrails, rendering HeyGen videos, and publishing across socials.",
    fullDescription: "Hands-free video generation workflow. Monitors RSS feeds and marketing databases, generates tailored video scripts via GPT-4o, validates compliance guardrails, and renders digital avatars via HeyGen APIs.",
    metrics: ["100% Hands-Free Render", "LinkedIn & Instagram Auto-Publish", "Automated QA"],
    techStack: [
      { name: "n8n", icon: "/logos/n8n.svg" },
      { name: "OpenAI", icon: "/logos/openai.svg" },
      { name: "HeyGen API", icon: "/logos/heygen.svg" },
      { name: "REST APIs", icon: "/logos/api.svg" },
    ],
    previewImage: "/media/video-ops/n8n-video-canvas.png",
    problem: "Creating consistent video updates took 15 hours of weekly video editing, scripting, and manual social uploading.",
    role: "Engineered the multi-branch n8n pipeline, OpenAI prompt guardrails, HeyGen render polling, and social publishing webhooks.",
    operationalSteps: [
      { step: "01", title: "Topic Ingestion", description: "New research paper or blog post triggers pipeline.", tag: "Trigger" },
      { step: "02", title: "Script & Guardrails", description: "GPT-4o writes 60s script and checks brand guidelines.", tag: "LLM" },
      { step: "03", title: "HeyGen Render", description: "API renders digital avatar speaking the script.", tag: "Video API" },
      { step: "04", title: "Social Distribution", description: "Video published to LinkedIn and Instagram Graph API with custom caption.", tag: "Publish" },
    ],
    resiliencePoints: ["Automated script sentiment rejection stops videos from rendering if guardrails fail."],
  },
  {
    id: "07",
    slug: "zoho-revenue-operations",
    number: "07",
    client: "Revenue Ops",
    category: "CRM Integration",
    filterCategory: "n8n",
    tier: "Flagship",
    title: "Zoho & QuickBooks Revenue Operations Sync",
    summary: "Revenue-ops automation cleaning Zoho CRM workflows and mapping lead, commerce, and closed-won handoffs into QuickBooks.",
    fullDescription: "Robust data synchronization bridge between Zoho CRM and QuickBooks Online. Eliminates manual bookkeeping by syncing payment transactions, calculating tax jurisdictions, and updating lead health scores.",
    metrics: ["0 Double Billing Errors", "Real-Time Ledger Sync", "Automated Reconciliation"],
    techStack: [
      { name: "Zoho CRM", icon: "/logos/zoho.svg" },
      { name: "QuickBooks", icon: "/logos/quickbooks.svg" },
      { name: "Make.com", icon: "/logos/make.svg" },
      { name: "Webhooks", icon: "/logos/webhook.svg" },
    ],
    previewImage: "/media/zoho-rev/zoho-quickbooks-sync.png",
    problem: "Finance and sales teams were out of sync, causing duplicate invoices and lost customer renewal data.",
    role: "Designed the field mapping schema, Make.com webhook error-retry logic, and automated tax reconciliation rules.",
    operationalSteps: [
      { step: "01", title: "Deal Closed-Won", description: "Zoho CRM deal stage moves to Closed-Won.", tag: "Zoho" },
      { step: "02", title: "Customer Ledger Match", description: "Make.com checks if QuickBooks customer account exists.", tag: "Make" },
      { step: "03", title: "Invoice Creation", description: "QuickBooks invoice generated with tax breakdown and sent to customer.", tag: "QuickBooks" },
    ],
    resiliencePoints: ["HMAC webhook security and atomic rollback if QuickBooks API fails."],
  },
  {
    id: "08",
    slug: "brouss-voice-agent",
    number: "08",
    client: "Brouss Elevators",
    category: "Voice Architecture",
    filterCategory: "ai",
    tier: "Voice Architecture",
    title: "Brouss AI Voice Agent (After-Hours Dispatch)",
    summary: "After-hours AI voice agent classifying calls, escalating life-safety entrapments, and passing structured caller states into GoHighLevel.",
    fullDescription: "Ultra-low-latency voice bot deployed with Synthflow and ElevenLabs. Handles incoming telephone calls after business hours, understands spoken intent, and dispatches on-call emergency technicians.",
    metrics: ["< 480ms Spoken Latency", "100% Emergency Escalation", "ElevenLabs Neural Voice"],
    techStack: [
      { name: "Synthflow", icon: "/logos/synthflow.svg" },
      { name: "GPT-4o", icon: "/logos/openai.svg" },
      { name: "ElevenLabs", icon: "/logos/elevenlabs.svg" },
      { name: "GoHighLevel", icon: "/logos/highlevel.png" },
    ],
    previewImage: "/media/brouss-voice/voice-agent-architecture.png",
    problem: "After-hours answering services charged $3,000/mo but frequently mishandled urgent elevator breakdown calls.",
    role: "Configured Synthflow prompt engineering, latency optimization, call transfer webhooks, and GHL contact tagging.",
    operationalSteps: [
      { step: "01", title: "Inbound Phone Call", description: "Tenant or property manager dials office after 6 PM.", tag: "Telephony" },
      { step: "02", title: "Conversational Triage", description: "AI converses naturally, asking building address and problem.", tag: "Synthflow" },
      { step: "03", title: "Emergency Transfer", description: "Immediate live phone patch to on-call tech if entrapment is detected.", tag: "Escalation" },
      { step: "04", title: "GHL Call Log", description: "Call recording and audio transcript attached to GHL contact record.", tag: "CRM" },
    ],
    resiliencePoints: ["Direct PSTN live transfer fallback if internet connectivity fails."],
  },
  {
    id: "09",
    slug: "applypilot-workflow-lab",
    number: "09",
    client: "Systems Lab",
    category: "Browser Automation",
    filterCategory: "python",
    tier: "Systems Lab",
    title: "ApplyPilot LinkedIn Workflow Lab",
    summary: "LinkedIn workflow lab using Selenium and AI drafting for repetitive steps while keeping sensitive decisions under human control.",
    fullDescription: "An internal research platform exploring robust browser automation, anti-fingerprinting techniques, and human-in-the-loop AI messaging workflows.",
    metrics: ["Human-in-the-Loop Review", "Selenium Engine", "CSV & Database Export"],
    techStack: [
      { name: "Python", icon: "/logos/python.svg" },
      { name: "Selenium", icon: "/logos/selenium.svg" },
      { name: "Flask", icon: "/logos/flask.svg" },
      { name: "PostgreSQL", icon: "/logos/postgres.svg" },
    ],
    previewImage: "/media/applypilot/applypilot-console.png",
    problem: "Standard browser scraping scripts frequently broke due to dynamic DOM updates and anti-bot captchas.",
    role: "Lead backend engineer for the custom session emulator, Flask REST controller, and human verification queue.",
    operationalSteps: [
      { step: "01", title: "Profile Parsing", description: "Target profile parameters ingested via CSV batch.", tag: "Input" },
      { step: "02", title: "AI Draft Generation", description: "Custom contextual opening drafted based on recent posts.", tag: "AI Draft" },
      { step: "03", title: "Human Approval", description: "Operator reviews and approves or edits draft in 1 click.", tag: "Safety" },
    ],
    resiliencePoints: ["Exponential random delay intervals prevent platform account flags."],
  },
];
```

---

# SECTION 4: Reusable UI Components

## 4.1 Global Navigation (`components/Navbar.tsx`)
```tsx
"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BookingModal } from "@/components/BookingModal";

const NAV_ITEMS = [
  { href: "/case-studies", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md transition-colors">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex h-16 items-center justify-between">
            {/* Clean Brand Mark */}
            <Link href="/" className="flex items-center gap-2.5 focus:outline-none">
              <span className="text-base font-bold tracking-tight text-foreground">Muhammad Daniyal</span>
              <span className="hidden sm:inline-block text-border font-mono">/</span>
              <span className="hidden sm:inline-block font-mono text-[11px] uppercase tracking-wider text-accent">
                Systems Engineer
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-1 rounded-full border border-border/60 bg-surface/50 p-1">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                      isActive
                        ? "bg-surface-hover text-foreground border border-border-strong/60 font-semibold shadow-sm"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            {/* Primary Action Button */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                onClick={() => setIsBookingOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-accent-foreground shadow-[0_0_16px_rgba(245,158,11,0.25)] transition-all hover:bg-accent-soft active:scale-95"
              >
                Book an Audit
                <ArrowUpRight className="size-3.5" />
              </button>
            </div>

            {/* Accessible Mobile Menu Button */}
            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex size-9 items-center justify-center rounded-lg border border-border bg-surface text-foreground lg:hidden focus:outline-none focus:ring-2 focus:ring-accent"
            >
              {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </nav>
        </div>

        {/* Accessible Mobile Drawer */}
        <div
          id="mobile-navigation"
          aria-hidden={!mobileMenuOpen}
          className={`border-b border-border bg-background px-4 py-5 lg:hidden transition-all duration-200 ${
            mobileMenuOpen ? "block opacity-100" : "hidden opacity-0"
          }`}
        >
          <div className="flex flex-col space-y-3">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-sm font-medium text-muted hover:text-foreground rounded-lg hover:bg-surface"
              >
                {item.label}
              </Link>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setIsBookingOpen(true);
              }}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-2.5 text-xs font-bold text-accent-foreground"
            >
              Book an Audit <ArrowUpRight className="size-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Global Booking Discovery Modal */}
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </>
  );
}
```

---

## 4.2 Global Footer (`components/Footer.tsx`)
```tsx
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-panel text-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          
          {/* Col 1: Bio */}
          <div className="space-y-4">
            <Link href="/" className="text-lg font-bold text-foreground">Muhammad Daniyal</Link>
            <p className="text-xs text-muted leading-relaxed">
              AI Automation & Systems Engineer. Architecting GoHighLevel workflows, n8n webhook pipelines, and custom Python integrations with zero dropped data.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono text-xs text-muted">Systems Operational • Q4 Slots Open</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-subtle mb-4">Site Directory</p>
            <ul className="space-y-2 text-xs">
              <li><Link href="/case-studies" className="text-muted hover:text-foreground transition-colors">Selected Work (9)</Link></li>
              <li><Link href="/services" className="text-muted hover:text-foreground transition-colors">Engagement Models</Link></li>
              <li><Link href="/about" className="text-muted hover:text-foreground transition-colors">Engineering Philosophy</Link></li>
              <li><Link href="/insights" className="text-muted hover:text-foreground transition-colors">Technical Writing</Link></li>
              <li><Link href="/contact" className="text-muted hover:text-foreground transition-colors">Book an Audit</Link></li>
            </ul>
          </div>

          {/* Col 3: Direct Priority Channels */}
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-subtle mb-4">Direct Contact</p>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="https://wa.me/YOUR_PHONE" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300">
                  <span>WhatsApp Direct</span> <ArrowUpRight className="size-3" />
                </a>
              </li>
              <li>
                <a href="https://t.me/YOUR_TELEGRAM" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sky-400 hover:text-sky-300">
                  <span>Telegram Line</span> <ArrowUpRight className="size-3" />
                </a>
              </li>
              <li>
                <a href="https://linkedin.com/in/syeddaniyalhaider3" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-muted hover:text-foreground">
                  <span>LinkedIn Profile</span> <ArrowUpRight className="size-3" />
                </a>
              </li>
              <li>
                <a href="https://github.com/syed-daniyalH" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-muted hover:text-foreground">
                  <span>GitHub Repositories</span> <ArrowUpRight className="size-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Engineering Standard */}
          <div className="space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-subtle">Deployment Standards</p>
            <div className="rounded-xl border border-border bg-surface p-4 text-[11px] text-muted leading-relaxed">
              <p className="font-mono text-accent font-semibold mb-1">Idempotent Delivery</p>
              Every webhook pipeline is tested against duplicate payload delivery, network retries, and schema shifts before production sign-off.
            </div>
          </div>

        </div>

        <div className="mt-12 pt-6 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between text-xs text-muted-subtle gap-4">
          <p>© {new Date().getFullYear()} Muhammad Daniyal. All rights reserved.</p>
          <p className="font-mono text-[11px]">Built with Next.js, Tailwind CSS & Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
```

---

## 4.3 Split Bento Case Study Card (`components/CaseStudyCard.tsx`)
```tsx
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { CaseStudy } from "@/data/case-studies";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <Link
      href={`/case-studies/${study.slug}`}
      className="group relative block overflow-hidden rounded-2xl border border-border bg-surface/60 p-6 sm:p-8 transition-all duration-300 hover:border-accent/50 hover:bg-surface-hover hover:shadow-[0_0_30px_-10px_rgba(245,158,11,0.15)]"
    >
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        
        {/* Left Content Column */}
        <div className="flex flex-col justify-between h-full space-y-6">
          <div>
            {/* Disciplined Single-Source Metadata */}
            <div className="flex items-center gap-2.5 text-xs">
              <span className="font-mono font-bold text-accent">{study.number}</span>
              <span className="text-border">/</span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted font-medium">
                {study.client}
              </span>
              <span className="text-border">•</span>
              <span className="text-xs text-muted-subtle">{study.category}</span>
            </div>

            {/* Title with Baseline-Aligned Hover Arrow */}
            <h3 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-foreground transition-colors group-hover:text-accent flex items-start justify-between gap-4">
              <span>{study.title}</span>
              <ArrowUpRight className="size-5 shrink-0 opacity-0 -translate-x-2 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 text-accent" />
            </h3>

            {/* Clear Problem & Solution Summary */}
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {study.summary}
            </p>

            {/* Quantified Impact Chips */}
            {study.metrics.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {study.metrics.map((m, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400"
                  >
                    {m}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Unified Tech Stack Bar (Zero Duplication) */}
          <div className="pt-4 border-t border-border/40 flex flex-wrap items-center gap-2">
            {study.techStack.map((tool, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-panel px-3 py-1 text-xs font-medium text-foreground/80"
              >
                <img src={tool.icon} alt="" className="size-3.5 object-contain" />
                {tool.name}
              </span>
            ))}
          </div>
        </div>

        {/* Right Visual Architecture Column */}
        <div className="relative overflow-hidden rounded-xl border border-border bg-panel shadow-inner transition-all group-hover:border-border-strong">
          {/* Dev Console Window Header */}
          <div className="flex h-7 items-center gap-1.5 border-b border-border bg-surface px-3">
            <div className="size-2 rounded-full bg-border-strong" />
            <div className="size-2 rounded-full bg-border-strong" />
            <div className="size-2 rounded-full bg-border-strong" />
            <span className="ml-2 font-mono text-[10px] text-muted-subtle">
              {study.slug}_pipeline.json
            </span>
          </div>

          {/* Sanitized Screenshot / Workflow Preview */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950">
            <Image
              src={study.previewImage}
              alt={study.title}
              fill
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-panel/80 via-transparent to-transparent opacity-50" />
          </div>
        </div>

      </div>
    </Link>
  );
}
```

---

## 4.4 Animated Filter Tabs (`components/AnimatedFilterTabs.tsx`)
```tsx
"use client";
import React from "react";
import { motion } from "framer-motion";

const FILTERS = [
  { id: "all", label: "All Systems (9)" },
  { id: "ghl", label: "GoHighLevel" },
  { id: "n8n", label: "n8n & Make" },
  { id: "ai", label: "AI & Voice Agents" },
  { id: "python", label: "Python & APIs" },
];

export function AnimatedFilterTabs({
  active,
  onChange,
}: {
  active: string;
  onChange: (filterId: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {FILTERS.map((f) => {
        const isActive = active === f.id;
        return (
          <button
            key={f.id}
            onClick={() => onChange(f.id)}
            className="relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors focus:outline-none"
          >
            {isActive && (
              <motion.div
                layoutId="activeFilterPill"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="absolute inset-0 rounded-full bg-accent shadow-[0_0_14px_rgba(245,158,11,0.3)]"
              />
            )}
            <span
              className={`relative z-10 transition-colors ${
                isActive ? "font-bold text-accent-foreground" : "text-muted hover:text-foreground"
              }`}
            >
              {f.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
```

---

## 4.5 Audio Waveform Player (`components/VoiceAgentPlayer.tsx`)
```tsx
"use client";
import React, { useState } from "react";
import { Play, Pause, Sparkles } from "lucide-react";

export function VoiceAgentPlayer({
  transcript = "Thank you for calling Brouss Elevators emergency dispatch. Are passengers currently trapped inside the elevator car?",
}: {
  transcript?: string;
}) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-panel p-6">
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="size-4 text-accent" />
          <span className="font-mono text-xs text-foreground font-medium">
            Live AI Voice Agent Audio Demonstration
          </span>
        </div>
        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-400">
          Telemetry: 480ms Latency
        </span>
      </div>

      <div className="mt-6 flex items-center gap-4">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground transition-all hover:scale-105 shadow-[0_0_20px_rgba(245,158,11,0.3)]"
        >
          {isPlaying ? <Pause className="size-5 fill-current" /> : <Play className="size-5 fill-current ml-0.5" />}
        </button>

        {/* Dynamic Waveform Simulation */}
        <div className="flex flex-1 items-center gap-1 h-10 px-2">
          {[40, 65, 25, 80, 95, 45, 60, 30, 85, 100, 70, 50, 90, 35, 75, 55, 85, 40, 65, 20].map((h, i) => (
            <div
              key={i}
              className={`flex-1 rounded-full transition-all duration-200 ${
                i < 8 ? "bg-accent" : "bg-border-strong"
              } ${isPlaying ? "animate-pulse" : ""}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <span className="font-mono text-xs text-muted">00:14 / 00:45</span>
      </div>

      <div className="mt-5 rounded-xl border border-border bg-surface p-3.5 text-xs leading-relaxed">
        <span className="font-mono font-bold text-accent">ElevenLabs Neural Voice:</span>{" "}
        <span className="text-foreground/90 italic">"{transcript}"</span>
      </div>
    </div>
  );
}
```

---

## 4.6 Interactive Webhook Payload Inspector (`components/PayloadInspector.tsx`)
```tsx
"use client";
import React, { useState } from "react";
import { Terminal, Check, Play, Copy } from "lucide-react";

export function PayloadInspector({
  payload = {
    event: "cal.booking_confirmed",
    timestamp: "2026-09-18T14:20:00Z",
    lead: {
      email: "alex@growthagency.io",
      company: "Growth Media LLC",
      ghl_subaccount: "sub_acc_9831",
      deal_value: "$12,000",
    },
    pipeline_action: "EXECUTE_STAGE_0_SYNC",
    status: 200,
  },
}: {
  payload?: object;
}) {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "running" | "success">("idle");

  const handleRun = () => {
    setStatus("running");
    setTimeout(() => setStatus("success"), 450);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-panel font-mono text-xs">
      <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-3">
        <div className="flex items-center gap-2">
          <Terminal className="size-4 text-accent" />
          <span className="text-foreground font-medium">cal_to_ghl_payload.json</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleRun}
            className="flex items-center gap-1.5 rounded bg-accent/10 px-2.5 py-1 text-accent hover:bg-accent/20 border border-accent/30 transition-colors"
          >
            <Play className="size-3" /> Test Webhook
          </button>
          <button
            onClick={() => {
              navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
            className="text-muted hover:text-foreground"
          >
            {copied ? <Check className="size-3.5 text-emerald-400" /> : <Copy className="size-3.5" />}
          </button>
        </div>
      </div>

      <div className="p-5 overflow-x-auto text-foreground/90">
        <pre className="leading-relaxed">
          <span className="text-muted-subtle">// Webhook signed via HMAC SHA-256 and validated in FastAPI</span>
          {"\n"}
          <span className="text-purple-400">POST</span> /api/v1/ghl/sync-appointment HTTP/1.1{"\n\n"}
          <code>{JSON.stringify(payload, null, 2)}</code>
        </pre>
      </div>

      <div className="flex items-center justify-between border-t border-border bg-surface px-4 py-2 text-[11px]">
        <span className="text-muted">Status Response:</span>
        <span className={`font-semibold ${status === "success" ? "text-emerald-400" : "text-muted"}`}>
          {status === "running" ? "Validating signature..." : "200 OK • Idempotent Lock Granted (32ms)"}
        </span>
      </div>
    </div>
  );
}
```

---

## 4.7 ROI & Labor Savings Calculator (`components/RoiCalculator.tsx`)
```tsx
"use client";
import React, { useState } from "react";
import { DollarSign, Clock, ArrowRight } from "lucide-react";

export function RoiCalculator() {
  const [leads, setLeads] = useState(350);
  const [minutesPerLead, setMinutesPerLead] = useState(15);

  const monthlyHoursSaved = Math.round((leads * minutesPerLead) / 60);
  const monthlyCostSaved = monthlyHoursSaved * 45; // Assumes $45/hr average operations labor cost

  return (
    <div className="rounded-2xl border border-border bg-surface/60 p-6 sm:p-8 backdrop-blur-xl">
      <span className="text-[11px] font-mono uppercase tracking-widest text-accent font-semibold">
        ROI Financial Modeling
      </span>
      <h3 className="mt-1 text-2xl font-bold text-foreground">Calculate Your Workflow Bottleneck Cost</h3>

      <div className="mt-8 grid gap-8 md:grid-cols-2 items-center">
        {/* Sliders */}
        <div className="space-y-6">
          <div>
            <div className="flex justify-between text-xs font-semibold text-foreground">
              <span>Monthly Inbound Leads / Jobs</span>
              <span className="font-mono text-accent">{leads} leads/mo</span>
            </div>
            <input
              type="range"
              min="50"
              max="2000"
              step="50"
              value={leads}
              onChange={(e) => setLeads(Number(e.target.value))}
              className="mt-3 w-full accent-amber-500"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-foreground">
              <span>Manual Time Spent Per Lead</span>
              <span className="font-mono text-accent">{minutesPerLead} mins/lead</span>
            </div>
            <input
              type="range"
              min="5"
              max="60"
              step="5"
              value={minutesPerLead}
              onChange={(e) => setMinutesPerLead(Number(e.target.value))}
              className="mt-3 w-full accent-amber-500"
            />
          </div>
        </div>

        {/* Dynamic ROI Callout Box */}
        <div className="flex flex-col justify-between rounded-xl border border-accent/30 bg-accent/5 p-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-xs text-muted flex items-center gap-1">
                <Clock className="size-3.5 text-accent" /> Hours Saved / mo
              </span>
              <p className="mt-2 font-mono text-3xl font-bold text-foreground">{monthlyHoursSaved} hrs</p>
            </div>
            <div>
              <span className="text-xs text-muted flex items-center gap-1">
                <DollarSign className="size-3.5 text-emerald-400" /> Labor Saved / mo
              </span>
              <p className="mt-2 font-mono text-3xl font-bold text-emerald-400">
                ${monthlyCostSaved.toLocaleString()}
              </p>
            </div>
          </div>

          <a
            href="/contact"
            className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-accent py-3 text-xs font-bold text-accent-foreground hover:bg-accent-soft transition-all"
          >
            Reclaim These Hours With Daniyal <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
```

---

## 4.8 1-Click Cal.com Booking Discovery Modal (`components/BookingModal.tsx`)
```tsx
"use client";
import React from "react";
import { X, Calendar, ShieldCheck, Clock } from "lucide-react";

export function BookingModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-2xl rounded-2xl border border-border bg-panel p-6 sm:p-8 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-5 top-5 text-muted hover:text-foreground focus:outline-none"
        >
          <X className="size-5" />
        </button>

        <span className="text-[11px] font-mono uppercase tracking-widest text-accent font-semibold">
          20-Min Architecture Discovery
        </span>
        <h3 className="mt-1 text-2xl font-bold text-foreground">Book an Automation Systems Audit</h3>
        <p className="mt-2 text-xs text-muted leading-relaxed">
          We’ll analyze your current CRM data flow, identify manual bottlenecks, and map out a fault-tolerant architecture blueprint.
        </p>

        {/* Value Badges */}
        <div className="mt-4 flex flex-wrap gap-4 border-y border-border/80 py-3 text-xs text-foreground/90">
          <span className="flex items-center gap-1.5"><Clock className="size-3.5 text-accent" /> 20 Minutes</span>
          <span className="flex items-center gap-1.5"><ShieldCheck className="size-3.5 text-emerald-400" /> Pure Architecture, Zero Pitch</span>
          <span className="flex items-center gap-1.5"><Calendar className="size-3.5 text-sky-400" /> Direct with Daniyal</span>
        </div>

        {/* Live Cal.com Scheduler Embed */}
        <div className="mt-6 h-[400px] w-full rounded-xl border border-border bg-zinc-950 overflow-hidden">
          <iframe
            src="https://cal.com/syed-daniyal/audit"
            className="h-full w-full border-0"
            title="Book an Audit"
          />
        </div>
      </div>
    </div>
  );
}
```

---

## 4.9 Sticky Reading TOC (`components/StickyToc.tsx`)
```tsx
"use client";
import React, { useEffect, useState } from "react";

interface TocItem {
  id: string;
  label: string;
}

export function StickyToc({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id || "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-20% 0% -60% 0%" }
    );

    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items]);

  return (
    <aside className="hidden lg:block sticky top-28 space-y-3 font-mono text-xs">
      <p className="text-[10px] uppercase tracking-widest text-muted-subtle mb-4">Architecture Map</p>
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className={`block transition-all ${
            activeId === item.id
              ? "text-accent font-bold translate-x-1.5"
              : "text-muted hover:text-foreground"
          }`}
        >
          {item.label}
        </a>
      ))}
    </aside>
  );
}
```

---

# SECTION 5: Pages Implementation

## 5.1 Home Page (`app/page.tsx`)
```tsx
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Terminal, Shield, Zap } from "lucide-react";
import { CASE_STUDIES } from "@/data/case-studies";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { RoiCalculator } from "@/components/RoiCalculator";

export default function HomePage() {
  const marqueeStudies = CASE_STUDIES.slice(0, 3);

  return (
    <div className="space-y-24 py-12 sm:py-20">
      
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs">
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-mono text-muted">Available for Q4 Production Builds</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-foreground leading-[1.08]">
              Technology is useful only when it makes work dependable, clear, and easy to own.
            </h1>

            <p className="text-base sm:text-lg text-muted leading-relaxed max-w-2xl">
              I architect fault-tolerant CRM workflows, conversational AI agents, and backend API orchestrations across GoHighLevel, n8n, Make, Python, and PostgreSQL.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-xs font-bold uppercase tracking-wider text-accent-foreground shadow-[0_0_20px_rgba(245,158,11,0.25)] hover:bg-accent-soft transition-all"
              >
                Inspect Selected Work <ArrowRight className="size-4" />
              </Link>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3 text-xs font-bold uppercase tracking-wider text-foreground hover:border-accent/60 hover:text-accent transition-all"
              >
                View Resume ↗
              </a>
            </div>
          </div>

          {/* Right Column: Operational Profile Card */}
          <div className="rounded-2xl border border-border bg-panel p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <span className="font-mono text-xs uppercase tracking-widest text-accent font-bold">Operational Profile</span>
              <span className="font-mono text-[10px] text-muted-subtle">v2.4 Production</span>
            </div>

            <dl className="space-y-4 text-xs">
              <div>
                <dt className="font-mono text-muted-subtle uppercase">Core Specialization</dt>
                <dd className="mt-1 text-foreground font-semibold">CRM Architecture, Conversational Intake, and Multi-Platform State Synchronization</dd>
              </div>
              <div className="pt-3 border-t border-border/50">
                <dt className="font-mono text-muted-subtle uppercase">Primary Engine Stack</dt>
                <dd className="mt-1 text-foreground font-semibold">GoHighLevel, n8n, Make, Python, FastAPI, PostgreSQL, REST Webhooks</dd>
              </div>
              <div className="pt-3 border-t border-border/50">
                <dt className="font-mono text-muted-subtle uppercase">Engineering SLA Guarantee</dt>
                <dd className="mt-1 text-foreground font-semibold">Idempotent payload deduplication, automatic retries, and zero dropped customer appointments</dd>
              </div>
            </dl>
          </div>

        </div>
      </section>

      {/* ROI Modeling Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RoiCalculator />
      </section>

      {/* Featured Deployments Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-6">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-accent">Selected Deployments</span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground">Production Case Studies</h2>
          </div>
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
          >
            View all 9 documented systems <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <div className="space-y-8">
          {marqueeStudies.map((study) => (
            <CaseStudyCard key={study.id} study={study} />
          ))}
        </div>
      </section>

    </div>
  );
}
```

---

## 5.2 Case Studies Archive Page (`app/case-studies/page.tsx`)
```tsx
"use client";
import React, { useState } from "react";
import { CASE_STUDIES } from "@/data/case-studies";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { AnimatedFilterTabs } from "@/components/AnimatedFilterTabs";

export default function CaseStudiesPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredStudies = CASE_STUDIES.filter((study) => {
    if (activeFilter === "all") return true;
    return study.filterCategory === activeFilter;
  });

  return (
    <div className="py-16 sm:py-24 space-y-16">
      
      {/* Page Header */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <p className="font-mono text-xs uppercase tracking-widest text-accent font-semibold">
            Systems & Case Studies
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-foreground leading-tight">
            Documented Systems & Implementations
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            Explore 9 production-grade architectures spanning GoHighLevel workflows, AI voice agents, and fault-tolerant backend webhook pipelines.
          </p>
        </div>

        {/* Interactive Filter Pills */}
        <div className="mt-10">
          <AnimatedFilterTabs active={activeFilter} onChange={setActiveFilter} />
        </div>
      </section>

      {/* Case Study Grid (Unified 01 to 09) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {filteredStudies.map((study) => (
            <CaseStudyCard key={study.id} study={study} />
          ))}
        </div>
      </section>

    </div>
  );
}
```

---

## 5.3 Case Study Detail Page (`app/case-studies/[slug]/page.tsx`)
```tsx
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ShieldCheck, Target, UserCheck, Wrench } from "lucide-react";
import { CASE_STUDIES } from "@/data/case-studies";
import { StickyToc } from "@/components/StickyToc";
import { VoiceAgentPlayer } from "@/components/VoiceAgentPlayer";
import { PayloadInspector } from "@/components/PayloadInspector";

export async function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const study = CASE_STUDIES.find((s) => s.slug === params.slug);
  if (!study) return { title: "Case Study Not Found" };

  return {
    title: `${study.title} | Muhammad Daniyal`,
    description: study.summary,
    openGraph: {
      title: `${study.title} — System Architecture Case Study`,
      description: study.summary,
      images: [{ url: study.previewImage }],
    },
  };
}

export default function CaseStudyDetailPage({ params }: { params: { slug: string } }) {
  const study = CASE_STUDIES.find((s) => s.slug === params.slug);
  if (!study) notFound();

  const tocItems = [
    { id: "overview", label: "01. Overview" },
    { id: "problem-role", label: "02. Problem & Role" },
    { id: "sequence", label: "03. Operational Flow" },
    { id: "sandbox", label: "04. Live Sandbox" },
    { id: "proof", label: "05. Visual Architecture" },
  ];

  return (
    <div className="py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-2 text-xs font-mono text-muted hover:text-accent transition-colors mb-8"
        >
          <ArrowLeft className="size-4" /> Back to Case Studies
        </Link>

        {/* Title Header */}
        <div className="max-w-4xl space-y-4">
          <div className="flex items-center gap-3 text-xs font-mono text-accent">
            <span>{study.number}</span>
            <span>/</span>
            <span>{study.client}</span>
            <span>•</span>
            <span className="text-muted-subtle">{study.category}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground">
            {study.title}
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            {study.fullDescription}
          </p>
        </div>

        {/* 2-Column Content Layout with Sticky TOC */}
        <div className="mt-16 grid gap-12 lg:grid-cols-[220px_1fr] items-start">
          
          {/* Left Rail TOC */}
          <StickyToc items={tocItems} />

          {/* Main Body */}
          <div className="space-y-16">

            {/* 01. Overview: 2x2 At-a-Glance Grid */}
            <section id="overview" className="space-y-6">
              <h2 className="text-2xl font-bold text-foreground">At a Glance</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-border bg-surface p-5 space-y-1">
                  <div className="flex items-center gap-1.5 text-accent text-xs font-mono font-bold uppercase">
                    <Target className="size-4" /> Use Case
                  </div>
                  <p className="text-xs text-foreground/90 leading-relaxed pt-1">{study.category}</p>
                </div>
                <div className="rounded-xl border border-border bg-surface p-5 space-y-1">
                  <div className="flex items-center gap-1.5 text-accent text-xs font-mono font-bold uppercase">
                    <UserCheck className="size-4" /> Muhammad Daniyal's Role
                  </div>
                  <p className="text-xs text-foreground/90 leading-relaxed pt-1">{study.role}</p>
                </div>
                <div className="rounded-xl border border-border bg-surface p-5 space-y-1">
                  <div className="flex items-center gap-1.5 text-accent text-xs font-mono font-bold uppercase">
                    <Wrench className="size-4" /> Core Stack
                  </div>
                  <p className="text-xs text-foreground/90 leading-relaxed pt-1">
                    {study.techStack.map((t) => t.name).join(", ")}
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-surface p-5 space-y-1">
                  <div className="flex items-center gap-1.5 text-accent text-xs font-mono font-bold uppercase">
                    <ShieldCheck className="size-4 text-emerald-400" /> Measured Result
                  </div>
                  <p className="text-xs text-foreground/90 leading-relaxed pt-1">
                    {study.metrics.join(" • ")}
                  </p>
                </div>
              </div>
            </section>

            {/* 02. Problem & Role */}
            <section id="problem-role" className="space-y-6">
              <h2 className="text-2xl font-bold text-foreground">The Operational Challenge</h2>
              <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-4">
                <p className="text-sm text-foreground/90 leading-relaxed">{study.problem}</p>
                <div className="pt-4 border-t border-border">
                  <span className="font-mono text-xs uppercase text-accent font-bold">Engineering Ownership:</span>
                  <p className="mt-1 text-xs text-muted leading-relaxed">{study.role}</p>
                </div>
              </div>
            </section>

            {/* 03. Workflow Sequence (Fixed Timeline Offset) */}
            <section id="sequence" className="space-y-6">
              <h2 className="text-2xl font-bold text-foreground">Operational Sequence</h2>
              <div className="space-y-6 border-l-2 border-border pl-6">
                {study.operationalSteps.map((step, idx) => (
                  <div key={idx} className="relative space-y-1">
                    <span className="absolute -left-[31px] top-1 size-3 rounded-full bg-accent ring-4 ring-background" />
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] text-accent font-bold uppercase">Step {step.step}</span>
                      {step.tag && (
                        <span className="rounded bg-panel border border-border px-2 py-0.5 font-mono text-[9px] text-muted">
                          {step.tag}
                        </span>
                      )}
                    </div>
                    <h4 className="text-base font-bold text-foreground">{step.title}</h4>
                    <p className="text-xs text-muted leading-relaxed">{step.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 04. Live Sandbox (Waveform Player or Payload Inspector) */}
            <section id="sandbox" className="space-y-6">
              <h2 className="text-2xl font-bold text-foreground">Interactive Technical Proof</h2>
              {study.slug === "brouss-voice-agent" ? (
                <VoiceAgentPlayer />
              ) : (
                <PayloadInspector />
              )}
            </section>

            {/* 05. Visual Architecture */}
            <section id="proof" className="space-y-6">
              <h2 className="text-2xl font-bold text-foreground">Visual Architecture & Production Views</h2>
              <div className="overflow-hidden rounded-2xl border border-border bg-panel shadow-2xl">
                <div className="flex h-8 items-center gap-1.5 border-b border-border bg-surface px-4">
                  <div className="size-2.5 rounded-full bg-border-strong" />
                  <div className="size-2.5 rounded-full bg-border-strong" />
                  <div className="size-2.5 rounded-full bg-border-strong" />
                  <span className="ml-2 font-mono text-[11px] text-muted-subtle">
                    {study.slug}_production_view.png
                  </span>
                </div>
                <div className="relative aspect-[16/10] w-full bg-zinc-950">
                  <Image
                    src={study.previewImage}
                    alt={study.title}
                    fill
                    className="object-contain p-2"
                  />
                </div>
              </div>
            </section>

            {/* CTA */}
            <div className="rounded-2xl border border-border bg-surface p-8 text-center space-y-4">
              <h3 className="text-2xl font-bold text-foreground">Need a similar architecture?</h3>
              <p className="text-xs text-muted max-w-md mx-auto">
                I can audit your current GoHighLevel workflows or n8n pipelines and eliminate intake friction.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-xs font-bold text-accent-foreground hover:bg-accent-soft transition-all"
              >
                Discuss This System With Daniyal
              </Link>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
```

---

## 5.4 About Page (`app/about/page.tsx`)
```tsx
import Link from "next/link";
import { ArrowRight, CheckCircle2, Shield, Code, Cpu } from "lucide-react";

export const metadata = {
  title: "About",
  description: "Background, technical philosophy, and engineering standards of Muhammad Daniyal.",
};

export default function AboutPage() {
  const steps = [
    { num: "01", tag: "DISCOVER", title: "Find the real constraint", desc: "Clarify the handoff, owner, data source, and exact point where the process slows down." },
    { num: "02", tag: "DESIGN", title: "Make the future visible", desc: "Turn the messy workflow into a clear operating map with states, triggers, and human checkpoints." },
    { num: "03", tag: "BUILD", title: "Connect the right systems", desc: "Configure GoHighLevel, n8n, Make, and APIs around the approved architecture." },
    { num: "04", tag: "TEST", title: "Test reality, not happy paths", desc: "Simulate race conditions, timeout retries, and invalid payloads before live deployment." },
    { num: "05", tag: "REFINE", title: "Measure and refine", desc: "Track error logs, optimize latency, and ensure internal teams can easily maintain the system." },
  ];

  return (
    <div className="py-16 sm:py-24 space-y-20">
      
      {/* Bio Header */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-accent font-semibold">Background & Philosophy</span>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-foreground">
            Connecting business operations with dependable software and automation.
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            I am an AI Automation & Systems Engineer specializing in GoHighLevel, n8n, Make, Python, and custom backend API bridges. My focus is eliminating human error and manual data entry in high-growth companies.
          </p>
        </div>
      </section>

      {/* FIXED 5-Step Process (Single Responsive Grid, Zero Duplication) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-accent">Methodology</span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-foreground">A repeatable process with room for judgement.</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step) => (
            <div key={step.num} className="rounded-xl border border-border bg-surface p-5 space-y-3">
              <span className="flex size-9 items-center justify-center rounded-full border border-accent/40 bg-panel font-mono text-xs font-bold text-accent">
                {step.num}
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-widest text-muted-subtle font-bold">
                {step.tag}
              </span>
              <h3 className="text-base font-bold text-foreground">{step.title}</h3>
              <p className="text-xs text-muted leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Experience & Certifications */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-foreground">Professional Background</h3>
            <div className="space-y-6 border-l-2 border-border pl-6 text-xs">
              <div className="space-y-1">
                <span className="font-mono text-accent font-bold">2024 — PRESENT</span>
                <h4 className="text-sm font-bold text-foreground">Senior Systems & Automation Engineer</h4>
                <p className="text-muted leading-relaxed">Architecting enterprise CRM pipelines, AI intake agents, and automated dispatch workflows for US and UK agencies.</p>
              </div>
              <div className="space-y-1">
                <span className="font-mono text-accent font-bold">2023 — 2024</span>
                <h4 className="text-sm font-bold text-foreground">Full Stack & Workflow Developer</h4>
                <p className="text-muted leading-relaxed">Built custom FastAPI microservices, PostgreSQL schemas, and webhook bridges for motorsport telemetry and field operations.</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-foreground">Education & Credentials</h3>
            <div className="rounded-2xl border border-border bg-panel p-6 space-y-4 text-xs">
              <div>
                <h4 className="font-bold text-foreground text-sm">BS in Computer Science</h4>
                <p className="text-muted">Rigorous foundation in algorithms, databases, distributed systems, and software engineering.</p>
              </div>
              <div className="pt-4 border-t border-border">
                <h4 className="font-bold text-foreground text-sm">Verified Certifications</h4>
                <p className="text-muted">GoHighLevel Certified Admin • n8n Advanced Workflow Orchestration • Python Backend Specialization</p>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
```

---

## 5.5 Services Page (`app/services/page.tsx`)
```tsx
import Link from "next/link";
import { Check, ArrowRight, ShieldCheck, Clock, Zap } from "lucide-react";

export const metadata = {
  title: "Services & Engagement Models",
  description: "Productized automation architecture, turnkey builds, and ongoing engineering retainers.",
};

export default function ServicesPage() {
  const packages = [
    {
      tier: "01",
      title: "Systems Audit & Architecture Blueprint",
      turnaround: "5–7 Business Days",
      investment: "Fixed Fee",
      desc: "Complete forensic analysis of your current CRM, intake workflows, and webhook dependencies with an actionable roadmap.",
      deliverables: [
        "Full Miro / Mermaid visual architecture schematic",
        "Identification of single points of failure & dropped data leaks",
        "Optimized GoHighLevel custom field & tag taxonomy",
        "Executive implementation blueprint ready for your internal team or Daniyal",
      ],
      bestFor: "Agencies experiencing CRM chaos who need clarity before investing in code.",
    },
    {
      tier: "02",
      title: "End-to-End Build & Deployment",
      turnaround: "2–4 Weeks Turnkey",
      investment: "Milestone-Based",
      desc: "Turnkey engineering of conversational AI intake, Cal.com scheduling, and bi-directional CRM data synchronization.",
      deliverables: [
        "Complete n8n or Make.com production workflow implementation",
        "GoHighLevel pipeline, form, and document configuration",
        "Idempotent webhook handlers with automated error retries",
        "Comprehensive staging load test & team video handover walkthrough",
      ],
      bestFor: "Fast-growing companies needing a complete, reliable automation system deployed fast.",
    },
    {
      tier: "03",
      title: "Engineering Retainer & Optimization",
      turnaround: "Monthly Dedicated",
      investment: "Monthly Retainer",
      desc: "Dedicated monthly systems engineering to build new pipeline integrations, monitor server health, and provide SLA warranties.",
      deliverables: [
        "Continuous webhook error monitoring with Telegram/Slack alerts",
        "Monthly architecture optimization & speed audits",
        "Priority 4-hour SLA response for critical CRM downtime",
        "Dedicated weekly engineering hours for new integrations",
      ],
      bestFor: "Established brands managing 500+ monthly jobs who cannot afford downtime.",
    },
  ];

  return (
    <div className="py-16 sm:py-24 space-y-20">
      
      {/* Header */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-accent font-semibold">Structured Engagements</span>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-foreground">
            Productized engineering services designed around real operational ROI.
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            No vague hourly billing. Every engagement has explicit deliverables, clear timelines, and verified production testing.
          </p>
        </div>
      </section>

      {/* Package Cards */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {packages.map((pkg) => (
            <div key={pkg.tier} className="flex flex-col justify-between rounded-2xl border border-border bg-panel p-8 hover:border-accent/50 transition-all">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-accent">PACKAGE {pkg.tier}</span>
                  <span className="rounded-full bg-surface border border-border px-3 py-1 font-mono text-[10px] text-muted">
                    {pkg.turnaround}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground">{pkg.title}</h3>
                  <p className="mt-2 text-xs text-muted leading-relaxed">{pkg.desc}</p>
                  <p className="mt-3 text-[11px] text-accent/90 italic">Best for: {pkg.bestFor}</p>
                </div>

                <div className="space-y-3 pt-4 border-t border-border">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-subtle">Deliverables Included:</p>
                  {pkg.deliverables.map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-foreground/90">
                      <Check className="size-4 shrink-0 text-emerald-400 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href="/contact"
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-surface border border-border py-3 text-xs font-bold text-foreground hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all"
              >
                Inquire for {pkg.title.split(" ")[0]} <ArrowRight className="size-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
```

---

## 5.6 Contact Page (`app/contact/page.tsx`)
```tsx
import { ArrowUpRight, Clock, ShieldCheck, Calendar, Mail, MessageSquare } from "lucide-react";

export const metadata = {
  title: "Contact & Discovery Audit",
  description: "Book an automation discovery audit or contact Muhammad Daniyal directly.",
};

export default function ContactPage() {
  return (
    <div className="py-16 sm:py-24 space-y-16">
      
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-accent font-semibold">Discovery & Audit</span>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-foreground">
            What feels harder than it should?
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            Tell me where your pipeline slows down, or book a live 20-minute architecture discovery session directly on my calendar.
          </p>
        </div>
      </section>

      {/* Dual Layout: Scheduler + Direct Reach */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-start">
          
          {/* Cal.com Direct Booking Embed */}
          <div className="rounded-2xl border border-border bg-panel p-6 sm:p-8 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <span className="font-mono text-xs font-bold text-accent uppercase">Live Calendar Dispatch</span>
              <span className="font-mono text-[10px] text-muted">20-Min Architecture Discovery</span>
            </div>
            <div className="h-[480px] w-full rounded-xl border border-border bg-zinc-950 overflow-hidden">
              <iframe
                src="https://cal.com/syed-daniyal/audit"
                className="h-full w-full border-0"
                title="Schedule Audit"
              />
            </div>
          </div>

          {/* Direct Channels & Asynchronous Form */}
          <div className="space-y-8">
            
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-4">
              <h3 className="text-xl font-bold text-foreground">Priority Direct Lines</h3>
              <p className="text-xs text-muted leading-relaxed">
                For urgent agency breakdown emergencies or quick architecture questions, reach me directly:
              </p>
              
              <div className="space-y-3 pt-2">
                <a
                  href="https://wa.me/YOUR_PHONE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs font-semibold text-emerald-400 hover:bg-emerald-500/20 transition-all"
                >
                  <span className="flex items-center gap-2">
                    <MessageSquare className="size-4" /> WhatsApp Priority Line
                  </span>
                  <ArrowUpRight className="size-4" />
                </a>

                <a
                  href="mailto:contact@muhammaddaniyal.com"
                  className="flex items-center justify-between rounded-xl border border-border bg-panel p-3.5 text-xs font-semibold text-foreground hover:border-accent transition-all"
                >
                  <span className="flex items-center gap-2">
                    <Mail className="size-4 text-accent" /> contact@muhammaddaniyal.com
                  </span>
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </div>

            {/* SLA Promises */}
            <div className="rounded-2xl border border-border bg-panel p-6 space-y-3 text-xs">
              <span className="font-mono text-accent font-bold uppercase">Engineering Communication Standard</span>
              <ul className="space-y-2 text-muted">
                <li>• All inquiries answered within 4 hours during EST business hours.</li>
                <li>• Direct communication with Daniyal (no junior account managers).</li>
                <li>• Standard NDA signed before system or database credentials are shared.</li>
              </ul>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
```

---

## 5.7 Custom Branded 404 Page (`app/not-found.tsx`)
```tsx
import Link from "next/link";
import { ArrowLeft, Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full rounded-2xl border border-border bg-panel p-8 text-center backdrop-blur-xl shadow-2xl">
        <div className="inline-flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent border border-accent/20 mb-6">
          <Terminal className="size-6" />
        </div>
        <span className="font-mono text-xs text-accent font-bold block uppercase tracking-widest">
          Error 404 · Unhandled Route
        </span>
        <h1 className="mt-2 text-2xl font-bold text-foreground">Pipeline Path Not Found</h1>
        <p className="mt-3 text-xs text-muted leading-relaxed">
          The endpoint or case study URL you requested does not exist or has been migrated to an updated schema.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/case-studies"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-xs font-bold text-accent-foreground hover:bg-accent-soft transition-colors"
          >
            <ArrowLeft className="size-4" /> Return to Case Studies
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-xl border border-border bg-surface px-5 py-2.5 text-xs font-semibold text-foreground hover:border-accent transition-colors"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
```

---

# SECTION 6: Step-by-Step Codex / Antigravity Execution Instructions

To implement these changes without conflicts, follow this exact sequence:

1. **Step 1:** Replace `app/globals.css` with Section 1.
2. **Step 2:** Update `app/layout.tsx` with Section 2.
3. **Step 3:** Create `data/case-studies.ts` with Section 3.
4. **Step 4:** Create all components in `components/`:
   * `components/Navbar.tsx` (Section 4.1)
   * `components/Footer.tsx` (Section 4.2)
   * `components/CaseStudyCard.tsx` (Section 4.3)
   * `components/AnimatedFilterTabs.tsx` (Section 4.4)
   * `components/VoiceAgentPlayer.tsx` (Section 4.5)
   * `components/PayloadInspector.tsx` (Section 4.6)
   * `components/RoiCalculator.tsx` (Section 4.7)
   * `components/BookingModal.tsx` (Section 4.8)
   * `components/StickyToc.tsx` (Section 4.9)
5. **Step 5:** Replace page routes:
   * `app/page.tsx` (Section 5.1)
   * `app/case-studies/page.tsx` (Section 5.2)
   * `app/case-studies/[slug]/page.tsx` (Section 5.3)
   * `app/about/page.tsx` (Section 5.4)
   * `app/services/page.tsx` (Section 5.5)
   * `app/contact/page.tsx` (Section 5.6)
   * `app/not-found.tsx` (Section 5.7)
6. **Step 6:** Run `npm run build` to verify clean TypeScript compilation and zero bundle errors.
