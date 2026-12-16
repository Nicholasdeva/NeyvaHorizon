# Official asset register

## Inventory status

No official logos, founder portrait, product screenshots, Sora event photographs, or Neyva Visual portfolio photographs were present in the project at the Phase 5 inspection. The asset directories contain only `.gitkeep` files apart from the favicon below.

- **Available and integrated:** `assets/icons/neyva-favicon-placeholder.svg`, used as the browser favicon through `js/main.js`. It is a temporary NH monogram, not an official mark.
- **Official assets available/integrated:** none supplied as of this inspection.

All current CSS artwork and labeled placeholders remain visibly replaceable and must not be represented as official branding, product screenshots, event coverage, or client work.

## Prepared locations and page slots

| Asset | File location to use | Current placeholder location / slot |
| --- | --- | --- |
| Neyva Horizon primary logo for light surfaces | `assets/logos/neyva-horizon-dark.svg` | Shared header brand on all pages; config key `logos.neyvaHorizonOnLight` |
| Neyva Horizon reversed logo for dark surfaces | `assets/logos/neyva-horizon-light.svg` | Shared footer brand on all pages; config key `logos.neyvaHorizonOnDark` |
| Optional compact NH marks | `assets/logos/neyva-horizon-monogram-dark.svg`, `assets/logos/neyva-horizon-monogram-light.svg` | `mobileSrc` of the matching shared logo config entries |
| Neyva Digital logo | `assets/logos/neyva-digital.svg` | Businesses visual and Neyva Digital profile wordmark; config key `logos.neyvaDigital` |
| Sora Photobooth logo | `assets/logos/sora-photobooth.svg` | Businesses visual and Sora profile wordmark; config key `logos.soraPhotobooth` |
| Neyva Visual logo | `assets/logos/neyva-visual.svg` | Businesses visual and Neyva Visual profile wordmark; config key `logos.neyvaVisual` |
| Founder portrait | `assets/images/founder/nicholas-deva-yaman.webp` | `.founder-portrait`; config key `images.founderPortrait` |
| DompetKu screenshot | `assets/images/products/dompetku-screen.webp` | Neyva Digital `.dompet-art`, Works card/detail; config key `images.dompetkuScreenshot` |
| Sora Photobooth Platform screenshot | `assets/images/products/sora-platform-screen.webp` | Neyva Digital `.platform-art`, Works card/detail; config key `images.soraPlatformScreenshot` |
| Sora experience photograph 1 | `assets/images/businesses/sora-experience-01.webp` | Sora `.gallery-one` and Sora Works card/detail; config key `images.soraExperience01` |
| Sora experience photographs 2–3 | `assets/images/businesses/sora-experience-02.webp`, `sora-experience-03.webp` | Sora `.gallery-two` and `.gallery-three`; config keys `images.soraExperience02`, `images.soraExperience03` |
| Neyva Visual photographs 1–3 | `assets/images/works/neyva-visual-01.webp`, `neyva-visual-02.webp`, `neyva-visual-03.webp` | Neyva Visual `.visual-frame-wide` and following frames; config keys `images.neyvaVisual01`–`03` |
| Work detail gallery images | Use approved work-specific files in `assets/images/works/` | Two `.work-gallery-grid` slots; config keys `images.workGallery01` and `images.workGallery02` |
| Social sharing image | `assets/images/neyva-horizon-social.webp` | Open Graph/Twitter image; config key `socialImage.src` |
| Official favicon | `assets/icons/neyva-favicon.svg` | Browser favicon, currently referenced as the temporary placeholder through `js/main.js` |

The source paths in `window.NEYVA_ASSET_CONFIG` (`js/main.js`) are intentionally empty. Empty paths leave the current placeholders visible and avoid broken image requests.

## Format and sizing guidance

- Logos: use original SVG files when supplied. Keep each original color variant separate for light and dark surfaces; do not recolor, stretch, or redraw it. Transparent PNG may be used if the official logo is raster-only.
- Photographs: use AVIF with WebP fallback when both approved exports are available. WebP alone is also supported. Keep a high-quality original outside the web export if future editing is needed.
- Founder portrait: portrait crop around 4:5, recommended source at least 1200 × 1500 px. The page uses `object-fit: cover` and a configurable focal position.
- Product screenshots: landscape exports around 1440 × 1000 px or larger. They use `object-fit: contain` so interface edges stay visible.
- Sora and Neyva Visual photographs: use the compositions/crops required by each marked frame; exports around 1200–1800 px on the long edge are sufficient for the current layout.
- Social preview: 1200 × 630 px is recommended. Do not enable `socialImage.src` until an approved image exists.

The image registry supports intrinsic `width`/`height`, `sizes`, `srcset`, AVIF/WebP `<source>` entries, `loading`, `decoding`, and `object-fit`. Image containers reserve their aspect ratios before loading. The founder hero is configured eager; below-fold product, gallery, and portfolio images are configured lazy.

## Replacement instructions

1. Add approved files to the documented `assets/` location; retain the original source separately if the web export is optimized.
2. Set the corresponding `src` in `window.NEYVA_ASSET_CONFIG` in `js/main.js`. For responsive images, add entries to `sources` (for example `type: 'image/avif'` and a WebP fallback) and/or set `srcset`/`sizes`.
3. Keep the alt text accurate in both `alt` and `altId`. Describe the image content; do not add claims about clients, results, or events that are not verified.
4. For logos, set the correct light/dark source and optional compact `mobileSrc`. Keep each unit's own logo files and appearance independent.
5. Replace the temporary favicon only with an approved brand mark. Set `socialImage.src` only after the share image has been approved.
6. Verify the file path, responsive crop, and both languages before considering the placeholder replaced.

Do not remove placeholder labels until an actual approved asset is connected.
