# KedaiPay – UMKM Digital Payment & Cafe Management Platform ☕💳

> **Satu platform terpadu untuk mengelola pembayaran digital, kasir POS, operasional, dan analitik bisnis F&B / Cafe UMKM di Indonesia.**

KedaiPay adalah aplikasi web modern, responsif, dan interaktif yang dirancang khusus untuk memenuhi kebutuhan pemilik kedai kopi, kafe modern, restoran, dan UMKM makanan-minuman di Indonesia. Mengusung identitas visual *fintech-meets-cafe*, KedaiPay menggabungkan keandalan sistem perbankan dengan antarmuka yang ramah dan intuitif bagi barista serta pemilik usaha.

---

## 🎨 Visual Identity & Design System

- **Primary Green (`#0F766E`)**: Identitas brand utama, melambangkan pertumbuhan bisnis UMKM dan stabilitas finansial.
- **Dark Green (`#134E4A`)**: Memberikan kontras visual yang solid dan elegan untuk sidebar & header.
- **Accent Lime (`#A3D977`)**: Aksen modern khas startup fintech generasi baru.
- **Warm Neutral Background (`#F7F8F4`)**: Memberikan nuansa cafe yang hangat dan nyaman bagi mata.
- **Cards (`#FFFFFF`)**: Kartu rounded dengan subtle elevation shadow.
- **Inter Typography**: Tipografi modern sans-serif berhierarki rapi dan mudah dibaca.
- **Status Colors**: Success (`#16A34A`), Warning (`#F59E0B`), Danger (`#DC2626`).

---

## 🚀 Fitur dan Halaman Aplikasi

### 1. Public Landing Page (`#/landing` atau `/`)
- **Navigation Bar**: Logo KedaiPay, Navigasi (Home, Features, Solutions, Pricing, About Us), Tombol Login & Coba Demo Gratis.
- **Hero Section**:
  - Headline: *"Your Cafe Business, Smarter with KedaiPay."*
  - Supporting text: *"Satu platform untuk mengelola pembayaran, transaksi, dan operasional bisnis UMKM dalam satu sistem yang mudah digunakan."*
  - CTAs, Mockup visual dashboard kasir interaktif, dan floating fintech badges (QRIS realtime settlement, 99.9% uptime).
- **Features Section**:
  - Smart POS System
  - QRIS & Digital Payments
  - Real-Time Sales Monitoring
  - Inventory Management
  - Financial Reports
  - Multi-Outlet Management
- **How It Works**: 3 langkah mudah (Daftar usaha, Input menu & transaksi, Pantau & kembangkan omset).
- **Benefits Section**: Rekonsiliasi otomatis, hemat 15 jam/minggu pembukuan, peningkatan kecepatan kasir 40%.
- **Pricing Plans**: Starter (Rp 99.000/bln), Business (Rp 249.000/bln - Paling Populer), Professional (Rp 499.000/bln).
- **Testimonials**: Cerita sukses pemilik cafe di Tebet, Bandung, dan Surabaya.
- **FAQ Accordion**: Tanya jawab umum tentang EDC, QRIS, printer kasir, dan biaya.
- **Footer**: Legalitas, izin Bank Indonesia, kontak kantor pusat di Jakarta.

### 2. Login Page (`#/login`)
- Antarmuka autentikasi profesional.
- Form input email & kata sandi dengan checkbox "Ingat perangkat".
- Fitur **1-Klik Demo Login**:
  - *Masuk sebagai Pemilik Usaha*
  - *Masuk sebagai Kasir POS*
- Showcase visual fintech-meets-cafe di sisi kiri.

### 3. Admin Dashboard (`#/dashboard`)
- **Header**: Sambutan personal *"Good Morning, Business Owner!"*, status cabang aktif, tanggal live, dan notifikasi stok.
- **4 KPI Cards Utama**:
  - *Total Revenue*: Rp 18.450.000 (+14.2%)
  - *Total Transactions*: 342 Pesanan (+8.5%)
  - *Average Basket Size*: Rp 53.947 (+5.1%)
  - *Total Products Sold*: 528 Cups & Items (+12.3%)
- **Sales Performance Chart**: Visualisasi bar chart SVG interaktif omset mingguan (Senin - Minggu).
- **Payment Method Distribution**: Persentase QRIS (58%), E-Wallet (24%), Cash (12%), Transfer (6%).
- **Transaction Status**: Berhasil (96.5%), Pending (2.5%), Gagal (1.0%).
- **Best Selling Products**: Peringkat menu terlaris beserta tren penjualan.
- **Recent Transactions Table**: 5 transaksi terakhir kasir dengan status dan shortcut detail.

### 4. Point of Sale / POS Kasir (`#/pos`)
- **Layout 3 Kolom**:
  1. *Kiri*: Kategori menu (Semua, Coffee, Non-Coffee, Food, Snacks, Desserts) & status keterisian meja cafe.
  2. *Tengah*: Kolom pencarian realtime & katalog menu dengan foto lezat, harga IDR, dan badge stok.
  3. *Kanan*: Keranjang belanja kasir interaktif dengan:
     - Pemilihan nomor meja / Take Away / Ojek Online.
     - Tambah, kurang, dan hapus kuantiti pesanan.
     - Subtotal, perhitungan pajak PB1 10%, dan catatan khusus pesanan.
- **Metode Pembayaran**: QRIS, Cash (Tunai), E-Wallet, Bank Transfer.
- **Modal Konfirmasi & Pembayaran Kasir**:
  - Pilihan QRIS menampilkan QR Code dinamis otomatis.
  - Pilihan Cash menyediakan kalkulator uang diterima & preset nominal (Pas, 50rb, 100rb) dengan kalkulasi kembalian instan.
