import { Reveal } from "@/components/Reveal";
import {
  IdCard,
  Search,
  Activity,
  Bell,
  FileSearch,
  FileWarning,
  Archive,
  Bot,
  Workflow,
  TrendingDown,
  ShieldCheck,
  ScrollText,
  Cpu,
  FileCheck2,

  Rocket,
  Wallet,
  HeartHandshake,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

import bobton360Illustration from "@/assets/bobton360-illustration.jpg";

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
}



function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = true,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={`${center ? "text-center mx-auto" : ""} max-w-3xl`}>
      {eyebrow && (
        <span className="inline-block text-xs font-semibold tracking-[0.18em] uppercase text-brand">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

const FEATURES = [
  {
    icon: IdCard,
    title: "Bobton360 KYC & UBO Management",
    text: "Digitally onboard customers while maintaining complete Know Your Customer and Ultimate Beneficial Ownership records.",
  },
  {
    icon: Search,
    title: "Bobton360 AML Screening",
    text: "Screen individuals and businesses against global sanctions, politically exposed persons and adverse media databases.",
  },
  {
    icon: Activity,
    title: "Bobton360 Transaction Monitoring",
    text: "Monitor transactions using configurable risk rules and intelligent alert generation.",
  },
  {
    icon: Bell,
    title: "Bobton360 Alerts & Case Management",
    text: "Manage alerts efficiently through structured investigation workflows and complete audit trails.",
  },
  {
    icon: FileSearch,
    title: "Bobton360 Enhanced Due Diligence",
    text: "Perform comprehensive due diligence for higher-risk customers through configurable review workflows.",
  },
  {
    icon: FileWarning,
    title: "Bobton360 STR Support",
    text: "Assist compliance teams with suspicious transaction assessments, documentation and investigation workflows.",
  },
  {
    icon: Archive,
    title: "Bobton360 Audit Readiness",
    text: "Maintain evidence repositories, compliance documentation and audit preparation from a single platform.",
  },
  {
    icon: Bot,
    title: "Bobton360 AI Compliance Assistant",
    text: "Provide AI-assisted guidance, operational support and compliance insights to improve productivity while supporting informed decision-making.",
  },
];


const WHY_CHOOSE_BOBTON = [
  {
    icon: Workflow,
    title: "Simplify Compliance",
    text: "Replace manual compliance activities with structured digital workflows.",
  },
  {
    icon: TrendingDown,
    title: "Optimise Costs",
    text: "Improve operational efficiency while optimising the overall cost of AML compliance.",
  },
  {
    icon: ShieldCheck,
    title: "Strengthen Risk Management",
    text: "Support consistent customer risk assessments and compliance decision-making.",
  },
  {
    icon: ScrollText,
    title: "Be Audit Ready",
    text: "Maintain complete compliance records and organised workflows for regulatory inspections and internal audits.",
  },
];

const ADVANTAGES = [
  {
    icon: Cpu,
    title: "Technology + Expertise",
    text: "Bobton360 is being developed to combine intelligent technology with professional compliance knowledge to support practical AML compliance workflows.",
  },
  {
    icon: Rocket,
    title: "Designed for Growth",
    text: "Built with scalability in mind, supporting organisations as compliance requirements and business operations evolve.",
  },
  {
    icon: HeartHandshake,
    title: "Customer-Centric",
    text: "Developed with a focus on usability, efficiency and practical business outcomes for regulated organisations.",
  },
  {
    icon: Wallet,
    title: "Flexible Subscription Plans",
    text: "Planned subscription options are designed to suit your business size, transaction volumes, compliance requirements and future growth. Enquire about the intended plans as Bobton360 approaches launch.",
  },
  {
    icon: ShieldCheck,
    title: "Customer Data Security",
    text: "Planned security controls include secure data handling, role-based access controls, encryption and comprehensive audit trails, designed to help organisations maintain confidentiality and trust.",
  },
  {
    icon: FileCheck2,
    title: "Regulatory Reports Ready for Filing",
    text: "Planned reporting capabilities are designed to organise reports and supporting documentation for review by the authorised compliance team. Submission remains the organisation’s responsibility; direct regulatory filing is not claimed.",
  },
];


export function Bobton360Section() {
  return (
    <>
      {/* Intro */}
      <section id="bobton360" className="py-20 lg:py-28 bg-surface scroll-mt-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Bobton360 Platform"
              title="Bobton360 – Simplifying AML Compliance Through Intelligent Technology"
            />
          </Reveal>

          <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <Reveal>
              <span className="text-xs font-semibold tracking-[0.18em] uppercase text-brand">
                The Platform
              </span>
              <div className="mt-4 space-y-5 text-muted-foreground leading-relaxed">
                <p className="text-base sm:text-lg text-foreground font-medium">
                  Bobton360 is designed to help small and medium-sized businesses operating in
                  regulated industries simplify AML compliance through practical, scalable and
                  cost-effective technology.
                </p>
                <p>
                  Our platform is under development and designed to help organisations strengthen
                  compliance, reduce operational complexity and support their regulatory obligations.
                </p>
                <p>
                  Bobton360 is designed to streamline customer onboarding, customer due diligence, compliance
                  workflows and operational monitoring, helping organisations improve efficiency
                  while maintaining regulatory readiness.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                {[
                  "Digital compliance",
                  "Risk management",
                  "Secure workflows",
                  "AI-assisted",
                  "Analytics",
                ].map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-primary shadow-soft"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="relative">
                <div className="absolute -inset-6 rounded-3xl gradient-brand opacity-10 blur-2xl" />
                <div className="relative overflow-hidden rounded-3xl border border-border shadow-elegant">
                  <img
                    src={bobton360Illustration}
                    alt="Bobton360 compliance technology illustration"
                    width={1200}
                    height={1000}
                    loading="lazy"
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What Bobton360 Does */}
      <section className="py-20 lg:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow="Capabilities" title="What Bobton360 Does" subtitle="These planned capabilities remain under development and are not generally available today." />
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={(i % 5) * 60}>
                <div className="group h-full rounded-2xl border border-border bg-card p-6 shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-all">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand group-hover:gradient-brand group-hover:text-brand-foreground transition-colors">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-base font-bold text-primary">{f.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Organisations Choose Bobton360 */}
      <section className="py-20 lg:py-28 bg-surface">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Business Value"
              title="Why Organisations Choose Bobton360"
              subtitle="The intended benefits below describe the platform’s design goals as it approaches commercial launch."
            />
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_BOBTON.map((c, i) => (
              <Reveal key={c.title} delay={i * 80}>
                <div className="h-full rounded-2xl border border-border bg-card p-6 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand">
                    <c.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-primary">{c.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* The Bobton360 Advantage */}
      <section className="py-20 lg:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow="Our Edge" title="The Bobton360 Advantage" />
          </Reveal>
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {ADVANTAGES.map((a, i) => (
              <Reveal key={a.title} delay={i * 100}>
                <div className="h-full rounded-2xl border border-border bg-card p-7 shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-all">
                  <div className="grid grid-cols-[auto_1fr] items-start gap-5">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl gradient-brand text-brand-foreground shadow-soft">
                      <a.icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-lg font-bold text-primary">{a.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                        {a.text}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Industries CTA banner */}
      <section className="pb-20 lg:pb-28">
        <div className="container-page">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl gradient-brand p-8 sm:p-12 lg:p-16 shadow-elegant">
              <div
                className="absolute inset-0 opacity-30 mix-blend-overlay"
                style={{
                  backgroundImage:
                    "radial-gradient(600px 300px at 90% 10%, rgba(255,255,255,0.35), transparent 60%), radial-gradient(500px 250px at 10% 90%, rgba(255,255,255,0.2), transparent 60%)",
                }}
                aria-hidden
              />
              <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] items-center">
                <div className="min-w-0 text-brand-foreground">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-3 py-1 text-xs font-semibold">
                    <Sparkles className="h-3.5 w-3.5" /> Industry Coverage
                  </span>
                  <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
                    Supporting Regulated Industries
                  </h2>
                  <p className="mt-4 text-white/85 leading-relaxed max-w-2xl">
                    Bobton360 is being developed to address the AML compliance challenges faced
                    by organisations across multiple regulated industries. Explore how different
                    industries can benefit from our technology and compliance expertise.
                  </p>
                </div>
                <div className="shrink-0">
                  <button
                    onClick={() => scrollToId("industries")}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-background text-primary font-semibold shadow-elegant hover:-translate-y-0.5 transition-all"
                  >
                    Explore Industries <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
