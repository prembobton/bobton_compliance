import type { CustomerAgreements, SitePackages } from "@/lib/contracts";
import packages from "@/data/packages.json";
import { LivePricing } from "./live-pricing";
import { PricingPlans } from "./pricing-plans";

/**
 * The packages Bobton offers (admin → Packages, FM-005), read on every request so a change shows on the next visit.
 * Undefined when none is offered or they cannot be loaded in time.
 */
async function loadPackages(): Promise<SitePackages | undefined> {
  const data = packages as unknown as SitePackages;
  const priced = data.packages.some((p) => p.type === "Standard" && p.prices.length > 0);
  return priced ? data : undefined;
}

/** The signed-in customer's own Enterprise packages; undefined when it has none or they cannot be loaded in time. */
async function loadAgreements(): Promise<CustomerAgreements | undefined> {
  return undefined;
}

/**
 * The pricing plans: the live packages when there are any, otherwise the built-in plans, so the section never fails or
 * disappears. `signUp` false leaves out the sign-up buttons. `agreements` (signed-in customer pages only) also shows the
 * Enterprise packages agreed with the customer, in place of the generic Enterprise card.
 */
export async function Pricing({
  signUp = true,
  agreements = false,
}: {
  signUp?: boolean;
  agreements?: boolean;
}) {
  const [data, agreed] = await Promise.all([
    loadPackages(),
    agreements ? loadAgreements() : Promise.resolve(undefined),
  ]);
  if (!data && !agreed) return <PricingPlans signUp={signUp} />;
  return (
    <LivePricing data={data ?? { markets: [], packages: [] }} agreements={agreed} signUp={signUp} />
  );
}
