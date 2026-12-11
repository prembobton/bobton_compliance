import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, IdCard, Search, ShieldCheck, Activity, Bell, FileSearch, FileWarning, ScrollText, Building2, Gem, BriefcaseBusiness, Scale, Calculator, SlidersHorizontal, ClipboardCheck, GitPullRequest } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import platformImage from "@/assets/bobton360-illustration.jpg";
import { bobtonCompanyReference, bobtonSoftwareSchema } from "@/lib/bobton-schema";

const title = "AML Compliance Software UAE | Bobton360";
const description = "Discover Bobton360, an AML compliance software platform designed for UAE businesses. Explore KYC, KYB, AML screening, risk assessment, transaction monitoring and compliance workflows.";
const softwareId = "https://bobtoncompliance.com/#software-bobton360";

export const Route = createFileRoute("/bobton360")({
  component: Bobton360Page,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://bobtoncompliance.com/bobton360" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "index, follow" },
    ],
    links: [{ rel: "canonical", href: "https://bobtoncompliance.com/bobton360" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": "https://bobtoncompliance.com/bobton360#webpage",
            url: "https://bobtoncompliance.com/bobton360",
            name: title,
            description,
            about: { "@id": softwareId },
            publisher: bobtonCompanyReference,
          },
          bobtonSoftwareSchema,
        ],
      }),
    }],
  }),
});

const capabilities = [
  { icon: IdCard, title: "Customer Onboarding and KYC/KYB", text: "Organise individual and business onboarding, identity records, ownership information and customer due diligence reviews in a consistent workflow." },
  { icon: Search, title: "Sanctions, PEP and Adverse Media Screening", text: "Support screening of customers and businesses against sanctions, politically exposed persons (PEP) and adverse media sources, with review and documentation of potential matches." },
  { icon: ShieldCheck, title: "AML Risk Assessment", text: "Apply configurable risk parameters to customer information and document assessments, decisions and subsequent reviews." },
  { icon: Activity, title: "Transaction Monitoring", text: "Review transactions against configured business rules to identify activity requiring further assessment by the compliance team." },
  { icon: Bell, title: "Alerts Management", text: "Organise alerts, assign reviews and record investigation outcomes so teams can track outstanding work and follow-up actions." },
  { icon: FileSearch, title: "Enhanced Due Diligence (EDD)", text: "Support deeper reviews of higher-risk relationships through additional information gathering, evidence records and documented approvals." },
  { icon: FileWarning, title: "STR/SAR Documentation and Case Management", text: "Streamline suspicious transaction or activity report (STR/SAR) preparation through structured investigations, evidence management and approval workflows, generating downloadable reporting files and supporting documentation designed for submission through the UAE goAML portal. Final reporting decisions and submissions remain with the customer’s authorised compliance personnel." },
  { icon: ScrollText, title: "Audit Trail and Compliance Reporting", text: "Maintain records of relevant actions and reviews, and organise reporting documentation for internal oversight and audit preparation." },
];

const industries = [
  { icon: Building2, title: "Real Estate", text: "Organise due diligence on buyers, sellers and beneficial owners, with risk reviews and supporting transaction records." },
  { icon: Gem, title: "Gold & Jewellery", text: "Support customer verification, risk assessments and reviews of transactions that warrant additional scrutiny." },
  { icon: BriefcaseBusiness, title: "Corporate Service Providers", text: "Manage business verification, ownership structures and ongoing reviews across company-service relationships." },
  { icon: Scale, title: "Law Firms", text: "Support client and beneficial-owner due diligence, matter-related risk reviews and documented compliance decisions." },
  { icon: Calculator, title: "Audit Firms", text: "Bring client onboarding, screening evidence and compliance review records into organised workflows." },
];

const controls = [
  { icon: SlidersHorizontal, title: "Configurability", text: "Intended configurable business rules, risk parameters and operational workflows allow processes to reflect the organisation’s risk profile. Mandatory regulatory and security safeguards are not optional settings." },
  { icon: ClipboardCheck, title: "Audit Trail", text: "Intended comprehensive records of relevant user actions, approvals and changes support traceability, internal oversight and review of compliance activity." },
  { icon: GitPullRequest, title: "Maker-Checker Controls", text: "Intended segregation of duties and independent review of sensitive compliance decisions support accountable approval processes." },
];

