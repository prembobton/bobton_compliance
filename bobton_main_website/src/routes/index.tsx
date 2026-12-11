import { Reveal } from "@/components/Reveal";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ShieldCheck,
  Workflow,
  TrendingDown,
  ScrollText,
  Sparkles,
  Award,
  Coins,
  Lightbulb,
  HeartHandshake,
  Cpu,
  Users,
  MapPin,
  Lock,
  Gem,
  TrendingUp,
  CheckCircle2,
  Linkedin,
  UserRound,

} from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import aboutIllustration from "@/assets/about-illustration.jpg";
import ourStoryImage from "@/assets/our-story-compliance.jpg";
import { Bobton360Section } from "@/components/Bobton360Section";
import { IndustriesSection } from "@/components/IndustriesSection";
import { ContactSection } from "@/components/ContactSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { HeroDashboard } from "@/components/HeroDashboard";
import { Button } from "@/components/ui/button";
import { bobtonSoftwareSchema } from "@/lib/bobton-schema";
import logoApproved from "@/assets/bobton-logo-approved-v2.webp.asset.json";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      {
        title:
          "Bobton Compliance Solutions | AML Compliance & RegTech Solutions",
      },
      {
        name: "description",
        content:
          "Bobton Compliance Solutions provides intelligent AML compliance technology through Bobton360, helping UAE businesses simplify KYC, KYB, AML screening, risk management and regulatory compliance.",
      },
      {
        property: "og:title",
        content:
          "Bobton Compliance Solutions | AML Compliance & RegTech Solutions",
      },
      {
        property: "og:description",
        content:
          "Bobton Compliance Solutions provides intelligent AML compliance technology through Bobton360, helping UAE businesses simplify KYC, KYB, AML screening, risk management and regulatory compliance.",
      },
      { name: "robots", content: "index, follow" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://bobtoncompliance.com/" },
      {
        property: "og:image",
        content: "https://bobtoncompliance.com/og-bobton-logo.png",
      },
      {
        name: "twitter:title",
        content:
          "Bobton Compliance Solutions | AML Compliance & RegTech Solutions",
      },
      {
        name: "twitter:description",
        content:
          "Bobton Compliance Solutions provides intelligent AML compliance technology through Bobton360, helping UAE businesses simplify KYC, KYB, AML screening, risk management and regulatory compliance.",
      },
      {
        name: "twitter:image",
        content: "https://bobtoncompliance.com/og-bobton-logo.png",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://bobtoncompliance.com/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": "https://bobtoncompliance.com/#organization",
              name: "Bobton Compliance Solutions",
              url: "https://bobtoncompliance.com/",
              sameAs: ["https://www.linkedin.com/company/bobton-compliance-solutions/"],
              logo: { "@id": "https://bobtoncompliance.com/#logo" },
              image: { "@id": "https://bobtoncompliance.com/#logo" },
              description:
                "Bobton Compliance Solutions provides AML compliance technology and compliance services for regulated businesses. Bobton360 is under development and designed to support KYC, KYB, UBO verification, AML screening, transaction monitoring, enhanced due diligence, STR support, compliance reviews and audit readiness.",
              areaServed: {
                "@type": "Country",
                "@id": "https://bobtoncompliance.com/#country-uae",
                name: "United Arab Emirates",
              },
              brand: { "@id": "https://bobtoncompliance.com/#brand-bobton360" },

            },
            {
              "@type": "Brand",
              "@id": "https://bobtoncompliance.com/#brand-bobton360",
              name: "Bobton360",
              logo: { "@id": "https://bobtoncompliance.com/#logo" },

            },
            bobtonSoftwareSchema,
            {
              "@type": "ImageObject",
              "@id": "https://bobtoncompliance.com/#logo",
              url: `https://bobtoncompliance.com${logoApproved.url}`,
              contentUrl:
                `https://bobtoncompliance.com${logoApproved.url}`,
              width: 1920,
              height: 639,
            },
          ],
        }),
      },
    ],
  }),
});



function useParallax() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      if (motion.matches) { setY(0); return; }
      raf = requestAnimationFrame(() => setY(window.scrollY));
    };
    motion.addEventListener("change", onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      motion.removeEventListener("change", onScroll);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return y;
}

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
}



