import { getTranslations } from "next-intl/server";
import { LifecycleFlow } from "./lifecycle-flow";
import { Glow, SectionIntro } from "./section-intro";

type Stage = "onboarding" | "screening" | "monitoring" | "reporting" | "intelligence" | "services";

/** Lifecycle stages in order; each capability belongs to exactly one. */
const stages: Stage[] = [
  "onboarding",
  "screening",
  "monitoring",
  "reporting",
  "intelligence",
  "services",
];

const capabilities = [
  { key: "onboarding", stage: "onboarding" },
  { key: "kyc", stage: "onboarding" },
  { key: "cdd", stage: "onboarding" },
  { key: "edd", stage: "onboarding" },
  { key: "screening", stage: "screening" },
  { key: "risk", stage: "screening" },
  { key: "monitoring", stage: "monitoring" },
  { key: "cases", stage: "monitoring" },
  { key: "str", stage: "reporting" },
  { key: "audit", stage: "reporting" },
  { key: "analytics", stage: "intelligence" },
  { key: "assistant", stage: "intelligence" },
] as const satisfies readonly { key: string; stage: Stage }[];

/**
 * "Platform solutions": the compliance lifecycle as a scroll-driven stage rail over the capability cards, ending
 * with the optional managed-services offer. Text is translated here; the motion lives in <LifecycleFlow>.
 * `signUp` false leaves out the sign-up buttons (a visitor already onboarding).
 */
export async function PlatformSolutions({ signUp = true }: { signUp?: boolean } = {}) {
  const t = await getTranslations("landing.solutions");
  const countFor = (stage: Stage) =>
    stage === "services" ? 1 : capabilities.filter((c) => c.stage === stage).length;

  return (
    <section
      id="solutions"
      aria-labelledby="solutions-title"
      className="relative isolate scroll-mt-20 py-24"
    >
      <Glow className="top-40 -end-32 h-80 w-80" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionIntro
          id="solutions-title"
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <LifecycleFlow
          railLabel={t("lifecycle")}
          stageLabel={t("stageLabel")}
          cta={signUp ? t("cta") : undefined}
          stepOf={stages.map((_, index) => t("stepOf", { step: index + 1, total: stages.length }))}
          stages={stages.map((stage) => ({
            key: stage,
            label: t(`stages.${stage}`),
            count: t("capabilityCount", { count: countFor(stage) }),
            summary: t(`summaries.${stage}`),
          }))}
          capabilities={capabilities.map(({ key, stage }) => ({
            key,
            stage,
            title: t(`items.${key}.title`),
            body: t(`items.${key}.body`),
          }))}
          managed={{
            stage: "services",
            stageLabel: t("stages.services"),
            badge: t("managedBadge"),
            title: t("items.managed.title"),
            body: t("items.managed.body"),
            cta: signUp ? t("managedCta") : undefined,
          }}
        />
      </div>
    </section>
  );
}