const faqs = [
  { question: "What is AML compliance software?", answer: "Anti-money laundering (AML) compliance software helps organisations manage activities such as customer due diligence, screening, risk assessment, monitoring and record keeping. It supports compliance teams but does not replace professional judgement or guarantee regulatory compliance." },
  { question: "Who can use Bobton360?", answer: "Bobton360 is being developed for regulated businesses, initially focusing on UAE designated non-financial businesses and professions (DNFBPs), including real estate businesses, gold and jewellery dealers, corporate service providers, law firms and audit firms. Suitability depends on each organisation’s activities and requirements." },
  { question: "Does Bobton360 support KYC and KYB?", answer: "Know Your Customer (KYC) and Know Your Business (KYB) are intended core capabilities, including customer information, business ownership records and due diligence workflows. The platform is under development and these capabilities are not presented as generally available today." },
  { question: "Can Bobton360 support AML screening and transaction monitoring?", answer: "AML screening and configurable transaction monitoring are intended platform capabilities. Bobton360 is launching soon; businesses can enquire about the planned scope and demonstration availability rather than assume these capabilities are already live." },
  { question: "How does Bobton360 support UAE DNFBPs?", answer: "Bobton360 is intended to help UAE DNFBPs organise customer due diligence, screening reviews, risk assessments, investigations and compliance records. Each business remains responsible for meeting its applicable obligations and seeking appropriate professional guidance." },
  { question: "How can businesses request a demonstration?", answer: "Use Book a Demo to reach our existing enquiry form and select Request a Product Demo. Our team can discuss your business requirements, the product’s development status and demonstration availability." },
];

