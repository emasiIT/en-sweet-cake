(() => {
  'use strict';

  const STORAGE_KEY = 'enn_sweet_cake_state_v1';
  const FREESHIP_THRESHOLD = 600000;
  const BASE_SINGLE_TART_PRICE = 54000;
  const LEAD_BUFFER_MINUTES = 180; // 3-4 tiếng chuẩn bị trước khi giao
  const SHOP_CLOSE_MINUTES = 1200; // 20:00

  const DEFAULT_AREA = 'Quận 11, TP.HCM (Trung tâm bếp)';
  const VALID_AREAS = [
    'Quận 11, TP.HCM (Trung tâm bếp)',
    'Quận 10 • Quận 5 • Quận 6',
    'Quận 1 • Quận 3 • Phú Nhuận • Tân Bình',
    'Bình Thạnh • Tân Phú • Quận 4 • Quận 7 • Gò Vấp',
  ];

  const DEFAULT_GIFT_OPTION = 'Tag chúc mừng miễn phí';
  const VALID_GIFT_OPTIONS = [
    'Tag chúc mừng miễn phí',
    'Thiệp viết tay (+5,000 đ)',
  ];

  const SLOT_RULES = [
    { value: 'Trong ngày (sau 3-4 tiếng)', type: 'asap', maxEndMinutes: SHOP_CLOSE_MINUTES, leadMinutes: LEAD_BUFFER_MINUTES },
    { value: 'Sáng 09:00 - 11:30', type: 'fixed', startMinutes: 540, endMinutes: 690, leadMinutes: LEAD_BUFFER_MINUTES },
    { value: 'Chiều 14:00 - 17:00', type: 'fixed', startMinutes: 840, endMinutes: 1020, leadMinutes: LEAD_BUFFER_MINUTES },
    { value: 'Tối 17:30 - 19:30', type: 'fixed', startMinutes: 1050, endMinutes: 1170, leadMinutes: LEAD_BUFFER_MINUTES },
  ];

  const Store = window.EnnStore;

  let initialCatalog = Store.loadCatalog();
  let TART_BOX_TIERS = initialCatalog.boxTiers;
  let CHOUX_BOX_TIERS = initialCatalog.chouxTiers || Store.DEFAULT_CHOUX_TIERS;
  let TART_FLAVORS = initialCatalog.flavors;
  let CHOUX_FLAVORS = initialCatalog.chouxFlavors || Store.DEFAULT_CHOUX_FLAVORS;
  let FLAVOR_BY_ID = new Map(TART_FLAVORS.map((f) => [f.id, f]));
  let PRODUCTS = initialCatalog.products;
  let PRODUCT_BY_ID = new Map(PRODUCTS.map((p) => [p.id, p]));

  function reloadCatalogFromStore() {
    initialCatalog = Store.loadCatalog();
    TART_BOX_TIERS = initialCatalog.boxTiers;
    CHOUX_BOX_TIERS = initialCatalog.chouxTiers || Store.DEFAULT_CHOUX_TIERS;
    TART_FLAVORS = initialCatalog.flavors;
    CHOUX_FLAVORS = initialCatalog.chouxFlavors || Store.DEFAULT_CHOUX_FLAVORS;
    FLAVOR_BY_ID = new Map(TART_FLAVORS.map((f) => [f.id, f]));
    PRODUCTS = initialCatalog.products;
    PRODUCT_BY_ID = new Map(PRODUCTS.map((p) => [p.id, p]));
    const visibleCount = PRODUCTS.filter((p) => !p.isHidden).length;
    const allTab = document.querySelector('.cat-tab[data-cat="all"]');
    if (allTab) allTab.textContent = `Tất cả (${visibleCount})`;
    const resetFiltersBtn = document.getElementById('reset-filters-btn');
    if (resetFiltersBtn) resetFiltersBtn.textContent = `Xem tất cả ${visibleCount} sản phẩm`;
    renderMenuBoardChips();
    renderSignatureCarousel();
    renderProducts();
  }

  const state = {
    category: 'all',
    search: '',
    sort: 'featured',
    cart: [],
    activeSlide: 0,
    area: DEFAULT_AREA,
    giftOption: DEFAULT_GIFT_OPTION,
  };

  const builderState = {
    productId: null,
    boxType: 'tart',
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
  const cartCakeSubtotalEl = document.getElementById('cart-cake-subtotal');
  const cartGiftSubtotalEl = document.getElementById('cart-gift-subtotal');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const cartShipStatusEl = document.getElementById('cart-ship-status');
  const giftOptionSelect = document.getElementById('cart-gift-option');
  const toastEl = document.getElementById('toast');

  const builderTitleEl = document.getElementById('builder-dialog-title');
  const builderSubEl = document.getElementById('builder-dialog-sub');
  const builderCounterEl = document.getElementById('builder-counter');
  const builderSurchargeNoteEl = document.getElementById('builder-surcharge-note');
  const builderFlavorListEl = document.getElementById('builder-flavor-list');
  const builderAutoMixBtn = document.getElementById('builder-automix-btn');
  const builderResetBtn = document.getElementById('builder-reset-btn');
  const builderTotalPriceEl = document.getElementById('builder-total-price');
  const builderConfirmBtn = document.getElementById('builder-confirm-btn');

  const nameInput = document.getElementById('co-name');
  const phoneInput = document.getElementById('co-phone');
  const dateInput = document.getElementById('co-date');
  const datePickerBtn = document.getElementById('co-date-picker-btn');
  const datePickerNative = document.getElementById('co-date-picker');
  const slotSelect = document.getElementById('co-slot');
  const slotNoticeEl = document.getElementById('co-slot-notice');
  const areaSelect = document.getElementById('co-area');
  const addressInput = document.getElementById('co-address');
  const noteLabelEl = document.getElementById('co-note-label');
  const noteInput = document.getElementById('co-note');
  const errorSummary = document.getElementById('checkout-error-summary');
  const errorList = document.getElementById('checkout-error-list');
  const confirmCodeEl = document.getElementById('confirm-order-code');
  const confirmTextEl = document.getElementById('confirm-order-text');
  const copyOrderBtn = document.getElementById('copy-order-btn');

  const formatVnd = (n) => {
    const rounded = Math.round(Number(n || 0));
    return `${rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')} đ`;
  };

  function normalizeVietnamese(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .trim();
  }

  let toastTimer = 0;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  /* ---------- Vietnam Time & Slot Helpers (Asia/Ho_Chi_Minh, UTC+7) ---------- */
  function getVietnamNow() {
    try {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Ho_Chi_Minh',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).formatToParts(new Date());
      const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
      const h = Number(map.hour) % 24;
      const m = Number(map.minute);
      return {
        todayIso: `${map.year}-${map.month}-${map.day}`,
        minutesOfDay: h * 60 + m,
      };
    } catch {
      const d = new Date();
      return {
        todayIso: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`,
        minutesOfDay: d.getHours() * 60 + d.getMinutes(),
      };
    }
  }

  function isSlotValidForDate(slotValue, dateStr) {
    const rule = SLOT_RULES.find((r) => r.value === slotValue);
    if (!rule) return false;
    const { todayIso, minutesOfDay } = getVietnamNow();
    if (!dateStr || dateStr < todayIso) return false;
    if (dateStr > todayIso) return true;

    if (rule.type === 'asap') {
      return minutesOfDay + rule.leadMinutes <= rule.maxEndMinutes;
    }
    return minutesOfDay < rule.startMinutes && minutesOfDay + rule.leadMinutes <= rule.startMinutes;
  }

  function isoToDisplayDate(iso) {
    const m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? `${m[3]}/${m[2]}/${m[1]}` : '';
  }

  function parseDisplayDateToIso(raw) {
    const val = String(raw || '').trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(val)) return val;
    const m = val.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (!m) return '';
    const day = Number(m[1]);
    const month = Number(m[2]);
    const year = Number(m[3]);
    if (month < 1 || month > 12 || day < 1 || day > 31 || year < 2020) return '';
    const dt = new Date(Date.UTC(year, month - 1, day));
    if (dt.getUTCFullYear() !== year || dt.getUTCMonth() + 1 !== month || dt.getUTCDate() !== day) {
      return '';
    }
    return `${String(year)}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  }

  function updateAvailableSlots() {
    const { todayIso } = getVietnamNow();
    if (datePickerNative) datePickerNative.min = todayIso;
    if (!dateInput.value.trim()) dateInput.value = isoToDisplayDate(todayIso);

    const selectedDate = parseDisplayDateToIso(dateInput.value);
    if (datePickerNative && selectedDate) datePickerNative.value = selectedDate;
    let firstValidValue = '';
    let validCount = 0;

    for (const opt of Array.from(slotSelect.options)) {
      const valid = isSlotValidForDate(opt.value, selectedDate);
      opt.disabled = !valid;
      if (valid) {
        validCount += 1;
        if (!firstValidValue) firstValidValue = opt.value;
      }
    }

    if (validCount === 0 && selectedDate === todayIso) {
      slotNoticeEl.textContent = 'Hôm nay đã qua khung giờ nhận bánh trước 3–4 tiếng (trước 20:00). Vui lòng chọn từ ngày mai để bếp làm bánh mới.';
      slotNoticeEl.hidden = false;
    } else if (selectedDate === todayIso && validCount < SLOT_RULES.length) {
      slotNoticeEl.textContent = 'Một số khung giờ hôm nay đã tạm khóa vì không đủ 3–4 tiếng chuẩn bị trước khi giao.';
      slotNoticeEl.hidden = false;
    } else {
      slotNoticeEl.textContent = '';
      slotNoticeEl.hidden = true;
    }

    const currentOpt = slotSelect.selectedOptions[0];
    if (firstValidValue && (!currentOpt || currentOpt.disabled)) {
      slotSelect.value = firstValidValue;
    }
  }

  /* ---------- Pricing Helpers (Single Source of Truth) ---------- */
  function getProductStartingPrice(product) {
    if (product.orderMode === 'single') return product.unitPrice;
    if (product.orderMode === 'box') return product.boxOptions[0].basePrice;
    return product.variants[0].price;
  }

  function getFlavorsForBoxType(boxType = 'tart') {
    return boxType === 'choux' ? CHOUX_FLAVORS : TART_FLAVORS;
  }

  function getBaseUnitPriceForBoxType(boxType = 'tart') {
    return boxType === 'choux' ? (Store.BASE_CHOUX_PRICE || 15000) : BASE_SINGLE_TART_PRICE;
  }

  function getBoxTiersForBoxType(boxType = 'tart') {
    return boxType === 'choux' ? CHOUX_BOX_TIERS : TART_BOX_TIERS;
  }

  function getFlavorSurcharge(flavor, baseSinglePrice = BASE_SINGLE_TART_PRICE) {
    return Math.max(0, flavor.price - baseSinglePrice);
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

  function buildCanonicalBoxDetails(selections, boxType = 'tart') {
    const entries = [];
    let totalPicked = 0;
    let surchargeTotal = 0;
    const flavors = getFlavorsForBoxType(boxType);
    const baseSinglePrice = getBaseUnitPriceForBoxType(boxType);
    for (const flavor of flavors) {
      const qty = Number(selections[flavor.id] || 0);
      if (qty <= 0 || !Number.isInteger(qty)) continue;
      const surchargePerCake = getFlavorSurcharge(flavor, baseSinglePrice);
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

  /* ---------- localStorage Persistence (Safe Schema Validation) ---------- */
  function savePersistedState() {
    try {
      const payload = {
        version: 1,
        cart: state.cart,
        giftOption: state.giftOption,
        area: state.area,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota or disabled storage errors
    }
  }

  function sanitizeCartItem(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const qty = Number(raw.qty);
    if (!Number.isInteger(qty) || qty < 1 || qty > 99) return null;

    if (raw.kind === 'single') {
      const product = PRODUCT_BY_ID.get(raw.id);
      if (!product || product.orderMode !== 'single') return null;
      return {
        kind: 'single',
        key: `single::${product.id}`,
        id: product.id,
        flavorId: product.flavorId,
        name: product.name,
        unitPrice: product.unitPrice,
        image: product.image,
        qty,
      };
    }

    if (raw.kind === 'box') {
      const boxSize = Number(raw.boxSize);
      const product = PRODUCT_BY_ID.get(raw.id);
      const boxType = (raw.boxType === 'choux' || product?.boxType === 'choux' || product?.category === 'choux')
        ? 'choux'
        : 'tart';
      const basePrice = getBoxTiersForBoxType(boxType)[boxSize];
      if (!basePrice || !raw.selections || typeof raw.selections !== 'object') return null;
      const details = buildCanonicalBoxDetails(raw.selections, boxType);
      if (details.totalPicked !== boxSize || !details.signature) return null;
      const safeImage = product
        ? product.image
        : (boxType === 'choux' ? 'assets/photos/choux-tray-assorted.webp' : 'assets/photos/box-6-open-tag.webp');
      const safeId = product ? product.id : (boxType === 'choux' ? 'choux-craquelin-mix' : 'box-tart-6-open');
      const itemName = boxType === 'choux'
        ? `Hộp ${boxSize} Bánh Craquelin Choux`
        : `Hộp Quà ${boxSize} Bánh Mini Tart`;
      const keyPrefix = boxType === 'choux' ? 'box::choux' : 'box';
      return {
        kind: 'box',
        boxType,
        key: `${keyPrefix}::${boxSize}::${details.signature}`,
        id: safeId,
        name: itemName,
        boxSize,
        basePrice,
        surchargeTotal: details.surchargeTotal,
        unitPrice: basePrice + details.surchargeTotal,
        selections: Object.fromEntries(details.entries.map((e) => [e.flavor.id, e.qty])),
        signature: details.signature,
        image: safeImage,
        qty,
      };
    }

    if (raw.kind === 'fixed') {
      const product = PRODUCT_BY_ID.get(raw.id);
      if (!product || product.orderMode !== 'fixed') return null;
      const matchedVar = product.variants.find(
        (v) => v.label === raw.variantLabel || v.label.replace(/,/g, '.') === raw.variantLabel,
      );
      if (!matchedVar) return null;
      return {
        kind: 'fixed',
        key: `fixed::${product.id}::${matchedVar.label}`,
        id: product.id,
        name: product.name,
        variantLabel: matchedVar.label,
        unitPrice: matchedVar.price,
        image: product.image,
        qty,
      };
    }

    return null;
  }

  function loadPersistedState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) return;

      if (typeof parsed.area === 'string' && VALID_AREAS.includes(parsed.area)) {
        state.area = parsed.area;
      }
      if (typeof parsed.giftOption === 'string') {
        const normalizedGift = parsed.giftOption === 'Thiệp viết tay (+5.000 đ)'
          ? 'Thiệp viết tay (+5,000 đ)'
          : parsed.giftOption;
        if (VALID_GIFT_OPTIONS.includes(normalizedGift)) {
          state.giftOption = normalizedGift;
        }
      }
      if (Array.isArray(parsed.cart)) {
        const sanitized = [];
        const byKey = new Map();
        for (const item of parsed.cart) {
          const clean = sanitizeCartItem(item);
          if (!clean) continue;
          const prev = byKey.get(clean.key);
          if (prev) {
            prev.qty += clean.qty;
          } else {
            byKey.set(clean.key, clean);
            sanitized.push(clean);
          }
        }
        state.cart = sanitized;
      }
    } catch {
      // Ignore malformed/corrupted JSON and stay on safe defaults
      state.cart = [];
      state.area = DEFAULT_AREA;
      state.giftOption = DEFAULT_GIFT_OPTION;
    }
  }

  /* ---------- Two-Way Delivery Area & Gift Note Sync ---------- */
  function syncDeliveryArea(area, persist = true) {
    const safeArea = VALID_AREAS.includes(area) ? area : DEFAULT_AREA;
    state.area = safeArea;
    selectedAreaLabel.textContent = safeArea;
    if (areaSelect.value !== safeArea) areaSelect.value = safeArea;

    for (const btn of document.querySelectorAll('.area-option')) {
      btn.classList.toggle('is-selected', btn.dataset.area === safeArea);
    }
    if (persist) savePersistedState();
  }

  function syncGiftNoteHints() {
    const val = giftOptionSelect.value;
    state.giftOption = VALID_GIFT_OPTIONS.includes(val) ? val : DEFAULT_GIFT_OPTION;
    if (val === 'Thiệp viết tay (+5,000 đ)') {
      noteLabelEl.textContent = 'Nội dung thiệp viết tay (+5,000 đ) & ghi chú giao hàng';
      noteInput.placeholder = 'VD: Ghi thiệp Chúc mừng sinh nhật, giao cổng phụ...';
    } else {
      noteLabelEl.textContent = 'Nội dung tag chúc mừng (miễn phí) & ghi chú giao hàng';
      noteInput.placeholder = 'VD: Chọn tag chúc mừng, ghi chú giao cổng trước...';
    }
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

  /* ---------- Navbar Dropdown ARIA Synchronization ---------- */
  const navDropdowns = Array.from(document.querySelectorAll('.nav-dropdown'));
  const dropdownTimers = new WeakMap();

  function clearDropdownTimer(dd) {
    const t = dropdownTimers.get(dd);
    if (t) {
      clearTimeout(t);
      dropdownTimers.delete(dd);
    }
  }

  function closeAllDropdowns(exceptDropdown = null) {
    for (const dd of navDropdowns) {
      if (dd === exceptDropdown) continue;
      clearDropdownTimer(dd);
      dd.classList.remove('is-open');
      delete dd.dataset.pinned;
      const btn = dd.querySelector('.nav-drop-btn');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }
  }

  for (const dd of navDropdowns) {
    const btn = dd.querySelector('.nav-drop-btn');
    if (!btn) continue;

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      clearDropdownTimer(dd);
      const isOpen = dd.classList.contains('is-open');
      const isPinned = dd.dataset.pinned === '1';
      if (!isOpen || !isPinned) {
        closeAllDropdowns(dd);
        dd.classList.add('is-open');
        dd.dataset.pinned = '1';
        btn.setAttribute('aria-expanded', 'true');
      } else {
        dd.classList.remove('is-open');
        delete dd.dataset.pinned;
        btn.setAttribute('aria-expanded', 'false');
      }
    });

    dd.addEventListener('mouseenter', () => {
      clearDropdownTimer(dd);
      closeAllDropdowns(dd);
      dd.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
    });

    dd.addEventListener('mouseleave', () => {
      if (dd.dataset.pinned === '1') return;
      clearDropdownTimer(dd);
      const timer = setTimeout(() => {
        if (dd.dataset.pinned === '1') return;
        dd.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      }, 140);
      dropdownTimers.set(dd, timer);
    });

    dd.addEventListener('focusout', (e) => {
      if (!e.relatedTarget || !dd.contains(e.relatedTarget)) {
        dd.classList.remove('is-open');
        delete dd.dataset.pinned;
        btn.setAttribute('aria-expanded', 'false');
      }
    });

    dd.querySelectorAll('.nav-drop-panel a').forEach((link) => {
      link.addEventListener('click', () => {
        closeAllDropdowns();
      });
    });
  }

  document.addEventListener('click', (e) => {
    if (!(e.target instanceof Element) || !e.target.closest('.nav-dropdown')) {
      closeAllDropdowns();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllDropdowns();
  });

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
    const featured = PRODUCTS.filter((p) => !p.isHidden).slice(0, 8);
    signatureCarouselEl.innerHTML = '';

    for (const p of featured) {
      const card = document.createElement('article');
      card.className = 'sig-card';
      const inStock = p.inStock !== false;
      const displayPrice = getProductStartingPrice(p);
      let actionLabel = '+ Thêm 1 bánh';
      if (p.orderMode === 'box') {
        actionLabel = `Chọn vị hộp ${p.boxOptions[0].boxSize} bánh`;
      } else if (p.orderMode === 'fixed') {
        actionLabel = `+ Thêm ${p.variants[0].label.split('(')[0].trim()}`;
      }
      if (!inStock) actionLabel = 'Tạm hết hôm nay';

      card.innerHTML = `
        <div class="sig-media">
          <img class="sig-img-primary" src="${p.image}" alt="${p.name}" loading="lazy">
          ${p.hoverImage ? `<img class="sig-img-second" src="${p.hoverImage}" alt="" aria-hidden="true" loading="lazy">` : ''}
          ${!inStock ? '<span class="sig-badge sig-badge--out">Tạm hết</span>' : p.badge ? `<span class="sig-badge">${p.badge}</span>` : ''}
          <button class="sig-quick-add" type="button"${inStock ? '' : ' disabled'}>${actionLabel}</button>
        </div>
        <div class="sig-meta">
          <h3>${p.name}</h3>
          <strong>${formatVnd(displayPrice)}</strong>
        </div>
      `;

      card.querySelector('.sig-quick-add').addEventListener('click', () => {
        if (!inStock) return;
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

  /* ---------- Full Product Catalog (Accent-Insensitive Search) ---------- */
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
    const q = normalizeVietnamese(state.search);
    const list = PRODUCTS.filter((p) => {
      if (p.isHidden) return false;
      const catOk = state.category === 'all' || p.category === state.category;
      if (!catOk) return false;
      if (!q) return true;
      const haystack = normalizeVietnamese(`${p.name} ${p.desc} ${p.categoryLabel}`);
      return haystack.includes(q);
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

      const inStock = p.inStock !== false;
      card.innerHTML = `
        <div class="product-thumb">
          <img class="prod-img-primary${p.containPrimary ? ' is-portrait-contain' : ''}" src="${p.image}" alt="${p.name}" loading="lazy">
          ${p.hoverImage ? `<img class="prod-img-second" src="${p.hoverImage}" alt="" aria-hidden="true" loading="lazy">` : ''}
          ${!inStock ? '<span class="product-badge product-badge--out">Tạm hết</span>' : p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        </div>
        <div class="product-body">
          <span class="product-cat">${p.categoryLabel}</span>
          <h3>${p.name}</h3>
          <p class="product-desc">${p.desc}</p>
          ${middleHtml}
          <div class="product-foot">
            <span class="product-price">${formatVnd(initialPrice)}</span>
            <button class="add-btn" type="button"${inStock ? '' : ' disabled'}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true">
                <path d="M12 5v14M5 12h14"/>
              </svg>
              ${inStock ? buttonText : 'Tạm hết'}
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
    const boxType = (product.boxType === 'choux' || product.category === 'choux') ? 'choux' : 'tart';
    builderState.productId = product.id;
    builderState.boxType = boxType;
    builderState.boxSize = boxOption.boxSize;
    builderState.basePrice = boxOption.basePrice;
    builderState.selections = {};
    builderState.editingKey = null;

    builderTitleEl.textContent = boxType === 'choux'
      ? `Chọn vị Su Craquelin — Hộp ${boxOption.boxSize} Bánh`
      : `Chọn vị cho Hộp ${boxOption.boxSize} Bánh`;
    builderSubEl.textContent = `${product.name} • Giá hộp tiêu chuẩn ${formatVnd(boxOption.basePrice)}`;
    renderBoxBuilder();
    openModal(boxBuilderDialog);
  }

  function openBoxBuilderForEdit(cartKey) {
    const existing = state.cart.find((item) => item.key === cartKey && item.kind === 'box');
    if (!existing) return;

    const prod = PRODUCT_BY_ID.get(existing.id);
    const boxType = existing.boxType || (prod?.boxType === 'choux' || prod?.category === 'choux' ? 'choux' : 'tart');
    builderState.productId = existing.id;
    builderState.boxType = boxType;
    builderState.boxSize = existing.boxSize;
    builderState.basePrice = existing.basePrice;
    builderState.selections = { ...existing.selections };
    builderState.editingKey = cartKey;

    builderTitleEl.textContent = boxType === 'choux'
      ? `Sửa vị Hộp ${existing.boxSize} Bánh Su Craquelin`
      : `Sửa vị Hộp ${existing.boxSize} Bánh`;
    builderSubEl.textContent = `${existing.name} • Giá hộp tiêu chuẩn ${formatVnd(existing.basePrice)}`;
    renderBoxBuilder();
    openModal(boxBuilderDialog);
  }

  function renderBoxBuilder() {
    const boxType = builderState.boxType || 'tart';
    const flavorsList = getFlavorsForBoxType(boxType);
    const baseSinglePrice = getBaseUnitPriceForBoxType(boxType);
    const { totalPicked, surchargeTotal } = buildCanonicalBoxDetails(builderState.selections, boxType);
    const target = builderState.boxSize;
    const isComplete = totalPicked === target;
    const boxTotal = builderState.basePrice + surchargeTotal;

    builderFlavorListEl.setAttribute(
      'aria-label',
      boxType === 'choux' ? `Danh sách ${flavorsList.length} vị Craquelin Choux` : `Danh sách ${flavorsList.length} vị Mini Tart`,
    );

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
    for (const flavor of flavorsList) {
      if (flavor.available === false && !builderState.selections[flavor.id]) continue;
      const qty = Number(builderState.selections[flavor.id] || 0);
      const surcharge = getFlavorSurcharge(flavor, baseSinglePrice);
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

  builderAutoMixBtn.addEventListener('click', () => {
    const boxType = builderState.boxType || 'tart';
    const flavorsList = getFlavorsForBoxType(boxType);
    const baseSinglePrice = getBaseUnitPriceForBoxType(boxType);
    const available = flavorsList.filter((f) => f.available !== false);
    const standard = available.filter((f) => getFlavorSurcharge(f, baseSinglePrice) === 0);
    const pool = standard.length > 0 ? standard : available;
    if (pool.length === 0) return;

    const target = builderState.boxSize;
    const nextSelections = {};
    for (let i = 0; i < target; i += 1) {
      const f = pool[i % pool.length];
      nextSelections[f.id] = (nextSelections[f.id] || 0) + 1;
    }
    builderState.selections = nextSelections;
    renderBoxBuilder();
  });

  builderResetBtn.addEventListener('click', () => {
    builderState.selections = {};
    renderBoxBuilder();
  });

  builderConfirmBtn.addEventListener('click', () => {
    const boxType = builderState.boxType || 'tart';
    const details = buildCanonicalBoxDetails(builderState.selections, boxType);
    if (details.totalPicked !== builderState.boxSize) return;

    const fallbackProdId = boxType === 'choux' ? 'choux-craquelin-mix' : 'box-tart-6-open';
    const product = PRODUCT_BY_ID.get(builderState.productId) || PRODUCT_BY_ID.get(fallbackProdId);
    const keyPrefix = boxType === 'choux' ? 'box::choux' : 'box';
    const newKey = `${keyPrefix}::${builderState.boxSize}::${details.signature}`;
    const boxTotal = builderState.basePrice + details.surchargeTotal;
    const cleanSelections = Object.fromEntries(details.entries.map((e) => [e.flavor.id, e.qty]));
    const boxDisplayName = boxType === 'choux'
      ? `Hộp ${builderState.boxSize} Bánh Craquelin Choux`
      : `Hộp Quà ${builderState.boxSize} Bánh Mini Tart`;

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
            boxType,
            name: boxDisplayName,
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
      showToast(`Đã cập nhật vị cho ${boxDisplayName}`);
      return;
    }

    const existing = state.cart.find((item) => item.key === newKey);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        kind: 'box',
        boxType,
        key: newKey,
        id: product.id,
        name: boxDisplayName,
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
    showToast(`Đã thêm ${boxDisplayName} (${formatVnd(boxTotal)})`);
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

  function removeItemFromCart(key) {
    const idx = state.cart.findIndex((i) => i.key === key);
    if (idx === -1) return;
    const removed = state.cart[idx];
    state.cart.splice(idx, 1);
    renderCart();
    showToast(`Đã xóa ${removed.name} khỏi giỏ hàng`);
  }

  function computeCartTotals() {
    const singleItems = state.cart.filter((i) => i.kind === 'single');
    const loosePricing = computeLooseSinglesPricing(singleItems);
    const otherItems = state.cart.filter((i) => i.kind !== 'single');
    const otherTotal = otherItems.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);
    const cakeSubtotal = state.cart.length > 0 ? loosePricing.finalTotal + otherTotal : 0;
    const giftPrice = state.cart.length > 0 ? Number(giftOptionSelect.selectedOptions[0]?.dataset.price || 0) : 0;
    const subtotal = state.cart.length > 0 ? cakeSubtotal + giftPrice : 0;
    return { singleItems, loosePricing, otherItems, cakeSubtotal, giftPrice, subtotal };
  }

  function clearCheckoutErrors() {
    errorSummary.hidden = true;
    errorList.innerHTML = '';
    for (const f of [nameInput, phoneInput, dateInput, slotSelect, addressInput]) {
      setFieldError(f, '');
    }
  }

  function renderCart() {
    const totalCount = state.cart.reduce((s, i) => s + i.qty, 0);
    cartCountEl.textContent = String(totalCount);

    // When cart transitions to 0 items, reset gift option and clear stale validation errors
    if (state.cart.length === 0) {
      if (giftOptionSelect.value !== DEFAULT_GIFT_OPTION) {
        giftOptionSelect.value = DEFAULT_GIFT_OPTION;
      }
      syncGiftNoteHints();
      clearCheckoutErrors();
    }

    const { singleItems, loosePricing, otherItems, cakeSubtotal, giftPrice, subtotal } = computeCartTotals();

    // Calculate 600k freeship progress based strictly on cakeSubtotal (excluding optional 5k gift card)
    const pct = Math.min(100, Math.round((cakeSubtotal / FREESHIP_THRESHOLD) * 100));
    freeshipFillEl.style.width = `${pct}%`;
    if (cakeSubtotal === 0) {
      freeshipTextEl.textContent = 'Thêm bánh để đạt 600,000 đ nhận Freeship tối đa 40,000 đ (trong 13km).';
      cartShipStatusEl.textContent = 'Tính theo app';
    } else if (cakeSubtotal >= FREESHIP_THRESHOLD) {
      freeshipTextEl.textContent = 'Đơn của bạn đã đạt Freeship tối đa 40,000 đ trong bán kính 13km từ Quận 11!';
      cartShipStatusEl.textContent = 'Hỗ trợ tối đa 40k';
    } else {
      freeshipTextEl.textContent = `Thêm ${formatVnd(FREESHIP_THRESHOLD - cakeSubtotal)} tiền bánh để nhận Freeship tối đa 40,000 đ.`;
      cartShipStatusEl.textContent = 'Tính theo app';
    }

    cartCakeSubtotalEl.textContent = formatVnd(cakeSubtotal);
    cartGiftSubtotalEl.textContent = formatVnd(giftPrice);
    cartSubtotalEl.textContent = formatVnd(subtotal);
    cartItemsEl.innerHTML = '';

    savePersistedState();

    if (state.cart.length === 0) {
      cartEmptyEl.hidden = !checkoutConfirm.hidden;
      checkoutForm.hidden = true;
      return;
    }

    cartEmptyEl.hidden = true;
    if (checkoutConfirm.hidden) checkoutForm.hidden = false;

    const createControlsHtml = (itemName) => `
      <div class="cart-controls-col">
        <div class="qty-controls">
          <button class="qty-btn" type="button" data-op="dec" aria-label="Giảm số lượng ${itemName}">-</button>
          <span class="qty-val"></span>
          <button class="qty-btn" type="button" data-op="inc" aria-label="Tăng số lượng ${itemName}">+</button>
        </div>
        <button class="cart-remove-btn" type="button" data-op="remove" aria-label="Xóa ${itemName} khỏi giỏ hàng">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>
          </svg>
          <span>Xóa</span>
        </button>
      </div>
    `;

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
          <p class="loose-tier-desc">Thêm 1 bánh Tart lẻ nữa để tự động áp dụng giá Hộp 2 Bánh (${formatVnd(TART_BOX_TIERS[2] || 105000)}).</p>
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
          ${createControlsHtml(item.name)}
        `;
        row.querySelector('.qty-val').textContent = String(item.qty);
        row.querySelector('[data-op="dec"]').addEventListener('click', () => updateQty(item.key, -1));
        row.querySelector('[data-op="inc"]').addEventListener('click', () => updateQty(item.key, 1));
        row.querySelector('[data-op="remove"]').addEventListener('click', () => removeItemFromCart(item.key));
        cartItemsEl.appendChild(row);
      }
    }

    // 2. Render custom boxes & fixed sets
    for (const item of otherItems) {
      const row = document.createElement('div');
      row.className = 'cart-item';

      if (item.kind === 'box') {
        const details = buildCanonicalBoxDetails(item.selections, item.boxType || 'tart');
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
          ${createControlsHtml(item.name)}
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
          ${createControlsHtml(item.name)}
        `;
      }

      row.querySelector('.qty-val').textContent = String(item.qty);
      row.querySelector('[data-op="dec"]').addEventListener('click', () => updateQty(item.key, -1));
      row.querySelector('[data-op="inc"]').addEventListener('click', () => updateQty(item.key, 1));
      row.querySelector('[data-op="remove"]').addEventListener('click', () => removeItemFromCart(item.key));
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
    updateAvailableSlots();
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
      const chosen = btn.dataset.area || DEFAULT_AREA;
      syncDeliveryArea(chosen, true);
      areaDialog.close();
      showToast(`Đã chọn khu vực: ${chosen}`);
    });
  }

  areaSelect.addEventListener('change', () => {
    syncDeliveryArea(areaSelect.value, true);
  });

  giftOptionSelect.addEventListener('change', () => {
    syncGiftNoteHints();
    renderCart();
  });

  /* ---------- Accessible Checkout Validation & Detailed Confirmation ---------- */
  function resetDateMin() {
    const { todayIso } = getVietnamNow();
    if (datePickerNative) {
      datePickerNative.min = todayIso;
      datePickerNative.value = todayIso;
    }
    if (!parseDisplayDateToIso(dateInput.value)) {
      dateInput.value = isoToDisplayDate(todayIso);
    }
    updateAvailableSlots();
  }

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

  function isValidVietnamPhone(raw) {
    const clean = String(raw || '').replace(/[\s.-]/g, '');
    return /^(0|\+84)(3|5|7|8|9)\d{8}$/.test(clean) || /^(0|\+84)2\d{9}$/.test(clean);
  }

  function validateField(el) {
    const val = el.value.trim();
    const { todayIso } = getVietnamNow();

    if (el === nameInput) {
      if (!val) return 'Vui lòng nhập họ và tên.';
      if (val.length < 2) return 'Họ và tên cần tối thiểu 2 ký tự.';
    } else if (el === phoneInput) {
      if (!val) return 'Vui lòng nhập số điện thoại.';
      if (!isValidVietnamPhone(val)) {
        return 'Số điện thoại không hợp lệ (nhập 10 số di động hoặc số bàn 02x hợp lệ).';
      }
    } else if (el === dateInput) {
      if (!val) return 'Vui lòng nhập ngày nhận bánh (dd/mm/yyyy).';
      const isoDate = parseDisplayDateToIso(val);
      if (!isoDate) return 'Ngày nhận bánh chưa đúng định dạng dd/mm/yyyy.';
      if (isoDate < todayIso) return 'Ngày nhận bánh không thể ở quá khứ.';
    } else if (el === slotSelect) {
      const isoDate = parseDisplayDateToIso(dateInput.value);
      if (!isSlotValidForDate(slotSelect.value, isoDate)) {
        return 'Khung giờ đã qua hoặc không đủ 3–4 tiếng chuẩn bị. Vui lòng chọn khung giờ khác hoặc đổi sang ngày mai.';
      }
    } else if (el === addressInput) {
      if (!val) return 'Vui lòng nhập địa chỉ giao tại TP.HCM.';
      if (val.length < 6) return 'Địa chỉ cần chi tiết hơn để tính bán kính 13km.';
    }
    return '';
  }

  const reqFields = [nameInput, phoneInput, dateInput, slotSelect, addressInput];

  dateInput.addEventListener('input', () => {
    const digits = dateInput.value.replace(/\D/g, '').slice(0, 8);
    let formatted = digits;
    if (digits.length > 4) {
      formatted = `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
    } else if (digits.length > 2) {
      formatted = `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }
    if (dateInput.value !== formatted) dateInput.value = formatted;

    if (formatted.length === 10) {
      updateAvailableSlots();
      setFieldError(dateInput, validateField(dateInput));
      setFieldError(slotSelect, validateField(slotSelect));
    }
  });

  dateInput.addEventListener('change', () => {
    updateAvailableSlots();
    setFieldError(dateInput, validateField(dateInput));
    setFieldError(slotSelect, validateField(slotSelect));
  });

  if (datePickerBtn && datePickerNative) {
    datePickerBtn.addEventListener('click', () => {
      if (typeof datePickerNative.showPicker === 'function') {
        datePickerNative.showPicker();
      } else {
        datePickerNative.focus();
        datePickerNative.click();
      }
    });

    datePickerNative.addEventListener('change', () => {
      if (!datePickerNative.value) return;
      dateInput.value = isoToDisplayDate(datePickerNative.value);
      updateAvailableSlots();
      setFieldError(dateInput, validateField(dateInput));
      setFieldError(slotSelect, validateField(slotSelect));
    });
  }

  slotSelect.addEventListener('change', () => {
    setFieldError(slotSelect, validateField(slotSelect));
  });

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
        const details = buildCanonicalBoxDetails(item.selections, item.boxType || 'tart');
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
    updateAvailableSlots();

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

    clearCheckoutErrors();
    const { cakeSubtotal, giftPrice, subtotal } = computeCartTotals();
    const fd = new FormData(checkoutForm);
    const itemsSummary = buildOrderItemsSummary();
    const chosenArea = String(fd.get('area') || state.area).trim();
    const streetAddress = String(fd.get('address')).trim();
    const note = String(fd.get('note') || '').trim();
    const noteSentence = note ? ` Ghi chú/Lời chúc: "${note}".` : '';
    const code = `#ENN-${Math.floor(1000 + Math.random() * 9000)}`;

    const isoDeliveryDate = parseDisplayDateToIso(String(fd.get('date'))) || getVietnamNow().todayIso;
    const displayDeliveryDate = isoToDisplayDate(isoDeliveryDate);

    const orderPayload = {
      code,
      customerName: String(fd.get('name')).trim(),
      phone: String(fd.get('phone')).trim(),
      area: chosenArea,
      address: streetAddress,
      deliveryDate: isoDeliveryDate,
      slot: String(fd.get('slot')),
      giftOption: String(fd.get('giftOption')),
      note,
      summaryText: itemsSummary,
      cakeSubtotal,
      giftPrice,
      subtotal,
      freeshipEligible: cakeSubtotal >= FREESHIP_THRESHOLD,
      status: 'pending',
    };

    Store.recordOrder(orderPayload);

    // Fire-and-forget notification to Vercel Serverless Function (/api/order)
    try {
      fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
        keepalive: true,
      }).catch(() => {});
    } catch {
      // Ignore network errors in offline/static preview
    }

    confirmCodeEl.textContent = `Mã đơn đặt trước ${code}`;
    confirmTextEl.textContent =
      `Cảm ơn ${String(fd.get('name')).trim()} (${String(fd.get('phone')).trim()}). Đơn gồm: ${itemsSummary} • ${String(fd.get('giftOption'))} • giao ngày ${displayDeliveryDate} khung ${fd.get('slot')} tại ${streetAddress} (${chosenArea}).${noteSentence} Tạm tính bánh & thiệp: ${cartSubtotalEl.textContent} (chưa gồm phí ship theo app).`;

    state.cart = [];
    checkoutForm.hidden = true;
    checkoutConfirm.hidden = false;
    renderCart();
    checkoutConfirm.focus();
  });

  /* ---------- Copy Order Confirmation Text ---------- */
  let copyTimer = 0;
  async function copyOrderSummary() {
    const text = `${confirmCodeEl.textContent}\n${confirmTextEl.textContent}`.trim();
    let copied = false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch {
      copied = false;
    }
    if (!copied) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      }
      ta.remove();
    }
    if (copied) {
      copyOrderBtn.textContent = 'Đã sao chép';
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copyOrderBtn.textContent = 'Sao chép nội dung đơn';
      }, 2000);
      showToast('Đã sao chép nội dung đơn đặt bánh');
    } else {
      showToast('Không thể tự động sao chép, vui lòng bôi đen nội dung đơn.');
    }
  }

  copyOrderBtn.addEventListener('click', copyOrderSummary);

  document.getElementById('new-order-btn').addEventListener('click', () => {
    state.cart = [];
    checkoutConfirm.hidden = true;
    checkoutForm.reset();
    giftOptionSelect.value = DEFAULT_GIFT_OPTION;
    syncGiftNoteHints();
    syncDeliveryArea(state.area, true);
    resetDateMin();
    clearCheckoutErrors();
    renderCart();
    cartDialog.close();
  });

  /* ---------- Sync Above-the-Fold Hero Height ---------- */
  function syncHeroFoldHeight() {
    const ann = document.querySelector('.announcement-bar');
    const branch = document.querySelector('.branch-bar');
    const header = document.querySelector('.site-header');
    const totalH =
      (ann ? ann.offsetHeight : 0) +
      (branch ? branch.offsetHeight : 0) +
      (header ? header.offsetHeight : 0);
    if (totalH > 0) {
      document.documentElement.style.setProperty('--above-hero-h', `${totalH}px`);
    }
  }

  let heroResizeRaf = 0;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(heroResizeRaf);
    heroResizeRaf = requestAnimationFrame(syncHeroFoldHeight);
  });

  /* ---------- Initialization ---------- */
  syncHeroFoldHeight();
  loadPersistedState();
  giftOptionSelect.value = state.giftOption;
  syncGiftNoteHints();
  syncDeliveryArea(state.area, false);
  resetDateMin();
  reloadCatalogFromStore();
  renderCart();
  updateCarouselProgress();

  window.addEventListener('storage', (e) => {
    if (e.key === Store.CATALOG_STORAGE_KEY) {
      reloadCatalogFromStore();
    }
  });
})();
