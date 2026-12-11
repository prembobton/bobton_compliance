# Approved Real Estate sitemap update

The user approved activating this entry in Preview on 18 November 2026, subject to final review. Do not publish automatically.

The following entry is now included in `src/routes/sitemap[.]xml.ts`, with regression tests updated for all four approved URLs:

```ts
{ path: "/industries/real-estate", changefreq: "weekly", priority: "0.8" },
```

The Preview sitemap includes Home, Bobton360, Careers and Real Estate. No lastmod values are added without authoritative page-specific timestamps. The user will publish the page and sitemap together after reviewing Preview; public XML changes only on that publish.