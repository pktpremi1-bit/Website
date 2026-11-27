// KedaiPay Public Startup Landing Page
const LandingPage = {
  render(state) {
    return `
      <div style="background-color: #F7F8F4; min-height: 100vh;">
        <!-- Public Navigation Bar -->
        <header style="background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(10px); position: sticky; top: 0; z-index: 50; border-bottom: 1px solid #E5E7EB;">
          <div style="max-width: 1280px; margin: 0 auto; padding: 1rem 2rem; display: flex; align-items: center; justify-content: space-between;">
            <a href="#/landing" style="display: flex; align-items: center; gap: 0.75rem; text-decoration: none;">
              <div style="width: 42px; height: 42px; border-radius: 12px; background: linear-gradient(135deg, #0F766E 0%, #134E4A 100%); display: flex; align-items: center; justify-content: center; color: #FFFFFF; box-shadow: 0 4px 12px rgba(15, 118, 110, 0.25);">
                ${window.Icons.coffee('w-6 h-6 text-white')}
              </div>
              <div>
                <span style="font-size: 1.4rem; font-weight: 800; color: #134E4A; letter-spacing: -0.03em;">Kedai<span style="color: #0F766E;">Pay</span></span>
                <span style="font-size: 0.7rem; font-weight: 600; color: #16A34A; background: #DCFCE7; padding: 2px 6px; border-radius: 4px; margin-left: 6px;">SaaS UMKM</span>
              </div>
            </a>

            <!-- Desktop Nav Links -->
            <nav style="display: flex; align-items: center; gap: 2rem;">
              <a href="#/landing" style="text-decoration: none; font-weight: 600; color: #0F766E; font-size: 0.9375rem;">Home</a>
              <a href="#features-section" style="text-decoration: none; font-weight: 500; color: #4B5563; font-size: 0.9375rem;">Features</a>
              <a href="#solutions-section" style="text-decoration: none; font-weight: 500; color: #4B5563; font-size: 0.9375rem;">Solutions</a>
              <a href="#pricing-section" style="text-decoration: none; font-weight: 500; color: #4B5563; font-size: 0.9375rem;">Pricing</a>
              <a href="#faq-section" style="text-decoration: none; font-weight: 500; color: #4B5563; font-size: 0.9375rem;">About Us</a>
            </nav>

            <!-- Actions -->
            <div style="display: flex; align-items: center; gap: 1rem;">
              <a href="#/login" class="btn btn-secondary" style="font-size: 0.9rem;">
                Masuk (Login)
              </a>
              <a href="#/dashboard" class="btn btn-primary" style="font-size: 0.9rem; box-shadow: 0 4px 14px rgba(15, 118, 110, 0.3);">
                <span>Coba Demo Gratis</span>
                ${window.Icons.arrowRight('w-4 h-4')}
              </a>
            </div>
          </div>
        </header>

        <!-- Hero Section -->
        <section style="position: relative; overflow: hidden; padding: 5rem 2rem 4rem; max-width: 1280px; margin: 0 auto;">
          <div style="display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 3.5rem; align-items: center;">
            <div>
              <div style="display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.4rem 1rem; background: #ECFCCB; border: 1px solid #A3D977; border-radius: 9999px; font-size: 0.8125rem; font-weight: 700; color: #134E4A; margin-bottom: 1.5rem;">
                ${window.Icons.sparkles('w-4 h-4 text-emerald-800')}
                <span>Platform Kasir & QRIS #1 Khusus Kedai Kopi & Cafe UMKM</span>
              </div>

              <h1 style="font-size: 3.25rem; font-weight: 800; line-height: 1.15; color: #111827; margin-bottom: 1.5rem;">
                Your Cafe Business, <span style="color: #0F766E; text-decoration: underline decoration-wavy decoration-emerald-500/40;">Smarter</span> with KedaiPay.
              </h1>

              <p style="font-size: 1.125rem; color: #4B5563; line-height: 1.6; margin-bottom: 2.25rem; max-width: 580px;">
                Satu platform untuk mengelola pembayaran, transaksi, dan operasional bisnis UMKM dalam satu sistem yang mudah digunakan. Nikmati QRIS instan, kasir POS modern, dan laporan omset real-time.
              </p>

              <div style="display: flex; align-items: center; gap: 1rem; flex-wrap: wrap;">
                <a href="#/dashboard" class="btn btn-primary btn-lg" style="box-shadow: 0 8px 20px rgba(15, 118, 110, 0.35);">
                  <span>Mulai Sekarang – Gratis</span>
                  ${window.Icons.arrowRight('w-5 h-5')}
                </a>
                <a href="#/pos" class="btn btn-secondary btn-lg" style="border: 2px solid #D1D5DB;">
                  ${window.Icons.pos('w-5 h-5 text-teal-700')}
                  <span>Coba Live Kasir POS</span>
                </a>
              </div>

              <!-- Trust Badges -->
              <div style="margin-top: 2.5rem; display: flex; align-items: center; gap: 2rem; border-top: 1px solid #E5E7EB; padding-top: 1.5rem;">
                <div>
                  <div style="font-size: 1.5rem; font-weight: 800; color: #0F766E;">12.500+</div>
                  <div style="font-size: 0.75rem; color: #6B7280; font-weight: 500;">Outlet Cafe & UMKM Aktif</div>
                </div>
                <div style="height: 35px; width: 1px; background: #E5E7EB;"></div>
                <div>
                  <div style="font-size: 1.5rem; font-weight: 800; color: #134E4A;">Rp 45 Miliar+</div>
                  <div style="font-size: 0.75rem; color: #6B7280; font-weight: 500;">Volume Transaksi Bulanan</div>
                </div>
                <div style="height: 35px; width: 1px; background: #E5E7EB;"></div>
                <div>
                  <div style="font-size: 1.5rem; font-weight: 800; color: #16A34A;">99.98%</div>
                  <div style="font-size: 0.75rem; color: #6B7280; font-weight: 500;">QRIS Realtime Settlement</div>
                </div>
              </div>
            </div>

            <!-- Hero Mockup Showcase -->
            <div style="position: relative;">
              <!-- Decorative Ambient Glow -->
              <div style="position: absolute; width: 350px; height: 350px; border-radius: 50%; background: radial-gradient(circle, rgba(163, 217, 119, 0.3) 0%, rgba(15, 118, 110, 0.15) 70%, transparent 100%); filter: blur(40px); top: 10%; right: 10%; z-index: 1;"></div>

              <div class="card" style="position: relative; z-index: 2; border-radius: 20px; overflow: hidden; box-shadow: 0 25px 50px -12px rgba(15, 118, 110, 0.25); border: 2px solid rgba(15, 118, 110, 0.2);">
                <!-- Mockup Header -->
                <div style="background: #134E4A; padding: 1rem 1.25rem; display: flex; align-items: center; justify-content: space-between; color: white;">
                  <div style="display: flex; align-items: center; gap: 0.5rem;">
                    <div style="width: 10px; height: 10px; border-radius: 50%; background: #EF4444;"></div>
                    <div style="width: 10px; height: 10px; border-radius: 50%; background: #F59E0B;"></div>
                    <div style="width: 10px; height: 10px; border-radius: 50%; background: #10B981;"></div>
                    <span style="font-size: 0.75rem; font-weight: 600; margin-left: 0.5rem; opacity: 0.85;">KedaiPay Merchant Dashboard • Kedaiku Kopi</span>
                  </div>
                  <span class="badge badge-success" style="font-size: 0.65rem;">Live Sync</span>
                </div>

                <!-- Mockup Content Body -->
                <div style="padding: 1.5rem; background: #FFFFFF;">
                  <!-- Top Metrics Bar -->
                  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.25rem;">
                    <div style="background: #F8FAF9; padding: 1rem; border-radius: 12px; border: 1px solid #E5E7EB;">
                      <div style="font-size: 0.75rem; color: #6B7280; font-weight: 600;">Omset Hari Ini</div>
                      <div style="font-size: 1.35rem; font-weight: 800; color: #0F766E;">Rp 18.450.000</div>
                      <div style="font-size: 0.7rem; color: #16A34A; font-weight: 600; margin-top: 2px;">↑ +14.2% vs kemarin</div>
                    </div>
                    <div style="background: #F8FAF9; padding: 1rem; border-radius: 12px; border: 1px solid #E5E7EB;">
                      <div style="font-size: 0.75rem; color: #6B7280; font-weight: 600;">Transaksi QRIS</div>
                      <div style="font-size: 1.35rem; font-weight: 800; color: #134E4A;">342 Pesanan</div>
                      <div style="font-size: 0.7rem; color: #0F766E; font-weight: 600; margin-top: 2px;">⚡ Settlement Instan</div>
                    </div>
                  </div>

                  <!-- Mini POS Simulator Preview -->
                  <div style="border: 1px solid #E5E7EB; border-radius: 12px; padding: 0.875rem; background: #FAFAFA;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                      <span style="font-size: 0.8rem; font-weight: 700; color: #1F2937;">Transaksi Terkini (POS Kasir)</span>
                      <span class="badge badge-primary" style="font-size: 0.65rem;">Meja 04</span>
                    </div>
                    <div style="font-size: 0.75rem; color: #4B5563; display: flex; justify-content: space-between; margin-bottom: 4px;">
                      <span>2x Kopi Susu Gula Aren</span>
                      <span style="font-weight: 600;">Rp 36.000</span>
                    </div>
                    <div style="font-size: 0.75rem; color: #4B5563; display: flex; justify-content: space-between;">
                      <span>1x Butter Croissant Artisan</span>
                      <span style="font-weight: 600;">Rp 22.000</span>
                    </div>
                    <div style="margin-top: 0.75rem; padding-top: 0.5rem; border-top: 1px dashed #D1D5DB; display: flex; justify-content: space-between; align-items: center;">
                      <span style="font-size: 0.8rem; font-weight: 800; color: #111827;">Total Pembayaran</span>
                      <span style="font-size: 1rem; font-weight: 800; color: #0F766E;">Rp 63.800</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Floating Micro-Card 1 -->
              <div style="position: absolute; bottom: -15px; left: -25px; background: #FFFFFF; border-radius: 14px; padding: 0.85rem 1.15rem; box-shadow: 0 15px 30px rgba(0,0,0,0.12); border: 1px solid #E5E7EB; display: flex; align-items: center; gap: 0.75rem; z-index: 3;">
                <div style="width: 38px; height: 38px; border-radius: 10px; background: #DCFCE7; display: flex; align-items: center; justify-content: center; color: #16A34A;">
                  ${window.Icons.qrCode('w-5 h-5')}
                </div>
                <div>
                  <div style="font-size: 0.7rem; color: #6B7280; font-weight: 600;">QRIS Merchant</div>
                  <div style="font-size: 0.85rem; font-weight: 800; color: #111827;">Dana Masuk Otomatis</div>
                </div>
              </div>

              <!-- Floating Micro-Card 2 -->
              <div style="position: absolute; top: -15px; right: -20px; background: #FFFFFF; border-radius: 14px; padding: 0.85rem 1.15rem; box-shadow: 0 15px 30px rgba(0,0,0,0.12); border: 1px solid #E5E7EB; display: flex; align-items: center; gap: 0.75rem; z-index: 3;">
                <div style="width: 38px; height: 38px; border-radius: 10px; background: #ECFCCB; display: flex; align-items: center; justify-content: center; color: #134E4A;">
                  ${window.Icons.trendingUp('w-5 h-5')}
                </div>
                <div>
                  <div style="font-size: 0.7rem; color: #6B7280; font-weight: 600;">Laba Bersih Cafe</div>
                  <div style="font-size: 0.85rem; font-weight: 800; color: #0F766E;">+28% Bulan Ini</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Features Section -->
        <section id="features-section" style="padding: 5rem 2rem; background: #FFFFFF; border-top: 1px solid #E5E7EB; border-bottom: 1px solid #E5E7EB;">
          <div style="max-width: 1280px; margin: 0 auto;">
            <div style="text-align: center; max-width: 720px; margin: 0 auto 3.5rem;">
              <span class="badge badge-primary" style="font-size: 0.8125rem; margin-bottom: 0.75rem;">Fitur Lengkap UMKM</span>
              <h2 style="font-size: 2.25rem; font-weight: 800; color: #111827; margin-bottom: 1rem;">
                Solusi All-in-One untuk Kelola Cafe & F&B Lebih Efisien
              </h2>
              <p style="font-size: 1rem; color: #6B7280;">
                Dirancang dari masukan ratusan barista dan pemilik kedai kopi di Indonesia, menghadirkan fitur praktis tanpa ribet.
              </p>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); gap: 2rem;">
              <!-- Feature 1: Smart POS -->
              <div class="card" style="padding: 2rem; border-radius: 16px;">
                <div style="width: 52px; height: 52px; border-radius: 12px; background: rgba(15, 118, 110, 0.1); display: flex; align-items: center; justify-content: center; color: #0F766E; margin-bottom: 1.25rem;">
                  ${window.Icons.pos('w-6 h-6')}
                </div>
                <h3 style="font-size: 1.25rem; font-weight: 700; color: #111827; margin-bottom: 0.5rem;">Smart POS System</h3>
                <p style="color: #6B7280; font-size: 0.9375rem; line-height: 1.5; margin-bottom: 1rem;">
                  Antarmuka kasir cepat untuk input pesanan dine-in, take away, manajemen meja, split bill, dan cetak struk via bluetooth/thermal printer.
                </p>
                <div style="font-size: 0.8125rem; font-weight: 600; color: #0F766E; display: flex; align-items: center; gap: 0.4rem;">
                  <span>Coba langsung di menu POS</span> →
                </div>
              </div>

              <!-- Feature 2: QRIS & Digital Payments -->
              <div class="card" style="padding: 2rem; border-radius: 16px;">
                <div style="width: 52px; height: 52px; border-radius: 12px; background: rgba(22, 163, 74, 0.1); display: flex; align-items: center; justify-content: center; color: #16A34A; margin-bottom: 1.25rem;">
                  ${window.Icons.qrCode('w-6 h-6')}
                </div>
                <h3 style="font-size: 1.25rem; font-weight: 700; color: #111827; margin-bottom: 0.5rem;">QRIS & Digital Payments</h3>
                <p style="color: #6B7280; font-size: 0.9375rem; line-height: 1.5; margin-bottom: 1rem;">
                  Terima pembayaran dari seluruh e-wallet (GoPay, OVO, ShopeePay, DANA) dan mobile banking melalui satu kode QRIS dinamis otomatis.
                </p>
                <div style="font-size: 0.8125rem; font-weight: 600; color: #16A34A; display: flex; align-items: center; gap: 0.4rem;">
                  <span>0% MDR untuk transaksi UMKM mikro</span>
                </div>
              </div>

              <!-- Feature 3: Real-Time Sales Monitoring -->
              <div class="card" style="padding: 2rem; border-radius: 16px;">
                <div style="width: 52px; height: 52px; border-radius: 12px; background: rgba(163, 217, 119, 0.25); display: flex; align-items: center; justify-content: center; color: #134E4A; margin-bottom: 1.25rem;">
                  ${window.Icons.trendingUp('w-6 h-6')}
                </div>
                <h3 style="font-size: 1.25rem; font-weight: 700; color: #111827; margin-bottom: 0.5rem;">Real-Time Sales Monitoring</h3>
                <p style="color: #6B7280; font-size: 0.9375rem; line-height: 1.5; margin-bottom: 1rem;">
                  Pantau omset harian, jam ramai (peak hours), dan produk terlaris secara langsung dari smartphone Anda tanpa harus berada di kasir.
                </p>
                <div style="font-size: 0.8125rem; font-weight: 600; color: #134E4A; display: flex; align-items: center; gap: 0.4rem;">
                  <span>Notifikasi transaksi via WhatsApp</span>
                </div>
              </div>

              <!-- Feature 4: Inventory Management -->
              <div class="card" style="padding: 2rem; border-radius: 16px;">
                <div style="width: 52px; height: 52px; border-radius: 12px; background: rgba(245, 158, 11, 0.1); display: flex; align-items: center; justify-content: center; color: #D97706; margin-bottom: 1.25rem;">
                  ${window.Icons.inventory('w-6 h-6')}
                </div>
                <h3 style="font-size: 1.25rem; font-weight: 700; color: #111827; margin-bottom: 0.5rem;">Inventory Management</h3>
                <p style="color: #6B7280; font-size: 0.9375rem; line-height: 1.5; margin-bottom: 1rem;">
                  Lacak stok biji kopi, susu, sirup, dan kemasan cup otomatis berkurang tiap pesanan terjual dengan alert otomatis jika stok menipis.
                </p>
                <div style="font-size: 0.8125rem; font-weight: 600; color: #D97706; display: flex; align-items: center; gap: 0.4rem;">
                  <span>Pencegahan bahan terbuang (waste)</span>
                </div>
              </div>

              <!-- Feature 5: Financial Reports -->
              <div class="card" style="padding: 2rem; border-radius: 16px;">
                <div style="width: 52px; height: 52px; border-radius: 12px; background: rgba(14, 165, 233, 0.1); display: flex; align-items: center; justify-content: center; color: #0284C7; margin-bottom: 1.25rem;">
                  ${window.Icons.reports('w-6 h-6')}
                </div>
                <h3 style="font-size: 1.25rem; font-weight: 700; color: #111827; margin-bottom: 0.5rem;">Financial Reports</h3>
                <p style="color: #6B7280; font-size: 0.9375rem; line-height: 1.5; margin-bottom: 1rem;">
                  Laporan laba kotor, HPP produk, pajak daerah PB1 10%, dan rekapitulasi kas masuk/keluar yang siap diekspor ke format Excel atau PDF.
                </p>
                <div style="font-size: 0.8125rem; font-weight: 600; color: #0284C7; display: flex; align-items: center; gap: 0.4rem;">
                  <span>Laporan pembukuan siap audit</span>
                </div>
              </div>

              <!-- Feature 6: Multi-Outlet Management -->
              <div class="card" style="padding: 2rem; border-radius: 16px;">
                <div style="width: 52px; height: 52px; border-radius: 12px; background: rgba(99, 102, 241, 0.1); display: flex; align-items: center; justify-content: center; color: #4F46E5; margin-bottom: 1.25rem;">
                  ${window.Icons.store('w-6 h-6')}
                </div>
                <h3 style="font-size: 1.25rem; font-weight: 700; color: #111827; margin-bottom: 0.5rem;">Multi-Outlet Management</h3>
                <p style="color: #6B7280; font-size: 0.9375rem; line-height: 1.5; margin-bottom: 1rem;">
                  Buka cabang baru? Kelola semua outlet dari satu dashboard pusat dengan pembagian hak akses kasir, barista, dan manajer cabang.
                </p>
                <div style="font-size: 0.8125rem; font-weight: 600; color: #4F46E5; display: flex; align-items: center; gap: 0.4rem;">
                  <span>Sinkronisasi menu antar cabang</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- How It Works (3 Steps) -->
        <section style="padding: 5rem 2rem; max-width: 1280px; margin: 0 auto;">
          <div style="text-align: center; max-width: 650px; margin: 0 auto 3.5rem;">
            <span class="badge badge-primary" style="font-size: 0.8125rem; margin-bottom: 0.75rem;">Cara Kerja</span>
            <h2 style="font-size: 2.25rem; font-weight: 800; color: #111827; margin-bottom: 1rem;">
              Mulai dalam 3 Langkah Mudah
            </h2>
            <p style="font-size: 1rem; color: #6B7280;">
              Tidak perlu perangkat mahal. Gunakan smartphone, tablet, atau laptop yang sudah Anda miliki.
            </p>
          </div>

          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 2.5rem; position: relative;">
            <div class="card" style="padding: 2.25rem 1.75rem; text-align: center; border-radius: 20px;">
              <div style="width: 56px; height: 56px; border-radius: 50%; background: #0F766E; color: white; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; font-weight: 800; margin: 0 auto 1.5rem; box-shadow: 0 4px 14px rgba(15, 118, 110, 0.3);">
                1
              </div>
              <h3 style="font-size: 1.25rem; font-weight: 700; color: #111827; margin-bottom: 0.75rem;">Daftarkan Bisnis Cafe</h3>
              <p style="color: #6B7280; font-size: 0.9375rem; line-height: 1.6;">
                Buat akun dalam 2 menit. Isi nama cafe, alamat, dan nomor rekening penampung hasil transaksi QRIS Anda.
              </p>
            </div>

            <div class="card" style="padding: 2.25rem 1.75rem; text-align: center; border-radius: 20px; border-color: #A3D977; box-shadow: 0 8px 24px rgba(163, 217, 119, 0.2);">
              <div style="width: 56px; height: 56px; border-radius: 50%; background: #A3D977; color: #134E4A; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; font-weight: 800; margin: 0 auto 1.5rem; box-shadow: 0 4px 14px rgba(163, 217, 119, 0.4);">
                2
              </div>
              <h3 style="font-size: 1.25rem; font-weight: 700; color: #111827; margin-bottom: 0.75rem;">Input Menu & Kasir</h3>
              <p style="color: #6B7280; font-size: 0.9375rem; line-height: 1.6;">
                Masukkan daftar kopi, makanan, cemilan, dan harga jual. Mulai terima pesanan dan proses bayar langsung di kasir.
              </p>
            </div>

            <div class="card" style="padding: 2.25rem 1.75rem; text-align: center; border-radius: 20px;">
              <div style="width: 56px; height: 56px; border-radius: 50%; background: #134E4A; color: white; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; font-weight: 800; margin: 0 auto 1.5rem; box-shadow: 0 4px 14px rgba(19, 78, 74, 0.3);">
                3
              </div>
              <h3 style="font-size: 1.25rem; font-weight: 700; color: #111827; margin-bottom: 0.75rem;">Pantau & Kembangkan</h3>
              <p style="color: #6B7280; font-size: 0.9375rem; line-height: 1.6;">
                Lihat grafik omset harian, evaluasi menu favorit pelanggan, dan tarik dana penjualan kapan saja secara instan.
              </p>
            </div>
          </div>
        </section>

        <!-- Pricing Section -->
        <section id="pricing-section" style="padding: 5rem 2rem; background: #FFFFFF; border-top: 1px solid #E5E7EB;">
          <div style="max-width: 1280px; margin: 0 auto;">
            <div style="text-align: center; max-width: 650px; margin: 0 auto 3.5rem;">
              <span class="badge badge-primary" style="font-size: 0.8125rem; margin-bottom: 0.75rem;">Harga Terjangkau UMKM</span>
              <h2 style="font-size: 2.25rem; font-weight: 800; color: #111827; margin-bottom: 1rem;">
                Pilihan Paket Fleksibel Tanpa Biaya Tersembunyi
              </h2>
              <p style="font-size: 1rem; color: #6B7280;">
                Investasi cerdas untuk efisiensi bisnis cafe Anda. Tanpa kontrak tahunan yang mengikat.
              </p>
            </div>

            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; align-items: stretch;">
              <!-- Plan 1: Starter -->
              <div class="card" style="padding: 2.5rem 2rem; border-radius: 20px; display: flex; flex-direction: column;">
                <div style="font-size: 1.25rem; font-weight: 700; color: #111827;">Paket Starter</div>
                <div style="font-size: 0.875rem; color: #6B7280; margin-top: 0.25rem; margin-bottom: 1.5rem;">Cocok untuk kedai kopi mikro & gerobak kopi</div>
                <div style="display: flex; align-items: baseline; gap: 0.25rem; margin-bottom: 2rem;">
                  <span style="font-size: 2.5rem; font-weight: 800; color: #111827;">Rp 99.000</span>
                  <span style="color: #6B7280; font-size: 0.875rem;">/ bulan</span>
                </div>
                <ul style="list-style: none; padding: 0; margin-bottom: 2.5rem; flex: 1; display: flex; flex-direction: column; gap: 0.85rem; font-size: 0.9375rem; color: #374151;">
                  <li style="display: flex; align-items: center; gap: 0.5rem;">
                    <span style="color: #16A34A;">✔</span> 1 Terminal Kasir POS
                  </li>
                  <li style="display: flex; align-items: center; gap: 0.5rem;">
                    <span style="color: #16A34A;">✔</span> Hingga 100 Menu Produk
                  </li>
                  <li style="display: flex; align-items: center; gap: 0.5rem;">
                    <span style="color: #16A34A;">✔</span> Pembayaran QRIS & Tunai
                  </li>
                  <li style="display: flex; align-items: center; gap: 0.5rem;">
                    <span style="color: #16A34A;">✔</span> Laporan Penjualan Dasar
                  </li>
                  <li style="display: flex; align-items: center; gap: 0.5rem; color: #9CA3AF;">
                    <span>✖</span> Manajemen Bahan Baku & Stok
                  </li>
                </ul>
                <a href="#/login" class="btn btn-secondary" style="width: 100%; font-weight: 600; padding: 0.875rem;">Pilih Starter</a>
              </div>

              <!-- Plan 2: Business (Featured) -->
              <div class="card" style="padding: 2.5rem 2rem; border-radius: 20px; border: 2px solid #0F766E; position: relative; display: flex; flex-direction: column; box-shadow: 0 12px 30px rgba(15, 118, 110, 0.15);">
                <div style="position: absolute; top: -14px; left: 50%; transform: translateX(-50%); background: #0F766E; color: white; padding: 4px 14px; border-radius: 9999px; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;">
                  Paling Populer
                </div>
                <div style="font-size: 1.25rem; font-weight: 700; color: #0F766E;">Paket Business</div>
                <div style="font-size: 0.875rem; color: #6B7280; margin-top: 0.25rem; margin-bottom: 1.5rem;">Pilihan terbaik untuk cafe & resto beroperasi aktif</div>
                <div style="display: flex; align-items: baseline; gap: 0.25rem; margin-bottom: 2rem;">
                  <span style="font-size: 2.5rem; font-weight: 800; color: #111827;">Rp 249.000</span>
                  <span style="color: #6B7280; font-size: 0.875rem;">/ bulan</span>
                </div>
                <ul style="list-style: none; padding: 0; margin-bottom: 2.5rem; flex: 1; display: flex; flex-direction: column; gap: 0.85rem; font-size: 0.9375rem; color: #374151;">
                  <li style="display: flex; align-items: center; gap: 0.5rem;">
                    <span style="color: #16A34A;">✔</span> <strong>Hingga 3 Terminal Kasir</strong>
                  </li>
                  <li style="display: flex; align-items: center; gap: 0.5rem;">
                    <span style="color: #16A34A;">✔</span> Unlimited Menu & Kategori
                  </li>
                  <li style="display: flex; align-items: center; gap: 0.5rem;">
                    <span style="color: #16A34A;">✔</span> QRIS Dinamis + E-Wallet + Transfer
                  </li>
                  <li style="display: flex; align-items: center; gap: 0.5rem;">
                    <span style="color: #16A34A;">✔</span> <strong>Manajemen Stok & Bahan Resep</strong>
                  </li>
                  <li style="display: flex; align-items: center; gap: 0.5rem;">
                    <span style="color: #16A34A;">✔</span> Laporan Laba Rugi & Pajak PB1
                  </li>
                </ul>
                <a href="#/dashboard" class="btn btn-primary" style="width: 100%; font-weight: 700; padding: 0.875rem; box-shadow: 0 4px 14px rgba(15, 118, 110, 0.3);">Pilih Business (Rekomendasi)</a>
              </div>

              <!-- Plan 3: Professional -->
              <div class="card" style="padding: 2.5rem 2rem; border-radius: 20px; display: flex; flex-direction: column;">
                <div style="font-size: 1.25rem; font-weight: 700; color: #111827;">Paket Professional</div>
                <div style="font-size: 0.875rem; color: #6B7280; margin-top: 0.25rem; margin-bottom: 1.5rem;">Untuk brand cafe berkembang & multi-outlet</div>
                <div style="display: flex; align-items: baseline; gap: 0.25rem; margin-bottom: 2rem;">
                  <span style="font-size: 2.5rem; font-weight: 800; color: #111827;">Rp 499.000</span>
                  <span style="color: #6B7280; font-size: 0.875rem;">/ bulan</span>
                </div>
                <ul style="list-style: none; padding: 0; margin-bottom: 2.5rem; flex: 1; display: flex; flex-direction: column; gap: 0.85rem; font-size: 0.9375rem; color: #374151;">
                  <li style="display: flex; align-items: center; gap: 0.5rem;">
                    <span style="color: #16A34A;">✔</span> <strong>Multi-Outlet hingga 5 Cabang</strong>
                  </li>
                  <li style="display: flex; align-items: center; gap: 0.5rem;">
                    <span style="color: #16A34A;">✔</span> Unlimited Terminal Kasir
                  </li>
                  <li style="display: flex; align-items: center; gap: 0.5rem;">
                    <span style="color: #16A34A;">✔</span> Custom Struk Branding Cafe Anda
                  </li>
                  <li style="display: flex; align-items: center; gap: 0.5rem;">
                    <span style="color: #16A34A;">✔</span> Konsolidasi Finansial Antar Cabang
                  </li>
                  <li style="display: flex; align-items: center; gap: 0.5rem;">
                    <span style="color: #16A34A;">✔</span> Dedicated Account Manager 24/7
                  </li>
                </ul>
                <a href="#/login" class="btn btn-secondary" style="width: 100%; font-weight: 600; padding: 0.875rem;">Hubungi Tim Sales</a>
              </div>
            </div>
          </div>
        </section>

        <!-- Testimonials Section -->
        <section style="padding: 5rem 2rem; max-width: 1280px; margin: 0 auto;">
          <div style="text-align: center; max-width: 650px; margin: 0 auto 3.5rem;">
            <span class="badge badge-primary" style="font-size: 0.8125rem; margin-bottom: 0.75rem;">Cerita Sukses</span>
            <h2 style="font-size: 2.25rem; font-weight: 800; color: #111827; margin-bottom: 1rem;">
              Dipercaya oleh Ribuan Pemilik Cafe di Indonesia
            </h2>
          </div>

          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem;">
            <div class="card" style="padding: 2rem; border-radius: 16px;">
              <div style="color: #F59E0B; font-size: 1.1rem; margin-bottom: 1rem;">★★★★★</div>
              <p style="color: #4B5563; font-size: 0.9375rem; line-height: 1.6; margin-bottom: 1.5rem;">
                "Sejak pakai KedaiPay, kasir kami tidak pernah selisih hitung uang lagi. Pembayaran QRIS langsung terkonfirmasi otomatis di layar kasir!"
              </p>
              <div style="display: flex; align-items: center; gap: 0.75rem;">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" style="width: 44px; height: 44px; border-radius: 50%; object-fit: cover;" alt="Reza" />
                <div>
                  <div style="font-weight: 700; color: #111827; font-size: 0.9375rem;">Reza Firmansyah</div>
                  <div style="font-size: 0.75rem; color: #6B7280;">Owner Kopi Titik Temu, Tebet</div>
                </div>
              </div>
            </div>

            <div class="card" style="padding: 2rem; border-radius: 16px;">
              <div style="color: #F59E0B; font-size: 1.1rem; margin-bottom: 1rem;">★★★★★</div>
              <p style="color: #4B5563; font-size: 0.9375rem; line-height: 1.6; margin-bottom: 1.5rem;">
                "Manajemen stok bahan baku sangat akurat. Kalau biji kopi Gayo atau susu fresh hampir habis, sistem langsung kasih peringatan di HP."
              </p>
              <div style="display: flex; align-items: center; gap: 0.75rem;">
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80" style="width: 44px; height: 44px; border-radius: 50%; object-fit: cover;" alt="Nadia" />
                <div>
                  <div style="font-weight: 700; color: #111827; font-size: 0.9375rem;">Nadia Pramita</div>
                  <div style="font-size: 0.75rem; color: #6B7280;">Co-founder Sore Senja Roastery, Bandung</div>
                </div>
              </div>
            </div>

            <div class="card" style="padding: 2rem; border-radius: 16px;">
              <div style="color: #F59E0B; font-size: 1.1rem; margin-bottom: 1rem;">★★★★★</div>
              <p style="color: #4B5563; font-size: 0.9375rem; line-height: 1.6; margin-bottom: 1.5rem;">
                "Laporan pajaknya otomatis menghitung PB1 10%. Akhir bulan kami tinggal download laporannya, tidak perlu pusing hitung manual lagi."
              </p>
              <div style="display: flex; align-items: center; gap: 0.75rem;">
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80" style="width: 44px; height: 44px; border-radius: 50%; object-fit: cover;" alt="Hendro" />
                <div>
                  <div style="font-weight: 700; color: #111827; font-size: 0.9375rem;">Hendro Kusumo</div>
                  <div style="font-size: 0.75rem; color: #6B7280;">Owner Kedai Makan Mbok Ndut, Surabaya</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- FAQ Section -->
        <section id="faq-section" style="padding: 5rem 2rem; background: #FFFFFF; border-top: 1px solid #E5E7EB;">
          <div style="max-width: 800px; margin: 0 auto;">
            <div style="text-align: center; margin-bottom: 3rem;">
              <span class="badge badge-primary" style="font-size: 0.8125rem; margin-bottom: 0.75rem;">Pertanyaan Populer</span>
              <h2 style="font-size: 2rem; font-weight: 800; color: #111827;">Pertanyaan yang Sering Diajukan (FAQ)</h2>
            </div>

            <div style="display: flex; flex-direction: column; gap: 1rem;">
              <details style="background: #F9FAFB; padding: 1.25rem; border-radius: 12px; border: 1px solid #E5E7EB; cursor: pointer;">
                <summary style="font-weight: 700; color: #111827; font-size: 1rem;">Apakah saya membutuhkan mesin EDC khusus untuk menggunakan KedaiPay?</summary>
                <p style="color: #4B5563; font-size: 0.9375rem; margin-top: 0.75rem; line-height: 1.6;">
                  Tidak sama sekali! KedaiPay bekerja berbasis web responsive di laptop, tablet Android/iPad, maupun smartphone. Anda cukup menampilkan kode QRIS dinamis di layar atau mencetaknya.
                </p>
              </details>

              <details style="background: #F9FAFB; padding: 1.25rem; border-radius: 12px; border: 1px solid #E5E7EB; cursor: pointer;">
                <summary style="font-weight: 700; color: #111827; font-size: 1rem;">Berapa lama proses pencairan dana (settlement) QRIS ke rekening saya?</summary>
                <p style="color: #4B5563; font-size: 0.9375rem; margin-top: 0.75rem; line-height: 1.6;">
                  Settlement diproses secara otomatis setiap hari (H+0 untuk paket Bisnis dan H+1 untuk paket reguler), langsung masuk ke rekening bank lokal mana saja di Indonesia.
                </p>
              </details>

              <details style="background: #F9FAFB; padding: 1.25rem; border-radius: 12px; border: 1px solid #E5E7EB; cursor: pointer;">
                <summary style="font-weight: 700; color: #111827; font-size: 1rem;">Bisakah KedaiPay mencetak struk kasir fisik?</summary>
                <p style="color: #4B5563; font-size: 0.9375rem; margin-top: 0.75rem; line-height: 1.6;">
                  Bisa. KedaiPay mendukung seluruh printer thermal bluetooth dan USB 58mm & 80mm standar, serta mendukung pengiriman struk digital ramah lingkungan via WhatsApp / email.
                </p>
              </details>

              <details style="background: #F9FAFB; padding: 1.25rem; border-radius: 12px; border: 1px solid #E5E7EB; cursor: pointer;">
                <summary style="font-weight: 700; color: #111827; font-size: 1rem;">Apakah ada biaya pendaftaran atau masa percobaan gratis?</summary>
                <p style="color: #4B5563; font-size: 0.9375rem; margin-top: 0.75rem; line-height: 1.6;">
                  Pendaftaran 100% gratis dengan akses demo penuh. Anda bisa langsung mencoba fitur kasir POS dan dashboard analitik tanpa perlu memasukkan kartu kredit.
                </p>
              </details>
            </div>
          </div>
        </section>

        <!-- CTA Banner -->
        <section style="background: linear-gradient(135deg, #0F766E 0%, #134E4A 100%); color: white; padding: 5rem 2rem; text-align: center;">
          <div style="max-width: 800px; margin: 0 auto;">
            <h2 style="font-size: 2.5rem; font-weight: 800; margin-bottom: 1rem; color: white;">Siap Membuat Operasional Cafe Anda Lebih Modern?</h2>
            <p style="font-size: 1.125rem; opacity: 0.9; margin-bottom: 2.25rem; line-height: 1.6;">
              Bergabunglah dengan 12.000+ pebisnis F&B dan UMKM yang telah mengotomatisasi kasir dan pembayaran bersama KedaiPay.
            </p>
            <div style="display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
              <a href="#/dashboard" class="btn btn-accent btn-lg" style="font-weight: 700;">
                <span>Masuk ke Demo Platform</span>
                ${window.Icons.arrowRight('w-5 h-5')}
              </a>
              <a href="#/pos" class="btn btn-secondary btn-lg" style="color: #134E4A; font-weight: 600;">
                Buka Terminal Kasir
              </a>
            </div>
          </div>
        </section>

        <!-- Footer -->
        <footer style="background: #111827; color: #9CA3AF; padding: 4rem 2rem 2rem; border-top: 1px solid #374151;">
          <div style="max-width: 1280px; margin: 0 auto; display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 3rem; margin-bottom: 3rem;">
            <div>
              <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
                <div style="width: 38px; height: 38px; border-radius: 10px; background: #0F766E; display: flex; align-items: center; justify-content: center; color: #FFFFFF;">
                  ${window.Icons.coffee('w-5 h-5 text-white')}
                </div>
                <span style="font-size: 1.3rem; font-weight: 800; color: #FFFFFF;">Kedai<span style="color: #A3D977;">Pay</span></span>
              </div>
              <p style="font-size: 0.875rem; line-height: 1.6; max-width: 320px; color: #9CA3AF; margin-bottom: 1.5rem;">
                Platform teknologi pembayaran digital, kasir POS, dan manajemen bisnis terintegrasi khusus untuk UMKM F&B Indonesia.
              </p>
              <div style="font-size: 0.8125rem; color: #6B7280;">
                PT Kedai Solusi Nusantara • Menara Astra Lt. 24, Jakarta Pusat
              </div>
            </div>

            <div>
              <h4 style="color: white; font-size: 0.9375rem; font-weight: 700; margin-bottom: 1.25rem;">Produk & Solusi</h4>
              <div style="display: flex; flex-direction: column; gap: 0.65rem; font-size: 0.875rem;">
                <a href="#/pos" style="color: #9CA3AF; text-decoration: none;">Point of Sale (POS)</a>
                <a href="#/dashboard" style="color: #9CA3AF; text-decoration: none;">QRIS Dinamis</a>
                <a href="#/inventory" style="color: #9CA3AF; text-decoration: none;">Manajemen Stok</a>
                <a href="#/reports" style="color: #9CA3AF; text-decoration: none;">Laporan Keuangan</a>
                <a href="#/settings" style="color: #9CA3AF; text-decoration: none;">Multi Cabang</a>
              </div>
            </div>

            <div>
              <h4 style="color: white; font-size: 0.9375rem; font-weight: 700; margin-bottom: 1.25rem;">UMKM Hub</h4>
              <div style="display: flex; flex-direction: column; gap: 0.65rem; font-size: 0.875rem;">
                <a href="#/landing" style="color: #9CA3AF; text-decoration: none;">Panduan Barista</a>
                <a href="#/landing" style="color: #9CA3AF; text-decoration: none;">Kalkulator HPP Kopi</a>
                <a href="#/landing" style="color: #9CA3AF; text-decoration: none;">Komunitas Kedai Kopi</a>
                <a href="#/landing" style="color: #9CA3AF; text-decoration: none;">Bantuan & CS</a>
              </div>
            </div>

            <div>
              <h4 style="color: white; font-size: 0.9375rem; font-weight: 700; margin-bottom: 1.25rem;">Keamanan & Regulasi</h4>
              <div style="display: flex; flex-direction: column; gap: 0.65rem; font-size: 0.875rem;">
                <span style="color: #A3D977; font-weight: 600;">🔒 Terdaftar di Bank Indonesia (QRIS)</span>
                <span style="color: #9CA3AF;">ISO 27001 Certified</span>
                <span style="color: #9CA3AF;">Enkripsi SSL 256-Bit</span>
                <span style="color: #9CA3AF;">Kebijakan Privasi</span>
              </div>
            </div>
          </div>

          <div style="max-width: 1280px; margin: 0 auto; padding-top: 2rem; border-top: 1px solid #1F2937; display: flex; justify-content: space-between; align-items: center; font-size: 0.8125rem;">
            <div>© 2026 KedaiPay Inc. Seluruh hak cipta dilindungi undang-undang.</div>
            <div style="display: flex; gap: 1.5rem;">
              <a href="#/landing" style="color: #6B7280; text-decoration: none;">Syarat & Ketentuan</a>
              <a href="#/landing" style="color: #6B7280; text-decoration: none;">Kebijakan Privasi</a>
              <a href="#/landing" style="color: #6B7280; text-decoration: none;">Status Sistem: Normal (99.9%)</a>
            </div>
          </div>
        </footer>
      </div>
    `;
  }
};

window.LandingPage = LandingPage;
