const NEYVA_ASSET_BASE = new URL('../', document.currentScript.src);
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');

// Replace this reserved placeholder origin when the official domain is confirmed.
window.NEYVA_SITE_ORIGIN = 'https://replace-with-official-domain.invalid';

// Keep source paths empty until approved files have been placed in assets/.
// For responsive photos, set sources (AVIF/WebP), srcset, width, height, alt, and sizes.
window.NEYVA_ASSET_CONFIG = {
  socialImage: { src: '', alt: 'Neyva Horizon social share image' },
  logos: {
    neyvaHorizonOnLight: { src: '', mobileSrc: '', alt: 'Neyva Horizon' },
    neyvaHorizonOnDark: { src: 'assets/logos/neyva-horizon-dark.png', mobileSrc: '', alt: 'Neyva Horizon' },
    neyvaDigital: { src: 'assets/logos/neyva-digital.png', alt: 'Neyva Digital' },
    soraPhotobooth: { src: 'assets/logos/sora-photobooth.jpeg', alt: 'Sora Photobooth' },
    neyvaVisual: { src: 'assets/logos/neyva-visual.png', alt: 'Neyva Visual' }
  },
  images: {
    founderPortrait: { src: 'assets/images/founder/nicholas-deva-yaman.jpeg', alt: 'Portrait of Nicholas Deva Yaman, Founder and CEO of Neyva Horizon', altId: 'Potret Nicholas Deva Yaman, Founder dan CEO Neyva Horizon', width: 1200, height: 1500, sizes: '(max-width: 720px) 90vw, 40vw', loading: 'eager', fetchPriority: 'high', fit: 'cover', position: '50% 30%' },
    dompetkuScreenshot: { src: 'assets/images/products/dompetku-showcase.PNG', alt: 'DompetKu personal finance application screen', altId: 'Tampilan aplikasi pengelolaan keuangan pribadi DompetKu', width: 1440, height: 1000, sizes: '(max-width: 720px) 90vw, 45vw', loading: 'lazy', fit: 'contain' },
    soraPlatformScreenshot: { src: 'assets/images/products/sora-photobooth-showcase.PNG', alt: 'Sora Photobooth Platform management screen', altId: 'Tampilan pengelolaan Sora Photobooth Platform', width: 1440, height: 1000, sizes: '(max-width: 720px) 90vw, 45vw', loading: 'lazy', fit: 'contain' },
    soraExperience01: { src: '', alt: 'Sora Photobooth event photograph', altId: 'Foto acara Sora Photobooth', width: 1400, height: 1750, sizes: '(max-width: 720px) 90vw, 45vw', loading: 'lazy', fit: 'cover' },
    soraExperience02: { src: '', alt: 'Sora Photobooth event detail photograph', altId: 'Foto detail acara Sora Photobooth', width: 1200, height: 1350, sizes: '(max-width: 720px) 90vw, 30vw', loading: 'lazy', fit: 'cover' },
    soraExperience03: { src: '', alt: 'Sora Photobooth experience photograph', altId: 'Foto pengalaman Sora Photobooth', width: 1200, height: 1350, sizes: '(max-width: 720px) 90vw, 30vw', loading: 'lazy', fit: 'cover' },
    neyvaVisual01: { src: 'assets/images/works/neyva-visual-01.jpeg', alt: 'Architecture photography by Neyva Visual', altId: 'Fotografi arsitektur Neyva Visual', width: 2845, height: 4268, sizes: '(max-width: 720px) 90vw, 60vw', loading: 'lazy', fit: 'contain' },
    neyvaVisual02: { src: 'assets/images/works/neyva-visual-02.jpeg', alt: 'Architecture photography by Neyva Visual', altId: 'Fotografi arsitektur Neyva Visual', width: 2132, height: 3198, sizes: '(max-width: 720px) 90vw, 35vw', loading: 'lazy', fit: 'contain' },
    neyvaVisual03: { src: 'assets/images/works/neyva-visual-03.jpeg', alt: 'Street photography by Neyva Visual', altId: 'Fotografi jalanan Neyva Visual', width: 1545, height: 2317, sizes: '(max-width: 720px) 90vw, 35vw', loading: 'lazy', fit: 'contain' },
    workGallery01: { src: 'assets/images/works/neyva-visual-04.jpeg', alt: 'Street photography by Neyva Visual', altId: 'Fotografi jalanan Neyva Visual', width: 3427, height: 5141, sizes: '(max-width: 720px) 90vw, 45vw', loading: 'lazy', fit: 'contain' },
    workGallery02: { src: 'assets/images/works/neyva-visual-05.jpeg', alt: 'Street photography by Neyva Visual', altId: 'Fotografi jalanan Neyva Visual', width: 3144, height: 4716, sizes: '(max-width: 720px) 90vw, 45vw', loading: 'lazy', fit: 'contain' }
  }
};

