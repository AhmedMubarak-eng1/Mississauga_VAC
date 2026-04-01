(function(){
  const cfg = window.SITE_CONFIG || {};
  const path = location.pathname.split('/').pop() || 'index.html';
  const rawEmail = ((cfg.emailHref || '').replace(/^mailto:/,'') || cfg.emailDisplay || '').trim();
  const validFormEmail = rawEmail && !/replace-with-email/i.test(rawEmail) && rawEmail.includes('@');

  function active(url){
    return path === url ? 'style="background:rgba(255,255,255,.12)"' : '';
  }

  const catNav = (cfg.headerCategories || []).map(item => {
    const cls = item.accent ? 'accent' : '';
    return `<a class="${cls}" ${active(item.href)} href="${item.href}">${item.label}</a>`;
  }).join('');

  const utilityLinks = (cfg.quickLinks || []).map(item => `<a href="${item.href}">${item.label}</a>`).join('');

  const headerHtml = `
    <div class="topline">
      <div class="container topline-inner">
        <div><strong>${cfg.businessName}</strong> • Official Miele Dealer • Since ${cfg.foundedYear} • Central Vacuum Specialists</div>
        <div class="topline-links">
          <a href="${cfg.phoneHref}">${cfg.phoneDisplay}</a>
          <a href="${cfg.googleMapsUrl}" target="_blank" rel="noopener">Directions</a>
          <a href="request-quote.html">Request a Quote</a>
        </div>
      </div>
    </div>
    <header class="site-header">
      <div class="container brand-row">
        <a class="brand" href="index.html" aria-label="${cfg.businessName}">
          <img src="logo.svg" alt="${cfg.businessName} logo">
          <div>
            <div class="brand-name">${cfg.businessName}</div>
            <div class="brand-sub">Sales • Repairs • Miele Warranty Service • Central Vacuum Expertise</div>
          </div>
        </a>
        <div class="header-actions">
          <form class="search-shell" action="vacuum-sales.html">
            <span>🔎</span>
            <input type="search" name="q" placeholder="Search vacuums, bags, filters, parts, and accessories">
            <button type="submit">Search</button>
          </form>
          <a class="btn btn-secondary" href="${cfg.phoneHref}">Call Now</a>
          <a class="btn btn-primary" href="request-quote.html">Request a Quote</a>
        </div>
      </div>
      <nav class="category-nav" aria-label="Primary retail categories">
        <div class="container">${catNav}</div>
      </nav>
      <div class="utility-nav">
        <div class="container">
          <div class="utility-links">${utilityLinks}</div>
          <div class="notice-badges">
            <span class="badge">Serving Since ${cfg.foundedYear}</span>
            <span class="badge">Home Visits Available</span>
            <span class="badge">Official Miele Dealer</span>
          </div>
        </div>
      </div>
    </header>
  `;

  const footerHtml = `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="brand">
              <img src="logo.svg" alt="${cfg.businessName} logo">
              <div>
                <div class="brand-name">${cfg.businessName}</div>
                <div class="brand-sub">Serving Mississauga since ${cfg.foundedYear} with vacuum sales, repairs, parts, and central vacuum service.</div>
              </div>
            </div>
            <p class="mt-1">We help homeowners across ${cfg.serviceAreas.join(', ')} with Miele sales, Miele warranty repairs, all-brand service, parts and accessories, and complete central vacuum support for new and existing homes.</p>
          </div>
          <div>
            <h4>Shop</h4>
            <div class="footer-links">
              <a href="vacuum-sales.html">Vacuums</a>
              <a href="miele.html">Official Miele Dealer</a>
              <a href="parts-accessories.html">Parts & Accessories</a>
              <a href="sale.html">Sale Items</a>
            </div>
          </div>
          <div>
            <h4>Services</h4>
            <div class="footer-links">
              <a href="repairs-service.html">Repairs & Service</a>
              <a href="central-vacuum.html">Central Vacuum Services</a>
              <a href="request-quote.html">Request a Quote</a>
              <a href="help-centre.html">Help Centre</a>
            </div>
          </div>
          <div>
            <h4>Visit Us</h4>
            <div class="footer-links">
              <a href="${cfg.phoneHref}">${cfg.phoneDisplay}</a>
              <a href="${cfg.emailHref}">${cfg.emailDisplay}</a>
              <a href="${cfg.googleMapsUrl}" target="_blank" rel="noopener">${cfg.addressLine1}<br>${cfg.addressLine2}</a>
              <span>${cfg.hours.weekdays}</span>
              <span>${cfg.hours.saturday}</span>
              <span>${cfg.hours.sunday}</span>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <div>© <span id="year"></span> ${cfg.businessName}. All rights reserved.</div>
          <div>Serving ${cfg.serviceAreas.join(', ')}.</div>
        </div>
      </div>
    </footer>
  `;

  document.querySelectorAll('[data-site-header]').forEach(el => el.innerHTML = headerHtml);
  document.querySelectorAll('[data-site-footer]').forEach(el => el.innerHTML = footerHtml);

  const year = document.getElementById('year');
  if(year) year.textContent = new Date().getFullYear();

  document.querySelectorAll('[data-phone]').forEach(el => { el.href = cfg.phoneHref; el.textContent = cfg.phoneDisplay; });
  document.querySelectorAll('[data-email]').forEach(el => { el.href = cfg.emailHref; el.textContent = cfg.emailDisplay; });
  document.querySelectorAll('[data-address-single]').forEach(el => el.textContent = cfg.addressSingleLine);
  document.querySelectorAll('[data-hours-weekdays]').forEach(el => el.textContent = cfg.hours.weekdays);
  document.querySelectorAll('[data-hours-saturday]').forEach(el => el.textContent = cfg.hours.saturday);
  document.querySelectorAll('[data-hours-sunday]').forEach(el => el.textContent = cfg.hours.sunday);
  document.querySelectorAll('[data-reviews-link]').forEach(el => el.href = cfg.googleReviewsUrl);
  document.querySelectorAll('[data-maps-link]').forEach(el => el.href = cfg.googleMapsUrl);
  document.querySelectorAll('[data-map-embed]').forEach(el => el.src = cfg.mapEmbedUrl);
  document.querySelectorAll('[data-founded-year]').forEach(el => el.textContent = cfg.foundedYear);

  document.querySelectorAll('[data-category-cards]').forEach(mount => {
    mount.innerHTML = (cfg.categoryCards || []).map(item => `
      <a class="category-tile" href="${item.link}">
        <div class="category-icon"><img src="${item.image}" alt="${item.title}"></div>
        <div>
          <div class="category-title">${item.title}</div>
          <div class="category-count">${item.count}</div>
        </div>
      </a>
    `).join('');
  });

  function renderProducts(products, mount){
    mount.innerHTML = products.map(p => `
      <article class="product-card" data-category="${p.category}" data-brand="${p.brand}">
        <div class="product-media">
          <span class="product-badge">${p.category}</span>
          <img src="${p.image}" alt="${p.name}">
        </div>
        <div class="product-body">
          <div class="product-brand">${p.brand}</div>
          <div class="product-title">${p.name}</div>
          <div class="product-desc">${p.desc}</div>
          <div class="product-best"><strong>Best for:</strong> ${p.bestFor || ''}</div>
          <div class="product-tags">
            ${(p.tags||[]).map(tag => `<span class="tag">${tag}</span>`).join('')}
          </div>
          <details class="product-details">
            <summary>View main features & included attachments</summary>
            <div class="product-detail-copy">
              <div class="product-detail-section">
                <h4>Main features</h4>
                <ul>${(p.features || []).map(item => `<li>${item}</li>`).join('')}</ul>
              </div>
              <div class="product-detail-section">
                <h4>Included attachments</h4>
                <ul>${(p.attachments || []).map(item => `<li>${item}</li>`).join('')}</ul>
              </div>
            </div>
          </details>
          <div class="product-footer">
            <div class="price">${p.price}</div>
            <a class="btn btn-secondary" href="request-quote.html">Call to Order</a>
          </div>
        </div>
      </article>
    `).join('');
  }

  document.querySelectorAll('[data-product-grid]').forEach(mount => {
    const type = mount.getAttribute('data-product-grid');
    let items = cfg.featuredProducts || [];
    if(type === 'miele'){ items = items.filter(p => p.brand === 'Miele'); }
    if(type === 'featured'){ items = items.slice(0, 8); }
    if(type === 'sale'){ items = items.slice(0, 4); }
    renderProducts(items, mount);
  });

  const q = new URLSearchParams(location.search).get('q');
  const vacuumGrid = document.querySelector('[data-product-grid="all"]');
  const chips = document.querySelectorAll('.filter-chip');
  function applyFilter(kind){
    let items = cfg.featuredProducts || [];
    if(q){
      const term = q.toLowerCase();
      items = items.filter(p =>
        p.name.toLowerCase().includes(term) ||
        p.brand.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        p.desc.toLowerCase().includes(term) ||
        (p.tags || []).join(' ').toLowerCase().includes(term)
      );
    }
    if(kind && kind !== 'all'){
      items = items.filter(p =>
        p.category.toLowerCase().includes(kind) ||
        p.brand.toLowerCase().includes(kind) ||
        (p.tags || []).join(' ').toLowerCase().includes(kind)
      );
    }
    if(vacuumGrid) renderProducts(items, vacuumGrid);
    chips.forEach(chip => chip.classList.toggle('active', chip.dataset.filter === (kind || 'all')));
  }
  chips.forEach(chip => chip.addEventListener('click', () => applyFilter(chip.dataset.filter)));
  if(vacuumGrid) applyFilter('all');

  document.querySelectorAll('[data-testimonials]').forEach(mount => {
    mount.innerHTML = (cfg.testimonials || []).map(item => `
      <article class="review-card">
        <div class="stars">★★★★★</div>
        <p>“${item.quote}”</p>
        <strong>${item.author}</strong>
      </article>
    `).join('');
  });

  const faqMount = document.querySelector('[data-faqs]');
  if(faqMount){
    faqMount.innerHTML = (cfg.faqs || []).map((item, idx) => `
      <article class="faq-item ${idx===0 ? 'open' : ''}">
        <button class="faq-q">${item.q}<span>+</span></button>
        <div class="faq-a"><p>${item.a}</p></div>
      </article>
    `).join('');
  }
  document.addEventListener('click', function(e){
    const btn = e.target.closest('.faq-q');
    if(btn) btn.parentElement.classList.toggle('open');
  });

  document.querySelectorAll('form[data-mailto-form]').forEach(form => {
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const fd = new FormData(form);
      const subject = fd.get('subject') || 'Website inquiry';
      const body = Array.from(fd.entries())
        .filter(([k]) => k !== 'subject')
        .map(([k,v]) => `${k}: ${v}`)
        .join('\n');
      window.location.href = `mailto:${rawEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  });

  document.querySelectorAll('form[data-formsubmit-form]').forEach(form => {
    if(validFormEmail){
      form.setAttribute('action', `https://formsubmit.co/${rawEmail}`);
      form.setAttribute('method', 'POST');
      form.setAttribute('enctype', 'multipart/form-data');
      const nextInput = form.querySelector('input[name="_next"]');
      if(nextInput) nextInput.value = `${location.origin}${location.pathname.replace(/[^/]*$/, '')}thanks.html`;
    }
    form.addEventListener('submit', function(e){
      if(!validFormEmail){
        e.preventDefault();
        alert('Before the quote or contact form can send submissions, update the email address in site-config.js.');
      }
    });
  });

  document.querySelectorAll('input[type="file"]').forEach(input => {
    const output = input.closest('form')?.querySelector('[data-file-list]');
    input.addEventListener('change', () => {
      if(!output) return;
      const files = Array.from(input.files || []);
      output.textContent = files.length ? files.map(f => f.name).join(', ') : 'No files selected yet.';
    });
  });
})();
