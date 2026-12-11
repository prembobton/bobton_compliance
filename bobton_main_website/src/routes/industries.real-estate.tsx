import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity, ArrowDown, ArrowRight, Bell, Building2, CheckCircle2, ClipboardCheck, FileSearch, FileWarning, GitPullRequest, IdCard, Search, ShieldCheck, SlidersHorizontal, ScrollText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import realEstateImage from "@/assets/industry-real-estate.jpg";
import { bobtonCompanyReference } from "@/lib/bobton-schema";

const title = "AML Software for Real Estate UAE | Bobton360";
const description = "Explore Bobton360 AML software for UAE real estate businesses. Designed to support KYC, KYB, sanctions screening, risk assessment, transaction monitoring and compliance case management.";
const url = "https://bobtoncompliance.com/industries/real-estate";

export const Route = createFileRoute("/industries/real-estate")({
  component: RealEstatePage,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "index, follow" },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "WebPage", "@id": `${url}#webpage`, url, name: title, description,
            about: { "@id": "https://bobtoncompliance.com/#software-bobton360" }, publisher: bobtonCompanyReference },
          { "@type": "BreadcrumbList", itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://bobtoncompliance.com/" },
            { "@type": "ListItem", position: 2, name: "Real Estate AML Software", item: url },
          ] },
        ],
      }),
    }],
  }),
});

const challenges = [
  "Identifying individual buyers and sellers",
  "Verifying corporate customers and beneficial owners",
  "Reviewing politically exposed persons and sanctions concerns",
  "Assessing complex ownership structures",
  "Understanding source of funds where required",
  "Identifying unusual property transaction patterns",
  "Managing compliance alerts and investigations",
  "Maintaining records and evidence for compliance reviews",
];

const capabilities = [
  { icon: IdCard, title: "KYC/KYB", text: "Collect and manage information about individuals, companies and beneficial owners, with organised buyer and seller due diligence records." },
  { icon: Search, title: "AML Screening", text: "Support sanctions, PEP, adverse media and watchlist screening workflows, with verification and documentation of potential matches." },
  { icon: ShieldCheck, title: "Risk Assessment", text: "Apply configurable, explainable customer risk assessment models with appropriate approval controls." },
  { icon: Activity, title: "Transaction Monitoring", text: "Support real estate transaction monitoring based on available transaction data and configured risk scenarios." },
  { icon: Bell, title: "Alerts Management", text: "The planned module reviews and manages potential AML screening matches requiring verification and alerts generated from configured transaction-monitoring scenarios, assigning follow-up actions and recording outcomes." },
  { icon: FileSearch, title: "Enhanced Due Diligence", text: "Manage additional investigations, documents and approval processes when a relationship or transaction requires further review." },
  { icon: FileWarning, title: "STR/SAR Case Management", text: "Structure investigations, evidence and approvals, and prepare downloadable reporting files designed for submission through the UAE goAML portal. Submission remains with authorised compliance personnel." },
  { icon: ScrollText, title: "Audit Readiness", text: "Maintain traceable compliance activities, evidence and approval histories for internal oversight and compliance reviews." },
];

