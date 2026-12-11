import { Link } from "@tanstack/react-router";
import { Activity, ArrowDown, ArrowRight, Bell, CheckCircle2, ClipboardCheck, FileSearch, FileWarning, GitPullRequest, IdCard, Search, ShieldCheck, SlidersHorizontal, ScrollText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import type { industryPages } from "@/lib/industry-pages";

type IndustryPage = (typeof industryPages)[number];
const capabilityTitles = ["KYC/KYB", "Sanctions, PEP & Adverse Media Screening", "Risk Assessment", "Transaction Monitoring", "Alerts Management", "Enhanced Due Diligence", "STR/SAR Case Management & Documentation", "Audit Trail & Compliance Reporting"];
const capabilityIcons = [IdCard, Search, ShieldCheck, Activity, Bell, FileSearch, FileWarning, ScrollText];
const closingHeadings: Record<string, string> = {
  "corporate-service-providers": "Strengthen AML Compliance Across Your Corporate Services Business",
  "law-firms": "Support AML Compliance Across Your Law Firm",
  "audit-firms": "Support AML Compliance Across Your Audit or Accounting Firm",
};
const controls = [
  { icon: SlidersHorizontal, title: "Industry risk policies", text: "Planned configurable policies reflect actual activities and risk exposure; mandatory safeguards are not made optional." },
  { icon: GitPullRequest, title: "Maker-checker approvals", text: "Intended independent preparation, review and approval controls support evidence-based decisions and clear accountability." },
  { icon: ScrollText, title: "Evidence and audit trails", text: "Planned comprehensive audit trails preserve supporting evidence, review records and approvals under applicable retention policies." },
  { icon: ClipboardCheck, title: "Case handling options", text: "Customer-managed workflows and optional Bobton-supported Alerts, EDD and STR/SAR case handling are planned within an agreed scope. Bobton may offer support and recommendations; final decisions remain with the customer and authorised compliance personnel." },
];

function SectionTitle({ eyebrow, heading, children }: { eyebrow: string; heading: string; children?: React.ReactNode }) {
  return <div className="max-w-3xl"><p className="text-sm font-semibold text-brand">{eyebrow}</p><h2 className="mt-3 text-3xl sm:text-4xl font-bold text-primary tracking-normal leading-tight">{heading}</h2>{children && <p className="mt-5 text-base sm:text-lg leading-relaxed text-muted-foreground">{children}</p>}</div>;
}

function EnquiryActions({ final = false }: { final?: boolean }) {
  return <div className="mt-8 flex flex-wrap gap-3">
    <Button asChild size="lg" className="h-12 px-6 sm:px-8"><Link to="/" hash="contact">Book a Demo<ArrowRight aria-hidden="true" /></Link></Button>
    <Button asChild variant="outline" size="lg" className="h-12 px-6 sm:px-8"><Link to="/" hash="contact">{final ? "Contact Us" : "Request Early Access"}<ArrowRight aria-hidden="true" /></Link></Button>
  </div>;
}

export function IndustryLandingPage({ page, image }: { page: IndustryPage; image: string }) {
  const challenges = page.challenges;
  const capabilities = page.captexts.map((text, i) => ({ icon: capabilityIcons[i], title: capabilityTitles[i], text }));
  const steps = page.steps;
  const scenarios = page.scenarios;
  const faqs = page.faq.map(([question, answer]) => ({ question, answer }));
  const pageControls = controls.map(control => page.slug === "law-firms" && control.title === "Case handling options"
    ? { ...control, text: "Customer-managed workflows and optional Bobton-supported compliance case handling are planned, subject to the agreed service scope, applicable law, professional confidentiality, legal privilege and authorised access. Final decisions remain with the law firm and its authorised personnel." }
    : control);
  return <>
    <SiteNav />
    <main>
      <section className="relative isolate overflow-hidden pt-28 pb-10 sm:pt-44 sm:pb-16">
        <img src={image} alt={page.alt} width={1024} height={768} className="absolute inset-0 -z-20 h-full w-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 -z-10 bg-background/90" />
        <div className="container-page">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-brand"><Link to="/" className="inline-block py-1 underline underline-offset-4">Bobton Compliance Solutions</Link><ArrowRight className="size-4" aria-hidden="true" /><span className="text-muted-foreground">{page.name}</span></nav>
          <div className="mt-6"><span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft px-4 py-2 text-sm font-semibold text-brand"><span className="size-2 rounded-full bg-brand" />Launching Soon</span></div>
          <h1 className="mt-6 max-w-4xl text-3xl sm:text-5xl font-extrabold leading-tight tracking-normal text-primary">AML Compliance Software for {page.audience} in the UAE</h1>
          <p className="mt-6 text-xl sm:text-2xl font-bold tracking-normal text-primary">Support {page.name} AML Compliance with Bobton360</p>
          <p className="mt-5 max-w-3xl text-base sm:text-lg text-foreground leading-relaxed">{page.intro}</p>
          <EnquiryActions />
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-surface"><div className="container-page">
        <SectionTitle eyebrow={`${page.name} AML compliance UAE`} heading={`${page.name} AML Challenges`}>A risk-based approach connects the business’s actual services, customer relationships and available evidence to appropriate review.</SectionTitle>
        <ul className="mt-10 grid gap-x-12 gap-y-5 sm:grid-cols-2">{challenges.map(item => <li key={item} className="flex items-start gap-3 border-t border-border pt-5"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" /><span className="text-foreground leading-relaxed">{item}</span></li>)}</ul>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">{page.qualification}</p>
      </div></section>

      <section className="py-16 sm:py-20"><div className="container-page">
        <SectionTitle eyebrow="Planned functionality" heading={`Bobton360 Capabilities for ${page.name}`}>These intended capabilities are being developed for relevant industry workflows. The screening engine and modules are not presented as commercially operational today.</SectionTitle>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{capabilities.map(item => <article key={item.title} className="rounded-lg border border-border bg-card p-6 shadow-soft"><item.icon className="size-6 text-brand" aria-hidden="true" /><p className="mt-4 text-xs font-semibold text-muted-foreground">Under development</p><h3 className="mt-2 text-lg font-bold leading-snug tracking-normal text-primary">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p></article>)}</div>
        <Link to="/bobton360" className="mt-8 inline-flex items-center gap-2 font-semibold text-brand underline underline-offset-4">Explore the Bobton360 platform<ArrowRight className="size-4" aria-hidden="true" /></Link>
      </div></section>

      <section className="py-16 sm:py-20 bg-surface"><div className="container-page">
        <SectionTitle eyebrow="An illustrative journey" heading={`${page.name} Compliance Workflow`}>An illustrative journey through relevant onboarding, due diligence and review activities, adapted to the scope of the business’s services.</SectionTitle>
        <ol aria-label="Illustrative compliance workflow" className="mt-10 grid gap-4 lg:grid-cols-7">{steps.map((step, i) => <li key={step} className="min-w-0 border-t border-border pt-5"><div className="flex items-center justify-between"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-soft text-brand text-sm font-bold">{i + 1}</span>{i < steps.length - 1 && <><ArrowRight className="hidden size-4 text-brand lg:block" aria-hidden="true" /><ArrowDown className="size-4 text-brand lg:hidden" aria-hidden="true" /></>}</div><p className="mt-3 text-sm font-semibold leading-relaxed tracking-normal text-primary">{step}</p></li>)}</ol>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">This workflow is illustrative, not an identical sequence required for every customer or transaction. Real operational workflows may involve parallel activities, repeat checks, exceptions and approvals.</p>
      </div></section>

      <section className="py-16 sm:py-20"><div className="container-page grid gap-10 lg:grid-cols-2">
        <div><SectionTitle eyebrow="Situations for further review" heading={`${page.name} Risk Scenarios`}>These examples illustrate circumstances that may warrant further assessment, rather than conclusions that wrongdoing has occurred.</SectionTitle><p className="mt-6 text-muted-foreground leading-relaxed">System-generated findings are reviewed by authorised compliance personnel. A potential screening match must not automatically be treated as a confirmed match.</p></div>
        <ul className="space-y-5">{scenarios.map(item => <li key={item} className="flex items-start gap-3 border-t border-border pt-5"><FileSearch className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" /><span className="leading-relaxed text-foreground">{item}</span></li>)}</ul>
      </div></section>

      <section className="py-16 sm:py-20 bg-surface"><div className="container-page">
        <SectionTitle eyebrow="Accountable oversight" heading="Governance and Responsibility">Bobton360’s intended controls are being developed to support structured compliance case management and clear accountability.</SectionTitle>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{pageControls.map(item => <article key={item.title} className="rounded-lg border border-border bg-card p-6"><item.icon className="size-6 text-brand" aria-hidden="true" /><h3 className="mt-5 text-lg font-bold tracking-normal text-primary">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p></article>)}</div>
        <p className="mt-8 max-w-3xl font-medium leading-relaxed text-primary">Bobton360 empowers businesses to make informed, risk-based compliance decisions through structured workflows, actionable insights and comprehensive audit trails. Final compliance decisions and regulatory responsibilities remain with the customer and its authorised compliance personnel.</p>
      </div></section>

      <section className="py-16 sm:py-20"><div className="container-page grid gap-10 lg:grid-cols-[1fr_1.5fr]">
        <div><SectionTitle eyebrow="Your questions" heading="Frequently Asked Questions" /></div>
        <div className="divide-y divide-border border-y border-border">{faqs.map(item => <details key={item.question} className="py-5"><summary className="cursor-pointer text-lg font-semibold text-primary"><h3 className="inline text-lg font-semibold tracking-normal">{item.question}</h3></summary><p className="mt-4 text-muted-foreground leading-relaxed">{item.answer}</p></details>)}</div>
      </div></section>

      <section className="bg-brand-soft py-16 sm:py-20"><div className="container-page">
        <SectionTitle eyebrow="Demo and enquiry" heading={closingHeadings[page.slug] ?? `Prepare Your ${page.name} Business for Smarter AML Compliance`}>Explore Bobton360’s planned industry workflows and discuss your business’s requirements with our team.</SectionTitle><EnquiryActions final />
      </div></section>
    </main>
    <SiteFooter />
  </>;
}