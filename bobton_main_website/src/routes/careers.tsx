import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import {
  Rocket,
  Smartphone,
  Users,
  TrendingUp,
  BrainCircuit,
  HeartHandshake,
  Code2,
  Server,
  Sparkles,
  ClipboardCheck,
  LineChart,
  Palette,
  Bug,
  Briefcase,
  ShieldCheck,
  Headset,
  MapPin,
  ChevronDown,
  UploadCloud,
  FileText,
  CheckCircle2,
  Loader2,
  X,
  Globe2,
  GraduationCap,
  Lightbulb,
} from "lucide-react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import teamImage from "@/assets/careers-team.jpg";
import growthImage from "@/assets/careers-growth.jpg";

const HIGHLIGHTS = [
  { icon: Rocket, title: "Build Industry-Leading AML Solutions" },
  { icon: Globe2, title: "Global Career Opportunities" },
  { icon: GraduationCap, title: "Continuous Learning & Growth" },
  { icon: Lightbulb, title: "Innovative & Collaborative Culture" },
];

/**
/**
 * Applications are submitted to a secure server route which emails
 * careers@bobtoncompliance.com with the applicant details and the resume
 * attached, and sends an acknowledgement email to the applicant.
 * No credentials are ever exposed to the browser.
 */
const CAREERS_ENDPOINT = "/api/public/careers";
const GENERIC_ERROR =
  "We could not submit your application at this time. Please try again or email us directly at careers@bobtoncompliance.com.";


