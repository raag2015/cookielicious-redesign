/* ============================================================================
   COOKIELICIOUS — INTERACTIVE ATELIER ENGINE
   All product data, rules, quotes, FAQs & dates sourced faithfully from
   https://cookielicious-concept.vercel.app/
   ============================================================================ */

(() => {
  'use strict';

  /* --------------------------------------------------------------------------
     1. DATA CATALOGUE (Single Source of Truth)
     -------------------------------------------------------------------------- */
  const PERMANENT_FIVE = [
    {
      id: 'kinder',
      num: '01',
      name: 'Kinder Bueno Nutella',
      badge: 'Best-seller',
      price: 8,
      miniPrice: 4.5,
      heroImg: 'images/hero-editorial.jpg',
      img: 'images/cookie-kinder.jpg',
      heroDesc: 'Our best-seller. Choc-chip vanilla dough with a Nutella and Kinder Bueno centre.',
      desc: 'Choc-chip vanilla dough, Nutella and Kinder Bueno centre, Kinder Bueno on top.',
      profile: 'Roasted hazelnut, milk chocolate & crisp wafer',
      dough: 'Choc-chip vanilla dough'
    },
    {
      id: 'pistachio',
      num: '02',
      name: 'Dubai Choc Pistachio',
      badge: 'Fan favourite',
      price: 8.5,
      miniPrice: 4.5,
      heroImg: 'images/cookie-pistachio.jpg',
      img: 'images/cookie-pistachio.jpg',
      heroDesc: 'Crunchy kataifi and pistachio cream, baked into choc-chip vanilla dough.',
      desc: 'Choc-chip vanilla dough with a kataifi and pistachio cream centre.',
      profile: 'Silky pistachio cream & toasted kataifi crunch',
      dough: 'Choc-chip vanilla dough'
    },
    {
      id: 'biscoff',
      num: '03',
      name: 'Caramilk Biscoff',
      badge: 'Caramel lovers',
      price: 8,
      miniPrice: 4.5,
      heroImg: 'images/cookie-biscoff.jpg',
      img: 'images/cookie-biscoff.jpg',
      heroDesc: 'Caramilk chunks through vanilla dough, with a Biscoff spread centre.',
      desc: 'Vanilla dough with Caramilk chunks and a Biscoff spread centre.',
      profile: 'Caramelised blonde chocolate & spiced speculoos',
      dough: 'Vanilla dough with Caramilk chunks'
    },
    {
      id: 'cnc',
      num: '04',
      name: 'Cookies & Cream',
      badge: 'Best-seller',
      price: 8,
      miniPrice: 4.5,
      heroImg: 'images/cookie-cnc.jpg',
      img: 'images/cookie-cnc.jpg',
      heroDesc: 'White choc chips, Oreo pieces and a soft Oreo cream centre.',
      desc: 'Vanilla dough, white choc chips, Oreo pieces and an Oreo cream centre.',
      profile: 'Velvety vanilla cream & dark cocoa biscuit',
      dough: 'Vanilla dough with white choc chips'
    },
    {
      id: 'chip',
      num: '05',
      name: 'Classic Choc-Chip',
      badge: 'The original',
      price: 8,
      miniPrice: 4.5,
      heroImg: 'images/cookie-chip.jpg',
      img: 'images/cookie-chip.jpg',
      heroDesc: 'Vanilla dough loaded with milk choc chips and Cadbury chunks.',
      desc: 'Vanilla dough loaded with milk choc chips and Cadbury chunks.',
      profile: 'Golden buttered crumb & melted milk chocolate',
      dough: 'Vanilla dough with Cadbury chunks'
    }
  ];

  const EXTRAS = [
    {
      id: 'brownie',
      name: 'Dubai Choc Brownie',
      price: 9.5,
      img: 'images/extra-brownie.jpg',
      unitLabel: 'Single slice'
    },
    {
      id: 'pie',
      name: 'Loaded Cookie Pie',
      price: 20,
      img: 'images/extra-pie.jpg',
      unitLabel: 'Single slice'
    },
    {
      id: 'pod',
      name: 'Cookie Pod',
      price: 4.5,
      img: 'images/extra-pod.jpg',
      unitLabel: 'Single cup'
    }
  ];

  const REVIEWS = [
    'the best cookies I have ever eaten',
    'perfect combo of crunch on the outside and gooey on the inside',
    'Always so generous with the topping and filling',
    'They look amazing but somehow taste even better',
    '10/10 everytime!! soo yummy and so soft',
    'They are the best in the city',
    'thank you for making fun GF ones',
    'The best gluten free cookies I’ve tried',
    'arrived safe and sound and just as delicious as the last batch',
    'your cookies are absolute stand outs!',
    'totally worth the wait',
    'Obsessed with your cookies. 10/10'
  ];

  const FAQS = [
    {
      q: 'How do I keep them fresh?',
      a: 'Keep them at room temperature in an airtight container for 5 to 7 days. They also freeze well for up to 3 months.'
    },
    {
      q: 'How do I warm them up?',
      a: 'Warm an original for 15 to 20 seconds and a mini for 10 to 15 seconds, and the middle goes gooey again.'
    },
    {
      q: 'What about allergies?',
      a: 'Cookies contain or may contain nuts, gluten, dairy, eggs and soy. Everything is made in a shared kitchen, so nut-free cannot be guaranteed. Please get in touch before ordering if you have an allergy.'
    },
    {
      q: 'Are the gluten-free cookies safe for coeliacs?',
      a: 'Gluten-free cookies are baked in the same kitchen, so cross-contact is possible. They are not suitable for coeliacs or severe intolerances.'
    },
    {
      q: 'Can I add a message?',
      a: 'Yes. Toppers say happy birthday, happy anniversary or merry Christmas, for A$2.'
    },
    {
      q: 'Do you cater events?',
      a: 'Yes, for birthdays, weddings and corporate events, with full-size and mini cookies, individual packaging and gluten-free options.'
    }
  ];

  const TOPPERS = [
    { value: '', label: 'No topper' },
    { value: 'Happy birthday', label: 'Happy birthday (+A$2)' },
    { value: 'Happy anniversary', label: 'Happy anniversary (+A$2)' },
    { value: 'Merry Christmas', label: 'Merry Christmas (+A$2)' }
  ];

  /* --------------------------------------------------------------------------
     2. STATE
     -------------------------------------------------------------------------- */
  const state = {
    heroSlide: 0,
    size: 'original', // 'original' | 'mini'
    fulfil: 'pickup', // 'pickup' | 'delivery' | 'postage'
    cart: [],         // array of { key, id, name, variant, unitPrice, img, qty }
    topper: '',
    date: '',
    customerName: '',
    mobile: '',
    note: '',
    reviewIdx: 0
  };

  /* --------------------------------------------------------------------------
     3. UTILITIES
     -------------------------------------------------------------------------- */
  const fmt = (n) => {
    const rounded = Math.round(n * 100) / 100;
    return Number.isInteger(rounded) ? `A$${rounded}` : `A$${rounded.toFixed(2)}`;
  };

  const escapeHtml = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  let toastTimer;
  const showToast = (msg) => {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2800);
  };

  const getProductById = (id) =>
    PERMANENT_FIVE.find((c) => c.id === id) || EXTRAS.find((e) => e.id === id);

  const isClosureDate = (dateStr) => {
    if (!dateStr) return null;
    const [, mStr, dStr] = dateStr.split('-');
    const m = parseInt(mStr, 10);
    const d = parseInt(dStr, 10);
    if ((m === 12 && d >= 25) || (m === 1 && d <= 3)) {
      return 'Christmas break (25 Dec – 3 Jan)';
    }
    if (m === 1 && d >= 14 && d <= 24) {
      return 'Summer break (14 – 24 Jan)';
    }
    return null;
  };

  /* --------------------------------------------------------------------------
     4. CART LOGIC & FULFILMENT VALIDATION
     -------------------------------------------------------------------------- */
  const addToCart = (id, variantOverride = null) => {
    const product = getProductById(id);
    if (!product) return;

    const isCookie = PERMANENT_FIVE.some((c) => c.id === id);
    const variant = isCookie ? (variantOverride || state.size) : 'single';
    const unitPrice = isCookie
      ? (variant === 'mini' ? product.miniPrice : product.price)
      : product.price;

    const key = `${id}__${variant}`;
    const existing = state.cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        key,
        id: product.id,
        name: product.name,
        variant,
        unitPrice,
        img: product.img,
        qty: 1
      });
    }

    renderBoxUI();
    renderCabinetCounts();
    const label = isCookie ? `${product.name} (${variant === 'mini' ? 'Mini' : 'Original'})` : product.name;
    showToast(`Added ${label} to your box`);
  };

  const changeQty = (key, delta) => {
    const idx = state.cart.findIndex((i) => i.key === key);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
    renderBoxUI();
    renderCabinetCounts();
    if (document.getElementById('boxDrawer').classList.contains('is-open')) {
      renderDrawer();
    }
  };

  const removeOneById = (id) => {
    const item = state.cart.find((i) => i.id === id);
    if (item) changeQty(item.key, -1);
  };

  const getCartMetrics = () => {
    let totalCount = 0;
    let subtotal = 0;
    let originals = 0;
    let minisAndPods = 0;
    let pies = 0;
    let brownies = 0;

    for (const item of state.cart) {
      totalCount += item.qty;
      subtotal += item.qty * item.unitPrice;
      if (item.id === 'pie') pies += item.qty;
      else if (item.id === 'brownie') brownies += item.qty;
      else if (item.id === 'pod' || item.variant === 'mini') minisAndPods += item.qty;
      else originals += item.qty;
    }

    return { totalCount, subtotal, originals, minisAndPods, pies, brownies };
  };

  const evaluateBoxRule = () => {
    const { totalCount, subtotal, originals, minisAndPods, pies } = getCartMetrics();
    if (totalCount === 0) {
      return {
        ready: false,
        message: 'Pickup starts at 3 originals, 6 minis or pods, or 1 cookie pie.'
      };
    }

    if (state.fulfil === 'pickup') {
      if (pies >= 1 || originals >= 3 || minisAndPods >= 6) {
        return {
          ready: true,
          message: `Your box is ready to wrap. ${totalCount} ${totalCount === 1 ? 'treat' : 'treats'}, ${fmt(subtotal)}.`
        };
      }
      if (originals > 0 && minisAndPods === 0) {
        const need = 3 - originals;
        return { ready: false, message: `Pickup starts at 3 originals. Add ${need} more.` };
      }
      const need = 6 - minisAndPods;
      return { ready: false, message: `Minis and pods start at 6 for pickup. Add ${need} more.` };
    }

    // Delivery or Express Post: originals in packs of 4, 6 or 8+; minis/pods in packs of 8, 12 or 16+
    const modeLabel = state.fulfil === 'delivery' ? 'Delivery' : 'Postage';
    const origOk = originals === 0 || originals === 4 || originals === 6 || originals >= 8;
    const miniOk = minisAndPods === 0 || minisAndPods === 8 || minisAndPods === 12 || minisAndPods >= 16;

    if (origOk && miniOk && (originals > 0 || minisAndPods > 0 || pies > 0)) {
      return {
        ready: true,
        message: `Your box is ready to wrap. ${totalCount} ${totalCount === 1 ? 'treat' : 'treats'}, ${fmt(subtotal)}.`
      };
    }

    if (!origOk) {
      const target = originals < 4 ? 4 : originals < 6 ? 6 : 8;
      return {
        ready: false,
        message: `${modeLabel} goes in packs of 4, 6 or 8+ originals. Add ${target - originals} more.`
      };
    }

    const target = minisAndPods < 8 ? 8 : minisAndPods < 12 ? 12 : 16;
    return {
      ready: false,
      message: `${modeLabel} goes in packs of 8, 12 or 16+ minis and pods. Add ${target - minisAndPods} more.`
    };
  };

  /* --------------------------------------------------------------------------
     5. RENDERING
     -------------------------------------------------------------------------- */
  const renderMenu = () => {
    const grid = document.getElementById('menuGrid');
    if (!grid) return;

    const cardsHtml = PERMANENT_FIVE.map((c, idx) => `
      <article class="cookie-card reveal reveal-delay-${idx % 3}">
        <div class="cookie-card__media" data-open-qv="${c.id}" role="button" tabindex="0" aria-label="View details for ${escapeHtml(c.name)}">
          <img src="${c.img}" alt="${escapeHtml(c.name)} loaded cookie" loading="eager" />
          <span class="cookie-card__num tabular">${c.num}</span>
          <span class="cookie-card__badge">${escapeHtml(c.badge)}</span>
          <span class="cookie-card__hover-cta">Inspect tasting notes</span>
        </div>
        <div class="cookie-card__head">
          <h3 class="cookie-card__name">${escapeHtml(c.name)}</h3>
          <span class="cookie-card__price tabular">${fmt(c.price)}</span>
        </div>
        <p class="cookie-card__desc">${escapeHtml(c.desc)}</p>
        <div class="cookie-card__foot">
          <span class="cookie-card__subprice tabular">Mini ${fmt(c.miniPrice)}</span>
          <div class="cookie-card__actions">
            <button class="btn btn--link" type="button" data-open-qv="${c.id}">Details</button>
            <button class="btn btn--dark btn--sm" type="button" data-add-cookie="${c.id}">Add to box</button>
          </div>
        </div>
      </article>
    `).join('');

    const specialsCard = `
      <article class="specials-card reveal reveal-delay-2">
        <div class="specials-card__top">
          <svg class="specials-card__crest" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <circle cx="24" cy="24" r="22" stroke="currentColor" stroke-width="0.9" />
            <path d="M24 10L26.9 21.1L38 24L26.9 26.9L24 38L21.1 26.9L10 24L21.1 21.1L24 10Z" stroke="currentColor" stroke-width="0.9" />
          </svg>
          <span class="eyebrow eyebrow--light">Limited Edition</span>
          <h3 class="specials-card__title">Plus this month&rsquo;s <em>specials</em></h3>
          <p class="specials-card__copy">Five limited flavours each month and a market exclusive at every stall. When they&rsquo;re gone, they&rsquo;re gone.</p>
        </div>
        <div class="specials-card__bottom">
          <a href="https://www.instagram.com/cookieliciousperth/" target="_blank" rel="noopener noreferrer" class="btn btn--link btn--link-light">
            See this month&rsquo;s menu on Instagram &nearr;
          </a>
        </div>
      </article>
    `;

    grid.innerHTML = cardsHtml + specialsCard;
  };

  const renderCabinet = () => {
    const cookiesEl = document.getElementById('cabinetCookies');
    const extrasEl = document.getElementById('cabinetExtras');
    if (!cookiesEl || !extrasEl) return;

    cookiesEl.innerHTML = PERMANENT_FIVE.map((c) => {
      const displayPrice = state.size === 'mini' ? c.miniPrice : c.price;
      return `
        <button class="cabinet-item" type="button" data-cab-id="${c.id}">
          <div class="cabinet-item__thumb">
            <img src="${c.img}" alt="${escapeHtml(c.name)}" loading="eager" />
            <span class="cabinet-item__qty tabular" data-qty-badge="${c.id}">0</span>
          </div>
          <span class="cabinet-item__name">${escapeHtml(c.name)}</span>
          <div class="cabinet-item__row">
            <span class="cabinet-item__price tabular">${fmt(displayPrice)}</span>
            <span class="cabinet-item__add">+ Add</span>
          </div>
        </button>
      `;
    }).join('');

    extrasEl.innerHTML = EXTRAS.map((e) => `
      <button class="cabinet-item" type="button" data-cab-id="${e.id}">
        <div class="cabinet-item__thumb">
          <img src="${e.img}" alt="${escapeHtml(e.name)}" loading="eager" />
          <span class="cabinet-item__qty tabular" data-qty-badge="${e.id}">0</span>
        </div>
        <span class="cabinet-item__name">${escapeHtml(e.name)}</span>
        <div class="cabinet-item__row">
          <span class="cabinet-item__price tabular">${fmt(e.price)}</span>
          <span class="cabinet-item__add">+ Add</span>
        </div>
      </button>
    `).join('');

    renderCabinetCounts();
  };

  const renderCabinetCounts = () => {
    const counts = {};
    for (const item of state.cart) {
      counts[item.id] = (counts[item.id] || 0) + item.qty;
    }
    document.querySelectorAll('.cabinet-item').forEach((btn) => {
      const id = btn.dataset.cabId;
      const qty = counts[id] || 0;
      const badge = btn.querySelector('[data-qty-badge]');
      if (badge) badge.textContent = qty;
      btn.classList.toggle('is-selected', qty > 0);
    });
  };

  const renderBoxUI = () => {
    const { totalCount, subtotal } = getCartMetrics();
    const rule = evaluateBoxRule();

    document.getElementById('headerBagCount').textContent = totalCount;
    document.getElementById('headerBagTotal').textContent = fmt(subtotal);
    document.getElementById('trayCountLabel').textContent = `${totalCount} ${totalCount === 1 ? 'piece' : 'pieces'}`;
    document.getElementById('traySubtotal').textContent = fmt(subtotal);

    const clearBtn = document.getElementById('clearBoxBtn');
    if (clearBtn) clearBtn.disabled = totalCount === 0;

    const statusEl = document.getElementById('boxStatus');
    if (statusEl) {
      statusEl.textContent = rule.message;
      statusEl.classList.toggle('is-ready', rule.ready);
    }

    const tray = document.getElementById('boxTray');
    if (!tray) return;

    if (totalCount === 0) {
      tray.innerHTML = `
        <div class="box-tray__empty">
          <strong>Your box is empty</strong>
          <span>Tap a cookie in the cabinet to start your box.</span>
        </div>
      `;
      return;
    }

    // Expand individual thumbnails up to 11 + overflow counter
    const expanded = [];
    for (const item of state.cart) {
      for (let i = 0; i < item.qty; i++) {
        expanded.push({ id: item.id, name: item.name, img: item.img, key: item.key });
      }
    }
    const maxVisible = expanded.length > 12 ? 11 : expanded.length;
    const chips = expanded.slice(0, maxVisible).map((p) => `
      <div class="box-chip" title="Click to remove one ${escapeHtml(p.name)}">
        <img src="${p.img}" alt="${escapeHtml(p.name)}" />
        <button class="box-chip__remove" type="button" data-tray-remove="${p.key}" aria-label="Remove one ${escapeHtml(p.name)}">&times;</button>
      </div>
    `).join('');
    const overflow = expanded.length > 12
      ? `<div class="box-chip box-chip--more tabular">+${expanded.length - 11}</div>`
      : '';

    tray.innerHTML = `<div class="box-tray__grid">${chips}${overflow}</div>`;
  };

  const renderReviews = () => {
    const dots = document.getElementById('reviewDots');
    const topTrack = document.getElementById('quotesTrackTop');
    const botTrack = document.getElementById('quotesTrackBottom');
    if (!dots || !topTrack || !botTrack) return;

    const featured = REVIEWS.slice(0, 5);
    dots.innerHTML = featured.map((_, i) => `
      <button class="review-dot ${i === state.reviewIdx ? 'is-active' : ''}" type="button" data-review-dot="${i}" aria-label="Show review ${i + 1}"></button>
    `).join('');

    const makeCard = (q) => `
      <article class="quote-card">
        <p>&ldquo;${escapeHtml(q)}&rdquo;</p>
        <span>Instagram DM &middot; Verified Customer</span>
      </article>
    `;

    const firstHalf = REVIEWS.slice(0, 6).map(makeCard).join('');
    const secondHalf = REVIEWS.slice(6).map(makeCard).join('');
    topTrack.innerHTML = firstHalf + firstHalf;
    botTrack.innerHTML = secondHalf + secondHalf;
  };

  const setReviewSpotlight = (idx) => {
    state.reviewIdx = idx;
    const el = document.getElementById('spotlightQuote');
    if (!el) return;
    el.classList.add('is-changing');
    setTimeout(() => {
      el.innerHTML = `&ldquo;${escapeHtml(REVIEWS[idx])}&rdquo;`;
      el.classList.remove('is-changing');
    }, 260);
    document.querySelectorAll('.review-dot').forEach((d, i) => {
      d.classList.toggle('is-active', i === idx);
    });
  };

  const renderFaqs = () => {
    const list = document.getElementById('faqList');
    if (!list) return;
    list.innerHTML = FAQS.map((f, i) => `
      <div class="faq-item ${i === 0 ? 'is-open' : ''}">
        <button class="faq-trigger" type="button" aria-expanded="${i === 0 ? 'true' : 'false'}">
          <span>${escapeHtml(f.q)}</span>
          <span class="faq-icon" aria-hidden="true"></span>
        </button>
        <div class="faq-panel">
          <div class="faq-panel__inner">
            <p>${escapeHtml(f.a)}</p>
          </div>
        </div>
      </div>
    `).join('');
  };

  /* --------------------------------------------------------------------------
     6. HERO SLIDER
     -------------------------------------------------------------------------- */
  let heroTimer;
  const setHeroSlide = (index) => {
    state.heroSlide = (index + PERMANENT_FIVE.length) % PERMANENT_FIVE.length;
    const slide = PERMANENT_FIVE[state.heroSlide];

    document.querySelectorAll('.hero__slide-img').forEach((img) => {
      img.classList.toggle('is-active', Number(img.dataset.slide) === state.heroSlide);
    });
    document.querySelectorAll('.hero-tab').forEach((tab) => {
      const active = Number(tab.dataset.slide) === state.heroSlide;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    const titleEl = document.getElementById('heroTitle');
    const descEl = document.getElementById('heroDesc');
    const priceEl = document.getElementById('heroPrice');
    const tagEl = document.getElementById('heroTag');

    [titleEl, descEl, priceEl].forEach((el) => el && el.classList.add('is-changing'));
    setTimeout(() => {
      tagEl.textContent = `${slide.num} · ${slide.badge}`;
      titleEl.textContent = slide.name;
      descEl.textContent = slide.heroDesc;
      priceEl.innerHTML = `<span>Signature Original</span>From ${fmt(slide.price)}`;
      [titleEl, descEl, priceEl].forEach((el) => el && el.classList.remove('is-changing'));
    }, 220);
  };

  const restartHeroTimer = () => {
    clearInterval(heroTimer);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    heroTimer = setInterval(() => setHeroSlide(state.heroSlide + 1), 6500);
  };

  /* --------------------------------------------------------------------------
     7. MODALS & DRAWERS
     -------------------------------------------------------------------------- */
  const backdrop = document.getElementById('modalBackdrop');
  const boxDrawer = document.getElementById('boxDrawer');
  const qvDialog = document.getElementById('quickViewDialog');
  const cateringDialog = document.getElementById('cateringDialog');

  const closeAllOverlays = () => {
    backdrop.classList.remove('is-open');
    [boxDrawer, qvDialog, cateringDialog].forEach((el) => {
      el.classList.remove('is-open');
      el.setAttribute('aria-hidden', 'true');
    });
    document.body.classList.remove('no-scroll');
  };

  const openOverlay = (el) => {
    closeAllOverlays();
    backdrop.classList.add('is-open');
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  };

  /* Quick-View Tasting Modal */
  const openQuickView = (id) => {
    const c = PERMANENT_FIVE.find((x) => x.id === id);
    if (!c) return;
    let selectedVariant = state.size;

    const renderQV = () => {
      const price = selectedVariant === 'mini' ? c.miniPrice : c.price;
      const weight = selectedVariant === 'mini' ? '~85g Mini' : '~170g Original';
      document.getElementById('quickViewContent').innerHTML = `
        <div class="quickview-grid">
          <div class="quickview-media">
            <img src="${c.img}" alt="${escapeHtml(c.name)}" />
          </div>
          <div class="quickview-body">
            <button class="modal-close" type="button" id="closeQvBtn" aria-label="Close tasting notes">&times;</button>
            <span class="eyebrow">${escapeHtml(c.num)} &middot; ${escapeHtml(c.badge)}</span>
            <h2 class="quickview-title" id="qvTitle">${escapeHtml(c.name)}</h2>
            <div class="quickview-price tabular">${fmt(price)}</div>
            <p class="quickview-desc">${escapeHtml(c.desc)}</p>

            <div class="quickview-notes">
              <div><span>Tasting profile</span><strong>${escapeHtml(c.profile)}</strong></div>
              <div><span>Dough base</span><strong>${escapeHtml(c.dough)}</strong></div>
              <div><span>Weight</span><strong class="tabular">${weight}</strong></div>
              <div><span>Gluten-free</span><strong>Available from A$8.50</strong></div>
            </div>

            <div class="segment-control" style="margin-bottom:1.15rem;width:100%;" role="radiogroup" aria-label="Select size">
              <button class="segment-btn ${selectedVariant === 'original' ? 'is-active' : ''}" style="flex:1;" type="button" data-qv-size="original">Original &middot; ${fmt(c.price)}</button>
              <button class="segment-btn ${selectedVariant === 'mini' ? 'is-active' : ''}" style="flex:1;" type="button" data-qv-size="mini">Mini &middot; ${fmt(c.miniPrice)}</button>
            </div>

            <button class="btn btn--dark btn--full" type="button" id="qvAddBtn">Add to my box</button>
            <p class="quickview-allergen">Baked in a shared kitchen that handles nuts, gluten, dairy, eggs and soy. Please advise of any allergies when ordering.</p>
          </div>
        </div>
      `;

      document.getElementById('closeQvBtn').addEventListener('click', closeAllOverlays);
      document.querySelectorAll('[data-qv-size]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedVariant = btn.dataset.qvSize;
          renderQV();
        });
      });
      document.getElementById('qvAddBtn').addEventListener('click', () => {
        addToCart(c.id, selectedVariant);
        closeAllOverlays();
      });
    };

    renderQV();
    openOverlay(qvDialog);
  };

  /* Slide-Over Order & Ribbon-Wrap Drawer */
  const renderDrawer = () => {
    const body = document.getElementById('drawerBody');
    const foot = document.getElementById('drawerFoot');
    const { totalCount, subtotal } = getCartMetrics();

    if (totalCount === 0) {
      document.getElementById('drawerHeading').textContent = 'Your box is empty';
      body.innerHTML = `
        <div class="success-panel">
          <h3>Nothing selected yet</h3>
          <p>Explore The Permanent Five or tap treats at the counter to compose your signature Cookielicious box.</p>
          <a href="#counter" class="btn btn--dark" id="drawerGoCounter">Go to tasting counter</a>
        </div>
      `;
      foot.style.display = 'none';
      document.getElementById('drawerGoCounter').addEventListener('click', closeAllOverlays);
      return;
    }

    document.getElementById('drawerHeading').textContent = 'Your box is wrapped';
    foot.style.display = 'block';

    const topperFee = state.topper ? 2 : 0;
    let deliveryText = 'Free';
    let deliveryFee = 0;
    let totalDisplay = subtotal + topperFee;
    let depositBase = subtotal + topperFee;
    let totalStr = fmt(totalDisplay);

    if (state.fulfil === 'delivery') {
      deliveryText = 'A$5 – 15 by distance';
      totalStr = `${fmt(totalDisplay)} + delivery`;
    } else if (state.fulfil === 'postage') {
      deliveryFee = 15;
      deliveryText = 'A$15';
      totalDisplay = subtotal + topperFee + deliveryFee;
      depositBase = totalDisplay;
      totalStr = fmt(totalDisplay);
    }

    const fulfilTitle = state.fulfil === 'pickup'
      ? 'Pickup in Dianella'
      : state.fulfil === 'delivery'
        ? 'Local delivery (up to 10km)'
        : 'Australia-wide express post';

    const closureWarning = isClosureDate(state.date);
    const itemsHtml = state.cart.map((item) => `
      <div class="bag-row">
        <img class="bag-row__img" src="${item.img}" alt="${escapeHtml(item.name)}" />
        <div>
          <div class="bag-row__title">${escapeHtml(item.name)}</div>
          <div class="bag-row__sub">${item.variant === 'mini' ? 'Mini (~85g)' : item.variant === 'original' ? 'Original (~170g)' : 'Individual'}</div>
        </div>
        <div class="bag-row__controls">
          <div class="qty-stepper">
            <button type="button" data-step="${item.key}" data-delta="-1" aria-label="Decrease quantity">&minus;</button>
            <span class="tabular">${item.qty}</span>
            <button type="button" data-step="${item.key}" data-delta="1" aria-label="Increase quantity">+</button>
          </div>
          <span class="bag-row__price tabular">${fmt(item.qty * item.unitPrice)}</span>
        </div>
      </div>
    `).join('');

    const rule = evaluateBoxRule();

    body.innerHTML = `
      <div class="drawer__hero">
        <img src="images/gift-box.jpg" alt="Your Cookielicious box tied with ribbon" />
        <div>
          <strong>Ribbon-wrapped to order</strong>
          <span>${escapeHtml(fulfilTitle)} &middot; ${totalCount} ${totalCount === 1 ? 'item' : 'items'}</span>
        </div>
      </div>

      ${!rule.ready ? `<div class="field-warn" style="margin-bottom:1.1rem;">${escapeHtml(rule.message)}</div>` : ''}

      <div class="bag-items">${itemsHtml}</div>

      <div class="form-stack">
        <div class="form-grid-2">
          <div class="field">
            <label for="orderDate">Preferred date</label>
            <input id="orderDate" type="date" value="${escapeHtml(state.date)}" />
            ${closureWarning ? `<div class="field-warn">Note: falls during ${escapeHtml(closureWarning)}.</div>` : ''}
          </div>
          <div class="field">
            <label for="orderTopper">Occasion topper</label>
            <select id="orderTopper">
              ${TOPPERS.map((t) => `<option value="${escapeHtml(t.value)}" ${state.topper === t.value ? 'selected' : ''}>${escapeHtml(t.label)}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="form-grid-2">
          <div class="field">
            <label for="orderName">Your name</label>
            <input id="orderName" type="text" placeholder="Full name" value="${escapeHtml(state.customerName)}" />
          </div>
          <div class="field">
            <label for="orderMobile">Mobile</label>
            <input id="orderMobile" type="tel" placeholder="04XX XXX XXX" value="${escapeHtml(state.mobile)}" />
          </div>
        </div>
        <div class="field">
          <label for="orderNote">A note for Cherise</label>
          <textarea id="orderNote" rows="2" placeholder="Allergies, a gift message, anything else">${escapeHtml(state.note)}</textarea>
        </div>
      </div>

      <div class="totals-ledger tabular">
        <div class="totals-row">
          <span>Cookies and treats</span>
          <span>${fmt(subtotal)}</span>
        </div>
        <div class="totals-row">
          <span>${escapeHtml(fulfilTitle)}</span>
          <span>${deliveryText}</span>
        </div>
        ${topperFee > 0 ? `<div class="totals-row"><span>Topper (${escapeHtml(state.topper)})</span><span>${fmt(topperFee)}</span></div>` : ''}
        <div class="totals-row totals-row--main">
          <span>Total</span>
          <span>${totalStr}</span>
        </div>
        <div class="totals-row totals-row--deposit">
          <span>Deposit today (sample 50%)</span>
          <span>${fmt(depositBase * 0.5)}</span>
        </div>
      </div>
    `;

    // Re-bind live controls inside drawer
    body.querySelectorAll('[data-step]').forEach((btn) => {
      btn.addEventListener('click', () => changeQty(btn.dataset.step, Number(btn.dataset.delta)));
    });
    document.getElementById('orderDate').addEventListener('change', (e) => {
      state.date = e.target.value;
      renderDrawer();
    });
    document.getElementById('orderTopper').addEventListener('change', (e) => {
      state.topper = e.target.value;
      renderDrawer();
    });
    document.getElementById('orderName').addEventListener('input', (e) => { state.customerName = e.target.value; });
    document.getElementById('orderMobile').addEventListener('input', (e) => { state.mobile = e.target.value; });
    document.getElementById('orderNote').addEventListener('input', (e) => { state.note = e.target.value; });
  };

  /* --------------------------------------------------------------------------
     8. EVENT BINDINGS
     -------------------------------------------------------------------------- */
  const bindEvents = () => {
    // Scroll header accent
    window.addEventListener('scroll', () => {
      document.getElementById('siteHeader').classList.toggle('is-scrolled', window.scrollY > 24);
    }, { passive: true });

    // Mobile drawer
    const mobileDrawer = document.getElementById('mobileDrawer');
    const mobileOpen = document.getElementById('mobileMenuOpen');
    const closeMobile = () => {
      mobileDrawer.classList.remove('is-open');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      mobileOpen.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('no-scroll');
    };
    mobileOpen.addEventListener('click', () => {
      mobileDrawer.classList.add('is-open');
      mobileDrawer.setAttribute('aria-hidden', 'false');
      mobileOpen.setAttribute('aria-expanded', 'true');
      document.body.classList.add('no-scroll');
    });
    document.getElementById('mobileMenuClose').addEventListener('click', closeMobile);
    mobileDrawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMobile));

    // Hero tabs & CTA
    document.querySelectorAll('.hero-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        setHeroSlide(Number(tab.dataset.slide));
        restartHeroTimer();
      });
    });
    document.getElementById('heroAddBtn').addEventListener('click', () => {
      addToCart(PERMANENT_FIVE[state.heroSlide].id, 'original');
    });

    // Menu delegation (add & quick-view)
    document.getElementById('menuGrid').addEventListener('click', (e) => {
      const addBtn = e.target.closest('[data-add-cookie]');
      if (addBtn) {
        addToCart(addBtn.dataset.addCookie, 'original');
        return;
      }
      const qvBtn = e.target.closest('[data-open-qv]');
      if (qvBtn) openQuickView(qvBtn.dataset.openQv);
    });
    document.getElementById('menuGrid').addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-open-qv]')) {
        e.preventDefault();
        openQuickView(e.target.dataset.openQv);
      }
    });

    // Extras quick-add links
    document.querySelectorAll('[data-quick-add]').forEach((btn) => {
      btn.addEventListener('click', () => addToCart(btn.dataset.quickAdd));
    });

    // Size toggle in Atelier
    document.querySelectorAll('[data-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.size = btn.dataset.size;
        document.querySelectorAll('[data-size]').forEach((b) => {
          const active = b.dataset.size === state.size;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-checked', String(active));
        });
        renderCabinet();
      });
    });

    // Cabinet item clicks
    ['cabinetCookies', 'cabinetExtras'].forEach((id) => {
      document.getElementById(id).addEventListener('click', (e) => {
        const card = e.target.closest('[data-cab-id]');
        if (card) addToCart(card.dataset.cabId);
      });
    });

    // Box tray chip removal
    document.getElementById('boxTray').addEventListener('click', (e) => {
      const rm = e.target.closest('[data-tray-remove]');
      if (rm) changeQty(rm.dataset.trayRemove, -1);
    });

    // Fulfilment radio buttons
    document.querySelectorAll('[data-fulfil]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.fulfil = btn.dataset.fulfil;
        document.querySelectorAll('[data-fulfil]').forEach((b) => {
          const active = b.dataset.fulfil === state.fulfil;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-checked', String(active));
        });
        renderBoxUI();
      });
    });

    // Wrap box / Header bag / Clear
    const openBoxDrawer = () => {
      renderDrawer();
      openOverlay(boxDrawer);
    };
    document.getElementById('headerBagBtn').addEventListener('click', openBoxDrawer);
    document.getElementById('wrapBoxBtn').addEventListener('click', openBoxDrawer);
    document.getElementById('clearBoxBtn').addEventListener('click', () => {
      state.cart = [];
      renderBoxUI();
      renderCabinetCounts();
      showToast('Your box has been emptied');
    });

    // Drawer submit (concept confirmation)
    document.getElementById('submitOrderBtn').addEventListener('click', () => {
      const { totalCount } = getCartMetrics();
      if (totalCount === 0) return;
      const body = document.getElementById('drawerBody');
      const foot = document.getElementById('drawerFoot');
      const name = state.customerName.trim() || 'Guest';
      body.innerHTML = `
        <div class="success-panel">
          <span class="eyebrow eyebrow--center" style="margin-bottom:1.25rem;">Pre-order Preview</span>
          <h3>Thank you, ${escapeHtml(name)}</h3>
          <p>This is a concept redesign of Cookielicious Perth, so no payment was charged and no live order was sent. On the live website, your ribbon-wrapped box and deposit would now be confirmed with Cherise.</p>
          <button class="btn btn--dark" type="button" id="closeSuccessBtn">Return to boutique</button>
        </div>
      `;
      foot.style.display = 'none';
      document.getElementById('closeSuccessBtn').addEventListener('click', closeAllOverlays);
    });

    // Catering modal
    document.getElementById('openCateringBtn').addEventListener('click', () => openOverlay(cateringDialog));
    document.getElementById('closeCateringBtn').addEventListener('click', closeAllOverlays);
    document.getElementById('cateringForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const guestName = document.getElementById('catName').value.trim() || 'Guest';
      const ev = document.getElementById('catEvent').value;
      document.getElementById('cateringBody').innerHTML = `
        <div class="success-panel">
          <span class="eyebrow eyebrow--center" style="margin-bottom:1rem;">Inquiry Previewed</span>
          <h3>Thank you, ${escapeHtml(guestName)}</h3>
          <p>Your ${escapeHtml(ev.toLowerCase())} catering note is ready. Because this is a concept redesign, no message was transmitted — for live bookings, visit @cookieliciousperth on Instagram.</p>
          <button class="btn btn--dark" type="button" id="catDoneBtn">Done</button>
        </div>
      `;
      document.getElementById('catDoneBtn').addEventListener('click', closeAllOverlays);
    });

    // Close overlays
    document.getElementById('closeDrawerBtn').addEventListener('click', closeAllOverlays);
    backdrop.addEventListener('click', closeAllOverlays);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllOverlays();
        closeMobile();
      }
    });

    // Review spotlight dots
    document.getElementById('reviewDots').addEventListener('click', (e) => {
      const dot = e.target.closest('[data-review-dot]');
      if (dot) setReviewSpotlight(Number(dot.dataset.reviewDot));
    });

    // FAQ accordion
    document.getElementById('faqList').addEventListener('click', (e) => {
      const trigger = e.target.closest('.faq-trigger');
      if (!trigger) return;
      const item = trigger.parentElement;
      const wasOpen = item.classList.contains('is-open');
      document.querySelectorAll('.faq-item').forEach((el) => {
        el.classList.remove('is-open');
        el.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  };

  /* --------------------------------------------------------------------------
     9. SCROLL REVEAL OBSERVER
     -------------------------------------------------------------------------- */
  const initReveals = () => {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    items.forEach((el) => io.observe(el));
  };

  /* --------------------------------------------------------------------------
     10. BOOT
     -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    renderMenu();
    renderCabinet();
    renderBoxUI();
    renderReviews();
    renderFaqs();
    bindEvents();
    initReveals();
    restartHeroTimer();

    // Auto-cycle spotlight review gently
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInterval(() => setReviewSpotlight((state.reviewIdx + 1) % 5), 5500);
    }
  });
})();
