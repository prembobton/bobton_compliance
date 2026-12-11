<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Define page-specific SEO in each content route's `head()` and place canonical links only on leaf routes, so direct requests receive one self-referencing canonical without duplicate root links.
- Use the shared Reveal component for homepage section motion: server-rendered content is visible by default, with intersection animation only as an optional reduced-motion-aware enhancement.
- Keep the standalone Bobton360 product route server-rendered, reuse shared navigation/footer and link demo actions to the existing homepage contact form; this avoids duplicated enquiry handling.
- Reference the homepage's stable company and software schema identifiers on product pages without redeclaring an Organization, so company relationships remain consistent.
- Derive the homepage ImageObject URL from the same approved logo asset pointer used by navigation and footer, preserving its stable identity so structured data cannot drift to a different logo.
- Share pre-launch SoftwareApplication metadata in a browser-safe module, with named company references and no transactional Offer until ordering is available, so public pages describe the same identity and availability without duplicate Organization declarations.
- Render the leadership profile within the homepage with the shared Reveal enhancement, keeping it readable without JavaScript and avoiding an unnecessary new route.
- Keep industry pages as server-rendered standalone leaf routes with shared navigation/footer, company/software identity references and homepage enquiry links; this preserves consistent SEO and avoids duplicate enquiry handling.
- Use a shared eight-section presentation with browser-safe sector content for additional industry pages, leaving the approved Real Estate route untouched; this keeps design consistent while permitting distinct editorial reviews.
- Keep sector-specific closing headings and case-handling exceptions keyed by sector in the shared industry presentation, so approved exceptions do not alter other sectors.
