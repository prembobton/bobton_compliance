import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import type { Faq } from "@/lib/contracts";
import faqData from "@/data/faqs.json";
import { SectionIntro } from "./section-intro";
import { appLink } from "@/lib/links";

/** The landing page's built-in FAQs (messages `landing.faq.items`), shown when none can be loaded. */
const builtInItems = ["q1", "q2", "q3", "q4", "q5", "q6", "q7", "q8"] as const;

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  /** The help's formatted content (headings, bold, lists, images), sanitised by the API; absent for built-in FAQs. */
  content?: string;
}

/**
 * The help Bobton publishes from the admin app (Help, ADR-126), in its order and with its formatting and images. Read
 * on every request like the rest of the page, so a change shows on the next visit. When none is published, or it
 * cannot be loaded in time, the page shows its built-in FAQs instead: the section never fails or disappears.
 */
async function loadFaqs(locale: string): Promise<FaqItem[] | undefined> {
  try {
    const faqs = faqData as unknown as Faq[];
    if (faqs.length === 0) return undefined;
    const arabic = locale === "ar";
    return faqs.map((f) => ({
      id: f.id,
      question: (arabic && f.questionAr) || f.question,
      answer: (arabic && f.answerAr) || f.answer,
      content: f.content ?? undefined,
    }));
  } catch {
    return undefined;
  }
}

/** `signUp` false leaves out the "Have a different question?" card (a visitor already onboarding). */
export async function FaqSection({ signUp }: { signUp: boolean }) {
  const [t, locale] = await Promise.all([getTranslations("landing"), getLocale()]);
  const items: FaqItem[] =
    (await loadFaqs(locale)) ??
    builtInItems.map((key) => ({
      id: key,
      question: t(`faq.items.${key}.q`),
      answer: t(`faq.items.${key}.a`),
    }));

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-24 sm:px-6"
    >
      <SectionIntro
        id="faq-title"
        eyebrow={t("faq.eyebrow")}
        title={t("faq.title")}
        subtitle={t("faq.subtitle")}
      />
      <div className="mt-12 grid items-start gap-3 md:grid-cols-2">
        {items.map((item, index) => (
          <details
            key={item.id}
            open={index === 1}
            className="group rounded-2xl border bg-card shadow-xs transition-colors open:border-primary/30"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 text-sm font-medium text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
              {item.question}
              <span
                aria-hidden
                className="grid size-6 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground transition-transform group-open:rotate-45 group-open:bg-primary group-open:text-primary-foreground"
              >
                <Plus className="size-3.5" />
              </span>
            </summary>
            {item.content ? (
              <div
                className="help-content px-5 pb-5 text-sm text-muted-foreground"
                // Sanitised by the API to the help editor's allowlist (no attributes but an image's src and alt).
                dangerouslySetInnerHTML={{ __html: item.content }}
              />
            ) : (
              <p className="px-5 pb-5 text-sm leading-relaxed whitespace-pre-line text-muted-foreground">
                {item.answer}
              </p>
            )}
          </details>
        ))}
      </div>
      {signUp && (
        <div className="mt-6 flex flex-col gap-4 rounded-2xl border bg-card p-6 shadow-xs sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-semibold text-heading">{t("faq.contactTitle")}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{t("faq.contactBody")}</p>
          </div>
          <Button variant="outline" className="rounded-full" asChild>
            <Link href={appLink("/book-demo")}>{t("faq.contactCta")}</Link>
          </Button>
        </div>
      )}
    </section>
  );
}
