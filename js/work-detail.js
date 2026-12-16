(() => {
  const projects = {
    dompetku: { title:'DompetKu', unit:'Neyva Digital', category:'Owned Digital Product', overview:'A personal finance management application developed as a Neyva Horizon owned product.', description:'DompetKu is part of Neyva Digital’s owned product work. This page provides a place to introduce the product and its purpose. Product screenshots and further approved details can be added when available.', art:'portfolio-art--finance', asset:'dompetkuScreenshot', related:['sora-platform','sora-experiences'] },
    'sora-platform': { title:'Sora Photobooth Platform', unit:'Neyva Digital', category:'Owned Digital Product', overview:'A photobooth management platform developed by Neyva Digital for the Sora Photobooth operation.', description:'The platform is an owned Neyva Horizon digital product that supports Sora Photobooth’s operational technology. It is part of the Sora brand experience, not a separate photobooth business.', art:'portfolio-art--platform', asset:'soraPlatformScreenshot', related:['dompetku','sora-experiences'] },
    'sora-experiences': { title:'Photobooth Experiences', unit:'Sora Photobooth', category:'Portfolio placeholder', overview:'A placeholder for future Sora Photobooth experience stories.', description:'No event images or specific client project details have been supplied. This page is a prepared structure only and does not represent a confirmed event or client engagement.', art:'portfolio-art--sora', asset:'soraExperience01', related:['sora-platform','dompetku'] },
    'neyva-visual': { title:'Photography Portfolio', unit:'Neyva Visual', category:'Photography Portfolio', overview:'A selection of architecture and street photography by Neyva Visual.', description:'This portfolio presents architecture and street photography by Neyva Visual.', art:'portfolio-art--visual', asset:'neyvaVisual01', related:['sora-experiences','dompetku'] }
  };
  const params = new URLSearchParams(location.search);
  const id = params.get('item');
  const project = Object.hasOwn(projects, id) ? projects[id] : null;
  const root = document.querySelector('#work-detail');
  if (!root) return;
  const itemUrl = (key) => `work.html?item=${encodeURIComponent(key)}`;
  const itemNames = Object.fromEntries(Object.entries(projects).map(([key, item]) => [key, item.title]));
  const visualGallerySlots = id === 'neyva-visual' ? ['data-image-slot="workGallery01"', 'data-image-slot="workGallery02"'] : ['', ''];

  if (!project) {
    root.innerHTML = '<section class="work-not-found"><p class="eyebrow">NEYVA HORIZON</p><h1>This work item could not be found.</h1><a class="text-link" href="works.html">Back to works <span aria-hidden="true">↗</span></a></section>';
  } else {
    root.innerHTML = `<a class="back-link" href="works.html">← Back to works</a>
      <header class="work-detail-heading"><p class="eyebrow">${project.unit} / ${project.category}</p><h1>${project.title}</h1><p class="work-overview">${project.overview}</p></header>
      <div class="work-detail-image ${project.art}" data-image-slot="${project.asset}" role="img" aria-label="An image placeholder will be replaced when approved assets are supplied."><span class="placeholder-tag">IMAGE PLACEHOLDER</span><span class="portfolio-mark" aria-hidden="true">NH</span></div>
      <section class="work-detail-copy"><p class="eyebrow">PROJECT DESCRIPTION</p><div><h2>Project overview</h2><p>${project.description}</p></div></section>
      <section class="work-gallery"><p class="eyebrow">VISUAL GALLERY</p><div class="work-gallery-grid"><div class="gallery-slot" ${visualGallerySlots[0]} role="img" aria-label="Related project image placeholder"><span class="placeholder-tag">GALLERY IMAGE PLACEHOLDER</span></div><div class="gallery-slot" ${visualGallerySlots[1]} role="img" aria-label="Related project image placeholder"><span class="placeholder-tag">GALLERY IMAGE PLACEHOLDER</span></div></div></section>
      <section class="related-works"><p class="eyebrow">RELATED WORKS</p><div>${project.related.map((key) => `<a class="related-link" href="${itemUrl(key)}"><span>${itemNames[key]}</span><span aria-hidden="true">↗</span></a>`).join('')}</div></section>
      <section class="page-cta"><p class="eyebrow">HAVE A RELATED IDEA?</p><h2>Let's create something<br><em>meaningful.</em></h2><a class="text-link" href="contact.html">Contact Neyva Horizon <span aria-hidden="true">↗</span></a></section>`;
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
