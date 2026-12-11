// Browser-safe, shared identity for the pre-launch product on both public pages.
export const bobtonCompanyReference = {
  "@id": "https://bobtoncompliance.com/#organization",
  name: "Bobton Compliance Solutions",
  url: "https://bobtoncompliance.com/",
};

export const bobtonSoftwareSchema = {
  "@type": "SoftwareApplication",
  "@id": "https://bobtoncompliance.com/#software-bobton360",
  name: "Bobton360",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "AML Compliance Software",
  operatingSystem: "Web",
  url: "https://bobtoncompliance.com/bobton360",
  description: "Bobton360 is an AML and business compliance software platform under development by Bobton Compliance Solutions for UAE regulated businesses. Intended capabilities include KYC/KYB, UBO management, AML screening, risk assessment, transaction monitoring, enhanced due diligence, case documentation and audit reporting. Businesses can enquire about early access and demonstration availability; the platform is not generally available.",
  provider: bobtonCompanyReference,
  creator: bobtonCompanyReference,
  publisher: bobtonCompanyReference,
  softwareVersion: "Pre-release (in development)",
  keywords: "AML compliance software, AML compliance platform, RegTech, KYC, KYB, AML screening, transaction monitoring, UAE, UBO, enhanced due diligence, STR, audit readiness",
};