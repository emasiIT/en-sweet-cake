(() => {
  'use strict';

  const PRODUCTS = [
    {
      id: 'tart-yogurt-luu',
      name: 'Mini Tart Yogurt Lựu & Trà Xanh',
      category: 'tart',
      categoryLabel: 'Mini Tart 8cm',
      badge: 'Bán chạy',
      featuredRank: 1,
      image: 'assets/photos/tart-yogurt-luu-matcha.webp',
      hoverImage: 'assets/photos/box-6-open-tag.webp',
      desc: 'Sữa chua lựu thanh mát kết hợp trà xanh ít ngọt trên đế tart bơ giòn 8cm.',
      variants: [
        { label: 'Hộp 1 Bánh (54.000 đ)', price: 54000 },
        { label: 'Hộp 2 Bánh (105.000 đ)', price: 105000 },
        { label: 'Hộp 4 Bánh (205.000 đ)', price: 205000 },
      ],
    },
    {
      id: 'tart-tra-lai-vai',
      name: 'Mini Tart Trà Lài - Vải',
      category: 'tart',
      categoryLabel: 'Mini Tart 8cm',
      badge: 'Bán chạy',
      featuredRank: 2,
      image: 'assets/photos/tart-tra-lai-vai.webp',
      hoverImage: 'assets/photos/tart-flatlay-15.webp',
      desc: 'Kem trà hoa lài dịu nhẹ cùng thịt vải tươi mọng, hương vị thanh mát dễ ăn.',
      variants: [
        { label: 'Hộp 1 Bánh (54.000 đ)', price: 54000 },
        { label: 'Hộp 2 Bánh (105.000 đ)', price: 105000 },
        { label: 'Hộp 4 Bánh (205.000 đ)', price: 205000 },
      ],
    },
    {
      id: 'tart-choco-coffee',
      name: 'Mini Tart Choco Coffee Mascapone',
      category: 'tart',
      categoryLabel: 'Mini Tart 8cm',
      badge: 'Hợp cà phê',
      featuredRank: 3,
      image: 'assets/photos/tart-choco-coffee.webp',
      hoverImage: 'assets/photos/tart-rack-assorted.webp',
      desc: 'Socola cà phê đậm vị hòa quyện lớp kem mascarpone béo mượt không gây ngán.',
      variants: [
        { label: 'Hộp 1 Bánh (54.000 đ)', price: 54000 },
        { label: 'Hộp 2 Bánh (105.000 đ)', price: 105000 },
        { label: 'Hộp 4 Bánh (205.000 đ)', price: 205000 },
      ],
    },
    {
      id: 'tart-dua-khoai-mon',
      name: 'Mini Tart Dừa - Khoai Môn',
      category: 'tart',
      categoryLabel: 'Mini Tart 8cm',
      badge: 'Bán chạy',
      featuredRank: 4,
      image: 'assets/photos/tart-dua-khoai-mon.webp',
      hoverImage: 'assets/photos/box-4-6-ribbon.webp',
      desc: 'Taro Coconut thơm bùi khoai môn tự nhiên cùng cốt dừa nhẹ nhàng.',
      variants: [
        { label: 'Hộp 1 Bánh (54.000 đ)', price: 54000 },
        { label: 'Hộp 2 Bánh (105.000 đ)', price: 105000 },
        { label: 'Hộp 4 Bánh (205.000 đ)', price: 205000 },
      ],
    },
    {
      id: 'box-tart-6-open',
      name: 'Hộp Quà 6 Bánh Mini Tart Tự Chọn Vị',
      category: 'giftbox',
      categoryLabel: 'Hộp quà Tart',
      badge: 'Signature Box',
      featuredRank: 5,
      image: 'assets/photos/box-6-open-tag.webp',
      hoverImage: 'assets/photos/box-4-6-ribbon.webp',
      desc: 'Tự chọn từ 15 vị Mini Tart 8cm (Trứng muối phô mai, Trà xanh phúc bồn tử, Flan nướng...), kèm tag miễn phí.',
      variants: [
        { label: 'Hộp 6 Bánh (300.000 đ)', price: 300000 },
        { label: 'Hộp 4 Bánh (205.000 đ)', price: 205000 },
        { label: 'Hộp 9 Bánh (440.000 đ)', price: 440000 },
      ],
    },
    {
      id: 'choux-craquelin-mix',
      name: 'Craquelin Choux Cream Mix 6 Vị',
      category: 'choux',
      categoryLabel: 'Craquelin Choux',
      badge: 'Bán chạy',
      featuredRank: 6,
      image: 'assets/photos/choux-tray-assorted.webp',
      hoverImage: 'assets/photos/choux-box-6.webp',
      desc: 'Vỏ su Craquelin giòn nhẹ, nhân kem mát lạnh: Matcha, Phúc bồn tử, Kem Sữa, Cà Phê, Trứng muối, Chocolate.',
      variants: [
        { label: 'Hộp 6 bánh (90.000 đ)', price: 90000 },
        { label: 'Hộp 9 bánh (135.000 đ)', price: 135000 },
        { label: 'Hộp 12 bánh (180.000 đ)', price: 180000 },
      ],
    },
    {
      id: 'tart-dau-oi-hong',
      name: 'Mini Tart Dâu - Ổi Hồng',
      category: 'tart',
      categoryLabel: 'Mini Tart 8cm',
      badge: 'Vị mới',
      featuredRank: 7,
      image: 'assets/photos/tart-dau-oi-hong.webp',
      hoverImage: 'assets/photos/tart-rack-assorted.webp',
      desc: 'Mousse dâu tây kết hợp sốt dâu và mousse ổi hồng thơm dịu chua thanh.',
      variants: [
        { label: 'Hộp 1 Bánh (54.000 đ)', price: 54000 },
        { label: 'Hộp 2 Bánh (105.000 đ)', price: 105000 },
        { label: 'Hộp 4 Bánh (205.000 đ)', price: 205000 },
      ],
    },
    {
      id: 'xmas-snowman-tart',
      name: 'Tart Người Tuyết Giáng Sinh (Noel)',
      category: 'xmas',
      categoryLabel: 'Mùa Giáng Sinh',
      badge: 'Giới hạn mùa lễ',
      featuredRank: 8,
      image: 'assets/photos/xmas-snowman.webp',
      hoverImage: 'assets/photos/xmas-lemon-orange.webp',
      desc: 'Bộ sưu tập Noel với 4 vị lễ hội: Choco - Caramel, Matcha - Dâu, Lựu - Socola Trắng, Chanh - Kem Bơ Cam.',
      variants: [
        { label: 'Hộp 1 Bánh Noel (58.000 đ)', price: 58000 },
        { label: 'Set 4 Bánh Noel (225.000 đ)', price: 225000 },
      ],
    },
    {
      id: 'tart-mochi-dau-nanh',
      name: 'Mini Tart Mochi - Đậu Nành',
      category: 'tart',
      categoryLabel: 'Mini Tart 8cm',
      badge: '',
      featuredRank: 9,
      image: 'assets/photos/tart-dau-nanh-mochi.webp',
      hoverImage: 'assets/photos/tart-flatlay-15.webp',
      desc: 'Kem đậu nành, mochi dẻo mềm và kem yến mạch dịu vị trên đế tart 8cm.',
      variants: [
        { label: 'Hộp 1 Bánh (54.000 đ)', price: 54000 },
        { label: 'Hộp 2 Bánh (105.000 đ)', price: 105000 },
        { label: 'Hộp 4 Bánh (205.000 đ)', price: 205000 },
      ],
    },
    {
      id: 'box-tart-15-assorted',
      name: 'Set Tart Mix Đa Vị Signature',
      category: 'giftbox',
      categoryLabel: 'Hộp quà Tart',
      badge: 'Tiệc & Nhóm',
      featuredRank: 10,
      image: 'assets/photos/tart-flatlay-15.webp',
      hoverImage: 'assets/photos/box-6-open-tag.webp',
      desc: 'Tổng hợp các vị best-seller cắt chia hoặc nguyên chiếc 8cm cho tiệc trà, họp mặt bạn bè.',
      variants: [
        { label: 'Set 6 Bánh (300.000 đ)', price: 300000 },
        { label: 'Set 9 Bánh (440.000 đ)', price: 440000 },
      ],
    },
    {
      id: 'box-tart-single-gift',
      name: 'Hộp Quà 1 Bánh Tart Thắt Nơ',
      category: 'giftbox',
      categoryLabel: 'Hộp quà Tart',
      badge: 'Quà tặng gọn',
      featuredRank: 11,
      image: 'assets/photos/box-1-single-set.webp',
      hoverImage: 'assets/photos/box-4-6-ribbon.webp',
      desc: 'Hộp cửa sổ riêng từng chiếc 8cm có tem logo Énn Sweet Cake và tag chúc mừng.',
      variants: [
        { label: '1 Hộp Đơn (54.000 đ)', price: 54000 },
        { label: 'Combo 2 Hộp Đơn (105.000 đ)', price: 105000 },
      ],
    },
    {
      id: 'box-combo-ribbon',
      name: 'Combo Hộp Quà Tart & Choux Thắt Nơ',
      category: 'giftbox',
      categoryLabel: 'Hộp quà Tart',
      badge: 'Tặng kèm tag',
      featuredRank: 12,
      image: 'assets/photos/box-4-6-ribbon.webp',
      hoverImage: 'assets/photos/box-9-ribbon.webp',
      desc: 'Đóng hộp cửa sổ thắt nơ ruy băng lụa kem kèm tag đám mây viết tay lời chúc.',
      variants: [
        { label: 'Hộp 4 Bánh (205.000 đ)', price: 205000 },
        { label: 'Hộp 6 Bánh (300.000 đ)', price: 300000 },
      ],
    },
    {
      id: 'choux-box-ribbon',
      name: 'Set Su Mix 6 Bánh Hộp Nơ Lụa',
      category: 'choux',
      categoryLabel: 'Craquelin Choux',
      badge: 'Cà phê hẹn hò',
      featuredRank: 13,
      image: 'assets/photos/choux-box-6.webp',
      hoverImage: 'assets/photos/choux-tray-assorted.webp',
      desc: 'Hộp quà 6 bánh su kem phủ socola nhiều màu gọn nhẹ mang theo khi đi cà phê hẹn hò.',
      variants: [
        { label: 'Hộp 6 bánh (90.000 đ)', price: 90000 },
        { label: 'Hộp 9 bánh (135.000 đ)', price: 135000 },
      ],
    },
    {
      id: 'choux-party-12',
      name: 'Hộp Choux Cream Tiệc 12 Bánh',
      category: 'choux',
      categoryLabel: 'Craquelin Choux',
      badge: 'Sinh nhật',
      featuredRank: 14,
      image: 'assets/photos/box-9-ribbon.webp',
      hoverImage: 'assets/photos/choux-box-6.webp',
      desc: 'Hộp lớn 12 bánh su Craquelin có thể viết chữ chúc mừng sinh nhật, kỷ niệm nhẹ nhàng.',
      variants: [
        { label: 'Hộp 12 bánh (180.000 đ)', price: 180000 },
      ],
    },
    {
      id: 'xmas-lemon-orange',
      name: 'Tart Chanh - Kem Bơ Cam Giáng Sinh',
      category: 'xmas',
      categoryLabel: 'Mùa Giáng Sinh',
      badge: 'Giới hạn mùa lễ',
      featuredRank: 15,
      image: 'assets/photos/xmas-lemon-orange.webp',
      hoverImage: 'assets/photos/xmas-snowman.webp',
      desc: 'Hương cam chanh tươi mát kết hợp kem bơ tạo hình cây thông Noel sinh động.',
      variants: [
        { label: 'Hộp 1 Bánh Noel (58.000 đ)', price: 58000 },
        { label: 'Set 4 Bánh Noel (225.000 đ)', price: 225000 },
      ],
    },
  ];

  const state = {
    category: 'all',
    search: '',
    sort: 'featured',
    cart: [],
    activeSlide: 0,
  };

  const signatureCarouselEl = document.getElementById('signature-carousel');
  const carouselProgressEl = document.getElementById('carousel-progress-fill');
  const productGrid = document.getElementById('product-grid');
  const emptyState = document.getElementById('empty-state');
  const searchInput = document.getElementById('product-search');
  const headerSearchForm = document.getElementById('header-search-form');
  const headerSearchInput = document.getElementById('header-search-input');
  const sortSelect = document.getElementById('product-sort');
  const catTabs = Array.from(document.querySelectorAll('.cat-tab'));

  const areaDialog = document.getElementById('area-dialog');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const cartDialog = document.getElementById('cart-dialog');
  const sheetDialog = document.getElementById('sheet-dialog');
  const selectedAreaLabel = document.getElementById('selected-area-label');

  const cartCountEl = document.getElementById('cart-count');
  const cartItemsEl = document.getElementById('cart-items');
  const cartEmptyEl = document.getElementById('cart-empty');
  const checkoutForm = document.getElementById('checkout-form');
  const checkoutConfirm = document.getElementById('checkout-confirm');
  const freeshipTextEl = document.getElementById('freeship-text');
  const freeshipFillEl = document.getElementById('freeship-fill');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const cartShipStatusEl = document.getElementById('cart-ship-status');
  const giftOptionSelect = document.getElementById('cart-gift-option');
  const toastEl = document.getElementById('toast');

  const formatVnd = (n) => `${n.toLocaleString('vi-VN')} đ`;

  let toastTimer = 0;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  /* ---------- Hero Slideshow ---------- */
  const heroSlides = Array.from(document.querySelectorAll('.hero-slide'));
  const slideDots = Array.from(document.querySelectorAll('.slide-dot'));
  const slideCounterEl = document.getElementById('slide-counter');
  const slideTrackFillEl = document.getElementById('slide-track-fill');

  function setActiveSlide(idx) {
    const count = heroSlides.length;
    state.activeSlide = ((idx % count) + count) % count;
    heroSlides.forEach((s, i) => s.classList.toggle('is-active', i === state.activeSlide));
    slideDots.forEach((d, i) => d.classList.toggle('is-active', i === state.activeSlide));
    slideCounterEl.textContent = `${state.activeSlide + 1} / ${count}`;
    slideTrackFillEl.style.width = `${((state.activeSlide + 1) / count) * 100}%`;
  }

  document.getElementById('slide-prev-btn').addEventListener('click', () => setActiveSlide(state.activeSlide - 1));
  document.getElementById('slide-next-btn').addEventListener('click', () => setActiveSlide(state.activeSlide + 1));
  for (const dot of slideDots) {
    dot.addEventListener('click', () => setActiveSlide(Number(dot.dataset.goto) || 0));
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let slideTimer = 0;
  function startSlideTimer() {
    if (reducedMotion) return;
    clearInterval(slideTimer);
    slideTimer = setInterval(() => setActiveSlide(state.activeSlide + 1), 6500);
  }
  const heroSection = document.querySelector('.hero-slideshow');
  heroSection.addEventListener('mouseenter', () => clearInterval(slideTimer));
  heroSection.addEventListener('mouseleave', startSlideTimer);
  startSlideTimer();

  /* ---------- Signature Collection Carousel ---------- */
  function renderSignatureCarousel() {
    const featured = PRODUCTS.slice(0, 8);
    signatureCarouselEl.innerHTML = '';

    for (const p of featured) {
      const card = document.createElement('article');
      card.className = 'sig-card';
      const firstVar = p.variants[0];

      card.innerHTML = `
        <div class="sig-media">
          <img class="sig-img-primary" src="${p.image}" alt="${p.name}" loading="lazy">
          ${p.hoverImage ? `<img class="sig-img-second" src="${p.hoverImage}" alt="" aria-hidden="true" loading="lazy">` : ''}
          ${p.badge ? `<span class="sig-badge">${p.badge}</span>` : ''}
          <button class="sig-quick-add" type="button">+ Thêm ${firstVar.label.split('(')[0].trim()}</button>
        </div>
        <div class="sig-meta">
          <h3>${p.name}</h3>
          <strong>${formatVnd(firstVar.price)}</strong>
        </div>
      `;

      card.querySelector('.sig-quick-add').addEventListener('click', () => {
        addToCart(p, firstVar);
      });
      signatureCarouselEl.appendChild(card);
    }
  }

  function updateCarouselProgress() {
    const maxScroll = signatureCarouselEl.scrollWidth - signatureCarouselEl.clientWidth;
    if (maxScroll <= 0) {
      carouselProgressEl.style.width = '100%';
      return;
    }
    const pct = 30 + (signatureCarouselEl.scrollLeft / maxScroll) * 70;
    carouselProgressEl.style.width = `${Math.min(100, Math.round(pct))}%`;
  }

  signatureCarouselEl.addEventListener('scroll', updateCarouselProgress, { passive: true });
  document.getElementById('car-prev-btn').addEventListener('click', () => {
    signatureCarouselEl.scrollBy({ left: -Math.max(280, signatureCarouselEl.clientWidth * 0.72), behavior: 'smooth' });
  });
  document.getElementById('car-next-btn').addEventListener('click', () => {
    signatureCarouselEl.scrollBy({ left: Math.max(280, signatureCarouselEl.clientWidth * 0.72), behavior: 'smooth' });
  });

  /* ---------- Full Product Catalog ---------- */
  function setCategory(cat) {
    state.category = cat || 'all';
    for (const t of catTabs) {
      const active = t.dataset.cat === state.category;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
    }
    renderProducts();
  }

  function getFilteredProducts() {
    const q = state.search.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const catOk = state.category === 'all' || p.category === state.category;
      const qOk = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.categoryLabel.toLowerCase().includes(q);
      return catOk && qOk;
    });

    if (state.sort === 'price-asc') {
      list.sort((a, b) => a.variants[0].price - b.variants[0].price);
    } else if (state.sort === 'price-desc') {
      list.sort((a, b) => b.variants[0].price - a.variants[0].price);
    } else {
      list.sort((a, b) => a.featuredRank - b.featuredRank);
    }
    return list;
  }

  function renderProducts() {
    const list = getFilteredProducts();
    productGrid.innerHTML = '';
    emptyState.hidden = list.length > 0;

    for (const p of list) {
      const card = document.createElement('article');
      card.className = 'product-card';

      const firstVar = p.variants[0];
      card.innerHTML = `
        <div class="product-thumb">
          <img class="prod-img-primary" src="${p.image}" alt="${p.name}" loading="lazy">
          ${p.hoverImage ? `<img class="prod-img-second" src="${p.hoverImage}" alt="" aria-hidden="true" loading="lazy">` : ''}
          ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        </div>
        <div class="product-body">
          <span class="product-cat">${p.categoryLabel}</span>
          <h3>${p.name}</h3>
          <p class="product-desc">${p.desc}</p>
          <div class="variant-row">
            <select class="variant-select" aria-label="Chọn quy cách hộp cho ${p.name}">
              ${p.variants.map((v, i) => `<option value="${i}">${v.label}</option>`).join('')}
            </select>
          </div>
          <div class="product-foot">
            <span class="product-price">${formatVnd(firstVar.price)}</span>
            <button class="add-btn" type="button">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true">
                <path d="M12 5v14M5 12h14"/>
              </svg>
              Thêm
            </button>
          </div>
        </div>
      `;

      const sel = card.querySelector('.variant-select');
      const priceEl = card.querySelector('.product-price');
      const addBtn = card.querySelector('.add-btn');

      sel.addEventListener('change', () => {
        const v = p.variants[Number(sel.value) || 0];
        priceEl.textContent = formatVnd(v.price);
      });

      addBtn.addEventListener('click', () => {
        const vIdx = Number(sel.value) || 0;
        addToCart(p, p.variants[vIdx]);
      });

      productGrid.appendChild(card);
    }
  }

  /* ---------- Cart & Freeship Logic ---------- */
  function addToCart(product, variant) {
    const key = `${product.id}__${variant.label}`;
    const existing = state.cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        key,
        id: product.id,
        name: product.name,
        variantLabel: variant.label,
        price: variant.price,
        image: product.image,
        qty: 1,
      });
    }
    renderCart();
    showToast(`Đã thêm ${product.name} (${variant.label})`);
  }

  function updateQty(key, delta) {
    const idx = state.cart.findIndex((i) => i.key === key);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    renderCart();
  }

  function renderCart() {
    const totalCount = state.cart.reduce((s, i) => s + i.qty, 0);
    cartCountEl.textContent = String(totalCount);

    const itemsTotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    const giftPrice = Number(giftOptionSelect.selectedOptions[0]?.dataset.price || 0);
    const subtotal = state.cart.length > 0 ? itemsTotal + giftPrice : 0;

    const pct = Math.min(100, Math.round((subtotal / 600000) * 100));
    freeshipFillEl.style.width = `${pct}%`;
    if (subtotal === 0) {
      freeshipTextEl.textContent = 'Thêm bánh để đạt 600.000 đ nhận Freeship tối đa 40.000 đ (trong 13km).';
      cartShipStatusEl.textContent = 'Tính theo app';
    } else if (subtotal >= 600000) {
      freeshipTextEl.textContent = 'Đơn của bạn đã đạt Freeship tối đa 40.000 đ trong bán kính 13km từ Quận 11!';
      cartShipStatusEl.textContent = 'Hỗ trợ tối đa 40k';
    } else {
      freeshipTextEl.textContent = `Thêm ${formatVnd(600000 - subtotal)} để nhận Freeship tối đa 40.000 đ.`;
      cartShipStatusEl.textContent = 'Tính theo app';
    }

    cartSubtotalEl.textContent = formatVnd(subtotal);
    cartItemsEl.innerHTML = '';

    if (state.cart.length === 0) {
      cartEmptyEl.hidden = false;
      checkoutForm.hidden = true;
      return;
    }

    cartEmptyEl.hidden = true;
    if (checkoutConfirm.hidden) checkoutForm.hidden = false;

    for (const item of state.cart) {
      const row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-info">
          <strong>${item.name}</strong>
          <span>${item.variantLabel}</span>
          <div class="cart-item-price">${formatVnd(item.price * item.qty)}</div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" type="button" data-op="dec" aria-label="Giảm số lượng ${item.name}">-</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" type="button" data-op="inc" aria-label="Tăng số lượng ${item.name}">+</button>
        </div>
      `;
      row.querySelector('[data-op="dec"]').addEventListener('click', () => updateQty(item.key, -1));
      row.querySelector('[data-op="inc"]').addEventListener('click', () => updateQty(item.key, 1));
      cartItemsEl.appendChild(row);
    }
  }

  /* ---------- Search, Filter & Navigation Jump Wiring ---------- */
  for (const tab of catTabs) {
    tab.addEventListener('click', () => setCategory(tab.dataset.cat || 'all'));
  }

  document.addEventListener('click', (e) => {
    const jumper = e.target instanceof Element ? e.target.closest('[data-jump-cat]') : null;
    if (!jumper) return;
    const cat = jumper.getAttribute('data-jump-cat');
    if (cat) setCategory(cat);
    if (mobileDrawer.open) mobileDrawer.close();
  });

  function syncSearch(val) {
    state.search = val;
    if (searchInput.value !== val) searchInput.value = val;
    if (headerSearchInput.value !== val) headerSearchInput.value = val;
    renderProducts();
  }

  searchInput.addEventListener('input', () => syncSearch(searchInput.value));
  headerSearchInput.addEventListener('input', () => syncSearch(headerSearchInput.value));
  headerSearchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    syncSearch(headerSearchInput.value);
    document.getElementById('products').scrollIntoView();
  });

  sortSelect.addEventListener('change', () => {
    state.sort = sortSelect.value;
    renderProducts();
  });

  document.getElementById('reset-filters-btn').addEventListener('click', () => {
    state.sort = 'featured';
    sortSelect.value = 'featured';
    syncSearch('');
    setCategory('all');
  });

  /* ---------- Drawers & Modals ---------- */
  let lastFocused = null;
  function openModal(dlg) {
    lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dlg.showModal();
  }

  for (const dlg of [areaDialog, mobileDrawer, cartDialog, sheetDialog]) {
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg) dlg.close();
    });
    dlg.addEventListener('close', () => {
      if (lastFocused && document.contains(lastFocused)) lastFocused.focus();
      lastFocused = null;
    });
  }

  const openCartDrawer = () => {
    if (state.cart.length > 0) checkoutConfirm.hidden = true;
    renderCart();
    openModal(cartDialog);
  };

  document.getElementById('open-area-btn').addEventListener('click', () => openModal(areaDialog));
  document.getElementById('close-area-btn').addEventListener('click', () => areaDialog.close());

  document.getElementById('mobile-menu-btn').addEventListener('click', () => openModal(mobileDrawer));
  document.getElementById('close-mobile-btn').addEventListener('click', () => mobileDrawer.close());

  document.getElementById('open-cart-btn').addEventListener('click', openCartDrawer);
  document.getElementById('floating-order-btn').addEventListener('click', openCartDrawer);
  document.getElementById('close-cart-btn').addEventListener('click', () => cartDialog.close());
  document.getElementById('browse-cakes-btn').addEventListener('click', () => {
    cartDialog.close();
    document.getElementById('products').scrollIntoView();
  });

  document.getElementById('open-sheet-btn').addEventListener('click', () => openModal(sheetDialog));
  document.getElementById('hero-sheet-btn').addEventListener('click', () => openModal(sheetDialog));
  document.getElementById('zoom-sheet-btn').addEventListener('click', () => openModal(sheetDialog));
  document.getElementById('comm-sheet-btn').addEventListener('click', () => openModal(sheetDialog));
  document.getElementById('close-sheet-btn').addEventListener('click', () => sheetDialog.close());

  for (const btn of document.querySelectorAll('.area-option')) {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.area-option').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      const chosen = btn.dataset.area || 'Quận 11, TP.HCM';
      selectedAreaLabel.textContent = chosen;
      areaDialog.close();
      showToast(`Đã chọn khu vực: ${chosen}`);
    });
  }

  giftOptionSelect.addEventListener('change', renderCart);

  /* ---------- Accessible Checkout Validation ---------- */
  const nameInput = document.getElementById('co-name');
  const phoneInput = document.getElementById('co-phone');
  const dateInput = document.getElementById('co-date');
  const addressInput = document.getElementById('co-address');
  const errorSummary = document.getElementById('checkout-error-summary');
  const errorList = document.getElementById('checkout-error-list');
  const confirmCodeEl = document.getElementById('confirm-order-code');
  const confirmTextEl = document.getElementById('confirm-order-text');

  function getTodayIso() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function resetDateMin() {
    const iso = getTodayIso();
    dateInput.min = iso;
    if (!dateInput.value) dateInput.value = iso;
  }
  resetDateMin();

  function setFieldError(el, msg) {
    const errEl = document.getElementById(`${el.id}-error`);
    if (!errEl) return;
    if (msg) {
      el.setAttribute('aria-invalid', 'true');
      errEl.textContent = msg;
      errEl.hidden = false;
    } else {
      el.removeAttribute('aria-invalid');
      errEl.textContent = '';
      errEl.hidden = true;
    }
  }

  function validateField(el) {
    const val = el.value.trim();
    if (el === nameInput) {
      if (!val) return 'Vui lòng nhập họ và tên.';
      if (val.length < 2) return 'Họ và tên cần tối thiểu 2 ký tự.';
    } else if (el === phoneInput) {
      if (!val) return 'Vui lòng nhập số điện thoại.';
      if (!/^(\+84|0)\d{8,10}$/.test(val.replace(/[\s.-]/g, ''))) {
        return 'Số điện thoại không hợp lệ (ví dụ: 093 599 81 73).';
      }
    } else if (el === dateInput) {
      if (!val) return 'Vui lòng chọn ngày nhận bánh.';
      if (val < getTodayIso()) return 'Ngày nhận bánh không thể ở quá khứ.';
    } else if (el === addressInput) {
      if (!val) return 'Vui lòng nhập địa chỉ giao tại TP.HCM.';
      if (val.length < 6) return 'Địa chỉ cần chi tiết hơn để tính bán kính 13km.';
    }
    return '';
  }

  const reqFields = [nameInput, phoneInput, dateInput, addressInput];
  for (const field of reqFields) {
    field.addEventListener('blur', () => setFieldError(field, validateField(field)));
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true') {
        const msg = validateField(field);
        setFieldError(field, msg);
        if (!msg && !errorSummary.hidden && !reqFields.some((f) => validateField(f))) {
          errorSummary.hidden = true;
        }
      }
    });
  }

  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const errs = [];
    for (const f of reqFields) {
      const m = validateField(f);
      setFieldError(f, m);
      if (m) errs.push({ f, m });
    }
    if (errs.length > 0) {
      errorList.innerHTML = '';
      for (const { f, m } of errs) {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = `#${f.id}`;
        a.textContent = m;
        a.addEventListener('click', (ev) => {
          ev.preventDefault();
          f.focus();
        });
        li.appendChild(a);
        errorList.appendChild(li);
      }
      errorSummary.hidden = false;
      errorSummary.focus();
      return;
    }

    errorSummary.hidden = true;
    const fd = new FormData(checkoutForm);
    const itemsSummary = state.cart.map((i) => `${i.qty} x ${i.name} (${i.variantLabel})`).join(', ');
    const code = `#ENN-${Math.floor(1000 + Math.random() * 9000)}`;
    confirmCodeEl.textContent = `Mã đơn đặt trước ${code}`;
    confirmTextEl.textContent =
      `Cảm ơn ${String(fd.get('name')).trim()} (${String(fd.get('phone')).trim()}). Đơn gồm: ${itemsSummary} (${String(fd.get('giftOption'))}) giao ngày ${fd.get('date')} khung ${fd.get('slot')} tại ${String(fd.get('address')).trim()}. Tạm tính: ${cartSubtotalEl.textContent}.`;

    state.cart = [];
    renderCart();
    checkoutForm.hidden = true;
    checkoutConfirm.hidden = false;
    checkoutConfirm.focus();
  });

  document.getElementById('new-order-btn').addEventListener('click', () => {
    checkoutConfirm.hidden = true;
    checkoutForm.reset();
    resetDateMin();
    renderCart();
    cartDialog.close();
  });

  renderSignatureCarousel();
  renderProducts();
  renderCart();
  updateCarouselProgress();
})();
