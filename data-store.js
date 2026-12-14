(() => {
  'use strict';

  const CATALOG_STORAGE_KEY = 'enn_sweet_cake_admin_catalog_v1';
  const ORDERS_STORAGE_KEY = 'enn_sweet_cake_orders_v1';
  const AUTH_STORAGE_KEY = 'enn_sweet_cake_admin_auth_v1';
  const SESSION_STORAGE_KEY = 'enn_sweet_cake_admin_session_v1';
  const AUTH_SALT = 'enn-sweet-cake-salt-2026';

  const DEFAULT_ADMIN_AUTH = {
    version: 1,
    username: 'admin',
    displayName: 'Quản trị viên Énn',
    passwordHash: 'd48f3cb8e025cfcf9cfb2d436b10d062a48e9bfeb11611e3d0906301806f2a5b',
  };

  const BASE_SINGLE_TART_PRICE = 54000;
  const BASE_CHOUX_PRICE = 15000;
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

  const DEFAULT_CHOUX_TIERS = {
    6: 90000,
    9: 135000,
    12: 180000,
  };

  const DEFAULT_CHOUX_FLAVORS = [
    { id: 'choux-matcha', name: 'Kem Matcha (mộc)', price: 15000, isStar: true, isNoel: false, available: true },
    { id: 'choux-phuc-bon-tu', name: 'Phúc Bồn Tử (chua dịu)', price: 15000, isStar: true, isNoel: false, available: true },
    { id: 'choux-kem-sua', name: 'Kem Sữa Vani', price: 15000, isStar: true, isNoel: false, available: true },
    { id: 'choux-ca-phe', name: 'Cà Phê (hơi đắng)', price: 15000, isStar: false, isNoel: false, available: true },
    { id: 'choux-trung-muoi', name: 'Trứng Muối (béo nhẹ)', price: 15000, isStar: true, isNoel: false, available: true },
    { id: 'choux-chocolate', name: 'Chocolate (đậm vị)', price: 15000, isStar: false, isNoel: false, available: true },
  ];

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
      name: 'Craquelin Choux Cream Tự Chọn 6 Vị',
      category: 'choux',
      categoryLabel: 'Craquelin Choux',
      badge: 'Bán chạy',
      featuredRank: 6,
      orderMode: 'box',
      boxType: 'choux',
      image: 'assets/photos/choux-tray-assorted.webp',
      hoverImage: 'assets/photos/choux-box-6.webp',
      desc: 'Tự chọn mix từ 6 vị nhân kem mát lạnh: Matcha, Phúc bồn tử, Kem Sữa, Cà Phê, Trứng muối, Chocolate.',
      boxSizes: [6, 9, 12],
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
      orderMode: 'box',
      boxType: 'choux',
      image: 'assets/photos/choux-box-6.webp',
      hoverImage: 'assets/photos/choux-tray-assorted.webp',
      desc: 'Tự chọn vị cho hộp quà 6 hoặc 9 bánh su kem phủ socola nhiều màu gọn nhẹ mang đi hẹn hò.',
      boxSizes: [6, 9],
      inStock: true,
    },
    {
      id: 'choux-party-12',
      name: 'Hộp Choux Cream Tiệc 12 Bánh',
      category: 'choux',
      categoryLabel: 'Craquelin Choux',
      badge: 'Sinh nhật',
      featuredRank: 14,
      orderMode: 'box',
      boxType: 'choux',
      image: 'assets/photos/box-9-ribbon.webp',
      hoverImage: 'assets/photos/choux-box-6.webp',
      desc: 'Hộp lớn 12 bánh su Craquelin tự chọn 6 vị, có thể viết chữ chúc mừng sinh nhật, kỷ niệm nhẹ nhàng.',
      boxSizes: [12],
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
        giftOption: 'Thiệp viết tay (+5,000 đ)',
        note: 'Ghi thiệp: Chúc mừng sinh nhật Ngọc Anh!',
        summaryText: '1 x Hộp Quà 6 Bánh Mini Tart [2× Yogurt Lựu & Trà Xanh, 2× Trà Lài - Vải, 1× Dừa - Khoai Môn, 1× Choco - Caramel (Noel) (+4,000 đ) - gồm phụ thu +4,000 đ/hộp] (304,000 đ); 1 x Craquelin Choux Cream Mix 6 Vị (Hộp 6 bánh (90,000 đ))',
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
        summaryText: '2 x Hộp Quà 6 Bánh Mini Tart [2× Trứng Muối - Phô Mai, 2× Choco Coffee Mascarpone, 2× Trà Xanh - Phúc Bồn Tử] (600,000 đ); 1 x Craquelin Choux Cream Mix 6 Vị (Hộp 12 bánh (180,000 đ))',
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
        summaryText: 'Bánh Tart lẻ (4 bánh - giá hộp 205,000 đ, tiết kiệm 11,000 đ): 2× Mini Tart Yogurt Lựu & Trà Xanh, 2× Mini Tart Dừa - Khoai Môn',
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
    const rounded = Math.round(Number(n || 0));
    return `${rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')} đ`;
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

  function sanitizeChouxTiers(raw) {
    const out = { ...DEFAULT_CHOUX_TIERS };
    if (raw && typeof raw === 'object') {
      for (const size of Object.keys(DEFAULT_CHOUX_TIERS)) {
        const val = Number(raw[size]);
        if (Number.isFinite(val) && val >= 1000) out[size] = Math.round(val);
      }
    }
    return out;
  }

  function sanitizeFlavor(raw, idx, fallbackPrice = BASE_SINGLE_TART_PRICE) {
    if (!raw || typeof raw !== 'object' || !raw.name) return null;
    const price = Number(raw.price);
    const id = String(raw.id || `flavor-${idx}`).trim();
    if (!id) return null;
    return {
      id,
      name: String(raw.name).trim(),
      price: Number.isFinite(price) && price >= 1000 ? Math.round(price) : fallbackPrice,
      isStar: Boolean(raw.isStar),
      isNoel: Boolean(raw.isNoel),
      available: raw.available !== false,
    };
  }

  function sanitizeProduct(raw, idx, boxTiers, chouxTiers = DEFAULT_CHOUX_TIERS) {
    if (!raw || typeof raw !== 'object' || !raw.name) return null;
    const category = CATEGORY_LABELS[raw.category] ? raw.category : 'tart';
    let orderMode = ['single', 'box', 'fixed'].includes(raw.orderMode) ? raw.orderMode : 'single';
    let upgradedSizes = null;

    // Auto-upgrade legacy fixed Choux products so customers can always pick Choux flavors
    if (category === 'choux' && orderMode === 'fixed' && String(raw.id || '').startsWith('choux-')) {
      orderMode = 'box';
      if (Array.isArray(raw.variants)) {
        upgradedSizes = raw.variants
          .map((v) => {
            const m = String(v?.label || '').match(/(\d+)\s*bánh/i);
            return m ? Number(m[1]) : 0;
          })
          .filter((s) => chouxTiers[s] > 0);
      }
    }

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
      isHidden: Boolean(raw.isHidden),
    };

    if (orderMode === 'single') {
      base.flavorId = String(raw.flavorId || base.id);
      const p = Number(raw.unitPrice);
      base.unitPrice = Number.isFinite(p) && p >= 1000 ? Math.round(p) : BASE_SINGLE_TART_PRICE;
    } else if (orderMode === 'box') {
      const isChouxBox = raw.boxType === 'choux' || category === 'choux';
      const activeTiers = isChouxBox ? chouxTiers : boxTiers;
      const defaultSizes = isChouxBox ? [6, 9, 12] : [6, 4, 9, 2];
      const rawSizes = upgradedSizes && upgradedSizes.length > 0 ? upgradedSizes : raw.boxSizes;
      const sizes = Array.isArray(rawSizes) && rawSizes.length > 0
        ? rawSizes.map(Number).filter((s) => activeTiers[s] > 0)
        : defaultSizes;
      base.boxType = isChouxBox ? 'choux' : 'tart';
      base.boxSizes = sizes.length > 0 ? sizes : [defaultSizes[0]];
      const prefix = base.name.startsWith('Set ') ? 'Set' : 'Hộp';
      base.boxOptions = hydrateBoxOptions(base.boxSizes, activeTiers, prefix);
    } else {
      const vars = Array.isArray(raw.variants) && raw.variants.length > 0
        ? raw.variants
          .filter((v) => v && v.label && Number(v.price) >= 1000)
          .map((v) => ({
            label: String(v.label).trim().replace(/(\d)\.(\d{3})(?=\D|$)/g, '$1,$2'),
            price: Math.round(Number(v.price)),
          }))
        : [{ label: 'Hộp 6 bánh (90,000 đ)', price: 90000 }];
      base.variants = vars.length > 0 ? vars : [{ label: 'Hộp 6 bánh (90,000 đ)', price: 90000 }];
    }

    return base;
  }

  function buildDefaultCatalog() {
    const boxTiers = cloneDeep(DEFAULT_BOX_TIERS);
    const chouxTiers = cloneDeep(DEFAULT_CHOUX_TIERS);
    const flavors = cloneDeep(DEFAULT_TART_FLAVORS);
    const chouxFlavors = cloneDeep(DEFAULT_CHOUX_FLAVORS);
    const products = DEFAULT_PRODUCTS.map((p, i) => sanitizeProduct(p, i, boxTiers, chouxTiers));
    return { version: 1, catalogSchemaVersion: 2, boxTiers, chouxTiers, flavors, chouxFlavors, products };
  }

  function loadCatalog() {
    const fallback = buildDefaultCatalog();
    try {
      const raw = window.localStorage.getItem(CATALOG_STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) return fallback;

      const boxTiers = sanitizeBoxTiers(parsed.boxTiers);
      const chouxTiers = sanitizeChouxTiers(parsed.chouxTiers);
      const rawFlavors = Array.isArray(parsed.flavors) ? parsed.flavors : [];
      const flavors = rawFlavors.map((f, i) => sanitizeFlavor(f, i, BASE_SINGLE_TART_PRICE)).filter(Boolean);
      const rawChouxFlavors = Array.isArray(parsed.chouxFlavors) ? parsed.chouxFlavors : [];
      const chouxFlavors = rawChouxFlavors.map((f, i) => sanitizeFlavor(f, i, BASE_CHOUX_PRICE)).filter(Boolean);
      const rawProducts = Array.isArray(parsed.products) ? parsed.products : [];
      const products = rawProducts.map((p, i) => sanitizeProduct(p, i, boxTiers, chouxTiers)).filter(Boolean);

      return {
        version: 1,
        catalogSchemaVersion: 2,
        boxTiers,
        chouxTiers,
        flavors: flavors.length > 0 ? flavors : fallback.flavors,
        chouxFlavors: chouxFlavors.length > 0 ? chouxFlavors : fallback.chouxFlavors,
        products: products.length > 0 ? products : fallback.products,
      };
    } catch {
      return fallback;
    }
  }

  function saveCatalog(catalog) {
    try {
      const boxTiers = sanitizeBoxTiers(catalog.boxTiers);
      const chouxTiers = sanitizeChouxTiers(catalog.chouxTiers);
      const flavors = (catalog.flavors || []).map((f, i) => sanitizeFlavor(f, i, BASE_SINGLE_TART_PRICE)).filter(Boolean);
      const chouxFlavors = (catalog.chouxFlavors && catalog.chouxFlavors.length ? catalog.chouxFlavors : DEFAULT_CHOUX_FLAVORS)
        .map((f, i) => sanitizeFlavor(f, i, BASE_CHOUX_PRICE))
        .filter(Boolean);
      const products = (catalog.products || []).map((p, i) => sanitizeProduct(p, i, boxTiers, chouxTiers)).filter(Boolean);
      const payload = { version: 1, catalogSchemaVersion: 2, boxTiers, chouxTiers, flavors, chouxFlavors, products };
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
      return parsed.orders
        .filter((o) => o && typeof o === 'object' && o.code)
        .map((o) => ({
          ...o,
          giftOption: typeof o.giftOption === 'string'
            ? o.giftOption.replace(/(\d)\.(\d{3})(?=\s*đ|\))/g, '$1,$2')
            : o.giftOption,
          summaryText: typeof o.summaryText === 'string'
            ? o.summaryText.replace(/(\d)\.(\d{3})(?=\s*đ|\))/g, '$1,$2')
            : o.summaryText,
        }));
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

  function sha256Hex(message) {
    const utf8 = unescape(encodeURIComponent(String(message || '')));
    const bytes = [];
    for (let i = 0; i < utf8.length; i += 1) bytes.push(utf8.charCodeAt(i));

    const K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
    ];
    const H = [
      0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
      0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
    ];

    const bitLen = bytes.length * 8;
    bytes.push(0x80);
    while ((bytes.length % 64) !== 56) bytes.push(0);
    const hiLen = Math.floor(bitLen / 0x100000000);
    const loLen = bitLen >>> 0;
    bytes.push((hiLen >>> 24) & 0xff, (hiLen >>> 16) & 0xff, (hiLen >>> 8) & 0xff, hiLen & 0xff);
    bytes.push((loLen >>> 24) & 0xff, (loLen >>> 16) & 0xff, (loLen >>> 8) & 0xff, loLen & 0xff);

    const rotr = (x, n) => (x >>> n) | (x << (32 - n));
    const w = new Uint32Array(64);

    for (let off = 0; off < bytes.length; off += 64) {
      for (let i = 0; i < 16; i += 1) {
        const j = off + i * 4;
        w[i] = ((bytes[j] << 24) | (bytes[j + 1] << 16) | (bytes[j + 2] << 8) | bytes[j + 3]) >>> 0;
      }
      for (let i = 16; i < 64; i += 1) {
        const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
        const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
      }

      let [a, b, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i += 1) {
        const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        const ch = (e & f) ^ (~e & g);
        const t1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
        const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0;
        d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }

      H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0;
      H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
      H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0;
      H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
    }

    return H.map((x) => x.toString(16).padStart(8, '0')).join('');
  }

  function hashAdminCredential(username, password) {
    return sha256Hex(`${AUTH_SALT}:${String(username || '').trim().toLowerCase()}:${String(password || '')}`);
  }

  function loadAdminAuthConfig() {
    try {
      const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
      if (!raw) return { ...DEFAULT_ADMIN_AUTH };
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || parsed.version !== 1 || !parsed.username || !parsed.passwordHash) {
        return { ...DEFAULT_ADMIN_AUTH };
      }
      return {
        version: 1,
        username: String(parsed.username).trim().toLowerCase(),
        displayName: String(parsed.displayName || 'Quản trị viên Énn').trim(),
        passwordHash: String(parsed.passwordHash),
      };
    } catch {
      return { ...DEFAULT_ADMIN_AUTH };
    }
  }

  function getAdminAuthInfo() {
    const cfg = loadAdminAuthConfig();
    return { username: cfg.username, displayName: cfg.displayName };
  }

  function verifyAdminLogin(username, password) {
    const cfg = loadAdminAuthConfig();
    const cleanUser = String(username || '').trim().toLowerCase();
    if (!cleanUser || !password) return false;
    return cleanUser === cfg.username && hashAdminCredential(cleanUser, password) === cfg.passwordHash;
  }

  function getAdminSession() {
    const cfg = loadAdminAuthConfig();
    const sources = [window.sessionStorage, window.localStorage];
    for (const store of sources) {
      try {
        const raw = store.getItem(SESSION_STORAGE_KEY);
        if (!raw) continue;
        const parsed = JSON.parse(raw);
        if (
          parsed
          && parsed.version === 1
          && parsed.username === cfg.username
          && Number(parsed.expiresAt) > Date.now()
        ) {
          return parsed;
        }
      } catch {
        // ignore storage errors
      }
    }
    return null;
  }

  function setAdminSession(remember = false) {
    const cfg = loadAdminAuthConfig();
    const ttlMs = remember ? 7 * 24 * 60 * 60 * 1000 : 12 * 60 * 60 * 1000;
    const session = {
      version: 1,
      username: cfg.username,
      displayName: cfg.displayName,
      remember: Boolean(remember),
      loggedInAt: Date.now(),
      expiresAt: Date.now() + ttlMs,
    };
    try {
      window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
      if (remember) {
        window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
      } else {
        window.localStorage.removeItem(SESSION_STORAGE_KEY);
      }
    } catch {
      // ignore
    }
    return session;
  }

  function clearAdminSession() {
    try {
      window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
      window.localStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // ignore
    }
  }

  function updateAdminAccount({ currentPassword, newUsername, displayName, newPassword }) {
    const cfg = loadAdminAuthConfig();
    if (hashAdminCredential(cfg.username, currentPassword) !== cfg.passwordHash) {
      return { ok: false, error: 'Mật khẩu hiện tại không chính xác.' };
    }
    const cleanUser = String(newUsername || cfg.username).trim().toLowerCase().replace(/\s+/g, '');
    if (cleanUser.length < 3) {
      return { ok: false, error: 'Tên đăng nhập tối thiểu 3 ký tự liền nhau.' };
    }
    const nextPass = newPassword ? String(newPassword) : String(currentPassword);
    if (nextPass.length < 6) {
      return { ok: false, error: 'Mật khẩu mới cần tối thiểu 6 ký tự.' };
    }
    const updated = {
      version: 1,
      username: cleanUser,
      displayName: String(displayName || cfg.displayName).trim() || 'Quản trị viên Énn',
      passwordHash: hashAdminCredential(cleanUser, nextPass),
    };
    try {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      return { ok: false, error: 'Không thể lưu tài khoản vào trình duyệt.' };
    }
    const existingSession = getAdminSession();
    setAdminSession(Boolean(existingSession?.remember));
    return { ok: true, account: { username: updated.username, displayName: updated.displayName } };
  }

  window.EnnStore = {
    CATALOG_STORAGE_KEY,
    ORDERS_STORAGE_KEY,
    AUTH_STORAGE_KEY,
    SESSION_STORAGE_KEY,
    BASE_SINGLE_TART_PRICE,
    BASE_CHOUX_PRICE,
    FREESHIP_THRESHOLD,
    ORDER_STATUSES,
    CATEGORY_LABELS,
    PHOTO_CHOICES,
    DEFAULT_BOX_TIERS,
    DEFAULT_CHOUX_TIERS,
    DEFAULT_CHOUX_FLAVORS,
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
    getAdminAuthInfo,
    verifyAdminLogin,
    getAdminSession,
    setAdminSession,
    clearAdminSession,
    updateAdminAccount,
  };
})();