function Hero() {
  const scrollY = useParallax();
  const particles = [
    { l: "8%", t: "22%", d: 0, s: 6 },
    { l: "18%", t: "68%", d: 1.2, s: 4 },
    { l: "34%", t: "40%", d: 2.4, s: 5 },
    { l: "58%", t: "18%", d: 0.6, s: 7 },
    { l: "72%", t: "72%", d: 1.8, s: 5 },
    { l: "86%", t: "38%", d: 3.0, s: 6 },
    { l: "92%", t: "78%", d: 0.9, s: 4 },
    { l: "46%", t: "84%", d: 2.1, s: 5 },
  ];
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
      <div className="absolute inset-0 -z-10">
        <img
          src={heroBg}
          alt=""
          width={1920}
          height={1280}
          className="absolute inset-0 h-[115%] w-full object-cover opacity-[0.55] will-change-transform"
          style={{ transform: `translate3d(0, ${scrollY * 0.25}px, 0)` }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, color-mix(in oklab, var(--background) 55%, transparent) 0%, color-mix(in oklab, var(--background) 75%, transparent) 55%, var(--background) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(1000px 500px at 80% 0%, color-mix(in oklab, var(--brand) 14%, transparent), transparent 60%)",
          }}
        />
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          {particles.map((p, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-brand/40 blur-[1px]"
              style={{
                left: p.l,
                top: p.t,
                width: p.s,
                height: p.s,
                animation: `float 9s ease-in-out ${p.d}s infinite`,
                boxShadow: "0 0 12px color-mix(in oklab, var(--brand) 55%, transparent)",
              }}
            />
          ))}
        </div>
      </div>

      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-14">
          <div className="text-center lg:text-left">
            <Reveal>
              <span className="inline-flex items-center gap-2 sm:gap-2.5 whitespace-nowrap rounded-full border border-border bg-card/80 backdrop-blur px-4 sm:px-6 py-2 sm:py-2.5 text-sm sm:text-[18px] leading-none font-semibold text-primary shadow-soft">
                <span className="grid h-2 w-2 rounded-full bg-success" />
                <Sparkles className="h-4 w-4 text-brand" />
                Bobton360 &nbsp;|&nbsp; 🚀 Launching Soon
              </span>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] text-primary">
                Safeguarding Every Angle of Your{" "}
                <span className="text-gradient-brand">Business Compliance</span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <div className="mt-6 space-y-4 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0">
                <p>
                  Welcome to Bobton360, the intelligent AML and Business Compliance Platform
                  developed by Bobton Compliance Solutions.
                </p>
                <p>
                  Under development to support customer onboarding, KYC, UBO Management, AML Screening, Transaction
                  Monitoring, Enhanced Due Diligence, STR Support, Compliance Reviews and Audit
                  Readiness through one secure cloud-based platform designed for regulated
                  businesses.
                </p>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <Button variant="ghost"
                  onClick={() => scrollToId("contact")}
                  className="h-auto text-base inline-flex items-center gap-2 px-6 py-3 rounded-lg gradient-brand text-brand-foreground font-semibold shadow-elegant hover:-translate-y-0.5 transition-all"
                >
                  Request Early Access <ArrowRight className="h-4 w-4" />
                </Button>
                <Button variant="ghost"
                  onClick={() => scrollToId("contact")}
                  className="h-auto text-base inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-card border border-border text-primary font-semibold hover:bg-brand-soft transition-colors"
                >
                  Book a Demo
                </Button>
              </div>
            </Reveal>

          </div>

          <Reveal delay={200}>
            <HeroDashboard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const VALUE_CARDS = [
  {
    icon: Workflow,
    title: "Simplify Compliance",
    text: "Transform complex AML compliance into structured digital workflows.",
  },
  {
    icon: TrendingDown,
    title: "Optimise Costs",
    text: "Reduce manual effort and improve operational efficiency while optimising compliance costs.",
  },
  {
    icon: ShieldCheck,
    title: "Strengthen Risk Management",
    text: "Support informed decisions through structured compliance processes.",
  },
  {
    icon: ScrollText,
    title: "Be Audit Ready",
    text: "Maintain organised records and audit-ready compliance documentation.",
  },
];

