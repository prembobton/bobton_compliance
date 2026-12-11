import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ArrowRight, Menu, X } from "lucide-react";
import logoSvg from "@/assets/bobton-logo.svg";

type NavItem = { id: string; label: string; to?: "/careers" | "/bobton360" };

const NAV: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Bobton" },
  { id: "bobton360", label: "Bobton360 Platform", to: "/bobton360" },
  { id: "industries", label: "Industries" },
  { id: "careers", label: "Careers", to: "/careers" },
  { id: "contact", label: "Contact" },
];

function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return scrolled;
}

export function SiteNav() {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-lg border-b border-border shadow-soft"
          : "bg-transparent"
      }`}
    >
      <div className="container-page">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] lg:grid-cols-[auto_1fr_auto] items-center gap-4 lg:gap-6 py-3 sm:py-4">
          <Link to="/" className="flex items-center min-w-0 justify-self-start" aria-label="Bobton Compliance Solutions — Home">
            <img
              src={logoSvg}
              alt="Bobton Compliance Solutions"
              className="h-9 sm:h-11 lg:h-12 w-auto max-w-full"
              width={1836}
              height={526}
            />
          </Link>

          <nav className="hidden lg:flex items-center justify-center gap-0.5 xl:gap-1">
            {NAV.map((n) => (
              <Link
                key={n.id}
                to={n.to ?? "/"}
                hash={n.to || n.id === "home" ? undefined : n.id}
                className="whitespace-nowrap px-2.5 xl:px-4 py-2 text-sm font-medium text-muted-foreground rounded-md hover:text-primary hover:bg-brand-soft/60 transition-colors"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center justify-self-end gap-2">
            <Link
              to="/" hash="contact"
              className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap px-4 py-2 text-sm font-semibold rounded-md gradient-brand text-brand-foreground shadow-soft hover:shadow-elegant transition-all hover:-translate-y-0.5"
            >
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Button variant="outline" size="icon"
              className="lg:hidden grid h-10 w-10 place-items-center rounded-md border border-border text-primary"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
              aria-controls="mobile-navigation"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {open && (
          <div id="mobile-navigation" className="lg:hidden pb-4 animate-fade-in">
            <div className="flex max-h-[calc(100dvh-6rem)] flex-col gap-1 overflow-y-auto rounded-xl border border-border bg-card p-2 shadow-card">
              {NAV.map((n) => (
                <Link
                  key={n.id}
                  to={n.to ?? "/"}
                  hash={n.to || n.id === "home" ? undefined : n.id}
                  onClick={() => setOpen(false)}
                  className="text-left px-4 py-3 text-base font-medium text-foreground rounded-md hover:bg-brand-soft"
                >
                  {n.label}
                </Link>
              ))}
              <Link
                to="/" hash="contact"
                onClick={() => setOpen(false)}
                className="sm:hidden mt-1 inline-flex items-center justify-center gap-1.5 px-4 py-3 text-base font-semibold rounded-md gradient-brand text-brand-foreground shadow-soft"
              >
                Contact Us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
