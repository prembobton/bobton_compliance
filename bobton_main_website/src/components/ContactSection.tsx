import { Reveal } from "@/components/Reveal";
import { useState, type FormEvent } from "react";
import { Mail, MapPin, Send, CheckCircle2, Phone, Building2 } from "lucide-react";
import contactOffice from "@/assets/contact-office.jpg";

const INDUSTRY_OPTIONS = [
  "Real Estate",
  "Gold & Jewellery",
  "Corporate Service Provider",
  "Audit & Accounting",
  "FinTech / Payment Services",
  "Insurance",
  "Law Firm",
  "High Value Goods Dealer",
  "Other",
];

const ENQUIRY_TYPE_OPTIONS = [
  "Request a Product Demo",
  "Product Information",
  "Pricing Enquiry",
  "Compliance Services",
  "Partnership Opportunity",
  "General Enquiry",
];

const inputClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground shadow-soft focus:outline-none focus:ring-2 focus:ring-brand/40 focus:border-brand transition-all";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    const next: Record<string, string> = {};
    const name = String(fd.get("name") || "").trim();
    const company = String(fd.get("company") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const mobile = String(fd.get("mobile") || "").trim();
    const country = String(fd.get("country") || "").trim();
    const industry = String(fd.get("industry") || "").trim();
    const enquiryType = String(fd.get("enquiryType") || "").trim();
    const message = String(fd.get("message") || "").trim();
    const website = String(fd.get("website") || "").trim();

    if (!name || name.length > 100) next.name = "Please enter your full name.";
    if (!company || company.length > 150) next.company = "Please enter your company name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 255)
      next.email = "Please enter a valid work email address.";
    if (!/^\+?[0-9][0-9\s\-()]{6,24}$/.test(mobile))
      next.mobile = "Please enter a valid mobile number.";
    if (!country || country.length > 100) next.country = "Please enter your country.";
    if (!industry) next.industry = "Please select your industry.";
    if (!enquiryType) next.enquiryType = "Please select an enquiry type.";
    if (message.length < 20) next.message = "Please enter a message of at least 20 characters.";
    if (message.length > 2000) next.message = "Please keep your message under 2,000 characters.";

    setErrors(next);
    setServerError(null);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          company,
          email,
          mobile,
          country,
          industry,
          enquiryType,
          message,
          website,
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || body?.ok === false) {
        const fieldErrors = body?.fieldErrors as Record<string, string[] | undefined> | undefined;
        if (fieldErrors) {
          const mapped: Record<string, string> = {};
          Object.entries(fieldErrors).forEach(([key, value]) => {
            if (value?.[0]) mapped[key] = value[0];
          });
          setErrors(mapped);
        }
        throw new Error(
          body?.error ||
            "We could not submit your enquiry at this time. Please try again or email us directly at info@bobtoncompliance.com.",
        );
      }
      setSubmitted(true);
      form.reset();
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : "We could not submit your enquiry at this time. Please try again or email us directly at info@bobtoncompliance.com.",
      );
    } finally {
      setSubmitting(false);
    }
  }


  return (
    <section id="contact" className="py-20 lg:py-28 bg-surface scroll-mt-24">
      <div className="container-page">
        <Reveal>
          <div className="text-center mx-auto max-w-3xl">
            <span className="inline-block text-xs font-semibold tracking-[0.18em] uppercase text-brand">
              Contact
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary leading-tight">
              Let's Start the Conversation
            </h2>
            <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
              We welcome the opportunity to discuss how Bobton Compliance Solutions can support
              your organisation's AML compliance journey.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-2 lg:gap-10 items-start">
          <Reveal>
            <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 lg:p-10 shadow-card">
              {submitted ? (
                <div className="min-h-[520px] flex flex-col items-center justify-center text-center">
                  <div className="grid h-16 w-16 place-items-center rounded-full gradient-brand text-brand-foreground shadow-elegant">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-6 text-2xl font-bold text-primary">Thank You!</h3>
                  <p className="mt-3 text-muted-foreground max-w-md">
                    Thank you for contacting Bobton Compliance Solutions.
                  </p>
                  <p className="mt-3 text-muted-foreground max-w-md">
                    Your enquiry has been submitted successfully.
                  </p>
                  <p className="mt-3 text-muted-foreground max-w-md">
                    One of our team members will contact you shortly.
                  </p>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-primary font-semibold hover:bg-brand-soft transition-colors"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="grid gap-5">
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-primary mb-2">
                        Full Name
                      </label>
                      <input id="name" name="name" type="text" maxLength={100} required className={inputClass} placeholder="Your full name" />
                      {errors.name && <p className="mt-1.5 text-xs text-destructive">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-sm font-semibold text-primary mb-2">
                        Company Name
                      </label>
                      <input id="company" name="company" type="text" maxLength={150} required className={inputClass} placeholder="Your company" />
                      {errors.company && <p className="mt-1.5 text-xs text-destructive">{errors.company}</p>}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-primary mb-2">
                        Work Email

                      </label>
                      <input id="email" name="email" type="email" maxLength={255} required className={inputClass} placeholder="name@company.com" />
                      {errors.email && <p className="mt-1.5 text-xs text-destructive">{errors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="mobile" className="block text-sm font-semibold text-primary mb-2">
                        Mobile Number
                      </label>
                      <input id="mobile" name="mobile" type="tel" maxLength={30} required className={inputClass} placeholder="+971 ..." />
                      {errors.mobile && <p className="mt-1.5 text-xs text-destructive">{errors.mobile}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="country" className="block text-sm font-semibold text-primary mb-2">
                      Country
                    </label>
                    <input id="country" name="country" type="text" maxLength={100} required className={inputClass} placeholder="Your country" />
                    {errors.country && <p className="mt-1.5 text-xs text-destructive">{errors.country}</p>}
                  </div>



                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="industry" className="block text-sm font-semibold text-primary mb-2">
                        Industry
                      </label>
                      <select id="industry" name="industry" required defaultValue="" className={inputClass}>
                        <option value="" disabled>Select your industry</option>
                        {INDUSTRY_OPTIONS.map((i) => (
                          <option key={i} value={i}>{i}</option>
                        ))}
                      </select>
                      {errors.industry && <p className="mt-1.5 text-xs text-destructive">{errors.industry}</p>}
                    </div>
                    <div>
                      <label htmlFor="enquiryType" className="block text-sm font-semibold text-primary mb-2">
                        Enquiry Type
                      </label>
                      <select id="enquiryType" name="enquiryType" required defaultValue="" className={inputClass}>
                        <option value="" disabled>Select enquiry type</option>
                        {ENQUIRY_TYPE_OPTIONS.map((i) => (
                          <option key={i} value={i}>{i}</option>
                        ))}
                      </select>
                      {errors.enquiryType && <p className="mt-1.5 text-xs text-destructive">{errors.enquiryType}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-primary mb-2">
                      Message
                    </label>
                    <textarea id="message" name="message" rows={5} maxLength={2000} required className={inputClass} placeholder="How can we help?" />
                    {errors.message && <p className="mt-1.5 text-xs text-destructive">{errors.message}</p>}
                  </div>

                  {serverError && (
                    <p className="text-sm text-destructive">{serverError}</p>
                  )}

                  <div>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg gradient-brand text-brand-foreground font-semibold shadow-elegant hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                    >
                      {submitting ? "Submitting..." : (<>Submit Enquiry <Send className="h-4 w-4" /></>)}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="space-y-6">
              <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-card">
                <h3 className="text-xl font-bold text-primary">Bobton Compliance Solutions</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Dubai, United Arab Emirates
                </p>

                <ul className="mt-6 space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-soft text-brand shrink-0">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-primary">Headquarters</p>
                      <p className="text-sm text-muted-foreground">Dubai, United Arab Emirates</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-soft text-brand shrink-0">
                      <Building2 className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-primary">
                        Technology &amp; Operations Centre
                      </p>
                      <p className="text-sm text-muted-foreground">Hyderabad, India</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-soft text-brand shrink-0">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-primary">Mobile</p>
                      <a
                        href="tel:+971505070281"
                        className="inline-block py-1 text-sm text-muted-foreground hover:text-brand transition-colors"
                      >
                        +971 50 507 0281
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-soft text-brand shrink-0">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-primary">Email</p>
                      <a href="mailto:info@bobtoncompliance.com" className="inline-block py-1 text-sm text-muted-foreground hover:text-brand transition-colors">
                        info@bobtoncompliance.com
                      </a>
                    </div>
                  </li>

                </ul>
              </div>

              <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-card">
                <img
                  src={contactOffice}
                  alt="Modern Bobton Compliance Solutions office in Dubai with skyline view"
                  width={1408}
                  height={1008}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 text-brand-foreground">
                  <p className="text-xs font-semibold tracking-[0.18em] uppercase text-white/90">Our Location</p>
                  <p className="mt-1 text-lg font-bold text-white">Dubai, United Arab Emirates</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
