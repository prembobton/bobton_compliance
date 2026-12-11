import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ShieldCheck, ArrowLeft } from "lucide-react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";

export const LEGAL_DOCS: Record<string, string> = {
  "privacy-policy": "Privacy Policy",
  "terms-of-use": "Terms of Use",
  "cookie-policy": "Cookie Policy",
  "aml-disclaimer": "AML Disclaimer",
  "data-protection-policy": "Data Protection Policy",
  "refund-policy": "Refund Policy",
};

export const Route = createFileRoute("/legal/$doc")({
  loader: ({ params }) => {
    const title = LEGAL_DOCS[params.doc];
    if (!title) throw notFound();
    return { title };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Unavailable | Bobton Compliance Solutions" }, { name: "robots", content: "noindex" }],
      };
    }
    const t = `${loaderData.title} | Bobton Compliance Solutions`;
    const d = `${loaderData.title} for Bobton Compliance Solutions is being prepared and will be published before the commercial launch of Bobton360.`;
    const url = `https://bobtoncompliance.com/legal/${params.doc}`;
    return {
      meta: [
        { title: t },
        { name: "robots", content: "noindex, follow" },
        { name: "description", content: d },
        { property: "og:title", content: t },
        { property: "og:description", content: d },
        { property: "og:url", content: url },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: LegalPlaceholder,
  notFoundComponent: LegalNotFound,
});

function LegalNotFound() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main className="container-page pt-36 pb-24 text-center">
        <h1 className="text-3xl font-extrabold text-primary">Document not found</h1>
        <p className="mt-4 text-muted-foreground">This legal document is not available.</p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-card border border-border text-primary font-semibold hover:bg-brand-soft transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}

function LegalPlaceholder() {
  const { title } = Route.useLoaderData();
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main>
        <section className="pt-36 pb-20 lg:pt-44 lg:pb-28">
          <div className="container-page">
            <div className="mx-auto max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold text-brand shadow-soft">
                <ShieldCheck className="h-3.5 w-3.5" />
                {title}
              </span>

              <h1 className="mt-6 text-4xl sm:text-5xl font-extrabold text-primary leading-tight">
                Coming Soon
              </h1>

              <div className="mt-6 space-y-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
                <p>
                  Bobton Compliance Solutions is currently preparing its {title}.
                </p>
                <p>
                  The complete {title} will be published before the official commercial launch of
                  the Bobton360 platform.
                </p>
                <p>Thank you for your understanding.</p>
              </div>

              <div className="mt-10 rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-card">
                <h2 className="text-xl font-bold text-primary">Legal Notice</h2>
                <div className="mt-4 space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
                  <p>
                    Bobton Compliance Solutions is currently preparing its Privacy Policy, Terms of
                    Use, Cookie Policy, AML Disclaimer, Data Protection Policy, Refund Policy and
                    other legal documentation.
                  </p>
                  <p>
                    These documents will be published before the official commercial launch of the
                    Bobton360 platform.
                  </p>
                  <p>
                    During this pre-launch phase, the website is intended to provide information
                    about our company, products and services.
                  </p>
                  <p>
                    The published legal documents will govern the use of our platform and services
                    upon commercial launch.
                  </p>
                </div>
              </div>

              <Link
                to="/"
                className="mt-10 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-card border border-border text-primary font-semibold hover:bg-brand-soft transition-colors"
              >
                <ArrowLeft className="h-4 w-4" /> Back to Home
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
