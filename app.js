(() => {
  'use strict';

  const BASE_SINGLE_TART_PRICE = 54000;

  // Single source of truth for box-tier pricing (aligned 1:1 with #menu-board)
  const TART_BOX_TIERS = {
    1: 54000,
    2: 105000,
    4: 205000,
    6: 300000,
    9: 440000,
  };

  // Single source of truth for all 19 Mini Tart 8cm flavors (15 core + 4 Noel seasonal)
  const TART_FLAVORS = [
    { id: 'yogurt-luu-tra-xanh', name: 'Yogurt Lựu & Trà Xanh', price: 54000, isStar: true, isNoel: false },
    { id: 'tra-xanh-phuc-bon-tu', name: 'Trà Xanh - Phúc Bồn Tử', price: 54000, isStar: true, isNoel: false },
    { id: 'dua-khoai-mon', name: 'Dừa - Khoai Môn', price: 54000, isStar: true, isNoel: false },
    { id: 'choco-coffee-mascapone', name: 'Choco Coffee Mascapone', price: 54000, isStar: true, isNoel: false },
    { id: 'trung-muoi-pho-mai', name: 'Trứng Muối - Phô Mai', price: 54000, isStar: true, isNoel: false },
    { id: 'tra-lai-vai', name: 'Trà Lài - Vải', price: 54000, isStar: true, isNoel: false },
    { id: 'khoai-lang-vanilla', name: 'Khoai Lang - Vanilla', price: 54000, isStar: false, isNoel: false },
    { id: 'mochi-dau-nanh', name: 'Mochi - Đậu Nành', price: 54000, isStar: false, isNoel: false },
    { id: 'choco-dau-phong', name: 'Choco Đậu Phộng', price: 54000, isStar: false, isNoel: false },
    { id: 'viet-quat-nuong', name: 'Việt Quất Nướng', price: 54000, isStar: false, isNoel: false },
    { id: 'dau-oi-hong', name: 'Dâu - Ổi Hồng', price: 54000, isStar: false, isNoel: false },
    { id: 'tra-ba-tuoc', name: 'Trà Bá Tước', price: 54000, isStar: false, isNoel: false },
    { id: 'bap-ngot', name: 'Bắp Ngọt', price: 54000, isStar: false, isNoel: false },
    { id: 'tra-den-tao', name: 'Trà Đen - Táo', price: 54000, isStar: false, isNoel: false },
    { id: 'flan-nuong', name: 'Flan Nướng', price: 54000, isStar: false, isNoel: false },
    { id: 'choco-caramel-noel', name: 'Choco - Caramel (Noel)', price: 58000, isStar: false, isNoel: true },
    { id: 'matcha-dau-noel', name: 'Matcha - Dâu (Noel)', price: 58000, isStar: false, isNoel: true },
    { id: 'luu-socola-trang-noel', name: 'Lựu - Socola Trắng (Noel)', price: 58000, isStar: false, isNoel: true },
    { id: 'chanh-kem-bo-cam-noel', name: 'Chanh - Kem Bơ Cam (Noel)', price: 58000, isStar: false, isNoel: true },
  ];

  const FLAVOR_BY_ID = new Map(TART_FLAVORS.map((f) => [f.id, f]));

  const PRODUCTS = [
    {
      id: 'tart-yogurt-luu',
      name: 'Mini Tart Yogurt Lựu & Trà Xanh',
      category: 'tart',
      categoryLabel: 'Mini Tart 8cm',
      badge: 'Bán chạy',
      featuredRank: 1,
      orderMode: 'single',
      flavorId: 'yogurt-luu-tra-xanh',
      unitPrice: 54000,
      image: 'assets/photos/tart-yogurt-luu-matcha.webp',
      hoverImage: 'assets/photos/box-6-open-tag.webp',
      desc: 'Sữa chua lựu thanh mát kết hợp trà xanh ít ngọt trên đế tart bơ giòn 8cm.',
    },
    {
      id: 'tart-tra-lai-vai',
      name: 'Mini Tart Trà Lài - Vải',
      category: 'tart',
      categoryLabel: 'Mini Tart 8cm',
      badge: 'Bán chạy',
      featuredRank: 2,
      orderMode: 'single',
      flavorId: 'tra-lai-vai',
      unitPrice: 54000,
      image: 'assets/photos/tart-tra-lai-vai.webp',
      hoverImage: 'assets/photos/tart-flatlay-15.webp',
      desc: 'Kem trà hoa lài dịu nhẹ cùng thịt vải tươi mọng, hương vị thanh mát dễ ăn.',
    },
    {
      id: 'tart-choco-coffee',
      name: 'Mini Tart Choco Coffee Mascapone',
      category: 'tart',
      categoryLabel: 'Mini Tart 8cm',
      badge: 'Hợp cà phê',
      featuredRank: 3,
      orderMode: 'single',
      flavorId: 'choco-coffee-mascapone',
      unitPrice: 54000,
      image: 'assets/photos/tart-choco-coffee.webp',
      hoverImage: 'assets/photos/tart-rack-assorted.webp',
      desc: 'Socola cà phê đậm vị hòa quyện lớp kem mascarpone béo mượt không gây ngán.',
    },
    {
      id: 'tart-dua-khoai-mon',
      name: 'Mini Tart Dừa - Khoai Môn',
      category: 'tart',
      categoryLabel: 'Mini Tart 8cm',
      badge: 'Bán chạy',
      featuredRank: 4,
      orderMode: 'single',
      flavorId: 'dua-khoai-mon',
      unitPrice: 54000,
      image: 'assets/photos/tart-dua-khoai-mon.webp',
      hoverImage: 'assets/photos/box-4-6-ribbon.webp',
      desc: 'Taro Coconut thơm bùi khoai môn tự nhiên cùng cốt dừa nhẹ nhàng.',
    },
    {
      id: 'box-tart-6-open',
      name: 'Hộp Quà Mini Tart Tự Chọn Vị',
      category: 'giftbox',
      categoryLabel: 'Hộp quà Tart',
      badge: 'Signature Box',
      featuredRank: 5,
      orderMode: 'box',
      image: 'assets/photos/box-6-open-tag.webp',
      hoverImage: 'assets/photos/box-4-6-ribbon.webp',
      desc: 'Tự chọn đủ vị từ bảng menu 19 vị Mini Tart 8cm, đóng hộp cửa sổ kèm tag miễn phí.',
      boxOptions: [
        { boxSize: 6, label: 'Hộp 6 Bánh (300.000 đ)', basePrice: TART_BOX_TIERS[6] },
        { boxSize: 4, label: 'Hộp 4 Bánh (205.000 đ)', basePrice: TART_BOX_TIERS[4] },
        { boxSize: 9, label: 'Hộp 9 Bánh (440.000 đ)', basePrice: TART_BOX_TIERS[9] },
        { boxSize: 2, label: 'Hộp 2 Bánh (105.000 đ)', basePrice: TART_BOX_TIERS[2] },
      ],
    },
    {
      id: 'choux-craquelin-mix',
      name: 'Craquelin Choux Cream Mix 6 Vị',
      category: 'choux',
      categoryLabel: 'Craquelin Choux',
      badge: 'Bán chạy',
      featuredRank: 6,
      orderMode: 'fixed',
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
      orderMode: 'single',
      flavorId: 'dau-oi-hong',
      unitPrice: 54000,
      image: 'assets/photos/tart-dau-oi-hong.webp',
      hoverImage: 'assets/photos/tart-rack-assorted.webp',
      desc: 'Mousse dâu tây kết hợp sốt dâu và mousse ổi hồng thơm dịu chua thanh.',
    },
    {
      id: 'xmas-snowman-tart',
      name: 'Tart Người Tuyết Giáng Sinh (Noel)',
      category: 'xmas',
      categoryLabel: 'Mùa Giáng Sinh',
      badge: 'Giới hạn mùa lễ',
      featuredRank: 8,
      orderMode: 'single',
      flavorId: 'choco-caramel-noel',
      unitPrice: 58000,
      image: 'assets/photos/xmas-snowman.webp',
      hoverImage: 'assets/photos/xmas-lemon-orange.webp',
      desc: 'Bánh Tart chủ đề Noel vị Choco - Caramel béo dịu trên đế tart 8cm.',
    },
    {
      id: 'tart-mochi-dau-nanh',
      name: 'Mini Tart Mochi - Đậu Nành',
      category: 'tart',
      categoryLabel: 'Mini Tart 8cm',
      badge: '',
      featuredRank: 9,
      orderMode: 'single',
      flavorId: 'mochi-dau-nanh',
      unitPrice: 54000,
      image: 'assets/photos/tart-dau-nanh-mochi.webp',
      hoverImage: 'assets/photos/tart-flatlay-15.webp',
      desc: 'Kem đậu nành, mochi dẻo mềm và kem yến mạch dịu vị trên đế tart 8cm.',
    },
    {
      id: 'box-tart-15-assorted',
      name: 'Set Tart Mix Đa Vị Signature',
      category: 'giftbox',
      categoryLabel: 'Hộp quà Tart',
      badge: 'Tiệc & Nhóm',
      featuredRank: 10,
      orderMode: 'box',
      image: 'assets/photos/tart-flatlay-15.webp',
      hoverImage: 'assets/photos/box-6-open-tag.webp',
      desc: 'Tự chọn các vị best-seller nguyên chiếc 8cm cho tiệc trà, họp mặt bạn bè.',
      boxOptions: [
        { boxSize: 6, label: 'Set 6 Bánh (300.000 đ)', basePrice: TART_BOX_TIERS[6] },
        { boxSize: 9, label: 'Set 9 Bánh (440.000 đ)', basePrice: TART_BOX_TIERS[9] },
      ],
    },
    {
      id: 'box-tart-single-gift',
      name: 'Hộp Quà Tart Thắt Nơ Gọn Nhẹ',
      category: 'giftbox',
      categoryLabel: 'Hộp quà Tart',
      badge: 'Quà tặng gọn',
      featuredRank: 11,
      orderMode: 'box',
      image: 'assets/photos/box-1-single-set.webp',
      hoverImage: 'assets/photos/box-4-6-ribbon.webp',
      desc: 'Hộp cửa sổ riêng có tem logo Énn Sweet Cake và tag chúc mừng miễn phí.',
      boxOptions: [
        { boxSize: 1, label: 'Hộp 1 Bánh (54.000 đ)', basePrice: TART_BOX_TIERS[1] },
        { boxSize: 2, label: 'Hộp 2 Bánh (105.000 đ)', basePrice: TART_BOX_TIERS[2] },
      ],
    },
    {
      id: 'box-combo-ribbon',
      name: 'Hộp Quà Tart Cửa Sổ Thắt Nơ Lụa',
      category: 'giftbox',
      categoryLabel: 'Hộp quà Tart',
      badge: 'Tặng kèm tag',
      featuredRank: 12,
      orderMode: 'box',
      image: 'assets/photos/box-4-6-ribbon.webp',
      hoverImage: 'assets/photos/box-9-ribbon.webp',
      desc: 'Đóng hộp cửa sổ thắt nơ ruy băng lụa kem kèm tag đám mây viết tay lời chúc.',
      boxOptions: [
        { boxSize: 4, label: 'Hộp 4 Bánh (205.000 đ)', basePrice: TART_BOX_TIERS[4] },
        { boxSize: 6, label: 'Hộp 6 Bánh (300.000 đ)', basePrice: TART_BOX_TIERS[6] },
      ],
    },
    {
      id: 'choux-box-ribbon',
      name: 'Set Su Mix 6 Bánh Hộp Nơ Lụa',
      category: 'choux',
      categoryLabel: 'Craquelin Choux',
      badge: 'Cà phê hẹn hò',
      featuredRank: 13,
      orderMode: 'fixed',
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
      orderMode: 'fixed',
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
      orderMode: 'single',
      flavorId: 'chanh-kem-bo-cam-noel',
      unitPrice: 58000,
      image: 'assets/photos/xmas-lemon-orange.webp',
      hoverImage: 'assets/photos/xmas-snowman.webp',
      desc: 'Hương cam chanh tươi mát kết hợp kem bơ tạo hình cây thông Noel sinh động.',
    },
  ];

  const PRODUCT_BY_ID = new Map(PRODUCTS.map((p) => [p.id, p]));

  const state = {
    category: 'all',
    search: '',
    sort: 'featured',
    cart: [],
    activeSlide: 0,
  };

  const builderState = {
    productId: null,
    boxSize: 6,
    basePrice: TART_BOX_TIERS[6],
    selections: {},
    editingKey: null,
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
  const boxBuilderDialog = document.getElementById('box-builder-dialog');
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

  const builderTitleEl = document.getElementById('builder-dialog-title');
  const builderSubEl = document.getElementById('builder-dialog-sub');
  const builderCounterEl = document.getElementById('builder-counter');
  const builderSurchargeNoteEl = document.getElementById('builder-surcharge-note');
  const builderFlavorListEl = document.getElementById('builder-flavor-list');
  const builderResetBtn = document.getElementById('builder-reset-btn');
  const builderTotalPriceEl = document.getElementById('builder-total-price');
  const builderConfirmBtn = document.getElementById('builder-confirm-btn');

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

  /* ---------- Pricing Helpers (Single Source of Truth) ---------- */
  function getProductStartingPrice(product) {
    if (product.orderMode === 'single') return product.unitPrice;
    if (product.orderMode === 'box') return product.boxOptions[0].basePrice;
    return product.variants[0].price;
  }

  function getFlavorSurcharge(flavor) {
    return Math.max(0, flavor.price - BASE_SINGLE_TART_PRICE);
  }

  function computeOptimalBoxTierBase(count) {
    if (count <= 0) return 0;
    const tierEntries = Object.entries(TART_BOX_TIERS).map(([k, v]) => [Number(k), v]);
    const dp = new Array(count + 1).fill(Infinity);
    dp[0] = 0;
    for (let i = 1; i <= count; i += 1) {
      for (const [size, price] of tierEntries) {
        if (size <= i && dp[i - size] + price < dp[i]) {
          dp[i] = dp[i - size] + price;
        }
      }
    }
    return dp[count];
  }

  function computeLooseSinglesPricing(singleItems) {
    const count = singleItems.reduce((sum, item) => sum + item.qty, 0);
    if (count === 0) {
      return { count: 0, tierBaseTotal: 0, surchargeTotal: 0, regularTotal: 0, finalTotal: 0, savings: 0 };
    }
    const tierBaseTotal = computeOptimalBoxTierBase(count);
    let regularTotal = 0;
    let surchargeTotal = 0;
    for (const item of singleItems) {
      regularTotal += item.unitPrice * item.qty;
      surchargeTotal += Math.max(0, item.unitPrice - BASE_SINGLE_TART_PRICE) * item.qty;
    }
    const finalTotal = tierBaseTotal + surchargeTotal;
    const savings = Math.max(0, regularTotal - finalTotal);
    return { count, tierBaseTotal, surchargeTotal, regularTotal, finalTotal, savings };
  }

  function buildCanonicalBoxDetails(selections) {
    const entries = [];
    let totalPicked = 0;
    let surchargeTotal = 0;
    for (const flavor of TART_FLAVORS) {
      const qty = Number(selections[flavor.id] || 0);
      if (qty <= 0) continue;
      const surchargePerCake = getFlavorSurcharge(flavor);
      totalPicked += qty;
      surchargeTotal += surchargePerCake * qty;
      entries.push({ flavor, qty, surchargePerCake });
    }
    const signature = entries.map((e) => `${e.flavor.id}:${e.qty}`).join('|');
    return { entries, totalPicked, surchargeTotal, signature };
  }

  function formatBreakdownText(entries, includeSurcharge = true) {
    return entries
      .map(({ flavor, qty, surchargePerCake }) => {
        const extra = includeSurcharge && surchargePerCake > 0 ? ` (+${formatVnd(surchargePerCake)})` : '';
        return `${qty}× ${flavor.name}${extra}`;
      })
      .join(', ');
  }

  /* ---------- Render #menu-board Flavor Chips from Single Source of Truth ---------- */
  function renderMenuBoardChips() {
    const ul = document.getElementById('menu-flavor-chips');
    if (!ul) return;
    ul.innerHTML = TART_FLAVORS.map((f) => {
      const cls = f.isStar ? ' class="is-star"' : f.isNoel ? ' class="is-xmas"' : '';
      const extra = getFlavorSurcharge(f) > 0 ? ` (+${Math.round(getFlavorSurcharge(f) / 1000)}k)` : '';
      return `<li${cls}>${f.name}${extra}</li>`;
    }).join('');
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
      const displayPrice = getProductStartingPrice(p);
      let actionLabel = '+ Thêm 1 bánh';
      if (p.orderMode === 'box') {
        actionLabel = `Chọn vị hộp ${p.boxOptions[0].boxSize} bánh`;
      } else if (p.orderMode === 'fixed') {
        actionLabel = `+ Thêm ${p.variants[0].label.split('(')[0].trim()}`;
      }

      card.innerHTML = `
        <div class="sig-media">
          <img class="sig-img-primary" src="${p.image}" alt="${p.name}" loading="lazy">
          ${p.hoverImage ? `<img class="sig-img-second" src="${p.hoverImage}" alt="" aria-hidden="true" loading="lazy">` : ''}
          ${p.badge ? `<span class="sig-badge">${p.badge}</span>` : ''}
          <button class="sig-quick-add" type="button">${actionLabel}</button>
        </div>
        <div class="sig-meta">
          <h3>${p.name}</h3>
          <strong>${formatVnd(displayPrice)}</strong>
        </div>
      `;

      card.querySelector('.sig-quick-add').addEventListener('click', () => {
        if (p.orderMode === 'single') {
          addSingleToCart(p);
        } else if (p.orderMode === 'box') {
          openBoxBuilderForNew(p, p.boxOptions[0]);
        } else {
          addFixedToCart(p, p.variants[0]);
        }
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
      list.sort((a, b) => getProductStartingPrice(a) - getProductStartingPrice(b));
    } else if (state.sort === 'price-desc') {
      list.sort((a, b) => getProductStartingPrice(b) - getProductStartingPrice(a));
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

      const initialPrice = getProductStartingPrice(p);
      let middleHtml = '';
      let buttonText = 'Thêm';

      if (p.orderMode === 'single') {
        const surcharge = Math.max(0, p.unitPrice - BASE_SINGLE_TART_PRICE);
        middleHtml = surcharge > 0
          ? '<p class="product-unit-note">Bán lẻ 1 chiếc 8cm • Hương vị mùa Giáng Sinh</p>'
          : '<p class="product-unit-note">Bán lẻ 1 chiếc 8cm • Đặt nhiều tự tính giá hộp</p>';
      } else if (p.orderMode === 'box') {
        buttonText = 'Chọn vị vào hộp';
        middleHtml = `
          <div class="variant-row">
            <select class="variant-select" aria-label="Chọn cỡ hộp cho ${p.name}">
              ${p.boxOptions.map((v, i) => `<option value="${i}">${v.label}</option>`).join('')}
            </select>
          </div>
        `;
      } else {
        middleHtml = `
          <div class="variant-row">
            <select class="variant-select" aria-label="Chọn quy cách hộp cho ${p.name}">
              ${p.variants.map((v, i) => `<option value="${i}">${v.label}</option>`).join('')}
            </select>
          </div>
        `;
      }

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
          ${middleHtml}
          <div class="product-foot">
            <span class="product-price">${formatVnd(initialPrice)}</span>
            <button class="add-btn" type="button">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true">
                <path d="M12 5v14M5 12h14"/>
              </svg>
              ${buttonText}
            </button>
          </div>
        </div>
      `;

      const sel = card.querySelector('.variant-select');
      const priceEl = card.querySelector('.product-price');
      const addBtn = card.querySelector('.add-btn');

      if (sel && p.orderMode === 'box') {
        sel.addEventListener('change', () => {
          const opt = p.boxOptions[Number(sel.value) || 0];
          priceEl.textContent = formatVnd(opt.basePrice);
        });
      } else if (sel && p.orderMode === 'fixed') {
        sel.addEventListener('change', () => {
          const v = p.variants[Number(sel.value) || 0];
          priceEl.textContent = formatVnd(v.price);
        });
      }

      addBtn.addEventListener('click', () => {
        if (p.orderMode === 'single') {
          addSingleToCart(p);
        } else if (p.orderMode === 'box') {
          const opt = p.boxOptions[Number(sel?.value) || 0];
          openBoxBuilderForNew(p, opt);
        } else {
          const v = p.variants[Number(sel?.value) || 0];
          addFixedToCart(p, v);
        }
      });

      productGrid.appendChild(card);
    }
  }

  /* ---------- Custom Box Builder Modal ---------- */
  function openBoxBuilderForNew(product, boxOption) {
    builderState.productId = product.id;
    builderState.boxSize = boxOption.boxSize;
    builderState.basePrice = boxOption.basePrice;
    builderState.selections = {};
    builderState.editingKey = null;

    builderTitleEl.textContent = `Chọn vị cho Hộp ${boxOption.boxSize} Bánh`;
    builderSubEl.textContent = `${product.name} • Giá hộp tiêu chuẩn ${formatVnd(boxOption.basePrice)}`;
    renderBoxBuilder();
    openModal(boxBuilderDialog);
  }

  function openBoxBuilderForEdit(cartKey) {
    const existing = state.cart.find((item) => item.key === cartKey && item.kind === 'box');
    if (!existing) return;

    builderState.productId = existing.id;
    builderState.boxSize = existing.boxSize;
    builderState.basePrice = existing.basePrice;
    builderState.selections = { ...existing.selections };
    builderState.editingKey = cartKey;

    builderTitleEl.textContent = `Sửa vị Hộp ${existing.boxSize} Bánh`;
    builderSubEl.textContent = `${existing.name} • Giá hộp tiêu chuẩn ${formatVnd(existing.basePrice)}`;
    renderBoxBuilder();
    openModal(boxBuilderDialog);
  }

  function renderBoxBuilder() {
    const { totalPicked, surchargeTotal } = buildCanonicalBoxDetails(builderState.selections);
    const target = builderState.boxSize;
    const isComplete = totalPicked === target;
    const boxTotal = builderState.basePrice + surchargeTotal;

    builderCounterEl.textContent = `Đã chọn ${totalPicked}/${target} bánh`;
    builderResetBtn.disabled = totalPicked === 0;
    builderTotalPriceEl.textContent = formatVnd(boxTotal);

    if (surchargeTotal > 0) {
      builderSurchargeNoteEl.textContent = `Phụ thu vị đặc biệt: +${formatVnd(surchargeTotal)}`;
      builderSurchargeNoteEl.hidden = false;
    } else {
      builderSurchargeNoteEl.textContent = '';
      builderSurchargeNoteEl.hidden = true;
    }

    if (isComplete) {
      builderConfirmBtn.disabled = false;
      builderConfirmBtn.textContent = builderState.editingKey
        ? `Cập nhật hộp • ${formatVnd(boxTotal)}`
        : `Thêm hộp vào giỏ • ${formatVnd(boxTotal)}`;
    } else {
      builderConfirmBtn.disabled = true;
      builderConfirmBtn.textContent = `Chọn thêm ${target - totalPicked} bánh nữa`;
    }

    builderFlavorListEl.innerHTML = '';
    for (const flavor of TART_FLAVORS) {
      const qty = Number(builderState.selections[flavor.id] || 0);
      const surcharge = getFlavorSurcharge(flavor);
      const row = document.createElement('div');
      row.className = `builder-flavor-row${qty > 0 ? ' is-chosen' : ''}`;
      row.dataset.flavorId = flavor.id;

      const tagHtml = flavor.isStar
        ? '<span class="flavor-tag flavor-tag--star">Bán chạy</span>'
        : flavor.isNoel
          ? '<span class="flavor-tag flavor-tag--noel">Mùa Noel</span>'
          : '';
      const metaHtml = surcharge > 0
        ? `Giá lẻ ${formatVnd(flavor.price)} • <span class="surcharge-pill">+${formatVnd(surcharge)}</span>`
        : `Tiêu chuẩn trong hộp (${formatVnd(flavor.price)})`;

      row.innerHTML = `
        <div class="builder-flavor-info">
          <div class="builder-flavor-name-row">
            <strong>${flavor.name}</strong>
            ${tagHtml}
          </div>
          <div class="builder-flavor-meta">${metaHtml}</div>
        </div>
        <div class="builder-qty-controls">
          <button class="builder-qty-btn" type="button" data-op="dec" aria-label="Bớt ${flavor.name}" ${qty <= 0 ? 'disabled' : ''}>-</button>
          <span class="builder-qty-val">${qty}</span>
          <button class="builder-qty-btn" type="button" data-op="inc" aria-label="Thêm ${flavor.name}" ${totalPicked >= target ? 'disabled' : ''}>+</button>
        </div>
      `;

      row.querySelector('[data-op="dec"]').addEventListener('click', () => {
        if (qty <= 0) return;
        builderState.selections[flavor.id] = qty - 1;
        if (builderState.selections[flavor.id] <= 0) delete builderState.selections[flavor.id];
        renderBoxBuilder();
      });

      row.querySelector('[data-op="inc"]').addEventListener('click', () => {
        if (totalPicked >= target) return;
        builderState.selections[flavor.id] = qty + 1;
        renderBoxBuilder();
      });

      builderFlavorListEl.appendChild(row);
    }
  }

  builderResetBtn.addEventListener('click', () => {
    builderState.selections = {};
    renderBoxBuilder();
  });

  builderConfirmBtn.addEventListener('click', () => {
    const details = buildCanonicalBoxDetails(builderState.selections);
    if (details.totalPicked !== builderState.boxSize) return;

    const product = PRODUCT_BY_ID.get(builderState.productId) || PRODUCT_BY_ID.get('box-tart-6-open');
    const newKey = `box::${builderState.boxSize}::${details.signature}`;
    const boxTotal = builderState.basePrice + details.surchargeTotal;
    const cleanSelections = Object.fromEntries(details.entries.map((e) => [e.flavor.id, e.qty]));

    if (builderState.editingKey) {
      const editIdx = state.cart.findIndex((i) => i.key === builderState.editingKey);
      if (editIdx !== -1) {
        const currentQty = state.cart[editIdx].qty;
        const mergeIdx = state.cart.findIndex((i, idx) => idx !== editIdx && i.key === newKey);
        if (mergeIdx !== -1) {
          state.cart[mergeIdx].qty += currentQty;
          state.cart.splice(editIdx, 1);
        } else {
          state.cart[editIdx] = {
            ...state.cart[editIdx],
            key: newKey,
            boxSize: builderState.boxSize,
            basePrice: builderState.basePrice,
            surchargeTotal: details.surchargeTotal,
            unitPrice: boxTotal,
            selections: cleanSelections,
            signature: details.signature,
          };
        }
      }
      boxBuilderDialog.close();
      renderCart();
      showToast(`Đã cập nhật vị cho Hộp ${builderState.boxSize} Bánh`);
      return;
    }

    const existing = state.cart.find((item) => item.key === newKey);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        kind: 'box',
        key: newKey,
        id: product.id,
        name: `Hộp Quà ${builderState.boxSize} Bánh Mini Tart`,
        boxSize: builderState.boxSize,
        basePrice: builderState.basePrice,
        surchargeTotal: details.surchargeTotal,
        unitPrice: boxTotal,
        selections: cleanSelections,
        signature: details.signature,
        image: product.image,
        qty: 1,
      });
    }

    boxBuilderDialog.close();
    renderCart();
    showToast(`Đã thêm Hộp ${builderState.boxSize} Bánh (${formatVnd(boxTotal)})`);
  });

  /* ---------- Cart Operations & Rendering ---------- */
  function addSingleToCart(product) {
    const key = `single::${product.id}`;
    const existing = state.cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        kind: 'single',
        key,
        id: product.id,
        flavorId: product.flavorId,
        name: product.name,
        unitPrice: product.unitPrice,
        image: product.image,
        qty: 1,
      });
    }
    renderCart();
    showToast(`Đã thêm 1 x ${product.name}`);
  }

  function addFixedToCart(product, variant) {
    const key = `fixed::${product.id}::${variant.label}`;
    const existing = state.cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        kind: 'fixed',
        key,
        id: product.id,
        name: product.name,
        variantLabel: variant.label,
        unitPrice: variant.price,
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

  function computeCartTotals() {
    const singleItems = state.cart.filter((i) => i.kind === 'single');
    const loosePricing = computeLooseSinglesPricing(singleItems);
    const otherItems = state.cart.filter((i) => i.kind !== 'single');
    const otherTotal = otherItems.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);
    const giftPrice = Number(giftOptionSelect.selectedOptions[0]?.dataset.price || 0);
    const subtotal = state.cart.length > 0 ? loosePricing.finalTotal + otherTotal + giftPrice : 0;
    return { singleItems, loosePricing, otherItems, giftPrice, subtotal };
  }

  function renderCart() {
    const totalCount = state.cart.reduce((s, i) => s + i.qty, 0);
    cartCountEl.textContent = String(totalCount);

    const { singleItems, loosePricing, otherItems, subtotal } = computeCartTotals();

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

    // 1. Render loose singles pricing summary banner + loose single items separately from custom boxes
    if (singleItems.length > 0) {
      const banner = document.createElement('div');
      banner.className = 'loose-tier-banner';
      if (loosePricing.savings > 0) {
        const surchargeBit = loosePricing.surchargeTotal > 0
          ? ` (gồm ${formatVnd(loosePricing.tierBaseTotal)} giá hộp + ${formatVnd(loosePricing.surchargeTotal)} phụ thu vị đặc biệt)`
          : '';
        banner.innerHTML = `
          <div class="loose-tier-head">
            <strong>${loosePricing.count} bánh Tart chọn lẻ → ${formatVnd(loosePricing.finalTotal)}</strong>
            <span class="loose-tier-save">Tiết kiệm ${formatVnd(loosePricing.savings)}</span>
          </div>
          <p class="loose-tier-desc">Tự động áp dụng giá theo hộp cho ${loosePricing.count} bánh lẻ${surchargeBit}. Tách riêng với hộp tự chọn vị.</p>
        `;
      } else {
        banner.innerHTML = `
          <div class="loose-tier-head">
            <strong>Bánh Tart chọn lẻ (${loosePricing.count} bánh): ${formatVnd(loosePricing.finalTotal)}</strong>
          </div>
          <p class="loose-tier-desc">Thêm 1 bánh Tart lẻ nữa để tự động áp dụng giá Hộp 2 Bánh (105.000 đ).</p>
        `;
      }
      cartItemsEl.appendChild(banner);

      for (const item of singleItems) {
        const extra = Math.max(0, item.unitPrice - BASE_SINGLE_TART_PRICE);
        const noteText = extra > 0
          ? `Chọn lẻ • ${formatVnd(item.unitPrice)}/bánh (+${formatVnd(extra)} vị đặc biệt)`
          : `Chọn lẻ • ${formatVnd(item.unitPrice)}/bánh`;
        const row = document.createElement('div');
        row.className = 'cart-item';
        row.innerHTML = `
          <img src="${item.image}" alt="${item.name}">
          <div class="cart-item-info">
            <strong>${item.name}</strong>
            <span>${noteText}</span>
            <div class="cart-item-price">${formatVnd(item.unitPrice * item.qty)}</div>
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

    // 2. Render custom boxes & fixed sets
    for (const item of otherItems) {
      const row = document.createElement('div');
      row.className = 'cart-item';

      if (item.kind === 'box') {
        const details = buildCanonicalBoxDetails(item.selections);
        const breakdownStr = formatBreakdownText(details.entries, true);
        const tierNote = item.surchargeTotal > 0
          ? `Giá gốc ${formatVnd(item.basePrice)} + Phụ thu vị ${formatVnd(item.surchargeTotal)}`
          : `Hộp tự chọn • Giá hộp ${formatVnd(item.basePrice)}`;

        row.innerHTML = `
          <img src="${item.image}" alt="${item.name}">
          <div class="cart-item-info">
            <strong>${item.name}</strong>
            <span>${tierNote}</span>
            <div class="cart-item-breakdown">${breakdownStr}</div>
            <div class="cart-item-actions">
              <div class="cart-item-price">${formatVnd(item.unitPrice * item.qty)}</div>
              <button class="cart-edit-btn" type="button">Sửa vị</button>
            </div>
          </div>
          <div class="qty-controls">
            <button class="qty-btn" type="button" data-op="dec" aria-label="Giảm số lượng ${item.name}">-</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn" type="button" data-op="inc" aria-label="Tăng số lượng ${item.name}">+</button>
          </div>
        `;
        row.querySelector('.cart-edit-btn').addEventListener('click', () => openBoxBuilderForEdit(item.key));
      } else {
        row.innerHTML = `
          <img src="${item.image}" alt="${item.name}">
          <div class="cart-item-info">
            <strong>${item.name}</strong>
            <span>${item.variantLabel}</span>
            <div class="cart-item-price">${formatVnd(item.unitPrice * item.qty)}</div>
          </div>
          <div class="qty-controls">
            <button class="qty-btn" type="button" data-op="dec" aria-label="Giảm số lượng ${item.name}">-</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn" type="button" data-op="inc" aria-label="Tăng số lượng ${item.name}">+</button>
          </div>
        `;
      }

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
    if (!dlg.open) dlg.showModal();
  }

  for (const dlg of [areaDialog, mobileDrawer, cartDialog, boxBuilderDialog, sheetDialog]) {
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
  document.getElementById('close-builder-btn').addEventListener('click', () => boxBuilderDialog.close());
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

  /* ---------- Accessible Checkout Validation & Detailed Confirmation ---------- */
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

  function buildOrderItemsSummary() {
    const { singleItems, loosePricing, otherItems } = computeCartTotals();
    const parts = [];

    if (singleItems.length > 0) {
      const singleListStr = singleItems
        .map((i) => {
          const surcharge = Math.max(0, i.unitPrice - BASE_SINGLE_TART_PRICE);
          const extra = surcharge > 0 ? ` (+${formatVnd(surcharge)}/bánh)` : '';
          return `${i.qty}× ${i.name}${extra}`;
        })
        .join(', ');
      const tierInfo = loosePricing.savings > 0
        ? `giá hộp ${formatVnd(loosePricing.finalTotal)}, tiết kiệm ${formatVnd(loosePricing.savings)}`
        : formatVnd(loosePricing.finalTotal);
      parts.push(`Bánh Tart lẻ (${loosePricing.count} bánh - ${tierInfo}): ${singleListStr}`);
    }

    for (const item of otherItems) {
      if (item.kind === 'box') {
        const details = buildCanonicalBoxDetails(item.selections);
        const breakdownStr = formatBreakdownText(details.entries, true);
        const surchargeNote = item.surchargeTotal > 0 ? ` - gồm phụ thu +${formatVnd(item.surchargeTotal)}/hộp` : '';
        parts.push(`${item.qty} x ${item.name} [${breakdownStr}${surchargeNote}] (${formatVnd(item.unitPrice * item.qty)})`);
      } else {
        parts.push(`${item.qty} x ${item.name} (${item.variantLabel})`);
      }
    }

    return parts.join('; ');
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
    const itemsSummary = buildOrderItemsSummary();
    const note = String(fd.get('note') || '').trim();
    const noteSentence = note ? ` Ghi chú/Lời chúc: "${note}".` : '';
    const code = `#ENN-${Math.floor(1000 + Math.random() * 9000)}`;

    confirmCodeEl.textContent = `Mã đơn đặt trước ${code}`;
    confirmTextEl.textContent =
      `Cảm ơn ${String(fd.get('name')).trim()} (${String(fd.get('phone')).trim()}). Đơn gồm: ${itemsSummary} • ${String(fd.get('giftOption'))} • giao ngày ${fd.get('date')} khung ${fd.get('slot')} tại ${String(fd.get('address')).trim()}.${noteSentence} Tạm tính: ${cartSubtotalEl.textContent}.`;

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

  renderMenuBoardChips();
  renderSignatureCarousel();
  renderProducts();
  renderCart();
  updateCarouselProgress();
})();