function createResponsivePicture(asset, className) {
  if (!asset?.src) return null;
  const picture = document.createElement('picture');
  picture.className = className;
  picture.dataset.configuredAsset = 'true';
  if (asset.mobileSrc) {
    const mobileSource = document.createElement('source');
    mobileSource.srcset = asset.mobileSrc;
    mobileSource.media = '(max-width: 720px)';
    if (asset.mobileType) mobileSource.type = asset.mobileType;
    picture.append(mobileSource);
  }
  (asset.sources || []).forEach((sourceConfig) => {
    if (!sourceConfig.srcset) return;
    const source = document.createElement('source');
    source.srcset = sourceConfig.srcset;
    if (sourceConfig.type) source.type = sourceConfig.type;
    if (sourceConfig.media) source.media = sourceConfig.media;
    picture.append(source);
  });
  const image = document.createElement('img');
  image.className = `asset-image${asset.fit === 'contain' ? ' asset-image--contain' : ''}`;
  image.src = asset.src;
  if (asset.srcset) image.srcset = asset.srcset;
  if (asset.sizes) image.sizes = asset.sizes;
  image.alt = document.documentElement.lang === 'id' ? (asset.altId || asset.alt || '') : (asset.alt || '');
  image.dataset.altEnglish = asset.alt || '';
  image.dataset.altIndonesian = asset.altId || asset.alt || '';
  if (asset.width) image.width = asset.width;
  if (asset.height) image.height = asset.height;
  image.loading = asset.loading || 'lazy';
  image.decoding = 'async';
  if (asset.fetchPriority) image.fetchPriority = asset.fetchPriority;
  if (asset.position) image.style.objectPosition = asset.position;
  picture.append(image);
  image.addEventListener('error', () => {
    picture.remove();
    const host = picture.parentElement;
    host?.classList.remove('has-real-asset');
    host?.classList.remove('has-real-brand');
    if (host?.dataset.placeholderRole) host.setAttribute('role', host.dataset.placeholderRole);
    if (host?.dataset.placeholderLabel) host.setAttribute('aria-label', host.dataset.placeholderLabel);
  }, { once: true });
  return picture;
}

function mountImageSlots() {
  document.querySelectorAll('.founder-portrait').forEach((host) => { host.dataset.imageSlot = 'founderPortrait'; });
  document.querySelectorAll('.digital-page .dompet-art').forEach((host) => { host.dataset.imageSlot = 'dompetkuScreenshot'; });
  document.querySelectorAll('.digital-page .platform-art').forEach((host) => { host.dataset.imageSlot = 'soraPlatformScreenshot'; });
  document.querySelectorAll('.sora-page .gallery-one').forEach((host) => { host.dataset.imageSlot = 'soraExperience01'; });
  document.querySelectorAll('.sora-page .gallery-two').forEach((host) => { host.dataset.imageSlot = 'soraExperience02'; });
  document.querySelectorAll('.sora-page .gallery-three').forEach((host) => { host.dataset.imageSlot = 'soraExperience03'; });
  document.querySelectorAll('.visual-page .visual-frame-wide').forEach((host) => { host.dataset.imageSlot = 'neyvaVisual01'; });
  document.querySelectorAll('.visual-page .visual-frame:nth-child(2)').forEach((host) => { host.dataset.imageSlot = 'neyvaVisual02'; });
  document.querySelectorAll('.visual-page .visual-frame:nth-child(3)').forEach((host) => { host.dataset.imageSlot = 'neyvaVisual03'; });
  document.querySelectorAll('[data-image-slot]').forEach((host) => {
    if (host.querySelector('[data-configured-asset]')) return;
    const asset = window.NEYVA_ASSET_CONFIG.images[host.dataset.imageSlot];
    const picture = createResponsivePicture(asset, 'asset-picture');
    if (!picture) return;
    if (host.hasAttribute('role')) host.dataset.placeholderRole = host.getAttribute('role');
    if (host.hasAttribute('aria-label')) host.dataset.placeholderLabel = host.getAttribute('aria-label');
    host.removeAttribute('role');
    host.removeAttribute('aria-label');
    host.classList.add('has-real-asset');
    host.append(picture);
  });
}

function mountBrandLogo(host, key) {
  if (host.querySelector('[data-configured-asset]')) return;
  const logoConfig = window.NEYVA_ASSET_CONFIG.logos[key];
  if (!logoConfig?.src) return;
  const fallbackChildren = Array.from(host.childNodes);
  const logoAsset = { ...logoConfig, src: new URL(logoConfig.src, NEYVA_ASSET_BASE).href };
  const picture = createResponsivePicture(logoAsset, 'brand-asset-picture');
  if (!picture) return;
  picture.dataset.brandKey = key;
  if (host.hasAttribute('role')) host.dataset.placeholderRole = host.getAttribute('role');
  if (host.hasAttribute('aria-label')) host.dataset.placeholderLabel = host.getAttribute('aria-label');
  host.removeAttribute('role');
  host.removeAttribute('aria-label');
  host.classList.add('has-real-brand');
  host.replaceChildren(picture);
  picture.querySelector('img')?.addEventListener('error', () => {
    if (!host.querySelector('[data-configured-asset]')) host.replaceChildren(...fallbackChildren);
  }, { once: true });
}

