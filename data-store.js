(() => {
  'use strict';

  const CATALOG_STORAGE_KEY = 'enn_sweet_cake_admin_catalog_v1';
  const ORDERS_STORAGE_KEY = 'enn_sweet_cake_orders_v1';

  const BASE_SINGLE_TART_PRICE = 54000;
  const FREESHIP_THRESHOLD = 600000;

  const ORDER_STATUSES = [
    { value: 'pending', label: 'Chờ xác nhận', badgeClass: 'status-pending' },
    { value: 'confirmed', label: 'Đã xác nhận', badgeClass: 'status-confirmed' },
    { value: 'baking', label: 'Đang làm bánh', badgeClass: 'status-baking' },
    { value: 'delivering', label: 'Đang giao app', badgeClass: 'status-delivering' },
    { value: 'completed', label: 'Hoàn thành', badgeClass: 'status-completed' },
    { value: 'cancelled', label: 'Đã hủy', badgeClass: 'status-cancelled' },
  ];

  const CATEGORY_LABELS = {
    tart: 'Mini Tart 8cm',
    giftbox: 'Hộp quà Tart',
    choux: 'Craquelin Choux',
    xmas: 'Mùa Giáng Sinh',
  };

  const PHOTO_CHOICES = [
    { value: 'assets/photos/tart-yogurt-luu-matcha.webp', label: 'Tart Yogurt Lựu & Trà Xanh' },
    { value: 'assets/photos/tart-tra-lai-vai.webp', label: 'Tart Trà Lài - Vải' },
    { value: 'assets/photos/tart-choco-coffee.webp', label: 'Tart Choco Coffee Mascarpone' },
    { value: 'assets/photos/tart-dua-khoai-mon.webp', label: 'Tart Dừa - Khoai Môn' },
    { value: 'assets/photos/tart-dau-oi-hong.webp', label: 'Tart Dâu - Ổi Hồng' },
    { value: 'assets/photos/tart-dau-nanh-mochi.webp', label: 'Tart Mochi - Đậu Nành' },
    { value: 'assets/photos/box-6-open-tag.webp', label: 'Hộp Quà 6 Bánh Mở Nắp' },
    { value: 'assets/photos/box-4-6-ribbon.webp', label: 'Hộp Quà Thắt Nơ Lụa' },
    { value: 'assets/photos/box-1-single-set.webp', label: 'Hộp Đơn 1 Bánh Thắt Nơ' },
    { value: 'assets/photos/box-9-ribbon.webp', label: 'Hộp Quà Lớn 9-12 Bánh' },
    { value: 'assets/photos/tart-flatlay-15.webp', label: 'Mặt cắt 15 vị Mini Tart' },
    { value: 'assets/photos/tart-rack-assorted.webp', label: 'Khay bánh Tart đa vị' },
    { value: 'assets/photos/choux-tray-assorted.webp', label: 'Khay Craquelin Choux 6 vị' },
    { value: 'assets/photos/choux-box-6.webp', label: 'Hộp 6 Bánh Su Nơ Lụa' },
    { value: 'assets/photos/xmas-snowman.webp', label: 'Tart Người Tuyết Giáng Sinh' },
    { value: 'assets/photos/xmas-lemon-orange.webp', label: 'Tart Chanh Kem Bơ Cam Noel' },
  ];

  const DEFAULT_BOX_TIERS = {
    1: 54000,
    2: 105000,
    4: 205000,
    6: 300000,
    9: 440000,
  };

  const DEFAULT_TART_FLAVORS = [
    { id: 'yogurt-luu-tra-xanh', name: 'Yogurt Lựu & Trà Xanh', price: 54000, isStar: true, isNoel: false, available: true },
    { id: 'tra-xanh-phuc-bon-tu', name: 'Trà Xanh - Phúc Bồn Tử', price: 54000, isStar: true, isNoel: false, available: true },
    { id: 'dua-khoai-mon', name: 'Dừa - Khoai Môn', price: 54000, isStar: true, isNoel: false, available: true },
    { id: 'choco-coffee-mascarpone', name: 'Choco Coffee Mascarpone', price: 54000, isStar: true, isNoel: false, available: true },
    { id: 'trung-muoi-pho-mai', name: 'Trứng Muối - Phô Mai', price: 54000, isStar: true, isNoel: false, available: true },
    { id: 'tra-lai-vai', name: 'Trà Lài - Vải', price: 54000, isStar: true, isNoel: false, available: true },
    { id: 'khoai-lang-vanilla', name: 'Khoai Lang - Vanilla', price: 54000, isStar: false, isNoel: false, available: true },
    { id: 'mochi-dau-nanh', name: 'Mochi - Đậu Nành', price: 54000, isStar: false, isNoel: false, available: true },
    { id: 'choco-dau-phong', name: 'Choco Đậu Phộng', price: 54000, isStar: false, isNoel: false, available: true },
    { id: 'viet-quat-nuong', name: 'Việt Quất Nướng', price: 54000, isStar: false, isNoel: false, available: true },
    { id: 'dau-oi-hong', name: 'Dâu - Ổi Hồng', price: 54000, isStar: false, isNoel: false, available: true },
    { id: 'tra-ba-tuoc', name: 'Trà Bá Tước', price: 54000, isStar: false, isNoel: false, available: true },
    { id: 'bap-ngot', name: 'Bắp Ngọt', price: 54000, isStar: false, isNoel: false, available: true },
    { id: 'tra-den-tao', name: 'Trà Đen - Táo', price: 54000, isStar: false, isNoel: false, available: true },
    { id: 'flan-nuong', name: 'Flan Nướng', price: 54000, isStar: false, isNoel: false, available: true },
    { id: 'choco-caramel-noel', name: 'Choco - Caramel (Noel)', price: 58000, isStar: false, isNoel: true, available: true },
    { id: 'matcha-dau-noel', name: 'Matcha - Dâu (Noel)', price: 58000, isStar: false, isNoel: true, available: true },
    { id: 'luu-socola-trang-noel', name: 'Lựu - Socola Trắng (Noel)', price: 58000, isStar: false, isNoel: true, available: true },
    { id: 'chanh-kem-bo-cam-noel', name: 'Chanh - Kem Bơ Cam (Noel)', price: 58000, isStar: false, isNoel: true, available: true },
  ];

  const DEFAULT_PRODUCTS = [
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
      inStock: true,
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
      inStock: true,
    },
    {
      id: 'tart-choco-coffee',
      name: 'Mini Tart Choco Coffee Mascarpone',
      category: 'tart',
      categoryLabel: 'Mini Tart 8cm',
      badge: 'Hợp cà phê',
      featuredRank: 3,
      orderMode: 'single',
      flavorId: 'choco-coffee-mascarpone',
      unitPrice: 54000,
      image: 'assets/photos/tart-choco-coffee.webp',
      hoverImage: 'assets/photos/tart-rack-assorted.webp',
      desc: 'Socola cà phê đậm vị hòa quyện lớp kem mascarpone béo mượt không gây ngán.',
      inStock: true,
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
      inStock: true,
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
      boxSizes: [6, 4, 9, 2],
      inStock: true,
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
      inStock: true,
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
      inStock: true,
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
      inStock: true,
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
      inStock: true,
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
      boxSizes: [6, 9],
      inStock: true,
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
      boxSizes: [1, 2],
      inStock: true,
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
      boxSizes: [4, 6],
      inStock: true,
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
      inStock: true,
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
      inStock: true,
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
      containPrimary: true,
      desc: 'Hương cam chanh tươi mát kết hợp kem bơ tạo hình cây thông Noel sinh động.',
      inStock: true,
    },
  ];

  function getTodayVietnamIso() {
    try {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Ho_Chi_Minh',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }).formatToParts(new Date());
      const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
      return `${map.year}-${map.month}-${map.day}`;
    } catch {
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }
  }

  function createSeedOrders() {
    const today = getTodayVietnamIso();
    return [
      {
        id: 'ord-seed-1',
        code: '#ENN-8421',
        createdAt: `${today}T08:15:00+07:00`,
        customerName: 'Nguyễn Minh Thư',
        phone: '0908451236',
        area: 'Quận 10 • Quận 5 • Quận 6',
        address: '215 Sư Vạn Hạnh, Phường 9, Quận 10',
        deliveryDate: today,
        slot: 'Chiều 14:00 - 17:00',
        giftOption: 'Thiệp viết tay (+5.000 đ)',
        note: 'Ghi thiệp: Chúc mừng sinh nhật Ngọc Anh!',
        summaryText: '1 x Hộp Quà 6 Bánh Mini Tart [2× Yogurt Lựu & Trà Xanh, 2× Trà Lài - Vải, 1× Dừa - Khoai Môn, 1× Choco - Caramel (Noel) (+4.000 đ) - gồm phụ thu +4.000 đ/hộp] (304.000 đ); 1 x Craquelin Choux Cream Mix 6 Vị (Hộp 6 bánh (90.000 đ))',
        cakeSubtotal: 394000,
        giftPrice: 5000,
        subtotal: 399000,
        freeshipEligible: false,
        status: 'pending',
        kitchenNote: '',
      },
      {
        id: 'ord-seed-2',
        createdAt: `${today}T08:40:00+07:00`,
        code: '#ENN-7390',
        customerName: 'Trần Hoàng Nam',
        phone: '0938771209',
        area: 'Quận 1 • Quận 3 • Phú Nhuận • Tân Bình',
        address: '88 Nguyễn Đình Chiểu, Đa Kao, Quận 1',
        deliveryDate: today,
        slot: 'Chiều 14:00 - 17:00',
        giftOption: 'Tag chúc mừng miễn phí',
        note: 'Giao cổng bảo vệ công ty, gọi trước 10 phút',
        summaryText: '2 x Hộp Quà 6 Bánh Mini Tart [2× Trứng Muối - Phô Mai, 2× Choco Coffee Mascarpone, 2× Trà Xanh - Phúc Bồn Tử] (600.000 đ); 1 x Craquelin Choux Cream Mix 6 Vị (Hộp 12 bánh (180.000 đ))',
        cakeSubtotal: 780000,
        giftPrice: 0,
        subtotal: 780000,
        freeshipEligible: true,
        status: 'baking',
        kitchenNote: 'Ưu tiên giao trước 15:00 cho tiệc trà VP',
      },
      {
        id: 'ord-seed-3',
        code: '#ENN-6104',
        createdAt: `${today}T07:50:00+07:00`,
        customerName: 'Lê Quỳnh Như',
        phone: '0917334890',
        area: 'Quận 11, TP.HCM (Trung tâm bếp)',
        address: '142 Lạc Long Quân, Phường 3, Quận 11',
        deliveryDate: today,
        slot: 'Tối 17:30 - 19:30',
        giftOption: 'Tag chúc mừng miễn phí',
        note: '',
        summaryText: 'Bánh Tart lẻ (4 bánh - giá hộp 205.000 đ, tiết kiệm 11.000 đ): 2× Mini Tart Yogurt Lựu & Trà Xanh, 2× Mini Tart Dừa - Khoai Môn',
        cakeSubtotal: 205000,
        giftPrice: 0,
        subtotal: 205000,
        freeshipEligible: false,
        status: 'confirmed',
        kitchenNote: '',
      },
    ];
  }

  function cloneDeep(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function formatVnd(n) {
    return `${Number(n || 0).toLocaleString('vi-VN')} đ`;
  }

  function normalizeVietnamese(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .trim();
  }

  function hydrateBoxOptions(boxSizes, boxTiers, prefix = 'Hộp') {
    const sizes = Array.isArray(boxSizes) && boxSizes.length > 0 ? boxSizes : [6, 4, 9, 2];
    return sizes
      .map((s) => Number(s))
      .filter((s) => Number.isFinite(s) && boxTiers[s] > 0)
      .map((s) => ({
        boxSize: s,
        label: `${prefix} ${s} Bánh (${formatVnd(boxTiers[s])})`,
        basePrice: Number(boxTiers[s]),
      }));
  }

  function sanitizeBoxTiers(raw) {
    const out = { ...DEFAULT_BOX_TIERS };
    if (raw && typeof raw === 'object') {
      for (const size of Object.keys(DEFAULT_BOX_TIERS)) {
        const val = Number(raw[size]);
        if (Number.isFinite(val) && val >= 1000) out[size] = Math.round(val);
      }
    }
    return out;
  }

  function sanitizeFlavor(raw, idx) {
    if (!raw || typeof raw !== 'object' || !raw.name) return null;
    const price = Number(raw.price);
    const id = String(raw.id || `flavor-${idx}`).trim();
    if (!id) return null;
    return {
      id,
      name: String(raw.name).trim(),
      price: Number.isFinite(price) && price >= 1000 ? Math.round(price) : BASE_SINGLE_TART_PRICE,
      isStar: Boolean(raw.isStar),
      isNoel: Boolean(raw.isNoel),
      available: raw.available !== false,
    };
  }

  function sanitizeProduct(raw, idx, boxTiers) {
    if (!raw || typeof raw !== 'object' || !raw.name) return null;
    const category = CATEGORY_LABELS[raw.category] ? raw.category : 'tart';
    const orderMode = ['single', 'box', 'fixed'].includes(raw.orderMode) ? raw.orderMode : 'single';
    const base = {
      id: String(raw.id || `prod-${idx}-${Date.now()}`).trim(),
      name: String(raw.name).trim(),
      category,
      categoryLabel: String(raw.categoryLabel || CATEGORY_LABELS[category]),
      badge: String(raw.badge || '').trim(),
      featuredRank: Number.isFinite(Number(raw.featuredRank)) ? Number(raw.featuredRank) : idx + 1,
      orderMode,
      image: String(raw.image || 'assets/photos/tart-yogurt-luu-matcha.webp').trim(),
      hoverImage: String(raw.hoverImage || '').trim(),
      containPrimary: Boolean(raw.containPrimary),
      desc: String(raw.desc || '').trim(),
      inStock: raw.inStock !== false,
    };

    if (orderMode === 'single') {
      base.flavorId = String(raw.flavorId || base.id);
      const p = Number(raw.unitPrice);
      base.unitPrice = Number.isFinite(p) && p >= 1000 ? Math.round(p) : BASE_SINGLE_TART_PRICE;
    } else if (orderMode === 'box') {
      const sizes = Array.isArray(raw.boxSizes) && raw.boxSizes.length > 0
        ? raw.boxSizes.map(Number).filter((s) => boxTiers[s] > 0)
        : [6, 4, 9, 2];
      base.boxSizes = sizes.length > 0 ? sizes : [6];
      const prefix = base.name.startsWith('Set ') ? 'Set' : 'Hộp';
      base.boxOptions = hydrateBoxOptions(base.boxSizes, boxTiers, prefix);
    } else {
      const vars = Array.isArray(raw.variants) && raw.variants.length > 0
        ? raw.variants
          .filter((v) => v && v.label && Number(v.price) >= 1000)
          .map((v) => ({ label: String(v.label).trim(), price: Math.round(Number(v.price)) }))
        : [{ label: 'Hộp 6 bánh (90.000 đ)', price: 90000 }];
      base.variants = vars.length > 0 ? vars : [{ label: 'Hộp 6 bánh (90.000 đ)', price: 90000 }];
    }

    return base;
  }

  function buildDefaultCatalog() {
    const boxTiers = cloneDeep(DEFAULT_BOX_TIERS);
    const flavors = cloneDeep(DEFAULT_TART_FLAVORS);
    const products = DEFAULT_PRODUCTS.map((p, i) => sanitizeProduct(p, i, boxTiers));
    return { version: 1, boxTiers, flavors, products };
  }

  function loadCatalog() {
    const fallback = buildDefaultCatalog();
    try {
      const raw = window.localStorage.getItem(CATALOG_STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) return fallback;

      const boxTiers = sanitizeBoxTiers(parsed.boxTiers);
      const rawFlavors = Array.isArray(parsed.flavors) ? parsed.flavors : [];
      const flavors = rawFlavors.map((f, i) => sanitizeFlavor(f, i)).filter(Boolean);
      const rawProducts = Array.isArray(parsed.products) ? parsed.products : [];
      const products = rawProducts.map((p, i) => sanitizeProduct(p, i, boxTiers)).filter(Boolean);

      return {
        version: 1,
        boxTiers,
        flavors: flavors.length > 0 ? flavors : fallback.flavors,
        products: products.length > 0 ? products : fallback.products,
      };
    } catch {
      return fallback;
    }
  }

  function saveCatalog(catalog) {
    try {
      const boxTiers = sanitizeBoxTiers(catalog.boxTiers);
      const flavors = (catalog.flavors || []).map((f, i) => sanitizeFlavor(f, i)).filter(Boolean);
      const products = (catalog.products || []).map((p, i) => sanitizeProduct(p, i, boxTiers)).filter(Boolean);
      const payload = { version: 1, boxTiers, flavors, products };
      window.localStorage.setItem(CATALOG_STORAGE_KEY, JSON.stringify(payload));
      return payload;
    } catch {
      return null;
    }
  }

  function resetCatalogToDefault() {
    const def = buildDefaultCatalog();
    try {
      window.localStorage.removeItem(CATALOG_STORAGE_KEY);
    } catch {
      // ignore
    }
    return def;
  }

  function loadOrders() {
    try {
      const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
      if (!raw) {
        const seed = createSeedOrders();
        window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify({ version: 1, orders: seed }));
        return seed;
      }
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || parsed.version !== 1 || !Array.isArray(parsed.orders)) {
        return createSeedOrders();
      }
      return parsed.orders.filter((o) => o && typeof o === 'object' && o.code);
    } catch {
      return createSeedOrders();
    }
  }

  function saveOrders(orders) {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify({ version: 1, orders }));
      return true;
    } catch {
      return false;
    }
  }

  function recordOrder(order) {
    const orders = loadOrders();
    const safeOrder = {
      id: `ord-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      createdAt: new Date().toISOString(),
      status: 'pending',
      kitchenNote: '',
      ...order,
    };
    orders.unshift(safeOrder);
    saveOrders(orders);
    return safeOrder;
  }

  window.EnnStore = {
    CATALOG_STORAGE_KEY,
    ORDERS_STORAGE_KEY,
    BASE_SINGLE_TART_PRICE,
    FREESHIP_THRESHOLD,
    ORDER_STATUSES,
    CATEGORY_LABELS,
    PHOTO_CHOICES,
    DEFAULT_BOX_TIERS,
    formatVnd,
    normalizeVietnamese,
    hydrateBoxOptions,
    getTodayVietnamIso,
    loadCatalog,
    saveCatalog,
    resetCatalogToDefault,
    loadOrders,
    saveOrders,
    recordOrder,
  };
})();
