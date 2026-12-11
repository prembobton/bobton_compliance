import { Link } from "@tanstack/react-router";
import { Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoSvg from "@/assets/bobton-logo.svg";

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Bobton" },
  { id: "bobton360", label: "Bobton360 Platform" },
  { id: "industries", label: "Industries" },
  { id: "careers", label: "Careers" },
  { id: "contact", label: "Contact" },
];

export function SiteFooter() {
  return (
    <footer className="relative bg-primary text-primary-foreground overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(700px 300px at 85% 0%, color-mix(in oklab, var(--brand) 40%, transparent), transparent 65%), radial-gradient(500px 260px at 5% 100%, color-mix(in oklab, var(--brand) 25%, transparent), transparent 60%)",
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

      <div className="container-page py-16 relative">
        <div className="grid gap-x-10 gap-y-12 md:grid-cols-2 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.65fr)_minmax(0,2.2fr)]">
          <div className="min-w-0">
            <div className="inline-block max-w-full rounded-lg bg-white/95 border border-white/15 shadow-soft px-4 py-3">
              <img src={logoSvg} alt="Bobton Compliance Solutions logo" className="h-12 w-auto max-w-full" width={1836} height={526} />
            </div>
            <p className="mt-5 text-sm font-semibold text-white">
              Bobton360 — Business Compliance Platform
            </p>
            <p className="mt-1 text-sm text-white/70">Developed by Bobton Compliance Solutions</p>
            <p className="mt-4 text-sm leading-relaxed text-white/70 max-w-md">
              Bobton Compliance Solutions is a Dubai-based Regulatory Technology (RegTech) company
              developing intelligent AML compliance solutions that simplify compliance, strengthen
              risk management and optimise operational costs.
            </p>
             <Button asChild variant="ghost" size="icon" className="mt-4 h-10 w-10 border border-primary-foreground/40 bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20 hover:text-primary-foreground [&_svg]:size-5">
               <a href="https://www.linkedin.com/company/bobton-compliance-solutions/" target="_blank" rel="noopener noreferrer" aria-label="Bobton Compliance Solutions on LinkedIn (opens in a new tab)" title="Bobton Compliance Solutions on LinkedIn">
                 <Linkedin className="h-5 w-5" aria-hidden="true" />
               </a>
             </Button>
          </div>

          <div className="min-w-0">
            <h3 className="text-sm font-semibold tracking-[0.22em] uppercase text-white">
              Quick Links
            </h3>
            <div className="mt-3 h-px w-10 bg-white/25" />
            <ul className="mt-4 space-y-1">
              {NAV.map((n) => (
                <li key={n.id}>
                  <Link
                    to={n.id === "careers" ? "/careers" : n.id === "bobton360" ? "/bobton360" : "/"}
                    hash={n.id === "careers" || n.id === "bobton360" || n.id === "home" ? undefined : n.id}
                    className="group inline-flex items-center gap-2 py-1.5 text-sm text-white/70 hover:text-white transition-colors"
                  >
                    <span className="h-px w-3 bg-white/40 group-hover:w-6 group-hover:bg-white transition-all" />
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid min-w-0 gap-x-10 gap-y-8 sm:grid-cols-2 md:col-span-2 xl:col-span-1">
            <div className="min-w-0">
              <h3 className="text-sm font-semibold leading-relaxed tracking-[0.22em] uppercase text-primary-foreground">
                Dubai Office
              </h3>
              <div className="mt-3 h-px w-10 bg-primary-foreground/25" />
              <p className="mt-5 text-sm font-semibold leading-6 text-primary-foreground">Head Office</p>
              <ul className="mt-3 space-y-4 text-sm leading-6 text-primary-foreground/70">
                <li className="grid grid-cols-[1rem_minmax(0,1fr)] items-start gap-3">
                  <MapPin className="h-4 w-4 mt-1 text-primary-foreground/80 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 break-words">
                    Bobton Compliance Solutions FZ-LLC
                    <br />
                    Meydan Free Zone
                    <br />
                    Meydan Grandstand, 6th Floor
                    <br />
                    Meydan Road, Nad Al Sheba
                    <br />
                    Dubai, United Arab Emirates
                  </span>
                </li>
                <li className="grid grid-cols-[1rem_minmax(0,1fr)] items-start gap-3">
                  <Phone className="h-4 w-4 mt-1 text-primary-foreground/80 shrink-0" aria-hidden="true" />
                  <a href="tel:+971505070281" className="min-w-0 break-words hover:text-primary-foreground transition-colors">
                    +971 50 507 0281
                  </a>
                </li>
                <li className="grid grid-cols-[1rem_minmax(0,1fr)] items-start gap-3">
                  <Mail className="h-4 w-4 mt-1 text-primary-foreground/80 shrink-0" aria-hidden="true" />
                  <a href="mailto:info@bobtoncompliance.com" className="min-w-0 [overflow-wrap:anywhere] hover:text-primary-foreground transition-colors">
                    info@bobtoncompliance.com
                  </a>
                </li>
              </ul>
            </div>

            <div className="min-w-0">
              <h3 className="text-sm font-semibold leading-relaxed tracking-[0.22em] uppercase text-primary-foreground">
                Hyderabad Office
              </h3>
              <div className="mt-3 h-px w-10 bg-primary-foreground/25" />
              <p className="mt-5 text-sm font-semibold leading-6 text-primary-foreground">Technology &amp; Operations Centre</p>
              <ul className="mt-3 space-y-4 text-sm leading-6 text-primary-foreground/70">
                <li className="grid grid-cols-[1rem_minmax(0,1fr)] items-start gap-3">
                  <MapPin className="h-4 w-4 mt-1 text-primary-foreground/80 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 break-words">
                    Bobton Compliance Solutions
                    <br />
                    Regus – Hyderabad Mid-Town
                    <br />
                    6-3-352/1, Road No. 3
                    <br />
                    Banjara Hills, Khairatabad
                    <br />
                    Hyderabad, Telangana, India
                  </span>
                </li>
                <li className="grid grid-cols-[1rem_minmax(0,1fr)] items-start gap-3">
                  <Mail className="h-4 w-4 mt-1 text-primary-foreground/80 shrink-0" aria-hidden="true" />
                  <a href="mailto:info@bobtoncompliance.com" className="min-w-0 [overflow-wrap:anywhere] hover:text-primary-foreground transition-colors">
                    info@bobtoncompliance.com
                  </a>
                </li>
              </ul>
            </div>

          </div>

        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-page py-6">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-0">
            {[
              { to: "privacy-policy", label: "Privacy Policy" },
              { to: "terms-of-use", label: "Terms of Use" },
              { to: "cookie-policy", label: "Cookie Policy" },
              { to: "aml-disclaimer", label: "AML Disclaimer" },
              { to: "data-protection-policy", label: "Data Protection Policy" },
              { to: "refund-policy", label: "Refund Policy" },
            ].map((l) => (
              <li key={l.to}>
                <Link
                  to="/legal/$doc"
                  params={{ doc: l.to }}
                  className="inline-block py-2 text-xs text-white/70 hover:text-white transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-white/60 text-center tracking-wide">
            &copy; 2026 Bobton Compliance Solutions. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