function mountBrandAssets() {
  document.querySelectorAll('.site-header .brand').forEach((host) => mountBrandLogo(host, 'neyvaHorizonOnLight'));
  document.querySelectorAll('.footer-brand').forEach((host) => mountBrandLogo(host, 'neyvaHorizonOnDark'));
  document.querySelectorAll('.ecosystem-visual.digital-visual').forEach((host) => mountBrandLogo(host, 'neyvaDigital'));
  document.querySelectorAll('.ecosystem-visual.sora-visual').forEach((host) => mountBrandLogo(host, 'soraPhotobooth'));
  document.querySelectorAll('.ecosystem-visual.neyva-visual-art').forEach((host) => mountBrandLogo(host, 'neyvaVisual'));
  document.querySelectorAll('.digital-page .unit-wordmark').forEach((host) => mountBrandLogo(host, 'neyvaDigital'));
  document.querySelectorAll('.sora-page .unit-wordmark').forEach((host) => mountBrandLogo(host, 'soraPhotobooth'));
  document.querySelectorAll('.visual-page .unit-wordmark').forEach((host) => mountBrandLogo(host, 'neyvaVisual'));
}

function mountConfiguredAssets() {
  mountBrandAssets();
  mountImageSlots();
  document.querySelectorAll('.asset-image[data-alt-english]').forEach((image) => {
    image.alt = document.documentElement.lang === 'id' ? image.dataset.altIndonesian : image.dataset.altEnglish;
  });
}

function ensureMeta(attribute, key, value) {
  let meta = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attribute, key);
    document.head.append(meta);
  }
  meta.setAttribute('content', value);
}

function refreshSiteMetadata() {
  mountConfiguredAssets();
  const title = document.title || 'Neyva Horizon';
  const description = document.querySelector('meta[name="description"]')?.content || '';
  const pagePath = location.pathname.replace(/\/index\.html$/, '/') || '/';
  const canonical = new URL(`${pagePath}${location.search}`, window.NEYVA_SITE_ORIGIN).href;
  let canonicalLink = document.head.querySelector('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.rel = 'canonical';
    document.head.append(canonicalLink);
  }
  canonicalLink.href = canonical;
  ensureMeta('property', 'og:type', 'website');
  ensureMeta('property', 'og:site_name', 'Neyva Horizon');
  ensureMeta('property', 'og:title', title);
  ensureMeta('property', 'og:description', description);
  ensureMeta('property', 'og:url', canonical);
  ensureMeta('property', 'og:locale', document.documentElement.lang === 'id' ? 'id_ID' : 'en_US');
  ensureMeta('name', 'twitter:card', 'summary');
  ensureMeta('name', 'twitter:title', title);
  ensureMeta('name', 'twitter:description', description);
  const shareImage = window.NEYVA_ASSET_CONFIG.socialImage.src;
  if (shareImage) {
    ensureMeta('property', 'og:image', new URL(shareImage, location.href).href);
    ensureMeta('name', 'twitter:image', new URL(shareImage, location.href).href);
    ensureMeta('name', 'twitter:card', 'summary_large_image');
  }

  if (!document.head.querySelector('link[rel="icon"]')) {
    const icon = document.createElement('link');
    icon.rel = 'icon';
    icon.type = 'image/svg+xml';
    icon.href = location.pathname.includes('/companies/') ? '../assets/icons/neyva-favicon-placeholder.svg' : 'assets/icons/neyva-favicon-placeholder.svg';
    document.head.append(icon);
  }
}

refreshSiteMetadata();
document.addEventListener('languagechange', refreshSiteMetadata);
document.addEventListener('neyva:contentready', refreshSiteMetadata);

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    menuButton.querySelector('.sr-only').textContent = window.neyvaLanguage ? window.neyvaLanguage.text(expanded ? 'Open navigation' : 'Close navigation') : (expanded ? 'Open navigation' : 'Close navigation');
    navigation.classList.toggle('is-open', !expanded);
  });

  navigation.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.querySelector('.sr-only').textContent = window.neyvaLanguage ? window.neyvaLanguage.text('Open navigation') : 'Open navigation';
      navigation.classList.remove('is-open');
      menuButton.focus();
    }
  });
}

document.querySelectorAll('[data-year]').forEach((node) => {
  node.textContent = new Date().getFullYear();
});

