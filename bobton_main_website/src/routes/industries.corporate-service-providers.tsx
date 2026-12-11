import { createFileRoute } from "@tanstack/react-router";
import { IndustryLandingPage } from "@/components/IndustryLandingPage";
import { industryPages, industryImages } from "@/lib/industry-pages";
import { bobtonCompanyReference } from "@/lib/bobton-schema";

const page = industryPages[1];
const url = "https://bobtoncompliance.com/industries/corporate-service-providers";

export const Route = createFileRoute("/industries/corporate-service-providers")({
  component: Page,
  head: () => ({
    meta: [
      { title: page.title },
      { name: "description", content: page.description },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: page.title },
      { property: "og:description", content: page.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:title", content: page.title },
      { name: "twitter:description", content: page.description },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "WebPage", "@id": `${url}#webpage`, url, name: page.title, description: page.description,
          about: { "@id": "https://bobtoncompliance.com/#software-bobton360" }, publisher: bobtonCompanyReference },
        { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://bobtoncompliance.com/" },
          { "@type": "ListItem", position: 2, name: `${page.name} AML Software`, item: url },
        ] },
      ],
    }) }],
  }),
});

function Page() { return <IndustryLandingPage page={page} image={industryImages[1]} />; }
