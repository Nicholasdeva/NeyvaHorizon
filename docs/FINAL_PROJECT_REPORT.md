# Neyva Horizon Final Project Report

## Project overview

A lightweight, multi-page corporate website for Neyva Horizon and its three current business units. The approved structure is preserved: Neyva Digital, Sora Photobooth, and Neyva Visual.

## Public page inventory

- `index.html` — Homepage
- `about.html` — About Neyva Horizon
- `businesses.html` — Business ecosystem overview
- `companies/neyva-digital.html` — Neyva Digital
- `companies/sora-photobooth.html` — Sora Photobooth
- `companies/neyva-visual.html` — Neyva Visual
- `founder.html` — Founder profile
- `works.html` — Filterable products and portfolio entries
- `work.html?item=...` — Data-driven detail pages for four supported work IDs
- `contact.html` — Central inquiry form

## Technology and architecture

- Semantic HTML, CSS, and vanilla JavaScript; no package dependencies or build step.
- Shared styles in `css/style.css`; shared navigation, image slots, and runtime SEO helpers in `js/main.js`.
- Bilingual copy and local preference persistence in `js/language.js`.
- Portfolio filtering and project detail data in `js/works.js` and `js/work-detail.js`.
- Contact validation and delivery gating in `js/contact.js` and `js/contact-config.js`.
- Approved assets are configured centrally in `window.NEYVA_ASSET_CONFIG`. Empty asset paths preserve placeholders.

## Implemented features

- Responsive page layouts and a collapsible mobile navigation with Escape handling.
- Indonesian/English switching, with the selected language saved in local storage and Indonesian as the default.
- Portfolio category filters, data-driven work details, related-work links, and a not-found state.
- Contact validation, bilingual messages, accessible field errors and status, and explicit no-delivery messaging while disabled.
- Lazy image slots for below-fold content; intrinsic dimensions and aspect ratios are reserved. The founder portrait slot is eager when configured.
- Reduced-motion CSS, keyboard focus indicators, skip links, and accessible labels for interactive controls.

## SEO configuration

- All ten HTML pages have unique initial titles and meta descriptions.
- Initial HTML now contains Open Graph and Twitter title/description/card metadata and a favicon link. The temporary favicon is `assets/icons/neyva-favicon-placeholder.svg`; it is not an official logo.
- `js/main.js` provides runtime canonical URL and locale-specific Open Graph metadata. Update `window.NEYVA_SITE_ORIGIN` after the Netlify subdomain is known; update the origin in `robots.txt` and every `sitemap.xml` URL at the same time.
- No official domain or social preview image has been supplied. No `og:image` or `twitter:image` is emitted until an approved image path is configured. Search indexing has not been verified.
- Work-detail metadata in the initial HTML is generic because `work.html` serves multiple query-string items; JavaScript updates the title after rendering.

## Contact form configuration

`contact.html` includes the Netlify Forms name, POST method, `data-netlify="true"`, a hidden `form-name` value, a `bot-field` honeypot, and five required user fields. The client-side custom delivery flag remains disabled in `js/contact-config.js`. The central address remains `REPLACE_WITH_CONFIRMED_CONTACT_EMAIL`. No email address was invented, no provider delivery was activated, and no real submission was sent.

After deployment, enable Netlify Forms detection in the site settings if required, confirm that Netlify detects `neyva-contact`, configure notification routing to the confirmed address, then test a real submission before enabling any custom client delivery path. Avoid enabling the custom fetch flow unless its response behavior has been verified with the deployed form.

## Testing results

### Tests actually executed

- `node --check` for all 6 JavaScript files.
- Local `href`/`src` reference check across all 10 HTML files.
- Source audit of page navigation, filter controls, work-detail data, contact fields, language wiring, SEO tags, asset paths, responsive breakpoints, reduced-motion rules, and docs.
- Static check of Netlify form structure, required fields, hidden form identifier, honeypot, and disabled delivery configuration.
- Metadata audit after adding static Open Graph/Twitter title/description tags and favicon links.
- Isolated JavaScript mocks for portfolio filters, valid and malformed work-detail IDs, and contact validation/bilingual disabled-delivery feedback.

### Passed

- All 6 JavaScript syntax checks passed.
- All 10 HTML pages were scanned; no broken local `href` or `src` references were found.
- Each page has a unique title and a description; favicon references are correctly rooted for top-level and `companies/` pages.
- Portfolio filter mock passed for all, digital, and Sora filters, including active `aria-pressed` state.
- Work detail mock passed for a valid project, related-work links, and malformed prototype-like IDs showing not-found.
- Contact mock passed required/email validation, focus on the first invalid field, Indonesian disabled-delivery feedback, and no network request while delivery is disabled.
- Contact structure and the central email placeholder/delivery-off state are present.
- Responsive rules exist for mobile (720px), tablet (940px), and reduced motion; controls include visible focus styles.
- Netlify static publish directory is explicitly the project root (`.`); no build command or redirects are needed.

### Failed or unresolved

- Canonical URLs currently use the reserved `.invalid` origin until the Netlify subdomain is known. Sitemap and robots origins need the same update.
- No approved logos, founder portrait, product screenshots, portfolio photographs, official favicon, or social image are available; see `REMAINING_ASSETS.md`.
- Language preference persistence and full-tree translation were not independently rerun during this pass. The Phase 4 report records prior mock checks for language switching/persistence, approved translations, and menu labels.

### Browser verification required

Browser automation/preview is unavailable in the current workspace. No real browser checks, screenshots, console checks, or visual overflow inspection were performed at 375px, 390px, 768px, 1024px, or 1440px. Run these checks in desktop and mobile browsers before launch, including keyboard navigation, menu behavior, language persistence, filters, detail/related links, form validation, and footer layout.

### Deployment verification required

The project has not been deployed and no GitHub or Netlify connection was made. Netlify form detection, generated deploy URL, canonical output, redirects/404 behavior, social unfurl, real form submission, and email notification delivery remain untested. Search engine indexing has not been verified.

## Remaining placeholders and user actions

1. Supply approved original brand and photography assets listed in `REMAINING_ASSETS.md`, then configure their paths and alt text.
2. Confirm the Netlify subdomain (and later official domain if purchased); update `window.NEYVA_SITE_ORIGIN`, `robots.txt`, and `sitemap.xml`.
3. Confirm the central contact email; replace the exact placeholder and configure notification routing only after deployment.
4. Replace the temporary favicon and configure an approved social sharing image.
5. Run browser checks at the five requested viewports and test the deployed form end to end.

## Netlify deployment preparation

`netlify.toml` sets the publish directory to the repository root (`.`). There is no build command because the site is plain static HTML/CSS/JavaScript, and no redirect rules are required for the existing `.html` pages and query-string work details.

Intended workflow:

1. Review the project and commit it to the user's GitHub repository from local VS Code.
2. In Netlify, import that repository and select the Free plan.
3. Keep the build command empty; confirm publish directory `.`.
4. Deploy and note the assigned `*.netlify.app` subdomain.
5. Update canonical origin in `js/main.js`, plus `robots.txt` and `sitemap.xml`, to the assigned hostname. Redeploy and verify these URLs.
6. Enable form detection, confirm the form appears as `neyva-contact`, and configure the confirmed notification address.
7. Submit a real test inquiry and verify both the Netlify submission record and notification receipt. Do not treat the client-side status mock as proof of delivery.
8. Add approved favicon/social/brand assets and verify metadata and social previews.

No GitHub repository was connected, no Netlify site was created, and no deployment was performed in this phase.
