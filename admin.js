(() => {
  'use strict';

  const Store = window.EnnStore;
  if (!Store) return;

  const STATUS_MAP = new Map(Store.ORDER_STATUSES.map((s) => [s.value, s]));

  const adminState = {
    catalog: Store.loadCatalog(),
    orders: Store.loadOrders(),
    activePanel: 'orders',
    orderStatus: 'all',
    productCat: 'all',
    editingProductId: null,
    activeOrderId: null,
    pendingUploadedImage: null,
  };

  const TRASH_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>';
  const EYE_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
  const EYE_OFF_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><path d="m1 1 22 22"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/></svg>';

  const PANEL_META = {
    orders: {
      title: 'Quản lý đơn đặt trước',
      sub: 'Đơn từ website tự động đồng bộ vào danh sách này theo thời gian thực.',
    },
    products: {
      title: 'Sản phẩm bánh & Set quà',
      sub: 'Cập nhật giá bán, ảnh bánh và trạng thái còn hàng đồng bộ ngay sang trang khách.',
    },
    flavors: {
      title: 'Bảng 19 vị & Giá hộp',
      sub: 'Quản lý giá theo cỡ hộp và trạng thái còn/hết từng vị trong Box Builder.',
    },
  };

  const loginScreen = document.getElementById('admin-login-screen');
  const loginForm = document.getElementById('admin-login-form');
  const loginUsername = document.getElementById('login-username');
  const loginPassword = document.getElementById('login-password');
  const toggleLoginPassBtn = document.getElementById('toggle-login-pass');
  const loginRemember = document.getElementById('login-remember');
  const loginErrorEl = document.getElementById('login-error');
  const loginSubmitBtn = document.getElementById('login-submit-btn');

  const adminShell = document.getElementById('admin-shell');
  const adminSidebar = document.getElementById('admin-sidebar');
  const sidebarBackdrop = document.getElementById('sidebar-backdrop');
  const openSidebarBtn = document.getElementById('open-sidebar-btn');
  const closeSidebarBtn = document.getElementById('close-sidebar-btn');
  const topbarTitle = document.getElementById('topbar-title');
  const topbarSub = document.getElementById('topbar-sub');
  const topbarActionGroups = Array.from(document.querySelectorAll('.topbar-actions'));

  const adminHeader = document.getElementById('admin-header');
  const adminMain = document.getElementById('admin-main');
  const adminUserPill = document.getElementById('admin-user-pill');
  const adminUserHandle = document.getElementById('admin-user-handle');
  const openAccountBtn = document.getElementById('open-account-btn');
  const logoutBtn = document.getElementById('admin-logout-btn');

  const accountDialog = document.getElementById('account-dialog');
  const accountForm = document.getElementById('account-form');
  const accountErrorEl = document.getElementById('account-error');
  const accUsername = document.getElementById('acc-username');
  const accDisplayName = document.getElementById('acc-display-name');
  const accCurrentPass = document.getElementById('acc-current-pass');
  const accNewPass = document.getElementById('acc-new-pass');
  const accConfirmPass = document.getElementById('acc-confirm-pass');

  // DOM References
  const tabBtns = Array.from(document.querySelectorAll('.admin-tab'));
  const panels = {
    orders: document.getElementById('panel-orders'),
    products: document.getElementById('panel-products'),
    flavors: document.getElementById('panel-flavors'),
  };

  const tabPendingBadge = document.getElementById('tab-pending-badge');
  const tabProductsBadge = document.getElementById('tab-products-badge');
  const tabFlavorsBadge = document.getElementById('tab-flavors-badge');
  const kpiOrdersTotal = document.getElementById('kpi-orders-total');
  const kpiOrdersPending = document.getElementById('kpi-orders-pending');
  const kpiRevenue = document.getElementById('kpi-revenue');
  const kpiFreeshipCount = document.getElementById('kpi-freeship-count');
  const kpiProductsActive = document.getElementById('kpi-products-active');
  const kpiProductsOut = document.getElementById('kpi-products-out');
  const kpiFlavorsActive = document.getElementById('kpi-flavors-active');

  const ordersListEl = document.getElementById('orders-list');
  const ordersEmptyEl = document.getElementById('orders-empty');
  const orderSearchInput = document.getElementById('order-search');
  const orderStatusChipsEl = document.getElementById('order-status-chips');
  const orderDateFilter = document.getElementById('order-date-filter');

  const productGridEl = document.getElementById('admin-product-grid');
  const productsEmptyEl = document.getElementById('products-empty');
  const productSearchInput = document.getElementById('product-admin-search');
  const productCatChipsEl = document.getElementById('product-cat-chips');
  const hiddenProdCountEl = document.getElementById('hidden-prod-count');

  const tierForm = document.getElementById('tier-pricing-form');
  const flavorListEl = document.getElementById('admin-flavor-list');
  const flavorCountLabel = document.getElementById('flavor-count-label');

  const orderDetailDialog = document.getElementById('order-detail-dialog');
  const orderDetailTitle = document.getElementById('order-detail-title');
  const orderDetailSub = document.getElementById('order-detail-sub');
  const orderDetailBody = document.getElementById('order-detail-body');

  const manualOrderDialog = document.getElementById('manual-order-dialog');
  const manualOrderForm = document.getElementById('manual-order-form');

  const productFormDialog = document.getElementById('product-form-dialog');
  const productFormTitle = document.getElementById('product-form-title');
  const productAdminForm = document.getElementById('product-admin-form');
  const pfName = document.getElementById('pf-name');
  const pfCategory = document.getElementById('pf-category');
  const pfMode = document.getElementById('pf-mode');
  const pfBadge = document.getElementById('pf-badge');
  const pfUnitPrice = document.getElementById('pf-unit-price');
  const pfVariants = document.getElementById('pf-variants');
  const pfPhotoPreset = document.getElementById('pf-photo-preset');
  const pfImage = document.getElementById('pf-image');
  const pfImageFile = document.getElementById('pf-image-file');
  const pfUploadBtn = document.getElementById('pf-upload-btn');
  const pfUploadedChip = document.getElementById('pf-uploaded-chip');
  const pfUploadedName = document.getElementById('pf-uploaded-name');
  const pfClearUploadBtn = document.getElementById('pf-clear-upload-btn');
  const pfPreviewImg = document.getElementById('pf-preview-img');
  const pfImgBadge = document.getElementById('pf-img-badge');
  const pfImgError = document.getElementById('pf-img-error');
  const pfDesc = document.getElementById('pf-desc');
  const pfInStock = document.getElementById('pf-instock');
  const pfInStockText = document.getElementById('pf-instock-text');
  const pfHidden = document.getElementById('pf-hidden');
  const pfHiddenText = document.getElementById('pf-hidden-text');
  const pfSingleWrap = document.getElementById('pf-single-wrap');
  const pfBoxWrap = document.getElementById('pf-box-wrap');
  const pfFixedWrap = document.getElementById('pf-fixed-wrap');

  const toastEl = document.getElementById('admin-toast');
  let toastTimer = 0;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  function formatPriceNumber(n) {
    const rounded = Math.max(0, Math.round(Number(n || 0)));
    return rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function parsePriceNumber(raw, fallback = 0) {
    const digits = String(raw ?? '').replace(/[^\d]/g, '');
    if (!digits) return fallback;
    const num = Number(digits);
    return Number.isFinite(num) ? num : fallback;
  }

  function bindMoneyInput(inputEl, { min = 1000, fallback = 54000 } = {}) {
    if (!inputEl || inputEl.dataset.moneyBound === '1') return;
    inputEl.dataset.moneyBound = '1';

    inputEl.addEventListener('input', () => {
      const prev = inputEl.value;
      const selStart = inputEl.selectionStart ?? prev.length;
      const digitsBefore = prev.slice(0, selStart).replace(/[^\d]/g, '').length;
      const rawDigits = prev.replace(/[^\d]/g, '');
      if (!rawDigits) {
        inputEl.value = '';
        return;
      }
      const formatted = formatPriceNumber(Number(rawDigits));
      inputEl.value = formatted;

      let pos = 0;
      let seenDigits = 0;
      while (pos < formatted.length && seenDigits < digitsBefore) {
        if (/\d/.test(formatted[pos])) seenDigits += 1;
        pos += 1;
      }
      try {
        inputEl.setSelectionRange(pos, pos);
      } catch {
        // ignore if input doesn't support selection range
      }
    });

    inputEl.addEventListener('blur', () => {
      const parsed = Math.max(min, parsePriceNumber(inputEl.value, fallback));
      inputEl.value = formatPriceNumber(parsed);
    });
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getTomorrowIso() {
    const today = Store.getTodayVietnamIso();
    const d = new Date(`${today}T00:00:00+07:00`);
    d.setDate(d.getDate() + 1);
    return d.toISOString().slice(0, 10);
  }

  function formatShortTime(iso) {
    try {
      const d = new Date(iso);
      return d.toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' });
    } catch {
      return iso || '';
    }
  }

  /* ---------- KPIs ---------- */
  function renderKpis() {
    const orders = adminState.orders;
    const activeOrders = orders.filter((o) => o.status !== 'cancelled');
    const pendingCount = orders.filter((o) => o.status === 'pending').length;
    const revenue = activeOrders.reduce((s, o) => s + Number(o.subtotal || 0), 0);
    const freeshipCount = activeOrders.filter((o) => o.freeshipEligible || Number(o.cakeSubtotal || 0) >= Store.FREESHIP_THRESHOLD).length;

    const prods = adminState.catalog.products;
    const visibleProds = prods.filter((p) => !p.isHidden);
    const hiddenCount = prods.length - visibleProds.length;
    const inStockVisible = visibleProds.filter((p) => p.inStock !== false).length;
    const outOfStockCount = visibleProds.length - inStockVisible;
    const flavors = adminState.catalog.flavors;
    const availFlavors = flavors.filter((f) => f.available !== false).length;

    tabPendingBadge.textContent = String(pendingCount);
    if (tabProductsBadge) tabProductsBadge.textContent = String(visibleProds.length);
    if (tabFlavorsBadge) tabFlavorsBadge.textContent = String(flavors.length);
    if (hiddenProdCountEl) hiddenProdCountEl.textContent = String(hiddenCount);
    kpiOrdersTotal.textContent = String(orders.length);
    kpiOrdersPending.textContent = `${pendingCount} đơn chờ xác nhận`;
    kpiRevenue.textContent = Store.formatVnd(revenue);
    kpiFreeshipCount.textContent = `${freeshipCount} đơn đạt Freeship 600,000 đ`;
    kpiProductsActive.textContent = `${inStockVisible} / ${prods.length}`;
    kpiProductsOut.textContent = hiddenCount > 0
      ? `${outOfStockCount} tạm hết • ${hiddenCount} đang ẩn`
      : `${outOfStockCount} sản phẩm tạm hết`;
    kpiFlavorsActive.textContent = `${availFlavors} / ${flavors.length}`;
  }

  /* ---------- Sidebar & Tab Navigation ---------- */
  function setSidebarOpen(open) {
    adminSidebar.classList.toggle('is-open', open);
    sidebarBackdrop.hidden = !open;
    openSidebarBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  openSidebarBtn.addEventListener('click', () => setSidebarOpen(true));
  closeSidebarBtn.addEventListener('click', () => setSidebarOpen(false));
  sidebarBackdrop.addEventListener('click', () => setSidebarOpen(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && adminSidebar.classList.contains('is-open')) {
      setSidebarOpen(false);
    }
  });

  function switchPanel(name) {
    adminState.activePanel = name;
    for (const btn of tabBtns) {
      const active = btn.dataset.panel === name;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    }
    for (const [k, el] of Object.entries(panels)) {
      el.hidden = k !== name;
    }
    const meta = PANEL_META[name] || PANEL_META.orders;
    topbarTitle.textContent = meta.title;
    topbarSub.textContent = meta.sub;
    for (const group of topbarActionGroups) {
      group.hidden = group.dataset.actionsFor !== name;
    }
    setSidebarOpen(false);
  }

  for (const btn of tabBtns) {
    btn.addEventListener('click', () => switchPanel(btn.dataset.panel || 'orders'));
  }

  /* ---------- Panel 1: Orders ---------- */
  function renderOrderStatusChips() {
    const counts = { all: adminState.orders.length };
    for (const s of Store.ORDER_STATUSES) counts[s.value] = 0;
    for (const o of adminState.orders) {
      if (counts[o.status] !== undefined) counts[o.status] += 1;
    }

    const items = [
      { value: 'all', label: 'Tất cả' },
      ...Store.ORDER_STATUSES.map((s) => ({ value: s.value, label: s.label })),
    ];

    orderStatusChipsEl.innerHTML = '';
    for (const item of items) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-chip${adminState.orderStatus === item.value ? ' is-active' : ''}`;
      btn.innerHTML = `<span>${escapeHtml(item.label)}</span><span class="chip-count">(${counts[item.value] || 0})</span>`;
      btn.addEventListener('click', () => {
        adminState.orderStatus = item.value;
        renderOrderStatusChips();
        renderOrders();
      });
      orderStatusChipsEl.appendChild(btn);
    }
  }

  function renderOrders() {
    renderOrderStatusChips();
    const q = Store.normalizeVietnamese(orderSearchInput.value);
    const statusFilter = adminState.orderStatus;
    const dateFilter = orderDateFilter.value;
    const todayIso = Store.getTodayVietnamIso();
    const tomorrowIso = getTomorrowIso();

    const filtered = adminState.orders.filter((o) => {
      if (statusFilter !== 'all' && o.status !== statusFilter) return false;
      if (dateFilter === 'today' && o.deliveryDate !== todayIso) return false;
      if (dateFilter === 'tomorrow' && o.deliveryDate !== tomorrowIso) return false;
      if (!q) return true;
      const hay = Store.normalizeVietnamese(`${o.code} ${o.customerName} ${o.phone} ${o.address} ${o.area} ${o.summaryText} ${o.note}`);
      return hay.includes(q);
    });

    const tableWrap = ordersListEl.closest('.orders-table-wrap');
    if (tableWrap) tableWrap.hidden = filtered.length === 0;
    ordersListEl.innerHTML = '';
    ordersEmptyEl.hidden = filtered.length > 0;

    for (const ord of filtered) {
      const stInfo = STATUS_MAP.get(ord.status) || Store.ORDER_STATUSES[0];
      const freeshipBadge = ord.freeshipEligible
        ? '<span class="pill pill-freeship">Freeship tới 40k</span>'
        : '';
      const giftBadge = Number(ord.giftPrice || 0) > 0
        ? '<span class="pill pill-card">Thiệp +5k</span>'
        : '';
      const noteBadge = ord.note
        ? '<span class="pill pill-note">Có lời chúc</span>'
        : '';

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td class="col-code">
          <button class="order-code-btn" type="button" data-action="detail">${escapeHtml(ord.code)}</button>
          <span class="order-created">${escapeHtml(formatShortTime(ord.createdAt))}</span>
        </td>

        <td class="col-customer">
          <div class="cust-primary">
            ${escapeHtml(ord.customerName)} • <a class="cust-phone" href="tel:${escapeHtml(ord.phone)}">${escapeHtml(ord.phone)}</a>
          </div>
          <div class="cust-slot">Giao ${escapeHtml(ord.deliveryDate)} • ${escapeHtml(ord.slot)}</div>
          <div class="cust-address" title="${escapeHtml(`${ord.address} (${ord.area})`)}">${escapeHtml(ord.address)} • ${escapeHtml(ord.area)}</div>
        </td>

        <td class="col-items">
          <div class="order-summary-text" title="${escapeHtml(ord.summaryText)}">${escapeHtml(ord.summaryText)}</div>
          <div class="order-tags-row">
            ${freeshipBadge}
            ${giftBadge}
            ${noteBadge}
          </div>
        </td>

        <td class="col-num">
          <div class="order-total-price">${Store.formatVnd(ord.subtotal)}</div>
          <div class="order-gift-sub">${escapeHtml(ord.giftOption || 'Tag miễn phí')}</div>
        </td>

        <td class="col-actions">
          <div class="row-action-stack">
            <select class="status-select ${stInfo.badgeClass}" aria-label="Đổi trạng thái đơn ${escapeHtml(ord.code)}">
              ${Store.ORDER_STATUSES.map((s) => `<option value="${s.value}"${s.value === ord.status ? ' selected' : ''}>${s.label}</option>`).join('')}
            </select>
            <button class="btn-sm-outline" type="button" data-action="detail">Chi tiết</button>
            <button class="btn-icon-danger" type="button" data-action="delete" aria-label="Xóa đơn ${escapeHtml(ord.code)}">${TRASH_SVG}</button>
          </div>
        </td>
      `;

      tr.querySelector('.status-select').addEventListener('change', (e) => {
        ord.status = e.target.value;
        Store.saveOrders(adminState.orders);
        renderKpis();
        renderOrders();
        showToast(`Đã cập nhật trạng thái ${ord.code}`);
      });

      for (const detailBtn of tr.querySelectorAll('[data-action="detail"]')) {
        detailBtn.addEventListener('click', () => openOrderDetail(ord.id));
      }

      tr.querySelector('[data-action="delete"]').addEventListener('click', () => {
        adminState.orders = adminState.orders.filter((item) => item.id !== ord.id);
        Store.saveOrders(adminState.orders);
        renderKpis();
        renderOrders();
        showToast(`Đã xóa đơn ${ord.code}`);
      });

      ordersListEl.appendChild(tr);
    }
  }

  function openOrderDetail(orderId) {
    const ord = adminState.orders.find((o) => o.id === orderId);
    if (!ord) return;
    adminState.activeOrderId = orderId;
    const stInfo = STATUS_MAP.get(ord.status) || Store.ORDER_STATUSES[0];

    orderDetailTitle.textContent = `Chi tiết đơn ${ord.code}`;
    orderDetailSub.textContent = `Trạng thái: ${stInfo.label} • Giao ${ord.deliveryDate} (${ord.slot})`;

    orderDetailBody.innerHTML = `
      <div class="detail-block">
        <div><strong>Khách hàng:</strong> ${escapeHtml(ord.customerName)} — ${escapeHtml(ord.phone)}</div>
        <div><strong>Khu vực:</strong> ${escapeHtml(ord.area)}</div>
        <div><strong>Địa chỉ giao:</strong> ${escapeHtml(ord.address)}</div>
      </div>
      <div class="detail-block">
        <div><strong>Chi tiết bánh:</strong> ${escapeHtml(ord.summaryText)}</div>
        <div><strong>Tag / Thiệp:</strong> ${escapeHtml(ord.giftOption)}</div>
        <div><strong>Lời chúc khách ghi:</strong> ${escapeHtml(ord.note || '(Không có)')}</div>
        <div><strong>Tiền bánh:</strong> ${Store.formatVnd(ord.cakeSubtotal)} • <strong>Thiệp:</strong> ${Store.formatVnd(ord.giftPrice)} • <strong>Tổng tạm tính:</strong> ${Store.formatVnd(ord.subtotal)}</div>
        <div><strong>Ship:</strong> ${ord.freeshipEligible ? 'Hỗ trợ Freeship tới 40,000 đ (đơn >= 600,000 đ)' : 'Khách trả theo app giao hàng'}</div>
      </div>
      <div class="field">
        <label for="detail-kitchen-note">Ghi chú nội bộ bếp / tài xế</label>
        <textarea id="detail-kitchen-note" rows="2" placeholder="VD: Bỏ đá khô, nhớ kèm dao nĩa...">${escapeHtml(ord.kitchenNote || '')}</textarea>
      </div>
    `;

    orderDetailDialog.showModal();
  }

  document.getElementById('save-order-detail-btn').addEventListener('click', () => {
    const ord = adminState.orders.find((o) => o.id === adminState.activeOrderId);
    if (!ord) return;
    const noteEl = document.getElementById('detail-kitchen-note');
    ord.kitchenNote = noteEl ? noteEl.value.trim() : '';
    Store.saveOrders(adminState.orders);
    orderDetailDialog.close();
    renderOrders();
    showToast(`Đã lưu ghi chú cho ${ord.code}`);
  });

  document.getElementById('copy-order-detail-btn').addEventListener('click', async () => {
    const ord = adminState.orders.find((o) => o.id === adminState.activeOrderId);
    if (!ord) return;
    const txt = `[Énn Sweet Cake] ${ord.code}\nKhách: ${ord.customerName} (${ord.phone})\nGiao: ${ord.deliveryDate} - ${ord.slot}\nĐ/c: ${ord.address} (${ord.area})\nBánh: ${ord.summaryText}\nThiệp: ${ord.giftOption}${ord.note ? `\nLời chúc: ${ord.note}` : ''}\nThu hộ bánh/thiệp: ${Store.formatVnd(ord.subtotal)}`;
    try {
      await navigator.clipboard.writeText(txt);
      showToast('Đã sao chép phiếu giao cho shipper');
    } catch {
      showToast('Trình duyệt không cho phép copy tự động');
    }
  });

  document.getElementById('close-order-detail-btn').addEventListener('click', () => orderDetailDialog.close());

  /* ---------- Manual Order Modal ---------- */
  document.getElementById('new-manual-order-btn').addEventListener('click', () => {
    document.getElementById('mo-date').value = Store.getTodayVietnamIso();
    manualOrderDialog.showModal();
  });
  document.getElementById('close-manual-order-btn').addEventListener('click', () => manualOrderDialog.close());
  document.getElementById('cancel-manual-order-btn').addEventListener('click', () => manualOrderDialog.close());

  manualOrderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const cakeSub = Math.max(0, Math.round(parsePriceNumber(document.getElementById('mo-subtotal').value, 0)));
    const giftSel = document.getElementById('mo-gift');
    const giftPrice = Number(giftSel.selectedOptions[0]?.dataset.price || 0);
    const created = Store.recordOrder({
      code: `#ENN-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: document.getElementById('mo-name').value.trim(),
      phone: document.getElementById('mo-phone').value.trim(),
      deliveryDate: document.getElementById('mo-date').value,
      slot: document.getElementById('mo-slot').value,
      area: document.getElementById('mo-area').value,
      address: document.getElementById('mo-address').value.trim(),
      summaryText: document.getElementById('mo-items').value.trim(),
      giftOption: giftSel.value,
      note: document.getElementById('mo-note').value.trim(),
      cakeSubtotal: cakeSub,
      giftPrice,
      subtotal: cakeSub + giftPrice,
      freeshipEligible: cakeSub >= Store.FREESHIP_THRESHOLD,
      status: 'confirmed',
    });

    adminState.orders = Store.loadOrders();
    manualOrderForm.reset();
    document.getElementById('mo-subtotal').value = formatPriceNumber(300000);
    manualOrderDialog.close();
    renderKpis();
    renderOrders();
    showToast(`Đã thêm đơn thủ công ${created.code}`);
  });

  document.getElementById('export-csv-btn').addEventListener('click', () => {
    const rows = [
      ['Ma don', 'Ngay tao', 'Trang thai', 'Khach hang', 'SDT', 'Ngay giao', 'Khung gio', 'Khu vuc', 'Dia chi', 'Chi tiet banh', 'Tien banh', 'Thiep', 'Tong tam tinh', 'Loi chuc'],
      ...adminState.orders.map((o) => [
        o.code,
        o.createdAt,
        STATUS_MAP.get(o.status)?.label || o.status,
        o.customerName,
        o.phone,
        o.deliveryDate,
        o.slot,
        o.area,
        o.address,
        o.summaryText,
        o.cakeSubtotal,
        o.giftPrice,
        o.subtotal,
        o.note || '',
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `enn-sweet-cake-orders-${Store.getTodayVietnamIso()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Đã xuất danh sách đơn ra file CSV');
  });

  /* ---------- Panel 2: Products Management ---------- */
  function getProductPriceSummary(p) {
    if (p.orderMode === 'single') return `${Store.formatVnd(p.unitPrice)} / bánh`;
    if (p.orderMode === 'box') {
      const prices = (p.boxOptions || []).map((b) => b.basePrice);
      const min = prices.length ? Math.min(...prices) : 0;
      const max = prices.length ? Math.max(...prices) : 0;
      return min === max ? Store.formatVnd(min) : `${Store.formatVnd(min)} – ${Store.formatVnd(max)}`;
    }
    const vars = p.variants || [];
    const prices = vars.map((v) => v.price);
    const min = prices.length ? Math.min(...prices) : 0;
    const max = prices.length ? Math.max(...prices) : 0;
    return min === max ? Store.formatVnd(min) : `${Store.formatVnd(min)} – ${Store.formatVnd(max)}`;
  }

  function renderAdminProducts() {
    const q = Store.normalizeVietnamese(productSearchInput.value);
    const cat = adminState.productCat;

    const list = adminState.catalog.products.filter((p) => {
      if (cat === '__hidden__' && !p.isHidden) return false;
      if (cat !== 'all' && cat !== '__hidden__' && p.category !== cat) return false;
      if (!q) return true;
      return Store.normalizeVietnamese(`${p.name} ${p.desc} ${p.badge} ${p.categoryLabel}`).includes(q);
    });

    productGridEl.innerHTML = '';
    productsEmptyEl.hidden = list.length > 0;

    for (const p of list) {
      const inStock = p.inStock !== false;
      const isHidden = Boolean(p.isHidden);
      const modeLabel = p.orderMode === 'single' ? 'Bán lẻ 1 chiếc' : p.orderMode === 'box' ? 'Hộp tự chọn vị' : 'Set cố định';
      const statusChipClass = isHidden ? 'is-hidden' : (inStock ? 'is-in' : 'is-out');
      const statusChipText = isHidden ? 'Đang ẩn' : (inStock ? 'Đang bán' : 'Tạm hết');
      const card = document.createElement('article');
      card.className = `ap-card${isHidden ? ' is-hidden' : (inStock ? '' : ' is-out')}`;
      card.innerHTML = `
        <div class="ap-media" data-op="change-photo" title="Bấm để thay ảnh bánh">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy">
          <span class="ap-status-chip ${statusChipClass}">${statusChipText}</span>
          <span class="ap-photo-cta">Đổi ảnh</span>
        </div>
        <div class="ap-body">
          <div class="ap-meta">${escapeHtml(p.categoryLabel)} • ${modeLabel}</div>
          <h3>${escapeHtml(p.name)}</h3>
          <div class="ap-price">${getProductPriceSummary(p)}</div>
          <p class="ap-desc">${escapeHtml(p.desc)}</p>
          <div class="ap-foot">
            <label class="toggle-switch">
              <input type="checkbox" class="ap-stock-toggle" ${inStock ? 'checked' : ''}>
              <span>Còn hàng</span>
            </label>
            <div class="order-btn-row">
              <button class="btn-icon-eye${isHidden ? ' is-hidden-state' : ''}" type="button" data-op="toggle-hidden" title="${isHidden ? 'Hiện lại lên trang bán hàng' : 'Ẩn khỏi trang bán hàng'}" aria-label="${isHidden ? 'Hiện' : 'Ẩn'} ${escapeHtml(p.name)}">${isHidden ? EYE_OFF_SVG : EYE_SVG}</button>
              <button class="btn-sm-outline" type="button" data-op="edit">Sửa</button>
              <button class="btn-icon-danger" type="button" data-op="delete" aria-label="Xóa ${escapeHtml(p.name)}">${TRASH_SVG}</button>
            </div>
          </div>
        </div>
      `;

      card.querySelector('.ap-stock-toggle').addEventListener('change', (e) => {
        p.inStock = e.target.checked;
        adminState.catalog = Store.saveCatalog(adminState.catalog) || adminState.catalog;
        renderKpis();
        renderAdminProducts();
        showToast(`${p.name}: ${p.inStock ? 'Mở bán' : 'Tạm hết'}`);
      });

      card.querySelector('[data-op="toggle-hidden"]').addEventListener('click', () => {
        p.isHidden = !p.isHidden;
        adminState.catalog = Store.saveCatalog(adminState.catalog) || adminState.catalog;
        renderKpis();
        renderAdminProducts();
        showToast(p.isHidden ? `Đã ẩn "${p.name}" khỏi trang bán hàng` : `Đã hiện "${p.name}" lên trang bán hàng`);
      });

      card.querySelector('[data-op="change-photo"]').addEventListener('click', () => openProductModal(p, { focusImage: true }));
      card.querySelector('[data-op="edit"]').addEventListener('click', () => openProductModal(p));

      card.querySelector('[data-op="delete"]').addEventListener('click', () => {
        adminState.catalog.products = adminState.catalog.products.filter((item) => item.id !== p.id);
        adminState.catalog = Store.saveCatalog(adminState.catalog) || adminState.catalog;
        renderKpis();
        renderAdminProducts();
        showToast(`Đã xóa "${p.name}" khỏi thực đơn`);
      });

      productGridEl.appendChild(card);
    }
  }

  function populatePhotoPresets() {
    pfPhotoPreset.innerHTML = [
      ...Store.PHOTO_CHOICES.map((c) => `<option value="${escapeHtml(c.value)}">${escapeHtml(c.label)}</option>`),
      '<option value="__custom__">Ảnh tải lên / Link ngoài</option>',
    ].join('');
  }

  function detectImageBadge(src) {
    if (adminState.pendingUploadedImage) return `Tải lên (${adminState.pendingUploadedImage.sizeKb} KB)`;
    if (!src) return 'Chưa có ảnh';
    if (src.startsWith('data:image/')) return 'Ảnh tải lên';
    if (Store.PHOTO_CHOICES.some((c) => c.value === src)) return 'Kho tiệm';
    const extMatch = src.split(/[?#]/)[0].match(/\.(webp|jpe?g|png|avif|gif|svg)$/i);
    if (extMatch) return extMatch[1].toUpperCase();
    return src.startsWith('http') ? 'Link ảnh' : 'Đường dẫn';
  }

  function syncProductImagePreview() {
    const uploaded = adminState.pendingUploadedImage;
    const typedSrc = pfImage.value.trim();
    const activeSrc = uploaded?.dataUrl || typedSrc || Store.PHOTO_CHOICES[0].value;

    pfImgError.hidden = true;
    pfPreviewImg.classList.remove('is-broken');
    pfPreviewImg.src = activeSrc;
    pfImgBadge.textContent = detectImageBadge(activeSrc);

    if (uploaded) {
      pfUploadedName.textContent = `Đã tải lên: ${uploaded.fileName} (${uploaded.sizeKb} KB)`;
      pfUploadedChip.hidden = false;
      pfPhotoPreset.value = '__custom__';
    } else {
      pfUploadedChip.hidden = true;
      const isPreset = Store.PHOTO_CHOICES.some((c) => c.value === typedSrc);
      pfPhotoPreset.value = isPreset ? typedSrc : '__custom__';
    }
  }

  function syncInStockText() {
    if (pfInStockText) {
      pfInStockText.textContent = pfInStock.checked ? 'Đang mở bán' : 'Tạm hết';
    }
  }

  function syncHiddenText() {
    if (pfHidden && pfHiddenText) {
      pfHiddenText.textContent = pfHidden.checked ? 'Đang ẩn khỏi web' : 'Đang hiển thị';
    }
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Không đọc được file ảnh.'));
      reader.readAsDataURL(file);
    });
  }

  async function optimizeUploadedImage(file) {
    const rawUrl = await readFileAsDataUrl(file);
    const lowerName = String(file.name || '').toLowerCase();
    const isSvgOrGif = file.type === 'image/svg+xml' || file.type === 'image/gif' || lowerName.endsWith('.svg') || lowerName.endsWith('.gif');
    if (isSvgOrGif && rawUrl.length <= 550000) {
      return rawUrl;
    }

    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 960;
        let { width, height } = img;
        if (width > maxSide || height > maxSide) {
          const ratio = Math.min(maxSide / width, maxSide / height);
          width = Math.max(1, Math.round(width * ratio));
          height = Math.max(1, Math.round(height * ratio));
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(rawUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const webpUrl = canvas.toDataURL('image/webp', 0.85);
        if (webpUrl.startsWith('data:image/webp') && webpUrl.length < rawUrl.length) {
          resolve(webpUrl);
        } else {
          const jpegUrl = canvas.toDataURL('image/jpeg', 0.85);
          resolve(jpegUrl.length < rawUrl.length ? jpegUrl : rawUrl);
        }
      };
      img.onerror = () => resolve(rawUrl);
      img.src = rawUrl;
    });
  }

  function updateProductModeVisibility() {
    const mode = pfMode.value;
    pfSingleWrap.hidden = mode !== 'single';
    pfBoxWrap.hidden = mode !== 'box';
    pfFixedWrap.hidden = mode !== 'fixed';
  }

  function openProductModal(existing = null, { focusImage = false } = {}) {
    adminState.editingProductId = existing ? existing.id : null;
    adminState.pendingUploadedImage = null;
    pfImageFile.value = '';
    productFormTitle.textContent = existing ? `Sửa: ${existing.name}` : 'Thêm bánh / set quà mới';

    if (existing) {
      pfName.value = existing.name;
      pfCategory.value = existing.category;
      pfMode.value = existing.orderMode;
      pfBadge.value = existing.badge || '';
      pfUnitPrice.value = formatPriceNumber(existing.unitPrice || 54000);
      pfDesc.value = existing.desc || '';
      pfInStock.checked = existing.inStock !== false;
      if (pfHidden) pfHidden.checked = Boolean(existing.isHidden);

      if (String(existing.image || '').startsWith('data:image/')) {
        adminState.pendingUploadedImage = {
          dataUrl: existing.image,
          fileName: 'ảnh-đã-lưu.webp',
          sizeKb: Math.max(1, Math.round((existing.image.length * 0.75) / 1024)),
        };
        pfImage.value = '';
      } else {
        pfImage.value = existing.image;
      }

      const selectedSizes = new Set(existing.boxSizes || [6, 4]);
      for (const chk of document.querySelectorAll('input[name="pfBoxSize"]')) {
        chk.checked = selectedSizes.has(Number(chk.value));
      }

      pfVariants.value = (existing.variants || [])
        .map((v) => `${v.label} | ${formatPriceNumber(v.price)}`)
        .join('\n');
    } else {
      productAdminForm.reset();
      pfMode.value = 'single';
      pfUnitPrice.value = formatPriceNumber(54000);
      pfImage.value = Store.PHOTO_CHOICES[0].value;
      pfInStock.checked = true;
      if (pfHidden) pfHidden.checked = false;
    }

    syncInStockText();
    syncHiddenText();
    syncProductImagePreview();
    updateProductModeVisibility();
    productFormDialog.showModal();
    if (focusImage) {
      pfUploadBtn.focus();
    }
  }

  pfMode.addEventListener('change', updateProductModeVisibility);
  pfInStock.addEventListener('change', syncInStockText);
  if (pfHidden) pfHidden.addEventListener('change', syncHiddenText);

  pfPhotoPreset.addEventListener('change', () => {
    if (pfPhotoPreset.value === '__custom__') return;
    adminState.pendingUploadedImage = null;
    pfImageFile.value = '';
    pfImage.value = pfPhotoPreset.value;
    syncProductImagePreview();
  });

  pfImage.addEventListener('input', () => {
    adminState.pendingUploadedImage = null;
    pfImageFile.value = '';
    syncProductImagePreview();
  });

  pfUploadBtn.addEventListener('click', () => pfImageFile.click());

  pfImageFile.addEventListener('change', async () => {
    const file = pfImageFile.files?.[0];
    if (!file) return;
    const okExt = /\.(webp|jpe?g|png|avif|gif|svg)$/i.test(file.name || '');
    if (!String(file.type || '').startsWith('image/') && !okExt) {
      showToast('Vui lòng chọn file ảnh hợp lệ (.webp, .jpg, .png, .avif, .gif)');
      pfImageFile.value = '';
      return;
    }

    try {
      const dataUrl = await optimizeUploadedImage(file);
      const sizeKb = Math.max(1, Math.round((dataUrl.length * 0.75) / 1024));
      adminState.pendingUploadedImage = {
        dataUrl,
        fileName: file.name || 'anh-banh.webp',
        sizeKb,
      };
      pfImage.value = '';
      syncProductImagePreview();
      showToast(`Đã tải ảnh "${file.name}" (${sizeKb} KB)`);
    } catch {
      showToast('Không thể đọc file ảnh này, vui lòng thử ảnh khác.');
    }
  });

  pfClearUploadBtn.addEventListener('click', () => {
    adminState.pendingUploadedImage = null;
    pfImageFile.value = '';
    if (!pfImage.value.trim()) {
      pfImage.value = Store.PHOTO_CHOICES[0].value;
    }
    syncProductImagePreview();
  });

  pfPreviewImg.addEventListener('error', () => {
    pfImgError.textContent = 'Không tải được ảnh xem trước, vui lòng kiểm tra lại đường dẫn.';
    pfImgError.hidden = false;
    pfPreviewImg.classList.add('is-broken');
    pfImgBadge.textContent = 'Lỗi ảnh';
  });
  pfPreviewImg.addEventListener('load', () => {
    pfImgError.hidden = true;
    pfPreviewImg.classList.remove('is-broken');
  });

  document.getElementById('add-product-btn').addEventListener('click', () => openProductModal(null));
  document.getElementById('close-product-form-btn').addEventListener('click', () => productFormDialog.close());
  document.getElementById('cancel-product-form-btn').addEventListener('click', () => productFormDialog.close());

  productAdminForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const mode = pfMode.value;
    const cat = pfCategory.value;
    const prevList = adminState.catalog.products;
    const existing = adminState.editingProductId
      ? prevList.find((p) => p.id === adminState.editingProductId)
      : null;

    const finalImage = adminState.pendingUploadedImage?.dataUrl
      || pfImage.value.trim()
      || 'assets/photos/tart-yogurt-luu-matcha.webp';

    const payload = {
      id: existing ? existing.id : `cake-${Date.now()}`,
      name: pfName.value.trim(),
      category: cat,
      categoryLabel: Store.CATEGORY_LABELS[cat] || 'Mini Tart 8cm',
      badge: pfBadge.value.trim(),
      featuredRank: existing ? existing.featuredRank : prevList.length + 1,
      orderMode: mode,
      image: finalImage,
      hoverImage: existing ? existing.hoverImage : '',
      containPrimary: existing && existing.image === finalImage ? existing.containPrimary : false,
      desc: pfDesc.value.trim(),
      inStock: pfInStock.checked,
      isHidden: Boolean(pfHidden?.checked),
    };

    if (mode === 'single') {
      payload.unitPrice = Math.max(1000, parsePriceNumber(pfUnitPrice.value, 54000));
      payload.flavorId = existing?.flavorId || payload.id;
    } else if (mode === 'box') {
      const checkedSizes = Array.from(document.querySelectorAll('input[name="pfBoxSize"]:checked'))
        .map((c) => Number(c.value));
      payload.boxType = cat === 'choux' ? 'choux' : (existing?.boxType === 'choux' ? 'choux' : 'tart');
      payload.boxSizes = checkedSizes.length > 0 ? checkedSizes : [6];
    } else {
      const parsedVars = pfVariants.value
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const [lbl, pr] = line.split('|').map((s) => s.trim());
          return { label: lbl, price: Math.max(1000, parsePriceNumber(pr, 90000)) };
        })
        .filter((v) => v.label);
      payload.variants = parsedVars.length > 0 ? parsedVars : [{ label: 'Hộp 6 bánh (90,000 đ)', price: 90000 }];
    }

    if (existing) {
      const idx = prevList.findIndex((p) => p.id === existing.id);
      prevList[idx] = payload;
    } else {
      prevList.unshift(payload);
    }

    const saved = Store.saveCatalog(adminState.catalog);
    if (!saved) {
      showToast('Bộ nhớ trình duyệt đã đầy, hãy chọn ảnh nhẹ hơn hoặc nhập link URL.');
      return;
    }
    adminState.catalog = saved;
    productFormDialog.close();
    renderKpis();
    renderAdminProducts();
    showToast(existing ? `Đã cập nhật "${payload.name}"` : `Đã thêm "${payload.name}"`);
  });

  document.getElementById('reset-catalog-btn').addEventListener('click', () => {
    adminState.catalog = Store.resetCatalogToDefault();
    renderKpis();
    renderAdminProducts();
    renderTierInputs();
    renderAdminFlavors();
    showToast('Đã khôi phục menu & giá mặc định của tiệm');
  });

  /* ---------- Panel 3: Box Tiers & 19 Flavors ---------- */
  function renderTierInputs() {
    const tiers = adminState.catalog.boxTiers;
    for (const size of [1, 2, 4, 6, 9]) {
      const el = document.getElementById(`tier-${size}`);
      if (el) el.value = formatPriceNumber(tiers[size] || Store.DEFAULT_BOX_TIERS[size]);
    }
  }

  tierForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const updated = {};
    for (const size of [1, 2, 4, 6, 9]) {
      updated[size] = Math.max(1000, parsePriceNumber(document.getElementById(`tier-${size}`).value, Store.DEFAULT_BOX_TIERS[size]));
    }
    adminState.catalog.boxTiers = updated;
    adminState.catalog = Store.saveCatalog(adminState.catalog) || adminState.catalog;
    renderKpis();
    renderAdminProducts();
    showToast('Đã lưu bảng giá 5 cỡ hộp');
  });

  function renderAdminFlavors() {
    const flavors = adminState.catalog.flavors;
    flavorCountLabel.textContent = String(flavors.length);
    flavorListEl.innerHTML = '';

    for (const f of flavors) {
      const avail = f.available !== false;
      const row = document.createElement('div');
      row.className = `af-row${avail ? '' : ' is-unavailable'}`;
      const tagsHtml = [
        f.isStar ? '<span class="tag-badge tag-badge--star">Bán chạy</span>' : '',
        f.isNoel ? '<span class="tag-badge tag-badge--noel">Mùa Noel</span>' : '',
      ].filter(Boolean).join('');

      row.innerHTML = `
        <div class="af-name">
          <strong title="${escapeHtml(f.name)}">${escapeHtml(f.name)}</strong>
          ${tagsHtml ? `<div class="af-tags">${tagsHtml}</div>` : ''}
        </div>
        <div class="af-controls">
          <div class="unit-input-wrap unit-input-wrap--flavor">
            <input class="af-price-input" type="text" inputmode="numeric" value="${formatPriceNumber(f.price)}" aria-label="Giá ${escapeHtml(f.name)}">
            <span>đ</span>
          </div>
          <label class="toggle-switch" title="Còn vị / Tạm hết vị">
            <input type="checkbox" class="af-avail-chk" ${avail ? 'checked' : ''} aria-label="Trạng thái còn vị ${escapeHtml(f.name)}">
          </label>
          <button class="btn-icon-danger" type="button" data-op="del-flavor" aria-label="Xóa vị ${escapeHtml(f.name)}">${TRASH_SVG}</button>
        </div>
      `;

      const priceInputEl = row.querySelector('.af-price-input');
      bindMoneyInput(priceInputEl, { min: 1000, fallback: 54000 });
      priceInputEl.addEventListener('change', (e) => {
        f.price = Math.max(1000, parsePriceNumber(e.target.value, 54000));
        e.target.value = formatPriceNumber(f.price);
        adminState.catalog = Store.saveCatalog(adminState.catalog) || adminState.catalog;
        renderKpis();
        showToast(`Đã cập nhật giá "${f.name}"`);
      });

      row.querySelector('.af-avail-chk').addEventListener('change', (e) => {
        f.available = e.target.checked;
        adminState.catalog = Store.saveCatalog(adminState.catalog) || adminState.catalog;
        renderKpis();
        renderAdminFlavors();
        showToast(`${f.name}: ${f.available ? 'Mở vị' : 'Tạm hết vị'}`);
      });

      row.querySelector('[data-op="del-flavor"]').addEventListener('click', () => {
        adminState.catalog.flavors = adminState.catalog.flavors.filter((x) => x.id !== f.id);
        adminState.catalog = Store.saveCatalog(adminState.catalog) || adminState.catalog;
        renderKpis();
        renderAdminFlavors();
        showToast(`Đã xóa vị "${f.name}"`);
      });

      flavorListEl.appendChild(row);
    }
  }

  document.getElementById('add-flavor-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('new-flavor-name');
    const priceInput = document.getElementById('new-flavor-price');
    const isStar = document.getElementById('new-flavor-star').checked;
    const isNoel = document.getElementById('new-flavor-noel').checked;
    const name = nameInput.value.trim();
    if (!name) return;

    adminState.catalog.flavors.push({
      id: `flv-${Date.now()}`,
      name,
      price: Math.max(1000, parsePriceNumber(priceInput.value, 54000)),
      isStar,
      isNoel,
      available: true,
    });
    adminState.catalog = Store.saveCatalog(adminState.catalog) || adminState.catalog;
    nameInput.value = '';
    priceInput.value = formatPriceNumber(54000);
    document.getElementById('new-flavor-star').checked = false;
    document.getElementById('new-flavor-noel').checked = false;

    renderKpis();
    renderAdminFlavors();
    showToast(`Đã thêm vị "${name}" vào Box Builder`);
  });

  // Wire filter events & dialog backdrop close
  orderSearchInput.addEventListener('input', renderOrders);
  orderDateFilter.addEventListener('change', renderOrders);
  productSearchInput.addEventListener('input', renderAdminProducts);

  for (const btn of productCatChipsEl.querySelectorAll('.filter-chip')) {
    btn.addEventListener('click', () => {
      adminState.productCat = btn.dataset.cat || 'all';
      for (const b of productCatChipsEl.querySelectorAll('.filter-chip')) {
        b.classList.toggle('is-active', b === btn);
      }
      renderAdminProducts();
    });
  }

  for (const dlg of [orderDetailDialog, manualOrderDialog, productFormDialog, accountDialog]) {
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg) dlg.close();
    });
  }

  /* ---------- Admin Auth Gate & Account Management ---------- */
  let failedAttempts = 0;
  let lockUntilMs = 0;

  function showLoginError(msg) {
    if (!msg) {
      loginErrorEl.textContent = '';
      loginErrorEl.hidden = true;
    } else {
      loginErrorEl.textContent = msg;
      loginErrorEl.hidden = false;
    }
  }

  function applyAuthUi(session) {
    const loggedIn = Boolean(session);
    loginScreen.hidden = loggedIn;
    adminShell.hidden = !loggedIn;
    adminHeader.hidden = !loggedIn;
    adminMain.hidden = !loggedIn;

    if (loggedIn) {
      adminUserPill.textContent = session.displayName || 'Quản trị viên Énn';
      if (adminUserHandle) adminUserHandle.textContent = `@${session.username || 'admin'}`;
      adminState.catalog = Store.loadCatalog();
      adminState.orders = Store.loadOrders();
      populatePhotoPresets();
      renderKpis();
      renderOrders();
      renderAdminProducts();
      renderTierInputs();
      renderAdminFlavors();
      switchPanel(adminState.activePanel);
    } else {
      for (const dlg of [orderDetailDialog, manualOrderDialog, productFormDialog, accountDialog]) {
        if (dlg.open) dlg.close();
      }
      loginPassword.value = '';
      showLoginError('');
    }
  }

  toggleLoginPassBtn.addEventListener('click', () => {
    const show = loginPassword.type === 'password';
    loginPassword.type = show ? 'text' : 'password';
    toggleLoginPassBtn.textContent = show ? 'Ẩn' : 'Hiện';
    toggleLoginPassBtn.setAttribute('aria-label', show ? 'Ẩn mật khẩu' : 'Hiện mật khẩu');
  });

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const now = Date.now();
    if (lockUntilMs > now) {
      const waitSec = Math.ceil((lockUntilMs - now) / 1000);
      showLoginError(`Bạn đã nhập sai nhiều lần. Vui lòng thử lại sau ${waitSec} giây.`);
      return;
    }

    const user = loginUsername.value.trim();
    const pass = loginPassword.value;
    if (!user || !pass) {
      showLoginError('Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu.');
      return;
    }

    if (!Store.verifyAdminLogin(user, pass)) {
      failedAttempts += 1;
      if (failedAttempts >= 5) {
        lockUntilMs = Date.now() + 15000;
        failedAttempts = 0;
        showLoginError('Sai thông tin 5 lần liên tiếp. Vui lòng chờ 15 giây trước khi thử lại.');
      } else {
        showLoginError(`Tên đăng nhập hoặc mật khẩu không đúng (còn ${5 - failedAttempts} lần thử).`);
      }
      loginPassword.focus();
      loginPassword.select();
      return;
    }

    failedAttempts = 0;
    lockUntilMs = 0;
    loginSubmitBtn.disabled = false;
    const session = Store.setAdminSession(loginRemember.checked);
    showLoginError('');
    applyAuthUi(session);
    showToast(`Xin chào ${session.displayName}!`);
  });

  logoutBtn.addEventListener('click', () => {
    Store.clearAdminSession();
    applyAuthUi(null);
    loginUsername.focus();
    showToast('Đã đăng xuất khỏi cổng quản trị');
  });

  openAccountBtn.addEventListener('click', () => {
    const info = Store.getAdminAuthInfo();
    accountErrorEl.hidden = true;
    accountErrorEl.textContent = '';
    accUsername.value = info.username;
    accDisplayName.value = info.displayName;
    accCurrentPass.value = '';
    accNewPass.value = '';
    accConfirmPass.value = '';
    accountDialog.showModal();
  });

  document.getElementById('close-account-btn').addEventListener('click', () => accountDialog.close());
  document.getElementById('cancel-account-btn').addEventListener('click', () => accountDialog.close());

  accountForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const newPass = accNewPass.value;
    const confirmPass = accConfirmPass.value;
    if (newPass && newPass !== confirmPass) {
      accountErrorEl.textContent = 'Mật khẩu mới và xác nhận mật khẩu không khớp.';
      accountErrorEl.hidden = false;
      accConfirmPass.focus();
      return;
    }

    const res = Store.updateAdminAccount({
      currentPassword: accCurrentPass.value,
      newUsername: accUsername.value,
      displayName: accDisplayName.value,
      newPassword: newPass,
    });

    if (!res.ok) {
      accountErrorEl.textContent = res.error;
      accountErrorEl.hidden = false;
      return;
    }

    accountDialog.close();
    for (const size of [1, 2, 4, 6, 9]) {
    bindMoneyInput(document.getElementById(`tier-${size}`), {
      min: 1000,
      fallback: Store.DEFAULT_BOX_TIERS[size],
    });
  }
  bindMoneyInput(document.getElementById('new-flavor-price'), { min: 1000, fallback: 54000 });
  bindMoneyInput(document.getElementById('mo-subtotal'), { min: 0, fallback: 300000 });
  bindMoneyInput(pfUnitPrice, { min: 1000, fallback: 54000 });

  applyAuthUi(Store.getAdminSession());
    showToast('Đã cập nhật thông tin tài khoản Admin');
  });

  // Live sync when storefront places an order or another tab updates session/catalog
  window.addEventListener('storage', (e) => {
    if (e.key === Store.SESSION_STORAGE_KEY || e.key === Store.AUTH_STORAGE_KEY) {
      for (const size of [1, 2, 4, 6, 9]) {
    bindMoneyInput(document.getElementById(`tier-${size}`), {
      min: 1000,
      fallback: Store.DEFAULT_BOX_TIERS[size],
    });
  }
  bindMoneyInput(document.getElementById('new-flavor-price'), { min: 1000, fallback: 54000 });
  bindMoneyInput(document.getElementById('mo-subtotal'), { min: 0, fallback: 300000 });
  bindMoneyInput(pfUnitPrice, { min: 1000, fallback: 54000 });

  applyAuthUi(Store.getAdminSession());
      return;
    }
    if (!Store.getAdminSession()) return;
    if (e.key === Store.ORDERS_STORAGE_KEY) {
      adminState.orders = Store.loadOrders();
      renderKpis();
      renderOrders();
    } else if (e.key === Store.CATALOG_STORAGE_KEY) {
      adminState.catalog = Store.loadCatalog();
      renderKpis();
      renderAdminProducts();
      renderTierInputs();
      renderAdminFlavors();
    }
  });

  for (const size of [1, 2, 4, 6, 9]) {
    bindMoneyInput(document.getElementById(`tier-${size}`), {
      min: 1000,
      fallback: Store.DEFAULT_BOX_TIERS[size],
    });
  }
  bindMoneyInput(document.getElementById('new-flavor-price'), { min: 1000, fallback: 54000 });
  bindMoneyInput(document.getElementById('mo-subtotal'), { min: 0, fallback: 300000 });
  bindMoneyInput(pfUnitPrice, { min: 1000, fallback: 54000 });

  applyAuthUi(Store.getAdminSession());
})();