function ValueCards() {
  return (
    <section className="py-16 lg:py-20">
      <div className="container-page">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_CARDS.map((c, i) => (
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
  );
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

function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-background scroll-mt-24">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="About Us"
            title="About Bobton Compliance Solutions"
            subtitle="Building the future of AML compliance through technology and professional expertise"
          />
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <Reveal>
            <span className="text-xs font-semibold tracking-[0.18em] uppercase text-brand">
              Who We Are
            </span>
            <div className="mt-4 space-y-5 text-muted-foreground leading-relaxed">
              <p>
                Bobton360 is the flagship cloud-based AML and Business Compliance Platform
                developed by Bobton Compliance Solutions.
              </p>
              <p>
                The platform is under development and designed to support compliance processes while
                reducing operational risk through intelligent workflows, AI-assisted compliance
                support and secure cloud technology.
              </p>
              <p>
                Bobton360 is designed to integrate customer onboarding, Know Your Customer (KYC), Ultimate
                Beneficial Ownership (UBO) Management, AML Screening, Transaction Monitoring, Alert
                and Case Management, Enhanced Due Diligence (EDD), STR Support, Compliance Reviews
                and Audit Readiness into one unified platform.
              </p>
              <p>
                Designed initially for regulated businesses across the United Arab Emirates,
                Bobton360 is being developed to support future expansion across international markets.
              </p>

            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: MapPin,
                  title: "Headquarters",
                  text: "Dubai, United Arab Emirates",
                },
                {
                  icon: Cpu,
                  title: "Technology & Operations Centre",
                  text: "Hyderabad, India",
                },
              ].map((o) => (
                <div
                  key={o.title}
                  className="rounded-2xl border border-border bg-card p-5 shadow-soft"
                >
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand-soft text-brand">
                    <o.icon className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-sm font-bold text-primary">{o.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{o.text}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative">
              <div className="absolute -inset-6 rounded-3xl gradient-brand opacity-10 blur-2xl" />
              <div className="relative overflow-hidden rounded-3xl border border-border shadow-elegant">
                <img
                  src={aboutIllustration}
                  alt="Bobton Compliance Solutions leadership team reviewing an AML compliance dashboard in a Dubai boardroom"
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
  );
}


function Leadership() {
  return (
    <section id="leadership" aria-labelledby="leadership-heading" className="bg-background pb-20 lg:pb-28">
      <div className="container-page">
        <Reveal>
          <h2 id="leadership-heading" className="text-center text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary leading-tight">Our Leadership</h2>
        </Reveal>
        <Reveal delay={100}>
          <div className="mx-auto mt-12 grid max-w-4xl items-center gap-8 sm:grid-cols-[220px_1fr] lg:gap-12">
            <div role="img" aria-label="Neutral profile photograph placeholder for Venkata Srikanth" className="grid aspect-[4/5] w-full max-w-[220px] place-items-center justify-self-center rounded-lg border border-border bg-muted">
              <UserRound className="h-24 w-24 text-muted-foreground" strokeWidth={1} aria-hidden="true" />
            </div>
            <div className="min-w-0 text-center sm:text-left">
              <div className="mb-5 h-1 w-12 bg-leadership-accent mx-auto sm:mx-0" aria-hidden="true" />
              <h3 className="text-2xl sm:text-3xl font-bold text-primary">Venkata Srikanth</h3>
              <p className="mt-2 text-base font-semibold text-brand">Founder &amp; CEO</p>
              <p className="mt-1 text-sm text-muted-foreground">Bobton Compliance Solutions</p>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">Chartered Accountant with 30+ years of experience in finance, risk management, and AML compliance in the UAE.</p>
              <Button asChild variant="outline" size="icon" className="mt-5 text-brand">
                <a href="https://www.linkedin.com/in/kkvsrikanth/" target="_blank" rel="noopener noreferrer" aria-label="Venkata Srikanth on LinkedIn (opens in a new tab)" title="Venkata Srikanth on LinkedIn">
                  <Linkedin className="h-5 w-5" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function WhyWeStarted() {
  return (
    <section className="py-20 lg:py-28 bg-surface">
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-[42fr_58fr] lg:gap-16">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-5 rounded-3xl gradient-brand opacity-10 blur-2xl" aria-hidden />
              <div className="relative overflow-hidden rounded-3xl border border-border shadow-elegant">
                <img
                  src={ourStoryImage}
                  alt="Compliance professionals using technology to manage AML and regulatory obligations."
                  width={1104}
                  height={1104}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto max-h-[420px] lg:max-h-none object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="max-w-2xl">
              <span className="inline-block text-xs font-semibold tracking-[0.18em] uppercase text-brand">
                Our Story
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary leading-tight">
                Why We Started Bobton
              </h2>
              <div className="mt-6 space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  Increasing regulatory expectations have made AML compliance more complex,
                  resource-intensive and costly, particularly for small and medium-sized businesses.
                </p>
                <p>
                  Many organisations continue to rely on manual processes, disconnected systems and
                  significant human effort to meet compliance obligations.
                </p>
                <p>
                  Bobton Compliance Solutions was established to address these challenges by
                  developing practical technology that simplifies compliance operations,
                  standardises workflows and supports organisations in meeting regulatory
                  requirements more efficiently.
                </p>
                <p className="text-primary font-bold">Our objective is simple.</p>
                <p>
                  To make AML compliance simpler, smarter and more cost-efficient without
                  compromising regulatory expectations.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function VisionMission() {
  const items = [
    {
      label: "Vision",
      title: "Our Vision",
      text: "To become one of the world's most trusted Business Compliance Technology Platforms delivering secure, intelligent and scalable compliance solutions for regulated businesses.",
    },
    {
      label: "Mission",
      title: "Our Mission",
      text: "To simplify compliance through intelligent technology while helping businesses strengthen regulatory compliance, improve operational efficiency and reduce financial crime risks.",
    },
  ];

  return (
    <section className="py-20 lg:py-28">
      <div className="container-page">
        <Reveal>
          <SectionHeading eyebrow="Direction" title="Vision & Mission" />
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {items.map((it, i) => (
            <Reveal key={it.label} delay={i * 100}>
              <div className="group relative h-full rounded-3xl border border-white/60 bg-white/60 backdrop-blur-xl p-8 lg:p-10 shadow-card hover:shadow-elegant hover:-translate-y-1 transition-all overflow-hidden">
                <div
                  className="absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-20 gradient-brand blur-2xl group-hover:opacity-30 transition-opacity"
                  aria-hidden
                />
                <div
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/40 to-transparent"
                  aria-hidden
                />
                <span className="relative text-xs font-semibold tracking-[0.2em] uppercase text-brand">
                  {it.label}
                </span>
                <h3 className="relative mt-3 text-2xl lg:text-3xl font-bold text-primary">{it.title}</h3>
                <p className="relative mt-5 text-muted-foreground leading-relaxed">{it.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const CORE_VALUES = [
  { icon: Gem, label: "Integrity" },
  { icon: Lightbulb, label: "Innovation" },
  { icon: Lock, label: "Security" },
  { icon: HeartHandshake, label: "Trust" },
  { icon: Users, label: "Customer Success" },
  { icon: Award, label: "Regulatory Excellence" },
  { icon: TrendingUp, label: "Continuous Improvement" },
];


function CoreValues() {
  return (
    <section className="py-20 lg:py-28 bg-surface">
      <div className="container-page">
        <Reveal>
          <SectionHeading eyebrow="What Drives Us" title="Core Values" />
        </Reveal>
        <div className="mt-14 grid gap-5 grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {CORE_VALUES.map((v, i) => (
            <Reveal key={v.label} delay={i * 70}>
              <div className="h-full rounded-2xl border border-border bg-card p-6 text-center shadow-soft hover:shadow-card hover:-translate-y-1 transition-all">
                <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl gradient-brand text-brand-foreground shadow-soft">
                  <v.icon className="h-5 w-5" />
                </div>
                <p className="mt-4 text-sm font-semibold text-primary">{v.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const WHY_CHOOSE = [
  {
    icon: Cpu,
    title: "Technology Driven",
    text: "Purpose-built solutions designed to simplify AML compliance.",
  },
  {
    icon: Award,
    title: "Professional Expertise",
    text: "Technology supported by practical compliance knowledge.",
  },
  {
    icon: Coins,
    title: "Cost Optimisation",
    text: "Helping organisations achieve compliance efficiently while optimising operational costs.",
  },
  {
    icon: Users,
    title: "Customer Focus",
    text: "Building long-term partnerships through practical, scalable and customer-centric solutions.",
  },
];

function WhyChoose() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-page">
        <Reveal>
          <SectionHeading eyebrow="Our Advantage" title="Why Choose Bobton" />
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE.map((w, i) => (
            <Reveal key={w.title} delay={i * 80}>
              <div className="group h-full rounded-2xl border border-border bg-card p-6 shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-all">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand group-hover:gradient-brand group-hover:text-brand-foreground transition-colors">
                  <w.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-primary">{w.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{w.text}</p>
                <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-success">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Built for regulated businesses
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaBanner() {
  return (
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
                  <Sparkles className="h-3.5 w-3.5" /> Bobton360 Preview
                </span>
                <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
                  Discover Bobton360
                </h2>
                <p className="mt-4 text-white/85 leading-relaxed max-w-2xl">
                  Explore how our integrated AML compliance platform is being developed to
                  simplify compliance operations, strengthen risk management and optimise
                  compliance costs.
                </p>
              </div>
              <div className="shrink-0">
                <button
                  onClick={() => scrollToId("bobton360")}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-background text-primary font-semibold shadow-elegant hover:-translate-y-0.5 transition-all"
                >
                  Explore Bobton360 <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}


function Home() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main className="home-content">
        <Hero />
        <ValueCards />
        <About />
        <Leadership />
        <WhyWeStarted />
        <VisionMission />
        <CoreValues />
        <WhyChoose />
        <CtaBanner />
        <Bobton360Section />
        <IndustriesSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