export const Route = createFileRoute("/careers")({
  component: Careers,
  head: () => ({
    meta: [
      { title: "Careers at Bobton Compliance Solutions | Dubai & Hyderabad" },
      {
        name: "description",
        content:
          "Explore AML compliance, customer service and sales careers at Bobton Compliance Solutions, with opportunities in Hyderabad, India and Dubai, UAE.",
      },
      { property: "og:title", content: "Careers at Bobton Compliance Solutions | Dubai & Hyderabad" },
      {
        property: "og:description",
        content:
          "Explore AML compliance, customer service and sales careers at Bobton Compliance Solutions, with opportunities in Hyderabad, India and Dubai, UAE.",
      },
      { name: "robots", content: "index, follow" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://bobtoncompliance.com/careers" },
      {
        property: "og:image",
        content: "https://bobtoncompliance.com/og-bobton-logo.png",
      },
      {
        name: "twitter:image",
        content: "https://bobtoncompliance.com/og-bobton-logo.png",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://bobtoncompliance.com/careers" }],
  }),
});

const WHY_JOIN = [
  { icon: Rocket, title: "Innovative RegTech SaaS", text: "Work on an innovative RegTech SaaS platform used by regulated businesses." },
  { icon: Smartphone, title: "Web & Mobile Products", text: "Build modern web and mobile applications from the ground up." },
  { icon: Users, title: "Founding Team Access", text: "Collaborate directly with the founding team on product direction." },
  { icon: TrendingUp, title: "Professional Growth", text: "Real opportunity for professional growth as the company scales." },
  { icon: BrainCircuit, title: "AML, Compliance & AI", text: "Learn AML, compliance and AI technologies alongside domain experts." },
  { icon: HeartHandshake, title: "Great Environment", text: "A friendly, collaborative and innovative work environment." },
];

const OPENINGS = [
  {
    icon: ShieldCheck,
    title: "Compliance Specialists – AML & Regulatory Compliance",
    location: "Hyderabad, India",
    text: "Join Bobton Compliance Solutions and support businesses in meeting their Anti-Money Laundering (AML) and regulatory compliance obligations.",
    responsibilities: [
      "Conduct KYC, KYB and customer due diligence reviews.",
      "Perform sanctions, PEP and adverse media screening reviews.",
      "Support Enhanced Due Diligence (EDD) and transaction monitoring activities.",
      "Review compliance alerts and prepare findings.",
      "Assist customers with AML compliance documentation and regulatory requirements.",
      "Support compliance activities using the Bobton360 platform.",
    ],
    requirements: [
      "Knowledge of AML regulations, KYC, CDD, EDD and other applicable regulatory requirements.",
      "Understanding of UAE AML regulations and DNFBP compliance requirements is preferred.",
      "Experience in compliance, banking, financial services, consulting or related industries is desirable.",
      "Good analytical, documentation and communication skills.",
    ],
  },
  {
    icon: Headset,
    title: "Customer Service Officers – AML & Compliance Support",
    location: "Hyderabad, India",
    text: "Support Bobton360 customers by providing professional customer service and assistance with AML compliance processes and platform-related enquiries.",
    responsibilities: [
      "Assist customers with onboarding and use of the Bobton360 platform.",
      "Respond to customer enquiries regarding AML/KYC processes and documentation.",
      "Coordinate with internal compliance specialists to resolve customer requests.",
      "Guide customers through compliance workflows and platform features.",
      "Track customer support requests and ensure timely follow-up.",
      "Maintain professional relationships and customer satisfaction.",
    ],
    requirements: [
      "Working knowledge of AML, KYC and applicable regulatory requirements.",
      "Understanding of UAE AML compliance requirements is preferred.",
      "Excellent English communication and customer handling skills.",
      "Experience in customer support, financial services, compliance or related fields is desirable.",
      "Familiarity with customer support software or SaaS platforms is an advantage.",
    ],
  },
  {
    icon: TrendingUp,
    title: "Sales Officers – Compliance Solutions",
    location: "Dubai, UAE",
    text: "Drive business development and customer acquisition for Bobton360, our AML compliance technology platform, and Bobton Compliance Solutions' managed compliance services in the UAE.",
    responsibilities: [
      "Identify and develop business opportunities across UAE markets.",
      "Approach prospective customers, particularly SMEs and Designated Non-Financial Businesses and Professions (DNFBPs).",
      "Promote Bobton360 and associated AML compliance services.",
      "Conduct customer meetings, presentations and coordinate product demonstrations.",
      "Develop client relationships and follow up on sales opportunities.",
      "Coordinate with compliance and technical teams to address customer requirements.",
    ],
    requirements: [
      "Experience in B2B sales, business development or financial/compliance services.",
      "Knowledge of UAE business sectors and AML compliance requirements is preferred.",
      "Excellent communication, negotiation and relationship management skills.",
      "Ability to independently identify and develop new business opportunities.",
      "UAE market experience is preferred.",
    ],
  },
];

const LOOKING_FOR = [
  { icon: Rocket, title: "Passionate about Technology" },
  { icon: BrainCircuit, title: "Eager to Learn" },
  { icon: Users, title: "Strong Team Players" },
  { icon: HeartHandshake, title: "Customer Focused" },
  { icon: ClipboardCheck, title: "Quality Driven" },
  { icon: Briefcase, title: "Interested in Building Products from the Ground Up" },
];

const POSITIONS = [...OPENINGS.map((o) => o.title), "Other"];

const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXT = [".pdf", ".doc", ".docx"];

type Values = {
  name: string;
  email: string;
  mobile: string;
  location: string;
  position: string;
  experience: string;
  company: string;
  notice: string;
  linkedin: string;
  message: string;
};

const EMPTY: Values = {
  name: "",
  email: "",
  mobile: "",
  location: "",
  position: "",
  experience: "",
  company: "",
  notice: "",
  linkedin: "",
  message: "",
};

const inputClass =
  "w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-ring/25";

function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-1.5 text-xs font-semibold text-primary shadow-soft">
          <Sparkles className="h-3.5 w-3.5 text-brand" />
          {eyebrow}
        </span>
      )}
      <h2 className="mt-5 font-display text-3xl lg:text-4xl font-bold text-primary">{title}</h2>
      {text && <p className="mt-4 text-base leading-relaxed text-muted-foreground">{text}</p>}
    </div>
  );
}

