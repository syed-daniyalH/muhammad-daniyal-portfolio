import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { TechBadge } from "@/components/icons/tech-badge";

const CAPABILITY_AREAS = [
  {
    id: "01",
    title: "CRM & Workflow Automation",
    description:
      "Lead routing, booking workflows, onboarding automation, pipeline management, CRM synchronization, and operational handoffs.",
  },
  {
    id: "02",
    title: "AI & Conversational Systems",
    description:
      "AI-assisted customer journeys, conversational workflows, voice systems, qualification logic, and human escalation.",
  },
  {
    id: "03",
    title: "APIs & Integrations",
    description:
      "Webhook orchestration, REST APIs, data mapping, third-party integrations, validation, retries, and synchronization.",
  },
  {
    id: "04",
    title: "Backend & Operational Systems",
    description:
      "Python and FastAPI services, PostgreSQL data models, internal tools, authentication, and operational workflows.",
  },
] as const;

const MARQUEE_TECH_STACK = [
  "GoHighLevel",
  "Retell AI",
  "Synthflow",
  "ElevenLabs",
  "CloseBot",
  "n8n",
  "Make.com",
  "Zoho CRM",
  "LLM Workflows",
  "Conversational AI",
  "Voice AI",
  "Prompt / Agent Workflows",
  "Python",
  "FastAPI",
  "REST APIs",
  "Webhooks",
  "Next.js",
  "React",
  "TypeScript",
  "PostgreSQL",
  "Microsoft Dynamics 365",
  "QuickBooks",
  "Twilio",
  "Cal.com",
  "Stripe",
] as const;

const DELIVERY_SCOPE = [
  "Lead routing",
  "Booking confirmation",
  "Cancellation handling",
  "Reschedule recovery",
  "Client onboarding",
  "Agreement dispatch",
  "Payment status sync",
  "Voice agent QA",
  "Conversation routing",
  "CRM hygiene",
  "Webhook validation",
  "Human handoff",
] as const;

const DELIVERY_NOTES = [
  {
    label: "Operate",
    value: "Sales, booking, onboarding, intake, and support flows.",
  },
  {
    label: "Connect",
    value: "CRM records, forms, calendars, payments, documents, and APIs.",
  },
  {
    label: "Control",
    value: "Validation, retries, status updates, approvals, and handoffs.",
  },
] as const;

function ScopeBadge({ name }: { name: string }): React.JSX.Element {
  return (
    <span className="inline-flex min-h-9 items-center gap-2 whitespace-nowrap rounded-full border border-border/70 bg-background/70 px-3.5 py-1.5 text-xs font-medium tracking-normal text-foreground/86 transition-colors hover:border-accent/50 hover:text-foreground">
      <span className="size-1.5 rounded-full bg-accent shadow-[0_0_14px_rgba(227,165,72,0.42)]" />
      {name}
    </span>
  );
}

function MarqueeLane({
  items,
  label,
  tone = "tech",
  reverse = false,
  duration,
}: {
  items: readonly string[];
  label: string;
  tone?: "tech" | "scope";
  reverse?: boolean;
  duration: string;
}): React.JSX.Element {
  const renderItems = (setId: string) =>
    items.map((item, index) =>
      tone === "scope" ? (
        <ScopeBadge key={`${setId}-${item}-${index}`} name={item} />
      ) : (
        <TechBadge
          key={`${setId}-${item}-${index}`}
          name={item}
          size="md"
          className="bg-surface/80 shadow-sm hover:border-accent/60"
        />
      ),
    );

  return (
    <div className="relative w-full overflow-hidden py-1" aria-label={label}>
      <div className="sr-only">{items.join(", ")}</div>
      <div
        aria-hidden="true"
        className="marquee-track flex items-center gap-3"
        style={{
          animationDirection: reverse ? "reverse" : "normal",
          animationDuration: duration,
        }}
      >
        <div className="flex shrink-0 items-center gap-3 pr-3">
          {renderItems("set-a")}
        </div>
        <div className="flex shrink-0 items-center gap-3 pr-3">
          {renderItems("set-b")}
        </div>
      </div>
    </div>
  );
}

export function TechStackMarquee(): React.JSX.Element {
  return (
    <section
      aria-labelledby="stack-title"
      className="border-b border-border/50 bg-panel py-20 sm:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <ScrollReveal className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              Core Capabilities / 01
            </p>
            <h2
              id="stack-title"
              className="mt-4 text-3xl font-semibold leading-[1.08] tracking-normal text-foreground sm:text-[3.25rem]"
            >
              Focused engineering across CRM, AI, and backend systems.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted sm:text-[1.05rem]">
              I build reliable workflows designed around real operational requirements, ensuring data flows accurately between platforms, edge cases are handled, and systems remain maintainable.
            </p>
          </ScrollReveal>

          <div className="divide-y divide-border/50 border-y border-border/50">
            {CAPABILITY_AREAS.map((area) => (
              <ScrollReveal
                key={area.id}
                className="grid gap-2 py-5 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:gap-4"
              >
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  {area.id}
                </span>
                <div>
                  <h3 className="text-xl font-semibold leading-snug tracking-normal text-foreground sm:text-[1.35rem]">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {area.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      {/* Horizontal 1-Line Animated Marquee Ribbon */}
      <div className="mt-16 border-t border-border/50 pt-10">
        <div className="mx-auto mb-6 flex max-w-7xl flex-col gap-3 px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            Platforms and delivery scope
          </p>
          <p className="max-w-2xl text-sm leading-7 text-muted">
            A moving snapshot of the tools, handoff points, and operational systems I use to turn messy workflows into cleaner client-ready automation.
          </p>
        </div>

        <div className="relative w-full space-y-3 overflow-hidden py-3">
          {/* Gradient edge masks for smooth fade */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-panel via-panel/85 to-transparent sm:w-32"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-panel via-panel/85 to-transparent sm:w-32"
          />

          <MarqueeLane
            items={MARQUEE_TECH_STACK}
            label="Core technology stack"
            duration="35s"
          />
          <MarqueeLane
            items={DELIVERY_SCOPE}
            label="Automation delivery scope"
            tone="scope"
            reverse
            duration="42s"
          />
        </div>

        <div className="mx-auto mt-7 grid max-w-7xl gap-3 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          {DELIVERY_NOTES.map((note) => (
            <div key={note.label} className="border-t border-border/60 pt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                {note.label}
              </p>
              <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
                {note.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
