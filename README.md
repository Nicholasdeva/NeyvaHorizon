# Neyva Horizon

Static corporate website for Neyva Horizon, built with semantic HTML, CSS, and vanilla JavaScript for static hosting.

## Run locally

Open `index.html` in a browser, or serve this directory with any static file server. No build step or package installation is required.

## Structure

```text
.
â”œâ”€â”€ index.html
â”œâ”€â”€ about.html                 # corporate profile
â”œâ”€â”€ businesses.html            # current business ecosystem
â”œâ”€â”€ works.html                 # filterable portfolio
â”œâ”€â”€ work.html                  # data-driven work detail (?item=...)
â”œâ”€â”€ founder.html               # founder profile
â”œâ”€â”€ contact.html               # validated central inquiry form
â”œâ”€â”€ robots.txt
â”œâ”€â”€ sitemap.xml                # replace reserved placeholder domain before launch
â”œâ”€â”€ companies/
â”‚   â”œâ”€â”€ neyva-digital.html     # product and development studio
â”‚   â”œâ”€â”€ sora-photobooth.html   # photobooth services and experiences
â”‚   â””â”€â”€ neyva-visual.html      # photography and visual production
â”œâ”€â”€ assets/
â”‚   â”œâ”€â”€ logos/
â”‚   â”œâ”€â”€ images/{founder,businesses,products,works}/
â”‚   â””â”€â”€ icons/                  # temporary favicon placeholder
â”œâ”€â”€ css/style.css
â”œâ”€â”€ js/{main,language,works,work-detail,contact,contact-config}.js
â””â”€â”€ docs/{README,REMAINING_ASSETS,PHASE_4_QA_REPORT,PHASE_5_ASSET_CONTACT_REPORT}.md
```

The site includes the homepage, About and Businesses pages, business profiles, Founder page, filterable Works portfolio, data-driven work detail route, central Contact form, and Indonesian/English language switching. The NH mark and page artwork are typographic/abstract placeholders, not official brand assets or portfolio claims.

## Design tokens

Color, typography, layout width, spacing, and gutters are defined as CSS custom properties in `css/style.css`. Replace the font import with supplied brand typography if needed; the page has local sans-serif fallbacks.

## Current limitations

- The contact email remains `REPLACE_WITH_CONFIRMED_CONTACT_EMAIL` in `js/contact-config.js`; replace it with the confirmed shared address.
- Contact form validation is client-side only. No email service is connected, so the form does not send submissions.
- Product screenshots, gallery photography, founder portrait, and portfolio images are placeholders pending approved assets.
- Official image/logo source paths are empty in `window.NEYVA_ASSET_CONFIG` in `js/main.js`; placeholders remain until approved assets are supplied.
- Work details are served through `work.html?item=...`, suitable for static hosting; a server route such as `/works/[slug]` is not configured.
- Canonical and social metadata are added by the shared frontend script; replace its reserved `.invalid` origin and the matching sitemap/robots URLs when the official domain is confirmed.
- The favicon is a temporary NH monogram placeholder. Social sharing images are omitted until approved imagery is available.
- Contact markup is prepared for Netlify Forms with a hidden form name and honeypot. The custom client flow remains disabled in `js/contact-config.js`; no deployment or provider test has occurred.
- The optional Google Fonts import requires network access; fallback fonts are available.
- No committed test suite, build pipeline, analytics, backend, or deployment is included. Netlify static publish configuration is in `netlify.toml`.

## Next phase

Supply the confirmed domain, central email, and approved brand/product/portfolio assets. Connect the form to an approved delivery service in a separately approved phase.

## Phase 6 deployment preparation

See [docs/FINAL_PROJECT_REPORT.md](docs/FINAL_PROJECT_REPORT.md) for the final page inventory, audit results, verification limits, and deployment checklist. `netlify.toml` explicitly sets the static publish directory to the repository root (`.`); the site has no build command or required redirects. The site has not been deployed or connected to GitHub/Netlify. Before launch, update the reserved domain placeholders in `js/main.js`, `robots.txt`, and `sitemap.xml`, supply the confirmed contact email and approved official assets, and complete browser and real form checks.
