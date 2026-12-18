(() => {
  const projects = {
    dompetku: { title:'DompetKu', unit:'Neyva Digital', category:'Digital Product / Personal Finance', overview:'DompetKu is a personal finance management application developed by Neyva Digital as a Neyva Horizon owned product.', description:'The product focuses on everyday money management: recording income and expenses, keeping transactions organized, and reviewing personal finances in one place. Its purpose is to make routine financial tracking clearer and easier to follow.', art:'portfolio-art--finance', asset:'dompetkuScreenshot', related:['sora-platform'], ctaEyebrow:'PRODUCT QUESTIONS', ctaHeading:'Questions about DompetKu?', ctaLink:'Ask about DompetKu' },
    'sora-platform': { title:'Sora Photobooth Platform', unit:'Neyva Digital', category:'Technology Platform / Sora Photobooth', overview:'An operational management platform developed by Neyva Digital to support the Sora Photobooth operation.', description:'Sora Photobooth Platform is a Neyva Horizon owned digital product. Neyva Digital develops the platform technology that supports operations behind Sora Photobooth, the customer-facing photobooth unit. It is a supporting platform, not a separate photobooth business.', art:'portfolio-art--platform', asset:'soraPlatformScreenshot', related:['dompetku'], ctaEyebrow:'PLATFORM QUESTIONS', ctaHeading:'Want to know more?', ctaLink:'Ask about the platform' },
    'sora-experiences': { title:'Photobooth Experiences', unit:'Sora Photobooth', category:'Portfolio placeholder', overview:'A placeholder for future Sora Photobooth experience stories.', description:'No event images or specific client project details have been supplied. This page is a prepared structure only and does not represent a confirmed event or client engagement.', art:'portfolio-art--sora', asset:'soraExperience01', related:['sora-platform'], ctaEyebrow:'SORA INQUIRIES', ctaHeading:'Planning an occasion?', ctaLink:'Ask Sora a question' },
    'neyva-visual': { title:'Photography Portfolio', unit:'Neyva Visual', category:'Photography / Visual Production', overview:'A selection of architecture and street photography from Neyva Visual, presented as studies in light, structure, and everyday scenes.', description:'Neyva Visual approaches photography by observing the subject and finding a considered visual direction. This collection brings together architectural forms and street scenes; the gallery presents five selected photographs.', art:'portfolio-art--visual', asset:'neyvaVisual01', galleryAssets:['neyvaVisual02','neyvaVisual03','workGallery01','workGallery02'], galleryAlt:'Neyva Visual portfolio photograph', related:[], ctaEyebrow:'PHOTOGRAPHY & COLLABORATION', ctaHeading:'Have a story to tell?', ctaLink:'Discuss a photography collaboration' }
  };
  const params = new URLSearchParams(location.search);
  const id = params.get('item');
  const project = Object.hasOwn(projects, id) ? projects[id] : null;
  const root = document.querySelector('#work-detail');
  if (!root) return;
  const itemUrl = (key) => `work.html?item=${encodeURIComponent(key)}`;
  const itemNames = Object.fromEntries(Object.entries(projects).map(([key, item]) => [key, item.title]));
  const galleryMarkup = project?.galleryAssets?.length ? `<section class="work-gallery"><p class="eyebrow">VISUAL GALLERY</p><div class="work-gallery-grid">${project.galleryAssets.map((asset) => `<div class="gallery-slot" data-image-slot="${asset}" role="img" aria-label="${project.galleryAlt}"><span class="placeholder-tag">GALLERY IMAGE PLACEHOLDER</span></div>`).join('')}</div></section>` : '';

  if (!project) {
    root.innerHTML = '<section class="work-not-found"><p class="eyebrow">NEYVA HORIZON</p><h1>This work item could not be found.</h1><a class="text-link" href="works.html">Back to works <span aria-hidden="true">↗</span></a></section>';
  } else {
    root.innerHTML = `<a class="back-link" href="works.html">← Back to works</a>
      <header class="work-detail-heading"><p class="eyebrow">${project.unit} / ${project.category}</p><h1>${project.title}</h1><p class="work-overview">${project.overview}</p></header>
      <div class="work-detail-image ${project.art}" data-image-slot="${project.asset}" role="img" aria-label="An image placeholder will be replaced when approved assets are supplied."><span class="placeholder-tag">IMAGE PLACEHOLDER</span><span class="portfolio-mark" aria-hidden="true">NH</span></div>
      <section class="work-detail-copy"><p class="eyebrow">PROJECT DESCRIPTION</p><div><h2>Project overview</h2><p>${project.description}</p></div></section>
      ${galleryMarkup}
      ${project.related.length ? `<section class="related-works"><p class="eyebrow">RELATED WORKS</p><div>${project.related.map((key) => `<a class="related-link" href="${itemUrl(key)}"><span>${itemNames[key]}</span><span aria-hidden="true">↗</span></a>`).join('')}</div></section>` : ''}
      <section class="page-cta"><p class="eyebrow">${project.ctaEyebrow}</p><h2>${project.ctaHeading}</h2><a class="text-link" href="contact.html#contact-form">${project.ctaLink} <span aria-hidden="true">↗</span></a></section>`;
  }
  document.title = window.neyvaLanguage ? window.neyvaLanguage.text(project ? `${project.title} — Neyva Horizon` : 'Work — Neyva Horizon') : (project ? `${project.title} — Neyva Horizon` : 'Work — Neyva Horizon');
  document.dispatchEvent(new Event('neyva:contentready'));
  if (window.neyvaLanguage) window.neyvaLanguage.translateTree(root, window.neyvaLanguage.get());
  document.addEventListener('languagechange', (event) => {
    window.neyvaLanguage.translateTree(root, event.detail.language);
    document.title = window.neyvaLanguage.text(project ? `${project.title} — Neyva Horizon` : 'Work — Neyva Horizon');
  });
  window.neyvaProjects = projects;
})();
