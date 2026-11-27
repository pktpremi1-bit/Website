// KedaiPay Realistic Indonesian UMKM Dataset (Single Source of Truth)
(function () {
  function formatLocalDate(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function daysAgo(n) {
    const d = new Date();
    d.setDate(d.getDate() - n);
    return formatLocalDate(d);
  }

  const today = daysAgo(0);
  const d1 = daysAgo(1);
  const d2 = daysAgo(2);
  const d3 = daysAgo(3);
  const d4 = daysAgo(4);
  const d5 = daysAgo(5);
  const d6 = daysAgo(6);

  const InitialData = {
    cafeInfo: {
      name: "Kedaiku Kopi & Eatery",
      branch: "Cabang Tebet, Jakarta Selatan",
      phone: "+62 812-3456-7890",
      email: "halo@kedaikukopi.id",
      address: "Jl. Tebet Timur Dalam Raya No. 42, Jakarta Selatan",
      npwp: "31.829.492.1-012.000",
      taxRate: 0.10, // 10% PB1
      serviceRate: 0.00, // 0% default, configurable
      tableCount: 24,
      operatingHours: "08:00 - 23:00 WIB",
      lowStockThreshold: 15,
      monthlyOpex: 6500000, // Estimasi biaya operasional bulanan (sewa, listrik, gaji)
      loyaltyEnabled: true,
      loyaltyTarget: 9,
      currency: "IDR"
    },

    paymentConfig: {
      qrisEnabled: true,
      qrisVerified: true,
      qrisNmid: "ID102938482910",
      ewalletEnabled: true,
      cashDrawerAutoOpen: true,
      bankTransferEnabled: true,
      settlementSchedule: "Harian Setiap Pukul 23:59 (H+0)",
      bankName: "BCA (Bank Central Asia)",
      accountNumber: "5280-1192-88",
      accountHolder: "Kedaiku Kopi & Eatery"
    },

    notificationConfig: {
      waDailySummary: true,
      lowStockAlert: true,
      waDigitalReceipt: true
    },

    categories: [
      { id: "all", name: "Semua Menu", icon: "menu" },
      { id: "coffee", name: "Coffee", icon: "coffee" },
      { id: "non-coffee", name: "Non-Coffee", icon: "sparkles" },
      { id: "food", name: "Food", icon: "store" },
      { id: "snacks", name: "Snacks", icon: "store" },
      { id: "desserts", name: "Desserts", icon: "sparkles" }
    ],

    products: [
      {
        id: "prod-1",
        name: "Kopi Susu Gula Aren",
        category: "coffee",
        price: 18000,
        costPrice: 7500,
        stock: 45,
        unit: "cup",
        sku: "KOP-001",
        active: true,
        status: "Tersedia",
        image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&auto=format&fit=crop&q=80",
        description: "Espresso robusta & arabica blend, susu segar pasteurisasi, dan sirup gula aren asli organik."
      },
      {
        id: "prod-2",
        name: "Americano Iced",
        category: "coffee",
        price: 15000,
        costPrice: 5000,
        stock: 60,
        unit: "cup",
        sku: "KOP-002",
        active: true,
        status: "Tersedia",
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500&auto=format&fit=crop&q=80",
        description: "Double shot espresso blend dengan air mineral dingin dan es batu kristal higienis."
      },
      {
        id: "prod-3",
        name: "Caramel Macchiato",
        category: "coffee",
        price: 24000,
        costPrice: 11000,
        stock: 28,
        unit: "cup",
        sku: "KOP-003",
        active: true,
        status: "Tersedia",
        image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=500&auto=format&fit=crop&q=80",
        description: "Espresso, steamed fresh milk, vanilla syrup dengan drizzle homemade caramel sauce."
      },
      {
        id: "prod-4",
        name: "Matcha Latte Uji Kyoto",
        category: "non-coffee",
        price: 22000,
        costPrice: 9000,
        stock: 32,
        unit: "cup",
        sku: "NCF-001",
        active: true,
        status: "Tersedia",
        image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=500&auto=format&fit=crop&q=80",
        description: "Bubuk green tea murni dari Uji, Kyoto dipadukan dengan creamy fresh milk."
      },
      {
        id: "prod-5",
        name: "Earl Grey Milk Tea",
        category: "non-coffee",
        price: 20000,
        costPrice: 7000,
        stock: 18,
        unit: "cup",
        sku: "NCF-002",
        active: true,
        status: "Tersedia",
        image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&auto=format&fit=crop&q=80",
        description: "Seduhan teh hitam beraroma bergamot dengan susu kental manis dan creamer premium."
      },
      {
        id: "prod-6",
        name: "Nasi Goreng Kampung Spesial",
        category: "food",
        price: 28000,
        costPrice: 12000,
        stock: 25,
        unit: "porsi",
        sku: "FOD-001",
        active: true,
        status: "Tersedia",
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500&auto=format&fit=crop&q=80",
        description: "Nasi goreng bumbu terasi tradisional, suwiran ayam, telur mata sapi, acar segar dan kerupuk."
      },
      {
        id: "prod-7",
        name: "Spaghetti Aglio Olio Smoked Beef",
        category: "food",
        price: 32000,
        costPrice: 14000,
        stock: 14,
        unit: "porsi",
        sku: "FOD-002",
        active: true,
        status: "Hampir Habis",
        image: "https://images.unsplash.com/photo-1621996346565-e3d5d6281691?w=500&auto=format&fit=crop&q=80",
        description: "Pasta al dente ditumis dengan olive oil, bawang putih, cabai kering, dan potongan smoked beef."
      },
      {
        id: "prod-8",
        name: "Cireng Crispy Bumbu Rujak",
        category: "snacks",
        price: 15000,
        costPrice: 4500,
        stock: 40,
        unit: "porsi",
        sku: "SNK-001",
        active: true,
        status: "Tersedia",
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500&auto=format&fit=crop&q=80",
        description: "Cireng renyah di luar kenyal di dalam disajikan hangat dengan cocolan sambal rujak pedas manis."
      },
      {
        id: "prod-9",
        name: "French Fries Garlic Butter",
        category: "snacks",
        price: 18000,
        costPrice: 6000,
        stock: 35,
        unit: "porsi",
        sku: "SNK-002",
        active: true,
        status: "Tersedia",
        image: "https://images.unsplash.com/photo-1576107232684-1279f3908594?w=500&auto=format&fit=crop&q=80",
        description: "Kentang goreng renyah dibumbui garlic butter dan taburan parsley kering."
      },
      {
        id: "prod-10",
        name: "Butter Croissant Artisan",
        category: "desserts",
        price: 22000,
        costPrice: 10000,
        stock: 8,
        unit: "pcs",
        sku: "DES-001",
        active: true,
        status: "Hampir Habis",
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&auto=format&fit=crop&q=80",
        description: "Pastry Prancis berlayer renyah dengan 100% Elle & Vire French butter."
      },
      {
        id: "prod-11",
        name: "Basque Burnt Cheesecake",
        category: "desserts",
        price: 28000,
        costPrice: 12500,
        stock: 6,
        unit: "pcs",
        sku: "DES-002",
        active: true,
        status: "Hampir Habis",
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&auto=format&fit=crop&q=80",
        description: "Cheesecake lembut karamel panggang ala Spanyol dengan cream cheese Philadelphia."
      },
      {
        id: "prod-12",
        name: "Espresso Single Origin Gayo",
        category: "coffee",
        price: 16000,
        costPrice: 5500,
        stock: 0,
        unit: "cup",
        sku: "KOP-004",
        active: true,
        status: "Habis",
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop&q=80",
        description: "Single origin Arabica Aceh Gayo washed process dengan notes chocolaty dan citrus."
      }
    ],

    customers: [
      {
        id: "cust-1",
        name: "Dimas Anggara",
        phone: "0812-8890-1122",
        email: "dimas.anggara@gmail.com",
        waConsent: true,
        segment: "VIP",
        joinedDate: daysAgo(90),
        stamps: 7,
        notes: "Suka Kopi Susu Gula Aren less ice."
      },
      {
        id: "cust-2",
        name: "Siti Rahma",
        phone: "0813-4421-9087",
        email: "siti.rahma@yahoo.co.id",
        waConsent: true,
        segment: "Reguler",
        joinedDate: daysAgo(45),
        stamps: 4,
        notes: "Sering pesan Take Away pagi hari."
      },
      {
        id: "cust-3",
        name: "Rizky Pratama",
        phone: "0857-1120-3345",
        email: "rizky.p@outlook.com",
        waConsent: true,
        segment: "VIP",
        joinedDate: daysAgo(120),
        stamps: 8,
        notes: "Sering meeting WFC di Meja 12."
      },
      {
        id: "cust-4",
        name: "Farhan Hakim",
        phone: "0821-7765-4321",
        email: "farhan.h@gmail.com",
        waConsent: false,
        segment: "Baru",
        joinedDate: daysAgo(2),
        stamps: 1,
        notes: "Pelanggan baru minggu ini."
      },
      {
        id: "cust-5",
        name: "Anisa Putri",
        phone: "0811-9002-4411",
        email: "anisa.putri@gmail.com",
        waConsent: true,
        segment: "Reguler",
        joinedDate: daysAgo(60),
        stamps: 5,
        notes: "Favorit Earl Grey Milk Tea & Cheesecake."
      },
      {
        id: "cust-6",
        name: "Budi Santoso",
        phone: "0818-2233-4455",
        email: "budi.santoso@company.co.id",
        waConsent: true,
        segment: "Reguler",
        joinedDate: daysAgo(30),
        stamps: 3,
        notes: "Pelanggan makan malam."
      }
    ],

    // Transactions as Single Source of Truth across Today & Last 6 Days
    transactions: [
      {
        id: `TRX-${today.replace(/-/g, '')}-001`,
        date: `${today} 10:45`,
        customerId: "cust-1",
        customer: "Dimas Anggara (Meja 04)",
        orderType: "Dine In",
        items: [
          { productId: "prod-1", name: "Kopi Susu Gula Aren", category: "coffee", qty: 2, price: 18000, costPrice: 7500 },
          { productId: "prod-10", name: "Butter Croissant Artisan", category: "desserts", qty: 1, price: 22000, costPrice: 10000 }
        ],
        subtotal: 58000,
        discount: 0,
        tax: 5800,
        total: 63800,
        paymentMethod: "QRIS",
        paymentRef: "QRIS-99281021",
        status: "Berhasil"
      },
      {
        id: `TRX-${today.replace(/-/g, '')}-002`,
        date: `${today} 10:20`,
        customerId: "cust-2",
        customer: "Siti Rahma (Take Away)",
        orderType: "Take Away",
        items: [
          { productId: "prod-4", name: "Matcha Latte Uji Kyoto", category: "non-coffee", qty: 1, price: 22000, costPrice: 9000 },
          { productId: "prod-8", name: "Cireng Crispy Bumbu Rujak", category: "snacks", qty: 1, price: 15000, costPrice: 4500 }
        ],
        subtotal: 37000,
        discount: 0,
        tax: 3700,
        total: 40700,
        paymentMethod: "E-Wallet",
        paymentRef: "GOPAY-88120911",
        status: "Berhasil"
      },
      {
        id: `TRX-${today.replace(/-/g, '')}-003`,
        date: `${today} 09:55`,
        customerId: "cust-3",
        customer: "Rizky Pratama (Meja 12)",
        orderType: "Dine In",
        items: [
          { productId: "prod-2", name: "Americano Iced", category: "coffee", qty: 2, price: 15000, costPrice: 5000 },
          { productId: "prod-6", name: "Nasi Goreng Kampung Spesial", category: "food", qty: 2, price: 28000, costPrice: 12000 }
        ],
        subtotal: 86000,
        discount: 0,
        tax: 8600,
        total: 94600,
        paymentMethod: "Cash",
        paymentRef: "CASH-DRAWER-01",
        status: "Berhasil"
      },
      {
        id: `TRX-${today.replace(/-/g, '')}-004`,
        date: `${today} 09:15`,
        customerId: "cust-4",
        customer: "Farhan Hakim (Meja 07)",
        orderType: "Dine In",
        items: [
          { productId: "prod-3", name: "Caramel Macchiato", category: "coffee", qty: 1, price: 24000, costPrice: 11000 }
        ],
        subtotal: 24000,
        discount: 0,
        tax: 2400,
        total: 26400,
        paymentMethod: "QRIS",
        paymentRef: "QRIS-99280882",
        status: "Pending"
      },
      {
        id: `TRX-${today.replace(/-/g, '')}-005`,
        date: `${today} 08:40`,
        customerId: "cust-5",
        customer: "Anisa Putri (Meja 02)",
        orderType: "Dine In",
        items: [
          { productId: "prod-5", name: "Earl Grey Milk Tea", category: "non-coffee", qty: 2, price: 20000, costPrice: 7000 },
          { productId: "prod-11", name: "Basque Burnt Cheesecake", category: "desserts", qty: 1, price: 28000, costPrice: 12500 }
        ],
        subtotal: 68000,
        discount: 0,
        tax: 6800,
        total: 74800,
        paymentMethod: "Transfer Bank",
        paymentRef: "BCA-TRF-772190",
        status: "Berhasil"
      },
      // Previous days transactions for consistent 7-day analytics
      {
        id: `TRX-${d1.replace(/-/g, '')}-089`,
        date: `${d1} 20:30`,
        customerId: "cust-6",
        customer: "Budi Santoso (Meja 09)",
        orderType: "Dine In",
        items: [
          { productId: "prod-7", name: "Spaghetti Aglio Olio Smoked Beef", category: "food", qty: 1, price: 32000, costPrice: 14000 },
          { productId: "prod-2", name: "Americano Iced", category: "coffee", qty: 1, price: 15000, costPrice: 5000 }
        ],
        subtotal: 47000,
        discount: 0,
        tax: 4700,
        total: 51700,
        paymentMethod: "QRIS",
        paymentRef: "QRIS-99271001",
        status: "Berhasil"
      },
      {
        id: `TRX-${d1.replace(/-/g, '')}-088`,
        date: `${d1} 19:15`,
        customerId: "cust-1",
        customer: "Dimas Anggara (Meja 03)",
        orderType: "Dine In",
        items: [
          { productId: "prod-1", name: "Kopi Susu Gula Aren", category: "coffee", qty: 3, price: 18000, costPrice: 7500 },
          { productId: "prod-9", name: "French Fries Garlic Butter", category: "snacks", qty: 2, price: 18000, costPrice: 6000 }
        ],
        subtotal: 90000,
        discount: 0,
        tax: 9000,
        total: 99000,
        paymentMethod: "QRIS",
        paymentRef: "QRIS-99270844",
        status: "Berhasil"
      },
      {
        id: `TRX-${d2.replace(/-/g, '')}-074`,
        date: `${d2} 14:20`,
        customerId: "cust-3",
        customer: "Rizky Pratama (Meja 12)",
        orderType: "Dine In",
        items: [
          { productId: "prod-3", name: "Caramel Macchiato", category: "coffee", qty: 2, price: 24000, costPrice: 11000 },
          { productId: "prod-10", name: "Butter Croissant Artisan", category: "desserts", qty: 2, price: 22000, costPrice: 10000 }
        ],
        subtotal: 92000,
        discount: 0,
        tax: 9200,
        total: 101200,
        paymentMethod: "E-Wallet",
        paymentRef: "OVO-44120091",
        status: "Berhasil"
      },
      {
        id: `TRX-${d3.replace(/-/g, '')}-061`,
        date: `${d3} 16:45`,
        customerId: "cust-5",
        customer: "Anisa Putri (Take Away)",
        orderType: "Take Away",
        items: [
          { productId: "prod-4", name: "Matcha Latte Uji Kyoto", category: "non-coffee", qty: 2, price: 22000, costPrice: 9000 },
          { productId: "prod-11", name: "Basque Burnt Cheesecake", category: "desserts", qty: 1, price: 28000, costPrice: 12500 }
        ],
        subtotal: 72000,
        discount: 0,
        tax: 7200,
        total: 79200,
        paymentMethod: "QRIS",
        paymentRef: "QRIS-99251122",
        status: "Berhasil"
      },
      {
        id: `TRX-${d4.replace(/-/g, '')}-052`,
        date: `${d4} 12:30`,
        customerId: "cust-2",
        customer: "Siti Rahma (Ojol)",
        orderType: "Delivery / Ojol",
        items: [
          { productId: "prod-6", name: "Nasi Goreng Kampung Spesial", category: "food", qty: 2, price: 28000, costPrice: 12000 },
          { productId: "prod-1", name: "Kopi Susu Gula Aren", category: "coffee", qty: 2, price: 18000, costPrice: 7500 }
        ],
        subtotal: 92000,
        discount: 0,
        tax: 9200,
        total: 101200,
        paymentMethod: "E-Wallet",
        paymentRef: "SHOPEEPAY-7712",
        status: "Berhasil"
      },
      {
        id: `TRX-${d5.replace(/-/g, '')}-041`,
        date: `${d5} 19:50`,
        customerId: "cust-6",
        customer: "Budi Santoso (Meja 05)",
        orderType: "Dine In",
        items: [
          { productId: "prod-7", name: "Spaghetti Aglio Olio Smoked Beef", category: "food", qty: 2, price: 32000, costPrice: 14000 },
          { productId: "prod-8", name: "Cireng Crispy Bumbu Rujak", category: "snacks", qty: 2, price: 15000, costPrice: 4500 }
        ],
        subtotal: 94000,
        discount: 0,
        tax: 9400,
        total: 103400,
        paymentMethod: "Cash",
        paymentRef: "CASH-DRAWER-01",
        status: "Berhasil"
      },
      {
        id: `TRX-${d6.replace(/-/g, '')}-030`,
        date: `${d6} 11:10`,
        customerId: "cust-1",
        customer: "Dimas Anggara (Meja 01)",
        orderType: "Dine In",
        items: [
          { productId: "prod-1", name: "Kopi Susu Gula Aren", category: "coffee", qty: 2, price: 18000, costPrice: 7500 },
          { productId: "prod-2", name: "Americano Iced", category: "coffee", qty: 2, price: 15000, costPrice: 5000 }
        ],
        subtotal: 66000,
        discount: 0,
        tax: 6600,
        total: 72600,
        paymentMethod: "QRIS",
        paymentRef: "QRIS-99220192",
        status: "Berhasil"
      }
    ],

    inventoryLogs: [
      { id: "LOG-01", date: `${today} 08:00`, item: "Kopi Susu Gula Aren", productId: "prod-1", change: "+25 cup", type: "Restock", supplier: "Roastery Nusantara", user: "Manager Arief", note: "Persiapan stok harian pagi" },
      { id: "LOG-02", date: `${today} 09:30`, item: "Americano Iced", productId: "prod-2", change: "-6 cup", type: "Pemakaian", supplier: "-", user: "Barista Jodi", note: "Operasional pagi POS" },
      { id: "LOG-03", date: `${d1} 21:00`, item: "Butter Croissant Artisan", productId: "prod-10", change: "-2 pcs", type: "Koreksi Fisik", supplier: "-", user: "Supervisor Maya", note: "Rusak saat pemanasan oven" },
      { id: "LOG-04", date: `${d1} 15:00`, item: "Matcha Latte Uji Kyoto", productId: "prod-4", change: "+15 cup", type: "Restock", supplier: "Matcha Supply ID", user: "Manager Arief", note: "Stok mingguan" }
    ]
  };

  window.InitialData = InitialData;
  window.KedaiDateHelpers = { formatLocalDate, daysAgo, today };
})();