const steps = ["Customer Onboarding", "KYC/KYB", "AML Screening", "Risk Assessment", "Transaction Monitoring", "Alerts / EDD", "Compliance Review and Reporting"];
const scenarios = [
  "A corporate purchaser has a complex beneficial ownership structure.",
  "A potential sanctions or PEP match requires verification.",
  "Transaction activity appears inconsistent with the documented customer profile.",
  "Source-of-funds information is insufficient or inconsistent.",
  "A customer or transaction exhibits other risk indicators requiring investigation.",
];
const controls = [
  { icon: SlidersHorizontal, title: "Industry-specific risk rules", text: "Planned configurable rules reflect the business’s activities and risk profile, without making mandatory regulatory or security safeguards optional." },
  { icon: GitPullRequest, title: "Maker-checker approvals", text: "Intended segregation of duties and independent approvals support accountable handling of sensitive compliance decisions." },
  { icon: ScrollText, title: "Evidence and retention", text: "Planned audit trails and document retention controls help preserve records of reviews, changes and approvals." },
  { icon: ClipboardCheck, title: "Case workflow options", text: "Intended customer-managed or Bobton-supported compliance case workflows help organise investigations and responsibilities within an agreed scope." },
];
const faqs = [
  { question: "What is AML compliance software for real estate businesses?", answer: "AML software helps organise customer due diligence, screening, risk assessments, transaction reviews, investigations and compliance records. It supports authorised teams’ work but does not replace professional judgement or guarantee compliance." },
  { question: "Which UAE real estate businesses may have DNFBP obligations?", answer: "UAE real estate agents and brokers fall within the DNFBP framework when they conclude operations for customers relating to the purchase and sale of real estate. Applicability depends on the business’s actual activities and relevant regulatory framework; not every real estate company or developer automatically has the same classification. Businesses should consult current UAE guidance and seek advice on their own obligations." },
  { question: "How can AML software support buyer and seller KYC?", answer: "KYC software for real estate companies can help organise identity information, supporting documents and customer reviews. KYB and beneficial ownership workflows support checks on corporate buyers and sellers. Bobton360’s intended capabilities remain under development." },
  { question: "How can AML screening support real estate compliance?", answer: "Screening workflows help identify potential sanctions, PEP, adverse media or watchlist concerns for further assessment. Authorised compliance personnel must verify findings; a potential match is not automatically a confirmed match, and PEP status alone does not establish wrongdoing. Bobton360’s screening capabilities are planned, not commercially operational today." },
  { question: "How does risk assessment support compliance teams?", answer: "Risk assessment helps teams document and explain customer risk using relevant customer, ownership, geographic and transaction information. Configurable models and approval controls are intended to support proportionate review, with decisions remaining subject to authorised oversight." },
  { question: "Can Bobton360 help prepare STR/SAR documentation?", answer: "Bobton360 is being developed to streamline STR/SAR reporting through structured investigations, evidence management and approval workflows. The platform will generate downloadable reporting files and supporting documentation designed for submission through the UAE goAML portal. Final reporting decisions and submissions remain with the customer’s authorised compliance personnel." },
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

function RealEstatePage() {
  return <>
    <SiteNav />
    <main>
      <section className="relative isolate overflow-hidden pt-28 pb-10 sm:pt-44 sm:pb-16">
        <img src={realEstateImage} alt="Illustration of a Dubai real estate setting for property business compliance" width={1024} height={768} className="absolute inset-0 -z-20 h-full w-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 -z-10 bg-background/90" />
        <div className="container-page">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-brand"><Link to="/" className="underline underline-offset-4">Bobton Compliance Solutions</Link><ArrowRight className="size-4" aria-hidden="true" /><span className="text-muted-foreground">Real Estate</span></nav>
          <div className="mt-6"><span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft px-4 py-2 text-sm font-semibold text-brand"><span className="size-2 rounded-full bg-brand" />Launching Soon</span></div>
          <h1 className="mt-6 max-w-4xl text-3xl sm:text-5xl font-extrabold leading-tight tracking-normal text-primary">AML Compliance Software for Real Estate Businesses in the UAE</h1>
          <p className="mt-6 text-xl sm:text-2xl font-bold tracking-normal text-primary">Simplify Real Estate AML Compliance with Bobton360</p>
          <p className="mt-5 max-w-3xl text-base sm:text-lg text-foreground leading-relaxed">Bobton360 is an AML compliance technology platform being developed to help UAE real estate businesses organise customer due diligence, beneficial ownership verification, screening, risk assessment, transaction monitoring and compliance investigations through a unified workflow.</p>
          <EnquiryActions />
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-surface"><div className="container-page">
        <SectionTitle eyebrow="Real estate AML compliance UAE" heading="Real Estate AML Challenges">Property transactions can involve different customer profiles, ownership arrangements and funding sources. Compliance teams need consistent records and a risk-based approach to review.</SectionTitle>
        <ul className="mt-10 grid gap-x-12 gap-y-5 sm:grid-cols-2">{challenges.map(item => <li key={item} className="flex items-start gap-3 border-t border-border pt-5"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" /><span className="text-foreground leading-relaxed">{item}</span></li>)}</ul>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">Applicable DNFBP requirements depend on the business’s activities and regulatory framework. Not every real estate company or developer automatically falls within the same regulatory classification.</p>
      </div></section>

      <section className="py-16 sm:py-20"><div className="container-page">
        <SectionTitle eyebrow="Planned functionality" heading="Bobton360 Capabilities for Real Estate">Designed as AML software for real estate brokers and other suitable UAE property businesses, these intended capabilities remain under development. The screening engine and modules are not presented as commercially operational today.</SectionTitle>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{capabilities.map(item => <article key={item.title} className="rounded-lg border border-border bg-card p-6 shadow-soft"><item.icon className="size-6 text-brand" aria-hidden="true" /><p className="mt-4 text-xs font-semibold text-muted-foreground">Under development</p><h3 className="mt-2 text-lg font-bold leading-snug tracking-normal text-primary">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p></article>)}</div>
        <Link to="/bobton360" className="mt-8 inline-flex items-center gap-2 font-semibold text-brand underline underline-offset-4">Explore the Bobton360 platform<ArrowRight className="size-4" aria-hidden="true" /></Link>
      </div></section>

      <section className="py-16 sm:py-20 bg-surface"><div className="container-page">
        <SectionTitle eyebrow="An illustrative journey" heading="Real Estate Compliance Workflow">A connected view of onboarding, monitoring and review helps teams organise UAE real estate AML compliance activities.</SectionTitle>
        <ol aria-label="Illustrative compliance workflow" className="mt-10 grid gap-4 lg:grid-cols-7">{steps.map((step, i) => <li key={step} className="min-w-0 border-t border-border pt-5"><div className="flex items-center justify-between"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-soft text-brand text-sm font-bold">{i + 1}</span>{i < steps.length - 1 && <><ArrowRight className="hidden size-4 text-brand lg:block" aria-hidden="true" /><ArrowDown className="size-4 text-brand lg:hidden" aria-hidden="true" /></>}</div><p className="mt-3 text-sm font-semibold leading-relaxed tracking-normal text-primary">{step}</p></li>)}</ol>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">This workflow is illustrative, not an identical sequence required for every customer or transaction. Real operational workflows may involve parallel activities, repeat checks, exceptions and approvals.</p>
      </div></section>

      <section className="py-16 sm:py-20"><div className="container-page grid gap-10 lg:grid-cols-2">
        <div><SectionTitle eyebrow="Situations for further review" heading="Real Estate Risk Scenarios">These examples illustrate circumstances that may warrant further assessment, rather than conclusions that wrongdoing has occurred.</SectionTitle><p className="mt-6 text-muted-foreground leading-relaxed">System-generated findings are reviewed by authorised compliance personnel. A potential screening match must not automatically be treated as a confirmed match.</p></div>
        <ul className="space-y-5">{scenarios.map(item => <li key={item} className="flex items-start gap-3 border-t border-border pt-5"><FileSearch className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" /><span className="leading-relaxed text-foreground">{item}</span></li>)}</ul>
      </div></section>

      <section className="py-16 sm:py-20 bg-surface"><div className="container-page">
        <SectionTitle eyebrow="Accountable oversight" heading="Governance and Responsibility">Bobton360’s intended controls are being developed to support structured compliance case management and clear accountability.</SectionTitle>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{controls.map(item => <article key={item.title} className="rounded-lg border border-border bg-card p-6"><item.icon className="size-6 text-brand" aria-hidden="true" /><h3 className="mt-5 text-lg font-bold tracking-normal text-primary">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p></article>)}</div>
        <p className="mt-8 max-w-3xl font-medium leading-relaxed text-primary">Bobton360 empowers businesses to make informed, risk-based compliance decisions through structured workflows, actionable insights and comprehensive audit trails. Final compliance decisions and regulatory responsibilities remain with the customer and its authorised compliance personnel.</p>
      </div></section>

      <section className="py-16 sm:py-20"><div className="container-page grid gap-10 lg:grid-cols-[1fr_1.5fr]">
        <div><SectionTitle eyebrow="Your questions" heading="Frequently Asked Questions" /></div>
        <div className="divide-y divide-border border-y border-border">{faqs.map(item => <details key={item.question} className="py-5"><summary className="cursor-pointer text-lg font-semibold text-primary"><h3 className="inline text-lg font-semibold tracking-normal">{item.question}</h3></summary><p className="mt-4 text-muted-foreground leading-relaxed">{item.answer}</p></details>)}</div>
      </div></section>

      <section className="bg-brand-soft py-16 sm:py-20"><div className="container-page">
        <SectionTitle eyebrow="Demo and enquiry" heading="Prepare Your Real Estate Business for Smarter AML Compliance">Discover how Bobton360 is being developed to support UAE real estate compliance workflows.</SectionTitle><EnquiryActions final />
      </div></section>
    </main>
    <SiteFooter />
  </>;
}