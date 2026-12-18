(() => {
  const items = [
    { id:'dompetku', unit:'Neyva Digital', category:'digital', title:'DompetKu', type:'DIGITAL PRODUCT / NEYVA DIGITAL', description:'A personal finance management application developed by Neyva Digital as a Neyva Horizon owned product.', art:'portfolio-art--finance', placeholder:'PRODUCT SCREENSHOT PLACEHOLDER', asset:'dompetkuScreenshot' },
    { id:'sora-platform', unit:'Neyva Digital', category:'digital', title:'Sora Photobooth Platform', type:'TECHNOLOGY PLATFORM / SORA PHOTOBOOTH', description:'An operational management platform developed by Neyva Digital to support Sora Photobooth.', art:'portfolio-art--platform', placeholder:'PRODUCT SCREENSHOT PLACEHOLDER', asset:'soraPlatformScreenshot' },
    { id:'sora-experiences', unit:'Sora Photobooth', category:'sora', title:'Photobooth Experiences', type:'PORTFOLIO PLACEHOLDER', description:'Placeholder for photobooth experience work. No event imagery or specific client project has been supplied.', art:'portfolio-art--sora', placeholder:'EVENT IMAGE PLACEHOLDER', asset:'soraExperience01' },
    { id:'neyva-visual', unit:'Neyva Visual', category:'visual', title:'Photography Portfolio', type:'PHOTOGRAPHY / NEYVA VISUAL', description:'A collection featuring architecture and street photography from Neyva Visual.', art:'portfolio-art--visual', placeholder:'PORTFOLIO IMAGE PLACEHOLDER', asset:'neyvaVisual01' }
  ];

  const grid = document.querySelector('#portfolio-grid');
  const filters = [...document.querySelectorAll('[data-filter]')];
  if (!grid) return;
  let activeFilter = 'all';

  function render() {
    const shown = items.filter((item) => activeFilter === 'all' || item.category === activeFilter);
    grid.innerHTML = shown.map((item) => `<article class="portfolio-card" data-category="${item.category}">
      <a class="portfolio-card-link" href="work.html?item=${encodeURIComponent(item.id)}" aria-label="View details: ${item.title}">
        <div class="portfolio-image ${item.art}" data-image-slot="${item.asset}" role="img" aria-label="${item.placeholder}"><span class="placeholder-tag">${item.placeholder}</span><span class="portfolio-mark" aria-hidden="true">NH</span></div>
        <div class="portfolio-meta"><span>${item.unit}</span><span>${item.type}</span></div><h2>${item.title}</h2><p>${item.description}</p><span class="text-link">View details <span aria-hidden="true">↗</span></span>
      </a></article>`).join('');
    if (window.neyvaLanguage) window.neyvaLanguage.translateTree(grid, window.neyvaLanguage.get());
    document.dispatchEvent(new Event('neyva:contentready'));
  }

  filters.forEach((button) => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    filters.forEach((filter) => filter.setAttribute('aria-pressed', String(filter === button)));
    render();
  }));
  document.addEventListener('languagechange', render);
  window.neyvaWorks = { items, getFilter: () => activeFilter };
  render();
})();