function Careers() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [resume, setResume] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [dragging, setDragging] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const set = (k: keyof Values) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    setErrors((p) => ({ ...p, [k]: "" }));
  };

  const validateResume = (file: File | null) => {
    if (!file) return "Please upload your resume.";
    const lower = file.name.toLowerCase();
    if (!ALLOWED_EXT.some((ext) => lower.endsWith(ext)))
      return "Resume must be a PDF, DOC or DOCX file.";
    if (file.size > MAX_RESUME_BYTES) return "Resume must be 5 MB or smaller.";
    return "";
  };

  const acceptFile = (file: File | null) => {
    const err = validateResume(file);
    setErrors((p) => ({ ...p, resume: err }));
    setResume(err ? null : file);
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!values.name.trim()) next.name = "Full Name is required.";
    if (!values.email.trim()) next.email = "Email Address is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
      next.email = "Please enter a valid email address.";
    if (!values.mobile.trim()) next.mobile = "Mobile Number is required.";
    if (!values.position) next.position = "Please select the position you are applying for.";
    if (!values.experience.trim()) next.experience = "Years of Experience is required.";
    const resumeError = validateResume(resume);
    if (resumeError) next.resume = resumeError;

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    try {
      const fd = new FormData();
      (Object.keys(values) as (keyof Values)[]).forEach((k) => fd.append(k, values[k]));
      fd.append("website", "");
      if (resume) fd.append("resume", resume, resume.name);

      const res = await fetch(CAREERS_ENDPOINT, { method: "POST", body: fd });
      const payload = (await res.json().catch(() => null)) as
        | { ok?: boolean; error?: string; fieldErrors?: Record<string, string[]> }
        | null;

      if (!payload?.ok) {
        const fieldErrors = payload?.fieldErrors ?? {};
        const mapped: Record<string, string> = {};
        Object.entries(fieldErrors).forEach(([k, v]) => {
          if (v?.[0]) mapped[k] = v[0];
        });
        mapped.form = payload?.error || GENERIC_ERROR;
        setErrors(mapped);
        setSubmitting(false);
        return;
      }

      setSubmitting(false);
      setSubmitted(true);
      setValues(EMPTY);
      setResume(null);
      if (fileRef.current) fileRef.current.value = "";
    } catch {
      setErrors({ form: GENERIC_ERROR });
      setSubmitting(false);
    }

  };

  return (
    <div className="min-h-screen bg-background">
      <SiteNav />

      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="absolute inset-0 -z-10">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(900px 460px at 75% 0%, color-mix(in oklab, var(--brand) 14%, transparent), transparent 62%)",
            }}
          />
        </div>
        <div className="container-page">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 backdrop-blur px-4 py-1.5 text-xs font-semibold text-primary shadow-soft">
              <span className="grid h-1.5 w-1.5 rounded-full bg-success" />
              Careers at Bobton Compliance Solutions
            </span>
            <h1 className="mt-6 font-display text-4xl lg:text-6xl font-bold tracking-tight text-primary">
              Build the Future of <span className="text-gradient-brand">AML Compliance</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Join a growing RegTech company that is building innovative AML and Compliance
              technology for regulated businesses across the UAE and beyond.
            </p>
            <div className="mt-8 flex justify-center">
              <a
                href="#apply"
                className="inline-flex items-center gap-2 rounded-md gradient-brand px-6 py-3 text-sm font-semibold text-brand-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-elegant"
              >
                Apply Now
                <UploadCloud className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About our company */}
      <section className="py-16 lg:py-20 bg-surface">
        <div className="container-page">
          <SectionHeading eyebrow="About Our Company" title="A Dubai-based RegTech company" />
          <div className="mt-12 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
              <p>
                Bobton Compliance Solutions is a Dubai, United Arab Emirates based Regulatory
                Technology (RegTech) company developing modern Anti-Money Laundering (AML)
                compliance solutions.
              </p>
              <p>
                Our flagship platform, Bobton360, helps regulated small and medium-sized businesses
                simplify AML compliance through practical, scalable and cost-effective technology.
              </p>
              <p>
                With our headquarters in Dubai and our Technology &amp; Operations Centre in
                Hyderabad, India, we are building a passionate team committed to developing secure,
                intelligent and innovative compliance solutions.
              </p>
              <p>
                If you enjoy building modern software products that solve real business challenges,
                we would love to hear from you.
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
              <img
                src={teamImage}
                alt="Software engineers collaborating in a modern technology workspace with dashboards on screen"
                loading="lazy"
                width={1280}
                height={960}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why join us */}
      <section className="py-16 lg:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Why Join Us" title="Grow with a team building real impact" />
          <div className="mt-12 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="order-2 overflow-hidden rounded-2xl border border-border bg-card shadow-card lg:order-1">
              <img
                src={growthImage}
                alt="Team collaborating on innovation, learning and career growth across Dubai and Hyderabad"
                loading="lazy"
                width={1280}
                height={960}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="order-1 grid gap-5 sm:grid-cols-2 lg:order-2">
              {HIGHLIGHTS.map((h) => (
                <div
                  key={h.title}
                  className="group rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-elegant"
                >
                  <div className="grid h-11 w-11 place-items-center rounded-xl gradient-brand shadow-soft">
                    <h.icon className="h-5 w-5 text-brand-foreground" />
                  </div>
                  <h3 className="mt-5 font-display text-base font-semibold text-primary">
                    {h.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_JOIN.map((c) => (
              <div
                key={c.title}
                className="group rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-elegant"
              >
                <div className="grid h-11 w-11 place-items-center rounded-xl gradient-brand shadow-soft">
                  <c.icon className="h-5 w-5 text-brand-foreground" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-primary">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Current opportunities */}
      <section className="py-16 lg:py-24 bg-surface">
        <div className="container-page">
          <SectionHeading eyebrow="Current Opportunities" title="Current Openings" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {OPENINGS.map((c) => (
              <div
                key={c.title}
                className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-elegant"
              >
                <div className="flex items-start gap-3">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-soft">
                    <c.icon className="h-5 w-5 text-brand" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold leading-snug text-primary">{c.title}</h3>
                    <p className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-brand">
                      <MapPin className="h-4 w-4" />
                      {c.location}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
                <details className="group/d mt-4 rounded-xl border border-border bg-surface px-4 py-3">
                  <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-primary">
                    View responsibilities & requirements
                    <ChevronDown className="h-4 w-4 transition-transform group-open/d:rotate-180" />
                  </summary>
                  <div className="mt-3 space-y-4 text-sm text-muted-foreground">
                    <div>
                      <p className="font-semibold text-primary">Key Responsibilities</p>
                      <ul className="mt-2 list-disc space-y-1 pl-5">
                        {c.responsibilities.map((r) => <li key={r}>{r}</li>)}
                      </ul>
                    </div>
                    <div>
                      <p className="font-semibold text-primary">Requirements</p>
                      <ul className="mt-2 list-disc space-y-1 pl-5">
                        {c.requirements.map((r) => <li key={r}>{r}</li>)}
                      </ul>
                    </div>
                  </div>
                </details>
                <a
                  href="#apply"
                  onClick={() => {
                    setValues((v) => ({ ...v, position: c.title }));
                    setErrors((e) => ({ ...e, position: "" }));
                    setSubmitted(false);
                  }}
                  className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-primary"
                >
                  Apply for this Role
                  <UploadCloud className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-3xl text-center text-base leading-relaxed text-muted-foreground">
            We are continuously looking for talented professionals who are passionate about building
            secure, scalable and innovative compliance technology.
          </p>
        </div>
      </section>

      {/* Who we are looking for */}
      <section className="py-16 lg:py-24 bg-surface">
        <div className="container-page">
          <SectionHeading eyebrow="Who We Are Looking For" title="We value people who are" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {LOOKING_FOR.map((c) => (
              <div
                key={c.title}
                className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-elegant"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl gradient-brand shadow-soft">
                  <c.icon className="h-5 w-5 text-brand-foreground" />
                </div>
                <h3 className="font-display text-base font-semibold leading-snug text-primary">
                  {c.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application */}
      <section id="apply" className="py-16 lg:py-24 scroll-mt-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Online Job Application"
            title="Apply to Join Our Team"
            text="Share your details and resume — our recruitment team reviews every application."
          />

          <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-border bg-card p-6 shadow-card lg:p-8">
            {submitted ? (
              <div className="py-6 text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-success/12">
                  <CheckCircle2 className="h-7 w-7 text-success" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-primary">
                  Thank you for your application.
                </h3>
                <div className="mx-auto mt-4 max-w-xl space-y-3 text-sm leading-relaxed text-muted-foreground">
                  <p>Your application has been successfully submitted.</p>
                  <p>Our recruitment team will review your profile carefully.</p>
                  <p>
                    If your qualifications match our current requirements, we will contact you
                    regarding the next stages of the recruitment process.
                  </p>
                </div>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-7 inline-flex items-center gap-2 rounded-md border border-input bg-background px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-brand-soft"
                >
                  Submit another application
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
                <Field label="Full Name" required error={errors.name}>
                  <input className={inputClass} value={values.name} onChange={set("name")} placeholder="Your full name" />
                </Field>
                <Field label="Email Address" required error={errors.email}>
                  <input className={inputClass} value={values.email} onChange={set("email")} placeholder="you@company.com" />
                </Field>
                <Field label="Mobile Number" required error={errors.mobile}>
                  <input className={inputClass} value={values.mobile} onChange={set("mobile")} placeholder="+971 50 000 0000" />
                </Field>
                <Field label="Current Location" error={errors.location}>
                  <input className={inputClass} value={values.location} onChange={set("location")} placeholder="City, Country" />
                </Field>
                <Field label="Position Applying For" required error={errors.position}>
                  <select className={inputClass} value={values.position} onChange={set("position")}>
                    <option value="">Select a position</option>
                    {POSITIONS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Years of Experience" required error={errors.experience}>
                  <input className={inputClass} value={values.experience} onChange={set("experience")} placeholder="e.g. 4 years" />
                </Field>
                <Field label="Current Company (Optional)">
                  <input className={inputClass} value={values.company} onChange={set("company")} placeholder="Company name" />
                </Field>
                <Field label="Notice Period">
                  <input className={inputClass} value={values.notice} onChange={set("notice")} placeholder="e.g. 30 days" />
                </Field>
                <Field label="LinkedIn Profile (Optional)" full>
                  <input className={inputClass} value={values.linkedin} onChange={set("linkedin")} placeholder="https://linkedin.com/in/your-profile" />
                </Field>
                <Field label="Cover Message" full>
                  <textarea
                    rows={5}
                    className={`${inputClass} resize-y`}
                    value={values.message}
                    onChange={set("message")}
                    placeholder="Tell us briefly why you would be a great fit."
                  />
                </Field>

                {/* Resume upload */}
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-foreground">
                    Upload Resume <span className="text-destructive">*</span>
                  </label>
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragging(true);
                    }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setDragging(false);
                      acceptFile(e.dataTransfer.files?.[0] ?? null);
                    }}
                    onClick={() => fileRef.current?.click()}
                    className={`mt-2 cursor-pointer rounded-xl border-2 border-dashed p-8 text-center transition-colors ${
                      dragging ? "border-brand bg-brand-soft/60" : "border-input bg-surface hover:border-brand"
                    }`}
                  >
                    <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-brand-soft">
                      <UploadCloud className="h-6 w-6 text-brand" />
                    </div>
                    <p className="mt-4 text-sm font-semibold text-primary">
                      Drag &amp; drop your resume here, or click to browse
                    </p>
                    <p className="mt-1.5 text-xs text-muted-foreground">
                      Supported formats: PDF, DOC, DOCX &nbsp;•&nbsp; Maximum file size: 5 MB
                    </p>
                    <input
                      ref={fileRef}
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                      onChange={(e) => acceptFile(e.target.files?.[0] ?? null)}
                    />
                  </div>
                  {resume && (
                    <div className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-border bg-surface px-4 py-3">
                      <span className="flex min-w-0 items-center gap-2 text-sm text-foreground">
                        <FileText className="h-4 w-4 shrink-0 text-brand" />
                        <span className="truncate">{resume.name}</span>
                        <span className="shrink-0 text-xs text-muted-foreground">
                          ({(resume.size / 1024 / 1024).toFixed(2)} MB)
                        </span>
                      </span>
                      <button
                        type="button"
                        aria-label="Remove resume"
                        onClick={(e) => {
                          e.stopPropagation();
                          setResume(null);
                          if (fileRef.current) fileRef.current.value = "";
                        }}
                        className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-background hover:text-primary"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                  {errors.resume && (
                    <p className="mt-2 text-xs font-medium text-destructive">{errors.resume}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  {errors.form && (
                    <p className="mb-4 rounded-lg border border-destructive/30 bg-destructive/8 px-4 py-3 text-sm font-medium text-destructive">
                      {errors.form}
                    </p>
                  )}
                  <button

                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg gradient-brand px-6 py-3.5 text-base font-semibold text-brand-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-elegant disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Submitting your application...
                      </>
                    ) : (
                      <>
                        Apply Now
                        <UploadCloud className="h-5 w-5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="pb-20 lg:pb-28">
        <div className="container-page">
          <div className="rounded-2xl gradient-brand px-6 py-12 text-center shadow-elegant lg:px-12 lg:py-16">
            <h2 className="mx-auto max-w-3xl font-display text-2xl lg:text-3xl font-bold text-brand-foreground">
              Join us in building technology that helps businesses strengthen compliance, manage risk
              and grow with confidence.
            </h2>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

function Field({
  label,
  required,
  error,
  full,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  full?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label className="text-sm font-medium text-foreground">
        {label} {required && <span className="text-destructive">*</span>}
      </label>
      <div className="mt-2">{children}</div>
      {error && <p className="mt-1.5 text-xs font-medium text-destructive">{error}</p>}
    </div>
  );
}
