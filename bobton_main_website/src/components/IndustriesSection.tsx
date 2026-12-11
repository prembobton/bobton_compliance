import { Reveal } from "@/components/Reveal";
import { Link } from "@tanstack/react-router";

import {
  Building2,
  Gem,
  Briefcase,
  Calculator,
  Landmark,
  Scale,
  ShieldCheck,
  Diamond,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import imgRealEstate from "@/assets/industry-real-estate.jpg";
import imgGold from "@/assets/industry-gold.jpg";
import imgCorporate from "@/assets/industry-corporate.jpg";
import imgAudit from "@/assets/industry-audit.jpg";
import imgFintech from "@/assets/industry-fintech.jpg";
import imgLaw from "@/assets/industry-law.jpg";
import imgInsurance from "@/assets/industry-insurance.jpg";
import imgLuxury from "@/assets/industry-luxury.jpg";

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
}

const INDUSTRIES = [
  {
    icon: Building2,
    image: imgRealEstate,
    name: "Real Estate",
    description:
      "Support customer due diligence, beneficial ownership verification, sanctions screening and ongoing compliance monitoring for real estate businesses.",
    benefits: [
      "Faster customer onboarding",
      "Improved regulatory compliance",
      "Better risk management",
      "Optimised compliance costs",
    ],
  },
  {
    icon: Gem,
    image: imgGold,
    name: "Gold & Jewellery",
    description:
      "Support customer identification, high-value transaction monitoring and compliance documentation for precious metals and jewellery businesses.",
    benefits: [
      "Structured compliance",
      "Reduced manual effort",
      "Better monitoring",
      "Strong audit readiness",
    ],
  },
  {
    icon: Briefcase,
    image: imgCorporate,
    name: "Corporate Service Providers",
    description:
      "Support company onboarding, Ultimate Beneficial Owner (UBO) verification and ongoing customer due diligence.",
    benefits: [
      "Simplified onboarding",
      "Improved documentation",
      "Better customer risk management",
      "Compliance efficiency",
    ],
  },
  {
    icon: Calculator,
    image: imgAudit,
    name: "Audit & Accounting Firms",
    description:
      "Assist firms in managing customer due diligence, AML documentation and compliance workflows.",
    benefits: [
      "Centralised records",
      "Improved workflow",
      "Better audit preparation",
      "Operational efficiency",
    ],
  },
  {
    icon: Landmark,
    image: imgFintech,
    name: "Fintech, Payment Institutions & Exchange Houses",
    description:
      "Support customer onboarding, sanctions screening, transaction monitoring and compliance investigations.",
    benefits: [
      "Stronger AML controls",
      "Improved monitoring",
      "Faster compliance reviews",
      "Better operational oversight",
    ],
  },
  {
    icon: Scale,
    image: imgLaw,
    name: "Law Firms",
    description:
      "Support customer due diligence, beneficial ownership verification and AML compliance documentation.",
    benefits: [
      "Organised compliance",
      "Efficient onboarding",
      "Risk-based approach",
      "Audit-ready records",
    ],
  },
  {
    icon: ShieldCheck,
    image: imgInsurance,
    name: "Insurance",
    description:
      "Support customer risk assessments, customer due diligence and ongoing compliance management.",
    benefits: [
      "Better customer profiling",
      "Improved compliance",
      "Strong documentation",
      "Operational efficiency",
    ],
  },
  {
    icon: Diamond,
    image: imgLuxury,
    name: "High-Value Goods Dealers",
    description:
      "Support customer identification, transaction monitoring and AML compliance for businesses dealing in high-value goods.",
    benefits: [
      "Stronger compliance",
      "Better transaction oversight",
      "Reduced manual effort",
      "Audit readiness",
    ],
  },
];

export function IndustriesSection() {
  return (
    <>
      <section id="industries" className="py-20 lg:py-28 scroll-mt-24">
        <div className="container-page">
          <Reveal>
            <div className="text-center mx-auto max-w-3xl">
              <span className="inline-block text-xs font-semibold tracking-[0.18em] uppercase text-brand">
                Industries We Support
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary leading-tight">
                Supporting AML Compliance Across Regulated Industries
              </h2>
              <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
                Bobton360 is being developed for small and medium-sized businesses operating in
                regulated industries. The platform is designed to support practical Anti-Money Laundering (AML)
                compliance solutions tailored to the operational and regulatory needs of regulated
                SMEs.
              </p>
              <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
                Planned industry workflows are designed to reflect specific compliance
                obligations, backed by professional expertise and scalable technology.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((ind, i) => (
              <Reveal key={ind.name} delay={(i % 4) * 80}>
                <article className="group h-full flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-all">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={ind.image}
                      alt={`${ind.name} — AML compliance imagery`}
                      width={1024}
                      height={768}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/10 to-transparent" />
                    <div className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-xl bg-background/90 backdrop-blur text-brand shadow-soft">
                      <ind.icon className="h-5 w-5" />
                    </div>
                    <h3 className="absolute bottom-3 left-4 right-4 text-lg font-bold text-white leading-snug drop-shadow">
                      {ind.name}
                    </h3>
                  </div>
                  <div className="flex flex-col p-6">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {ind.description}
                    </p>
                    <ul className="mt-5 space-y-2 pt-5 border-t border-border">
                      {ind.benefits.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-sm text-foreground">
                          <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    {ind.name === "Real Estate" && <Link to="/industries/real-estate" className="mt-3 inline-flex items-center gap-2 py-2 text-sm font-semibold text-brand underline underline-offset-4">Explore Real Estate AML<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>}
                    {ind.name === "Gold & Jewellery" && <Link to="/industries/gold-jewellery" className="mt-3 inline-flex items-center gap-2 py-2 text-sm font-semibold text-brand underline underline-offset-4">Explore Gold & Jewellery AML<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>}
                    {ind.name === "Corporate Service Providers" && <Link to="/industries/corporate-service-providers" className="mt-3 inline-flex items-center gap-2 py-2 text-sm font-semibold text-brand underline underline-offset-4">Explore Corporate Services AML<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>}
                    {ind.name === "Law Firms" && <Link to="/industries/law-firms" className="mt-3 inline-flex items-center gap-2 py-2 text-sm font-semibold text-brand underline underline-offset-4">Explore Law Firm AML<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>}
                    {ind.name === "Audit & Accounting Firms" && <Link to="/industries/audit-firms" className="mt-3 inline-flex items-center gap-2 py-2 text-sm font-semibold text-brand underline underline-offset-4">Explore Audit & Accounting AML<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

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
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
                    Ready to Simplify Your AML Compliance?
                  </h2>
                  <p className="mt-4 text-white/85 leading-relaxed max-w-2xl">
                    Whether you are planning to strengthen your AML compliance programme, explore
                    Regulatory Technology (RegTech) solutions or learn more about Bobton360, we
                    would be pleased to hear from you.
                  </p>
                </div>
                <div className="shrink-0">
                  <button
                    onClick={() => scrollToId("contact")}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-background text-primary font-semibold shadow-elegant hover:-translate-y-0.5 transition-all"
                  >
                    Contact Us <ArrowRight className="h-4 w-4" />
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