- **Simulasi Transaksi & Struk Kasir**:
  - Menghasilkan nomor struk unik (misal: `KP-20261124-8842`).
  - Pemotongan stok otomatis dari database.
  - Tampilan struk kasir digital autentik (*Receipt Paper*) dengan opsi **Cetak Struk** (`window.print()`) dan **Transaksi Baru**.

### 5. Manajemen Transaksi (`#/transactions`)
- Daftar lengkap seluruh riwayat transaksi.
- Filter pencarian instan berdasarkan ID transaksi atau nama pelanggan / meja.
- Filter dropdown berdasarkan metode pembayaran (QRIS, E-Wallet, Cash, Transfer).
- Filter status (Semua, Berhasil, Pending, Dibatalkan).
- Modal detail transaksi lengkap dengan rincian menu.
- **Fitur Ekspor CSV**: Mengunduh seluruh riwayat transaksi ke format file `.csv`.

### 6. Manajemen Menu & Produk (`#/products`)
- Katalog produk dengan foto, nama, SKU, harga jual, HPP modal, kalkulasi margin laba (%), dan stok.
- **Modal Tambah Produk**: Form validasi nama, kategori, harga, modal, dan stok awal.
- **Modal Edit Produk**: Perubahan harga dan stok secara realtime.
- **Hapus Produk**: Konfirmasi proteksi penghapusan menu.

### 7. Manajemen Stok & Inventaris (`#/inventory`)
- Metrik total inventaris, produk stok menipis (< 15 unit), stok habis, dan estimasi nilai persediaan.
- Alert banner peringatan bahan kritis.
- **Stock Movement Log**: Catatan mutasi keluar/masuk bahan baku dengan keterangan staf penanggung jawab.
- **Modal Penyesuaian Stok**: Penambahan/pengurangan stok untuk restock, waste, atau opname fisik.

### 8. Laporan & Analitik Keuangan (`#/reports`)
- Rekapitulasi omset harian, estimasi laba bersih, omset mingguan, dan proyeksi bulanan.
- **Analisis Jam Ramai (Peak Hours)**: Grafik waktu sibuk cafe untuk efisiensi pembagian shift barista.
- Kontribusi omset per kategori menu (Kopi, Non-Coffee, Makanan, Pastry).
- Rekonsiliasi pajak restoran PB1 10% terhitung otomatis.

### 9. Pengaturan Cafe (`#/settings`)
- **Profil Bisnis**: Nama cafe, slogan, NPWP, telepon, email, alamat.
- **Operasional & Pajak**: Tarif PB1 (10%), service charge (5%), jumlah meja (24 meja).
- **Akun & Staf**: Manajemen profil pemilik dan akun kasir/barista.
- **Preferensi Pembayaran**: Pengaturan QRIS dinamis dan auto cash drawer.
- **Notifikasi**: Integrasi e-receipt WhatsApp dan laporan harian.

---

## 🛠️ Struktur Folder Proyek

```
c:\Users\DESAIN\Pictures\UMKM/
├── index.html              # HTML5 SPA Entry Point
├── package.json            # Konfigurasi proyek & skrip npm
├── README.md               # Dokumentasi lengkap proyek
├── server.js               # Node.js Lightweight HTTP Server
├── css/
│   └── app.css             # Desain sistem KedaiPay (warna, komponen, responsive)
└── js/
    ├── icons.js            # Library ikon vektor SVG (Lucide-style)
    ├── data.js             # Dataset realistis cafe UMKM Indonesia (IDR)
    ├── state.js            # State store reaktif & penyimpanan LocalStorage
    ├── app.js              # SPA router & orchestrator
    ├── components/
    │   ├── header.js       # Reusable top navigation header
    │   └── sidebar.js      # Reusable collapsible sidebar
    └── pages/
        ├── landing.js      # Public Startup Landing Page
        ├── login.js        # Halaman Login & Demo Auth
        ├── dashboard.js    # Admin Dashboard & Metrik Penjualan
        ├── pos.js          # Terminal Kasir POS & Simulasi Pembayaran
        ├── transactions.js # Manajemen & Ekspor Transaksi
        ├── products.js     # Manajemen Menu & CRUD Produk
        ├── inventory.js    # Kontrol Stok & Log Mutasi
        ├── reports.js      # Laporan Finansial & Analitik
        └── settings.js     # Konfigurasi Cafe & Pajak
```

---

## 💻 Cara Menjalankan Aplikasi

Aplikasi dibuat tanpa dependensi eksternal yang rumit sehingga dapat dijalankan dengan dua cara mudah:

### Cara 1: Menjalankan Server Lokal Node.js (Rekomendasi)
Buka terminal di folder proyek (`c:\Users\DESAIN\Pictures\UMKM`) dan jalankan:
```bash
node server.js
```
Akses di browser pada: **http://localhost:3000**

### Cara 2: Membuka Langsung di Browser
Buka file `index.html` langsung dengan peramban favorit Anda (Google Chrome, Microsoft Edge, Mozilla Firefox, atau Safari). Semua fitur interaktif, POS kasir, navigasi SPA, dan simulasi pembayaran berfungsi 100% tanpa internet.

---

## ⚠️ Batasan Prototype (Known Limitations)

- **Simulasi Pembayaran**: Seluruh transaksi pembayaran (QRIS, Tunai, E-Wallet) disimulasikan di sisi frontend untuk kebutuhan prototipe dan demonstrasi alur kerja kasir UMKM tanpa memotong saldo bank riil.
- **Penyimpanan Data**: Menggunakan `LocalStorage` peramban. Jika cache browser dibersihkan, data akan kembali ke dataset awal default KedaiPay.