function SectionTitle({ eyebrow, title: heading, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return <div className="max-w-3xl">
    <p className="text-sm font-semibold text-brand">{eyebrow}</p>
    <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-primary tracking-normal leading-tight">{heading}</h2>
    {children && <p className="mt-5 text-base sm:text-lg leading-relaxed text-muted-foreground">{children}</p>}
  </div>;
}

function DemoLink({ label = "Book a Demo" }: { label?: string }) {
  return <Button asChild size="lg" className="h-12 px-6 sm:px-8"><Link to="/" hash="contact">{label}<ArrowRight aria-hidden="true" /></Link></Button>;
}

function Bobton360Page() {
  return <>
    <SiteNav />
    <main>
      <section className="relative isolate overflow-hidden pt-28 pb-10 sm:pt-44 sm:pb-20">
        <img src={platformImage} alt="Illustration of an AML compliance workstation with customer records and monitoring dashboards" width={1200} height={1000} className="absolute inset-0 -z-20 h-full w-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 -z-10 bg-background/90" />
        <div className="container-page">
          <Link to="/" className="inline-block py-1 text-sm font-medium text-brand underline underline-offset-4">Bobton Compliance Solutions</Link>
          <div className="mt-5 sm:mt-7"><span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft px-4 py-2 text-sm font-semibold text-brand"><span className="h-2 w-2 rounded-full bg-brand" />Launching Soon</span></div>
          <h1 className="mt-6 max-w-4xl text-3xl sm:text-5xl font-extrabold leading-tight tracking-normal text-primary">Bobton360 — AML Compliance Software for UAE Businesses</h1>
          <p className="mt-6 max-w-3xl text-base sm:text-lg text-foreground leading-relaxed">Bobton360 is an integrated AML compliance platform designed to help businesses manage customer due diligence, AML screening, risk assessments, transaction monitoring, alerts and compliance workflows through a unified system.</p>
          <div className="mt-8 flex flex-wrap gap-3"><DemoLink /><Button asChild variant="outline" size="lg" className="h-12 px-6 sm:px-8"><Link to="/" hash="contact">Contact Us<ArrowRight aria-hidden="true" /></Link></Button></div>
          <p className="mt-5 text-sm text-muted-foreground">Under development by Bobton Compliance Solutions. Initial focus: UAE DNFBP businesses.</p>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-surface">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionTitle eyebrow="A unified approach" title="Why Bobton360?">Manual customer verification, complex KYC and KYB requirements, and fragmented records can make AML operations difficult to manage. Teams need a clear view of screening results, risk decisions, investigations and outstanding reviews.</SectionTitle>
          <div className="space-y-5 text-muted-foreground leading-relaxed lg:pt-8">
            <p>Bobton360 is being designed to bring these activities together in an AML compliance platform for UAE businesses, from onboarding and screening to transaction monitoring and alert investigations.</p>
            <p>Structured compliance case management and organised documentation are intended to help teams track responsibilities, preserve evidence and prepare for audits without relying on disconnected manual processes.</p>
            <p className="font-medium text-primary">Bobton360 empowers businesses to make informed, risk-based compliance decisions through structured workflows, actionable insights and comprehensive audit trails. Final compliance decisions and regulatory responsibilities remain with the customer and its authorised compliance personnel.</p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-page">
          <SectionTitle eyebrow="Planned functionality" title="Core Platform Capabilities">The capabilities below describe the intended scope of Bobton360 and remain under development. They are not a statement of generally available functionality.</SectionTitle>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map(item => <article key={item.title} className="rounded-lg border border-border bg-card p-6 shadow-soft">
              <item.icon className="h-6 w-6 text-brand" aria-hidden="true" />
              <p className="mt-4 text-xs font-semibold text-muted-foreground">Under development</p>
              <h3 className="mt-2 text-lg font-bold leading-snug tracking-normal text-primary">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-surface">
        <div className="container-page">
          <SectionTitle eyebrow="Initial UAE focus" title="Industries We Serve">Bobton360 is being developed as DNFBP compliance software for businesses with different customer, ownership and transaction risks. These are our initial target industries.</SectionTitle>
          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map(item => <article key={item.title} className="border-t border-border pt-6">
              <item.icon className="h-6 w-6 text-brand" aria-hidden="true" /><h3 className="mt-4 text-xl font-bold text-primary tracking-normal">{item.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{item.text}</p>
              {item.title === "Real Estate" && <Link to="/industries/real-estate" className="mt-4 inline-flex items-center gap-2 font-semibold text-brand underline underline-offset-4">AML software for UAE real estate<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>}
            </article>)}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-page">
          <SectionTitle eyebrow="An illustrative journey" title="How Bobton360 Works">A connected view of customer due diligence, monitoring and review helps teams organise their compliance work.</SectionTitle>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {["Customer Onboarding", "KYC/KYB", "AML Screening", "Risk Assessment", "Transaction Monitoring", "Alerts / EDD", "Compliance Review and Reporting"].map((step, i) => <li key={step} className="flex min-h-24 items-start gap-4 border-t border-border pt-5">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-soft text-brand text-sm font-bold">{i + 1}</span>
              <span className="flex min-w-0 flex-1 items-start gap-3 pt-1 font-semibold text-primary">{step}{i < 6 && <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />}</span>
            </li>)}
          </ol>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">This workflow is illustrative, not a mandatory sequence for every customer. Steps may occur conditionally, repeat or run in parallel depending on risk, business activity and review requirements.</p>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-surface">
        <div className="container-page">
          <SectionTitle eyebrow="Foundational design principles" title="Platform Governance and Controls">These intended capabilities are being developed to support structured oversight and accountable compliance decisions.</SectionTitle>
          <div className="mt-10 grid gap-6 md:grid-cols-3">{controls.map(item => <article key={item.title} className="rounded-lg border border-border bg-card p-7">
            <item.icon className="h-7 w-7 text-brand" aria-hidden="true" /><h3 className="mt-5 text-xl font-bold text-primary tracking-normal">{item.title}</h3><p className="mt-3 leading-relaxed text-muted-foreground">{item.text}</p>
          </article>)}</div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <SectionTitle eyebrow="Your questions" title="Frequently Asked Questions" />
          <div className="divide-y divide-border border-y border-border">{faqs.map(item => <details key={item.question} className="group py-5">
            <summary className="cursor-pointer text-lg font-semibold text-primary"><h3 className="inline text-lg font-semibold tracking-normal">{item.question}</h3></summary>
            <p className="mt-4 text-muted-foreground leading-relaxed">{item.answer}</p>
          </details>)}</div>
        </div>
      </section>

      <section className="bg-brand-soft py-16 sm:py-20">
        <div className="container-page text-center">
          <p className="text-sm font-semibold text-brand">Demo and enquiry</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-primary tracking-normal">Explore Bobton360 for Your Business</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">Discuss your AML workflows with our team and enquire about demonstration availability as Bobton360 approaches launch.</p>
          <div className="mt-8"><DemoLink label="Request a Demo" /></div>
        </div>
      </section>
    </main>
    <SiteFooter />
  </>;
}