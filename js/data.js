// KedaiPay Realistic Indonesian UMKM Dataset
const InitialData = {
  cafeInfo: {
    name: "Kedaiku Kopi & Eatery",
    branch: "Cabang Tebet, Jakarta Selatan",
    phone: "+62 812-3456-7890",
    email: "halo@kedaikukopi.id",
    address: "Jl. Tebet Timur Dalam Raya No. 42, Jakarta Selatan",
    taxRate: 0.10, // 10% PB1
    serviceRate: 0.05, // 5% Service Charge
    tableCount: 24,
    currency: "IDR"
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
      sku: "KOP-001",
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
      sku: "KOP-002",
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
      sku: "KOP-003",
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
      sku: "NCF-001",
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
      sku: "NCF-002",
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
      sku: "FOD-001",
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
      sku: "FOD-002",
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
      sku: "SNK-001",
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
      sku: "SNK-002",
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
      sku: "DES-001",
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
      sku: "DES-002",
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
      sku: "KOP-004",
      status: "Habis",
      image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop&q=80",
      description: "Single origin Arabica Aceh Gayo washed process dengan notes chocolaty dan citrus."
    }
  ],

  transactions: [
    {
      id: "TRX-20261124-001",
      date: "2026-11-24 10:45",
      customer: "Dimas Anggara (Meja 04)",
      items: [
        { name: "Kopi Susu Gula Aren", qty: 2, price: 18000 },
        { name: "Butter Croissant Artisan", qty: 1, price: 22000 }
      ],
      subtotal: 58000,
      tax: 5800,
      total: 63800,
      paymentMethod: "QRIS",
      status: "Berhasil"
    },
    {
      id: "TRX-20261124-002",
      date: "2026-11-24 10:20",
      customer: "Siti Rahma (Take Away)",
      items: [
        { name: "Matcha Latte Uji Kyoto", qty: 1, price: 22000 },
        { name: "Cireng Crispy Bumbu Rujak", qty: 1, price: 15000 }
      ],
      subtotal: 37000,
      tax: 3700,
      total: 40700,
      paymentMethod: "E-Wallet",
      status: "Berhasil"
    },
    {
      id: "TRX-20261124-003",
      date: "2026-11-24 09:55",
      customer: "Rizky Pratama (Meja 12)",
      items: [
        { name: "Americano Iced", qty: 2, price: 15000 },
        { name: "Nasi Goreng Kampung Spesial", qty: 2, price: 28000 }
      ],
      subtotal: 86000,
      tax: 8600,
      total: 94600,
      paymentMethod: "Cash",
      status: "Berhasil"
    },
    {
      id: "TRX-20261124-004",
      date: "2026-11-24 09:15",
      customer: "Farhan Hakim (Meja 07)",
      items: [
        { name: "Caramel Macchiato", qty: 1, price: 24000 }
      ],
      subtotal: 24000,
      tax: 2400,
      total: 26400,
      paymentMethod: "QRIS",
      status: "Pending"
    },
    {
      id: "TRX-20261124-005",
      date: "2026-11-24 08:40",
      customer: "Anisa Putri (Meja 02)",
      items: [
        { name: "Earl Grey Milk Tea", qty: 2, price: 20000 },
        { name: "Basque Burnt Cheesecake", qty: 1, price: 28000 }
      ],
      subtotal: 68000,
      tax: 6800,
      total: 74800,
      paymentMethod: "Transfer Bank",
      status: "Berhasil"
    },
    {
      id: "TRX-20261123-089",
      date: "2026-11-23 20:30",
      customer: "Budi Santoso (Meja 09)",
      items: [
        { name: "Spaghetti Aglio Olio", qty: 1, price: 32000 },
        { name: "Americano Iced", qty: 1, price: 15000 }
      ],
      subtotal: 47000,
      tax: 4700,
      total: 51700,
      paymentMethod: "QRIS",
      status: "Berhasil"
    }
  ],

  inventoryLogs: [
    { id: "LOG-01", date: "2026-11-24 08:00", item: "Biji Kopi Arabica Gayo (1kg)", change: "+10 kg", type: "Restock", user: "Manager Arief", note: "Penerimaan supplier Roastery Nusantara" },
    { id: "LOG-02", date: "2026-11-24 09:30", item: "Fresh Milk Pasteurisasi (1L)", change: "-6 liter", type: "Pemakaian", user: "Barista Jodi", note: "Operasional pagi POS" },
    { id: "LOG-03", date: "2026-11-23 21:00", item: "Butter Croissant Artisan", change: "-2 pcs", type: "Koreksi Fisik", user: "Supervisor Maya", note: "Rusak saat pemanasan oven" },
    { id: "LOG-04", date: "2026-11-23 15:00", item: "Sirup Gula Aren Organik (5L)", change: "+5 jerigen", type: "Restock", user: "Manager Arief", note: "Stok mingguan" }
  ],

  weeklyRevenue: [
    { day: "Senin", revenue: 2450000, orders: 48 },
    { day: "Selasa", revenue: 2890000, orders: 54 },
    { day: "Rabu", revenue: 3120000, orders: 62 },
    { day: "Kamis", revenue: 2950000, orders: 58 },
    { day: "Jumat", revenue: 4850000, orders: 95 },
    { day: "Sabtu", revenue: 6420000, orders: 128 },
    { day: "Minggu", revenue: 5980000, orders: 114 }
  ],

  paymentDistribution: [
    { method: "QRIS", percentage: 58, count: 324, amount: 16450000 },
    { method: "E-Wallet", percentage: 24, count: 134, amount: 6810000 },
    { method: "Cash", percentage: 12, count: 67, amount: 3400000 },
    { method: "Bank Transfer", percentage: 6, count: 33, amount: 1700000 }
  ]
};

window.InitialData = InitialData;
