// KedaiPay Public Startup Landing Page (Responsive & Interactive)
const LandingPage = {
  mobileMenuOpen: false,

  closeMobileMenu() {
    this.mobileMenuOpen = false;
    const menu = document.getElementById('landing-mobile-drawer');
    if (menu) menu.style.display = 'none';
    const toggle = document.querySelector('.landing-mobile-toggle');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  },

  scrollToSection(id) {
    this.closeMobileMenu();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  },

  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
    const menu = document.getElementById('landing-mobile-drawer');
    if (menu) {
      menu.style.display = this.mobileMenuOpen ? 'flex' : 'none';
    }
    const toggle = document.querySelector('.landing-mobile-toggle');
    if (toggle) toggle.setAttribute('aria-expanded', String(this.mobileMenuOpen));
  },

  render(state) {
    // The hero preview mirrors the same local dataset as the dashboard so the
    // public page never advertises numbers that contradict the demo app.
    const todayMetrics = window.store.getAggregatedMetrics('today');
    const yesterdayMetrics = window.store.getAggregatedMetrics('yesterday');
    const monthMetrics = window.store.getAggregatedMetrics('30d');
    const qris = todayMetrics.paymentDistribution.find(p => p.method === 'QRIS') || { count: 0, amount: 0 };
    const delta = yesterdayMetrics.grossRevenue > 0
      ? ((todayMetrics.grossRevenue - yesterdayMetrics.grossRevenue) / yesterdayMetrics.grossRevenue) * 100
      : 0;
    const deltaText = `${delta > 0 ? '+' : delta < 0 ? '-' : ''}${Math.abs(delta).toFixed(1)}%`;
    const deltaColor = delta >= 0 ? '#16A34A' : '#DC2626';
    const latestTrx = state.transactions[0];
    const latestItems = latestTrx && Array.isArray(latestTrx.items) ? latestTrx.items.slice(0, 2) : [];

    return `
      <div style="background-color: #F7F8F4; min-height: 100vh; overflow-x: hidden;">
        <!-- Public Navigation Bar -->
        <header style="background: rgba(255, 255, 255, 0.96); backdrop-filter: blur(10px); position: sticky; top: 0; z-index: 50; border-bottom: 1px solid #E5E7EB;">
          <div style="max-width: 1280px; margin: 0 auto; padding: 0.85rem 1.5rem; display: flex; align-items: center; justify-content: space-between; gap: 1rem;">
            <a href="#/landing" style="display: flex; align-items: center; gap: 0.7rem; text-decoration: none;">
              <div style="width: 40px; height: 40px; border-radius: 10px; background: linear-gradient(135deg, #0F766E 0%, #134E4A 100%); display: flex; align-items: center; justify-content: center; color: #FFFFFF; box-shadow: 0 4px 12px rgba(15, 118, 110, 0.25);">
                ${window.Icons.coffee('w-5 h-5')}
              </div>
              <div style="display: flex; align-items: center; gap: 0.45rem;">
                <span style="font-size: 1.35rem; font-weight: 800; color: #134E4A; letter-spacing: -0.03em;">Kedai<span style="color: #0F766E;">Pay</span></span>
                <span style="font-size: 0.68rem; font-weight: 700; color: #16A34A; background: #DCFCE7; padding: 2px 6px; border-radius: 4px;">SaaS UMKM</span>
              </div>
            </a>

            <!-- Desktop Nav Links -->
            <nav class="landing-nav-links" aria-label="Navigasi Landing">
              <a href="#/landing" style="text-decoration: none; font-weight: 600; color: #0F766E; font-size: 0.9375rem;">Home</a>
              <button type="button" onclick="window.LandingPage.scrollToSection('features-section')" style="background:none;border:none;cursor:pointer;font-weight: 500; color: #4B5563; font-size: 0.9375rem;font-family:inherit;">Features</button>
              <button type="button" onclick="window.LandingPage.scrollToSection('solutions-section')" style="background:none;border:none;cursor:pointer;font-weight: 500; color: #4B5563; font-size: 0.9375rem;font-family:inherit;">Solutions</button>
              <button type="button" onclick="window.LandingPage.scrollToSection('pricing-section')" style="background:none;border:none;cursor:pointer;font-weight: 500; color: #4B5563; font-size: 0.9375rem;font-family:inherit;">Pricing</button>
              <button type="button" onclick="window.LandingPage.scrollToSection('faq-section')" style="background:none;border:none;cursor:pointer;font-weight: 500; color: #4B5563; font-size: 0.9375rem;font-family:inherit;">About Us</button>
            </nav>

            <!-- Desktop Actions -->
            <div class="landing-nav-actions">
              <a href="#/login" class="btn btn-secondary">Masuk (Login)</a>
              <a href="#/dashboard" class="btn btn-primary">
                <span>Coba Demo Gratis</span>
                ${window.Icons.arrowRight('w-4 h-4')}
              </a>
            </div>

            <!-- Mobile Hamburger Button -->
            <button type="button" onclick="window.LandingPage.toggleMobileMenu()" class="btn btn-secondary btn-sm landing-mobile-toggle" aria-label="Buka Menu Navigasi" aria-expanded="${this.mobileMenuOpen}" aria-controls="landing-mobile-drawer" style="padding: 0; width: 44px; min-height: 44px;">
              ${window.Icons.menu('w-5 h-5')}
            </button>
          </div>

          <!-- Mobile Drawer Menu -->
          <div id="landing-mobile-drawer" style="display: none; flex-direction: column; gap: 0.5rem; padding: 1rem 1.5rem 1.25rem; background: #FFFFFF; border-top: 1px solid #E5E7EB;">
            <a href="#/landing" onclick="window.LandingPage.closeMobileMenu()" style="padding: 0.75rem 0; text-decoration: none; font-weight: 600; color: #0F766E;">Home</a>
            <button type="button" onclick="window.LandingPage.scrollToSection('features-section')" style="text-align:left;padding:0.5rem 0;background:none;border:none;font-weight:500;color:#374151;font-family:inherit;font-size:0.9375rem;cursor:pointer;">Features</button>
            <button type="button" onclick="window.LandingPage.scrollToSection('solutions-section')" style="text-align:left;padding:0.5rem 0;background:none;border:none;font-weight:500;color:#374151;font-family:inherit;font-size:0.9375rem;cursor:pointer;">Solutions</button>
            <button type="button" onclick="window.LandingPage.scrollToSection('pricing-section')" style="text-align:left;padding:0.5rem 0;background:none;border:none;font-weight:500;color:#374151;font-family:inherit;font-size:0.9375rem;cursor:pointer;">Pricing</button>
            <button type="button" onclick="window.LandingPage.scrollToSection('faq-section')" style="text-align:left;padding:0.5rem 0;background:none;border:none;font-weight:500;color:#374151;font-family:inherit;font-size:0.9375rem;cursor:pointer;">About Us</button>
            <div style="display: flex; gap: 0.75rem; margin-top: 0.5rem; padding-top: 0.75rem; border-top: 1px solid #F3F4F6;">
              <a href="#/login" onclick="window.LandingPage.closeMobileMenu()" class="btn btn-secondary" style="flex: 1; min-height: 44px;">Masuk</a>
              <a href="#/dashboard" onclick="window.LandingPage.closeMobileMenu()" class="btn btn-primary" style="flex: 1; min-height: 44px;">Coba Demo</a>
            </div>
          </div>
        </header>

        <!-- Hero Section -->
        <section style="position: relative; padding: 3.5rem 1.5rem 3.5rem; max-width: 1280px; margin: 0 auto;">
          <div class="landing-hero-grid">
            <div>
              <div style="display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.35rem 0.9rem; background: #ECFCCB; border: 1px solid #A3D977; border-radius: 9999px; font-size: 0.8125rem; font-weight: 700; color: #134E4A; margin-bottom: 1.25rem;">
                ${window.Icons.sparkles('w-4 h-4')}
                <span>Platform Kasir & QRIS #1 Khusus Kedai Kopi & Cafe UMKM</span>
              </div>

              <h1 class="landing-hero-title">
                Your Cafe Business, <span style="color: #0F766E;">Smarter</span> with KedaiPay.
              </h1>

              <p style="font-size: 1.0625rem; color: #4B5563; line-height: 1.65; margin-bottom: 2rem; max-width: 560px;">
                Satu platform untuk mengelola pembayaran, transaksi, dan operasional bisnis UMKM dalam satu sistem yang mudah digunakan. Nikmati QRIS instan, kasir POS modern, dan laporan omset real-time.
              </p>

              <div style="display: flex; align-items: center; gap: 0.875rem; flex-wrap: wrap;">
                <a href="#/dashboard" class="btn btn-primary btn-lg">
                  <span>Mulai Sekarang – Gratis</span>
                  ${window.Icons.arrowRight('w-5 h-5')}
                </a>
                <a href="#/pos" class="btn btn-secondary btn-lg">
                  ${window.Icons.pos('w-5 h-5')}
                  <span>Coba Live Kasir POS</span>
                </a>
              </div>

              <!-- Trust Metrics -->
              <div style="margin-top: 2.25rem; display: flex; align-items: center; gap: 1.75rem; flex-wrap: wrap; border-top: 1px solid #E5E7EB; padding-top: 1.5rem;">
                <div>
                  <div style="font-size: 1.375rem; font-weight: 800; color: #0F766E;">12.500+</div>
                  <div style="font-size: 0.78rem; color: #6B7280; font-weight: 500;">Outlet Cafe & UMKM Aktif</div>
                </div>
                <div>
                  <div style="font-size: 1.375rem; font-weight: 800; color: #134E4A;">Rp 45 Miliar+</div>
                  <div style="font-size: 0.78rem; color: #6B7280; font-weight: 500;">Volume Transaksi Bulanan</div>
                </div>
                <div>
                  <div style="font-size: 1.375rem; font-weight: 800; color: #16A34A;">99.98%</div>
                  <div style="font-size: 0.78rem; color: #6B7280; font-weight: 500;">QRIS Realtime Settlement</div>
                </div>
              </div>
            </div>

            <!-- Hero Mockup Showcase -->
            <div style="position: relative; max-width: 100%;">
              <div class="card" style="position: relative; z-index: 2; border-radius: 18px; overflow: hidden; box-shadow: 0 20px 40px -12px rgba(15, 118, 110, 0.22); border: 1.5px solid rgba(15, 118, 110, 0.22);">
                <div style="background: #134E4A; padding: 0.875rem 1.25rem; display: flex; align-items: center; justify-content: space-between; color: white;">
                  <div style="display: flex; align-items: center; gap: 0.45rem; min-width: 0;">
                    <span style="width: 9px; height: 9px; border-radius: 50%; background: #EF4444; flex-shrink: 0;"></span>
                    <span style="width: 9px; height: 9px; border-radius: 50%; background: #F59E0B; flex-shrink: 0;"></span>
                    <span style="width: 9px; height: 9px; border-radius: 50%; background: #10B981; flex-shrink: 0;"></span>
                    <span style="font-size: 0.75rem; font-weight: 600; margin-left: 0.4rem; opacity: 0.9; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">KedaiPay Merchant • ${state.cafeInfo.name}</span>
                  </div>
                  <span class="badge badge-success" style="font-size: 0.65rem;">Live Sync</span>
                </div>

                <div style="padding: 1.35rem; background: #FFFFFF;">
                  <div class="grid-2" style="gap: 0.875rem; margin-bottom: 1rem;">
                    <div style="background: #F8FAF9; padding: 0.9rem; border-radius: 12px; border: 1px solid #E5E7EB;">
                      <div style="font-size: 0.72rem; color: #6B7280; font-weight: 600;">Omset Hari Ini</div>
                      <div style="font-size: 1.25rem; font-weight: 800; color: #0F766E;">${window.formatIDR(todayMetrics.grossRevenue)}</div>
                      <div style="font-size: 0.7rem; color: ${deltaColor}; font-weight: 600; margin-top: 2px;">${delta >= 0 ? '↑' : '↓'} ${deltaText} vs kemarin</div>
                    </div>
                    <div style="background: #F8FAF9; padding: 0.9rem; border-radius: 12px; border: 1px solid #E5E7EB;">
                      <div style="font-size: 0.72rem; color: #6B7280; font-weight: 600;">Transaksi QRIS</div>
                      <div style="font-size: 1.25rem; font-weight: 800; color: #134E4A;">${qris.count} Pesanan</div>
                      <div style="font-size: 0.7rem; color: #0F766E; font-weight: 600; margin-top: 2px;">⚡ ${window.formatIDR(qris.amount)}</div>
                    </div>
                  </div>

                  <div style="border: 1px solid #E5E7EB; border-radius: 12px; padding: 0.875rem; background: #FAFAFA;">
                    <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                      <span style="font-size: 0.8rem; font-weight: 700; color: #1F2937;">Transaksi Terkini (POS Kasir)</span>
                      <span class="badge badge-primary" style="font-size: 0.65rem;">${latestTrx ? latestTrx.customer : 'Belum ada'}</span>
                    </div>
                    ${latestItems.length > 0 ? latestItems.map(item => `
                      <div style="font-size: 0.78rem; color: #4B5563; display: flex; justify-content: space-between; gap: 0.5rem; margin-bottom: 4px;">
                        <span>${item.qty}x ${item.name}</span>
                        <span style="font-weight: 600; white-space: nowrap;">${window.formatIDR((Number(item.price) || 0) * (Number(item.qty) || 0))}</span>
                      </div>
                    `).join('') : `
                      <div style="font-size: 0.78rem; color: #9CA3AF; padding: 0.5rem 0;">Belum ada transaksi tercatat.</div>
                    `}
                    <div style="margin-top: 0.7rem; padding-top: 0.5rem; border-top: 1px dashed #D1D5DB; display: flex; justify-content: space-between; align-items: center; gap: 0.5rem;">
                      <span style="font-size: 0.8rem; font-weight: 800; color: #111827;">Total (termasuk PB1 ${Math.round((state.cafeInfo.taxRate || 0) * 100)}%)</span>
                      <span style="font-size: 1rem; font-weight: 800; color: #0F766E; white-space: nowrap;">${latestTrx ? window.formatIDR(latestTrx.total) : 'Rp 0'}</span>
                    </div>
                  </div>

                  <!-- Clean Embedded Fintech Highlights (Zero Overflow) -->
                  <div class="grid-2" style="gap: 0.75rem; margin-top: 0.875rem;">
                    <div style="background: #F0FDF4; border: 1px solid #BBF7D0; border-radius: 10px; padding: 0.65rem 0.85rem; display: flex; align-items: center; gap: 0.6rem;">
                      <span style="color: #16A34A;">${window.Icons.qrCode('w-5 h-5')}</span>
                      <div>
                        <div style="font-size: 0.68rem; color: #166534; font-weight: 600;">QRIS Merchant</div>
                        <div style="font-size: 0.8rem; font-weight: 800; color: #111827;">Dana Masuk Otomatis</div>
                      </div>
                    </div>
                    <div style="background: #ECFCCB; border: 1px solid #A3D977; border-radius: 10px; padding: 0.65rem 0.85rem; display: flex; align-items: center; gap: 0.6rem;">
                      <span style="color: #134E4A;">${window.Icons.trendingUp('w-5 h-5')}</span>
                      <div>
                        <div style="font-size: 0.68rem; color: #134E4A; font-weight: 600;">Est. Laba Kotor 30 Hari</div>
                        <div style="font-size: 0.8rem; font-weight: 800; color: #0F766E;">${window.formatIDR(monthMetrics.grossProfit)}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Features Section -->
        <section id="features-section" style="padding: 4.5rem 1.5rem; background: #FFFFFF; border-top: 1px solid #E5E7EB; border-bottom: 1px solid #E5E7EB;">
          <div style="max-width: 1280px; margin: 0 auto;">
            <div style="text-align: center; max-width: 680px; margin: 0 auto 3rem;">
              <span class="badge badge-primary" style="font-size: 0.8125rem; margin-bottom: 0.75rem;">Fitur Lengkap UMKM</span>
              <h2 style="font-size: 2rem; font-weight: 800; color: #111827; margin-bottom: 0.85rem;">
                Solusi All-in-One untuk Kelola Cafe & F&B Lebih Efisien
              </h2>
              <p style="font-size: 0.975rem; color: #6B7280;">
                Dirancang bersama ratusan barista dan pemilik kedai kopi di Indonesia, menghadirkan fitur praktis tanpa ribet.
              </p>
            </div>

            <div class="landing-features-grid">
              <div class="card" style="padding: 1.75rem;">
                <div style="width: 48px; height: 48px; border-radius: 12px; background: rgba(15, 118, 110, 0.1); display: flex; align-items: center; justify-content: center; color: #0F766E; margin-bottom: 1.15rem;">
                  ${window.Icons.pos('w-6 h-6')}
                </div>
                <h3 style="font-size: 1.15rem; font-weight: 700; color: #111827; margin-bottom: 0.5rem;">Smart POS System</h3>
                <p style="color: #6B7280; font-size: 0.9rem; line-height: 1.55;">
                  Antarmuka kasir cepat untuk input pesanan dine-in, take away, manajemen meja, dan cetak struk via printer thermal.
                </p>
              </div>

              <div class="card" style="padding: 1.75rem;">
                <div style="width: 48px; height: 48px; border-radius: 12px; background: rgba(22, 163, 74, 0.1); display: flex; align-items: center; justify-content: center; color: #16A34A; margin-bottom: 1.15rem;">
                  ${window.Icons.qrCode('w-6 h-6')}
                </div>
                <h3 style="font-size: 1.15rem; font-weight: 700; color: #111827; margin-bottom: 0.5rem;">QRIS & Digital Payments</h3>
                <p style="color: #6B7280; font-size: 0.9rem; line-height: 1.55;">
                  Terima pembayaran dari seluruh e-wallet (GoPay, OVO, ShopeePay, DANA) dan mobile banking melalui satu QRIS dinamis.
                </p>
              </div>

              <div class="card" style="padding: 1.75rem;">
                <div style="width: 48px; height: 48px; border-radius: 12px; background: rgba(163, 217, 119, 0.25); display: flex; align-items: center; justify-content: center; color: #134E4A; margin-bottom: 1.15rem;">
                  ${window.Icons.trendingUp('w-6 h-6')}
                </div>
                <h3 style="font-size: 1.15rem; font-weight: 700; color: #111827; margin-bottom: 0.5rem;">Real-Time Sales Monitoring</h3>
                <p style="color: #6B7280; font-size: 0.9rem; line-height: 1.55;">
                  Pantau omset harian, jam ramai (peak hours), dan produk terlaris secara langsung dari smartphone atau laptop Anda.
                </p>
              </div>

              <div class="card" style="padding: 1.75rem;">
                <div style="width: 48px; height: 48px; border-radius: 12px; background: rgba(245, 158, 11, 0.12); display: flex; align-items: center; justify-content: center; color: #D97706; margin-bottom: 1.15rem;">
                  ${window.Icons.inventory('w-6 h-6')}
                </div>
                <h3 style="font-size: 1.15rem; font-weight: 700; color: #111827; margin-bottom: 0.5rem;">Inventory Management</h3>
                <p style="color: #6B7280; font-size: 0.9rem; line-height: 1.55;">
                  Lacak stok menu & bahan baku otomatis berkurang setiap pesanan terjual, lengkap dengan alert saat stok menipis.
                </p>
              </div>

              <div class="card" style="padding: 1.75rem;">
                <div style="width: 48px; height: 48px; border-radius: 12px; background: rgba(14, 165, 233, 0.1); display: flex; align-items: center; justify-content: center; color: #0284C7; margin-bottom: 1.15rem;">
                  ${window.Icons.reports('w-6 h-6')}
                </div>
                <h3 style="font-size: 1.15rem; font-weight: 700; color: #111827; margin-bottom: 0.5rem;">Financial Reports</h3>
                <p style="color: #6B7280; font-size: 0.9rem; line-height: 1.55;">
                  Laporan pendapatan kotor, HPP produk, pajak PB1 10%, dan rekapitulasi kas yang siap diekspor ke Excel/CSV atau PDF.
                </p>
              </div>

              <div class="card" style="padding: 1.75rem;">
                <div style="width: 48px; height: 48px; border-radius: 12px; background: rgba(99, 102, 241, 0.1); display: flex; align-items: center; justify-content: center; color: #4F46E5; margin-bottom: 1.15rem;">
                  ${window.Icons.store('w-6 h-6')}
                </div>
                <h3 style="font-size: 1.15rem; font-weight: 700; color: #111827; margin-bottom: 0.5rem;">Multi-Outlet & CRM</h3>
                <p style="color: #6B7280; font-size: 0.9rem; line-height: 1.55;">
                  Kelola database pelanggan setia, program loyalty stamp, dan hak akses kasir-barista dalam satu platform terpadu.
                </p>
              </div>
            </div>
          </div>
        </section>

        <!-- How It Works & Solutions Section -->
        <section id="solutions-section" style="padding: 4.5rem 1.5rem; max-width: 1280px; margin: 0 auto;">
          <div style="text-align: center; max-width: 640px; margin: 0 auto 3rem;">
            <span class="badge badge-primary" style="font-size: 0.8125rem; margin-bottom: 0.75rem;">Cara Kerja & Manfaat</span>
            <h2 style="font-size: 2rem; font-weight: 800; color: #111827; margin-bottom: 0.85rem;">
              Mulai dalam 3 Langkah Mudah
            </h2>
            <p style="font-size: 0.975rem; color: #6B7280;">
              Tidak perlu perangkat mahal. Gunakan smartphone, tablet, atau laptop yang sudah Anda miliki.
            </p>
          </div>

          <div class="grid-3">
            <div class="card" style="padding: 2rem 1.5rem; text-align: center;">
              <div style="width: 50px; height: 50px; border-radius: 50%; background: #0F766E; color: white; display: flex; align-items: center; justify-content: center; font-size: 1.35rem; font-weight: 800; margin: 0 auto 1.25rem;">1</div>
              <h3 style="font-size: 1.15rem; font-weight: 700; color: #111827; margin-bottom: 0.6rem;">Daftarkan Bisnis Cafe</h3>
              <p style="color: #6B7280; font-size: 0.9rem; line-height: 1.55;">
                Buat akun dalam 2 menit. Isi nama cafe, alamat, dan rekening tujuan pencairan dana penjualan QRIS Anda.
              </p>
            </div>

            <div class="card" style="padding: 2rem 1.5rem; text-align: center; border-color: #A3D977;">
              <div style="width: 50px; height: 50px; border-radius: 50%; background: #A3D977; color: #134E4A; display: flex; align-items: center; justify-content: center; font-size: 1.35rem; font-weight: 800; margin: 0 auto 1.25rem;">2</div>
              <h3 style="font-size: 1.15rem; font-weight: 700; color: #111827; margin-bottom: 0.6rem;">Input Menu & Kasir</h3>
              <p style="color: #6B7280; font-size: 0.9rem; line-height: 1.55;">
                Masukkan daftar kopi, makanan, cemilan, dan harga jual. Mulai terima pesanan dan proses pembayaran di kasir.
              </p>
            </div>

            <div class="card" style="padding: 2rem 1.5rem; text-align: center;">
              <div style="width: 50px; height: 50px; border-radius: 50%; background: #134E4A; color: white; display: flex; align-items: center; justify-content: center; font-size: 1.35rem; font-weight: 800; margin: 0 auto 1.25rem;">3</div>
              <h3 style="font-size: 1.15rem; font-weight: 700; color: #111827; margin-bottom: 0.6rem;">Pantau & Kembangkan</h3>
              <p style="color: #6B7280; font-size: 0.9rem; line-height: 1.55;">
                Lihat grafik omset harian, evaluasi menu favorit pelanggan, dan kelola stok bahan secara otomatis.
              </p>
            </div>
          </div>
        </section>

        <!-- Pricing Section -->
        <section id="pricing-section" style="padding: 4.5rem 1.5rem; background: #FFFFFF; border-top: 1px solid #E5E7EB;">
          <div style="max-width: 1280px; margin: 0 auto;">
            <div style="text-align: center; max-width: 640px; margin: 0 auto 3rem;">
              <span class="badge badge-primary" style="font-size: 0.8125rem; margin-bottom: 0.75rem;">Harga Terjangkau UMKM</span>
              <h2 style="font-size: 2rem; font-weight: 800; color: #111827; margin-bottom: 0.85rem;">
                Pilihan Paket Fleksibel Tanpa Biaya Tersembunyi
              </h2>
              <p style="font-size: 0.975rem; color: #6B7280;">
                Investasi cerdas untuk efisiensi bisnis cafe Anda. Tanpa kontrak tahunan yang mengikat.
              </p>
            </div>

            <div class="grid-3" style="align-items: stretch;">
              <!-- Starter -->
              <div class="card" style="padding: 2rem; display: flex; flex-direction: column;">
                <div style="font-size: 1.15rem; font-weight: 700; color: #111827;">Paket Starter</div>
                <div style="font-size: 0.85rem; color: #6B7280; margin-top: 0.25rem; margin-bottom: 1.25rem;">Cocok untuk kedai kopi mikro & gerobak kopi</div>
                <div style="display: flex; align-items: baseline; gap: 0.25rem; margin-bottom: 1.5rem;">
                  <span style="font-size: 2.15rem; font-weight: 800; color: #111827;">Rp 99.000</span>
                  <span style="color: #6B7280; font-size: 0.85rem;">/ bulan</span>
                </div>
                <ul style="list-style: none; margin-bottom: 2rem; flex: 1; display: flex; flex-direction: column; gap: 0.75rem; font-size: 0.9rem; color: #374151;">
                  <li><span style="color: #16A34A;">✔</span> 1 Terminal Kasir POS</li>
                  <li><span style="color: #16A34A;">✔</span> Hingga 100 Menu Produk</li>
                  <li><span style="color: #16A34A;">✔</span> Pembayaran QRIS & Tunai</li>
                  <li><span style="color: #16A34A;">✔</span> Laporan Penjualan Dasar</li>
                  <li style="color: #9CA3AF;"><span>✖</span> Manajemen Bahan Baku & Stok</li>
                </ul>
                <a href="#/login" class="btn btn-secondary" style="width: 100%;">Pilih Starter</a>
              </div>

              <!-- Business -->
              <div class="card" style="padding: 2rem; border: 2px solid #0F766E; position: relative; display: flex; flex-direction: column; box-shadow: 0 12px 28px rgba(15, 118, 110, 0.14);">
                <div style="position: absolute; top: -12px; left: 50%; transform: translateX(-50%); background: #0F766E; color: white; padding: 3px 12px; border-radius: 9999px; font-size: 0.72rem; font-weight: 700; text-transform: uppercase;">
                  Paling Populer
                </div>
                <div style="font-size: 1.15rem; font-weight: 700; color: #0F766E;">Paket Business</div>
                <div style="font-size: 0.85rem; color: #6B7280; margin-top: 0.25rem; margin-bottom: 1.25rem;">Pilihan terbaik untuk cafe & resto beroperasi aktif</div>
                <div style="display: flex; align-items: baseline; gap: 0.25rem; margin-bottom: 1.5rem;">
                  <span style="font-size: 2.15rem; font-weight: 800; color: #111827;">Rp 249.000</span>
                  <span style="color: #6B7280; font-size: 0.85rem;">/ bulan</span>
                </div>
                <ul style="list-style: none; margin-bottom: 2rem; flex: 1; display: flex; flex-direction: column; gap: 0.75rem; font-size: 0.9rem; color: #374151;">
                  <li><span style="color: #16A34A;">✔</span> <strong>Hingga 3 Terminal Kasir</strong></li>
                  <li><span style="color: #16A34A;">✔</span> Unlimited Menu & Kategori</li>
                  <li><span style="color: #16A34A;">✔</span> QRIS Dinamis + E-Wallet + Transfer</li>
                  <li><span style="color: #16A34A;">✔</span> <strong>Manajemen Stok & CRM Pelanggan</strong></li>
                  <li><span style="color: #16A34A;">✔</span> Laporan Keuangan & Pajak PB1</li>
                </ul>
                <a href="#/dashboard" class="btn btn-primary" style="width: 100%;">Pilih Business (Rekomendasi)</a>
              </div>

              <!-- Professional -->
              <div class="card" style="padding: 2rem; display: flex; flex-direction: column;">
                <div style="font-size: 1.15rem; font-weight: 700; color: #111827;">Paket Professional</div>
                <div style="font-size: 0.85rem; color: #6B7280; margin-top: 0.25rem; margin-bottom: 1.25rem;">Untuk brand cafe berkembang & multi-outlet</div>
                <div style="display: flex; align-items: baseline; gap: 0.25rem; margin-bottom: 1.5rem;">
                  <span style="font-size: 2.15rem; font-weight: 800; color: #111827;">Rp 499.000</span>
                  <span style="color: #6B7280; font-size: 0.85rem;">/ bulan</span>
                </div>
                <ul style="list-style: none; margin-bottom: 2rem; flex: 1; display: flex; flex-direction: column; gap: 0.75rem; font-size: 0.9rem; color: #374151;">
                  <li><span style="color: #16A34A;">✔</span> <strong>Multi-Outlet hingga 5 Cabang</strong></li>
                  <li><span style="color: #16A34A;">✔</span> Unlimited Terminal Kasir</li>
                  <li><span style="color: #16A34A;">✔</span> Custom Struk Branding Cafe Anda</li>
                  <li><span style="color: #16A34A;">✔</span> Konsolidasi Finansial Antar Cabang</li>
                  <li><span style="color: #16A34A;">✔</span> Dedicated Account Manager 24/7</li>
                </ul>
                <a href="#/login" class="btn btn-secondary" style="width: 100%;">Hubungi Tim Sales</a>
              </div>
            </div>
          </div>
        </section>

        <!-- Testimonials -->
        <section style="padding: 4.5rem 1.5rem; max-width: 1280px; margin: 0 auto;">
          <div style="text-align: center; max-width: 640px; margin: 0 auto 3rem;">
            <span class="badge badge-primary" style="font-size: 0.8125rem; margin-bottom: 0.75rem;">Cerita Sukses</span>
            <h2 style="font-size: 2rem; font-weight: 800; color: #111827;">Dipercaya Ribuan Pemilik Cafe di Indonesia</h2>
          </div>

          <div class="grid-3">
            <div class="card" style="padding: 1.75rem;">
              <div style="color: #F59E0B; font-size: 1rem; margin-bottom: 0.85rem;">★★★★★</div>
              <p style="color: #4B5563; font-size: 0.9rem; line-height: 1.6; margin-bottom: 1.25rem;">
                "Sejak pakai KedaiPay, kasir kami tidak pernah selisih hitung uang lagi. Pembayaran QRIS langsung terkonfirmasi otomatis di layar kasir!"
              </p>
              <div style="display: flex; align-items: center; gap: 0.75rem;">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" style="width: 42px; height: 42px; border-radius: 50%; object-fit: cover;" alt="Reza" />
                <div>
                  <div style="font-weight: 700; color: #111827; font-size: 0.9rem;">Reza Firmansyah</div>
                  <div style="font-size: 0.75rem; color: #6B7280;">Owner Kopi Titik Temu, Tebet</div>
                </div>
              </div>
            </div>

            <div class="card" style="padding: 1.75rem;">
              <div style="color: #F59E0B; font-size: 1rem; margin-bottom: 0.85rem;">★★★★★</div>
              <p style="color: #4B5563; font-size: 0.9rem; line-height: 1.6; margin-bottom: 1.25rem;">
                "Manajemen stok sangat akurat. Kalau stok croissant atau bahan kopi hampir habis, sistem langsung kasih peringatan di dashboard."
              </p>
              <div style="display: flex; align-items: center; gap: 0.75rem;">
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80" style="width: 42px; height: 42px; border-radius: 50%; object-fit: cover;" alt="Nadia" />
                <div>
                  <div style="font-weight: 700; color: #111827; font-size: 0.9rem;">Nadia Pramita</div>
                  <div style="font-size: 0.75rem; color: #6B7280;">Co-founder Sore Senja Roastery, Bandung</div>
                </div>
              </div>
            </div>

            <div class="card" style="padding: 1.75rem;">
              <div style="color: #F59E0B; font-size: 1rem; margin-bottom: 0.85rem;">★★★★★</div>
              <p style="color: #4B5563; font-size: 0.9rem; line-height: 1.6; margin-bottom: 1.25rem;">
                "Laporan pajaknya otomatis menghitung PB1 10%. Akhir bulan kami tinggal ekspor CSV laporannya, tidak perlu pusing hitung manual."
              </p>
              <div style="display: flex; align-items: center; gap: 0.75rem;">
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80" style="width: 42px; height: 42px; border-radius: 50%; object-fit: cover;" alt="Hendro" />
                <div>
                  <div style="font-weight: 700; color: #111827; font-size: 0.9rem;">Hendro Kusumo</div>
                  <div style="font-size: 0.75rem; color: #6B7280;">Owner Kedai Makan Mbok Ndut, Surabaya</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- FAQ Section -->
        <section id="faq-section" style="padding: 4.5rem 1.5rem; background: #FFFFFF; border-top: 1px solid #E5E7EB;">
          <div style="max-width: 780px; margin: 0 auto;">
            <div style="text-align: center; margin-bottom: 2.5rem;">
              <span class="badge badge-primary" style="font-size: 0.8125rem; margin-bottom: 0.75rem;">Pertanyaan Populer</span>
              <h2 style="font-size: 1.875rem; font-weight: 800; color: #111827;">Pertanyaan yang Sering Diajukan (FAQ)</h2>
            </div>

            <div style="display: flex; flex-direction: column; gap: 0.875rem;">
              <details style="background: #F9FAFB; padding: 1.15rem; border-radius: 12px; border: 1px solid #E5E7EB;">
                <summary style="font-weight: 700; color: #111827; font-size: 0.95rem; cursor: pointer;">Apakah saya membutuhkan mesin EDC khusus untuk menggunakan KedaiPay?</summary>
                <p style="color: #4B5563; font-size: 0.875rem; margin-top: 0.65rem; line-height: 1.6;">
                  Tidak sama sekali! KedaiPay bekerja berbasis web responsive di laptop, tablet Android/iPad, maupun smartphone. Anda cukup menampilkan kode QRIS dinamis di layar.
                </p>
              </details>

              <details style="background: #F9FAFB; padding: 1.15rem; border-radius: 12px; border: 1px solid #E5E7EB;">
                <summary style="font-weight: 700; color: #111827; font-size: 0.95rem; cursor: pointer;">Berapa lama proses pencairan dana (settlement) QRIS ke rekening saya?</summary>
                <p style="color: #4B5563; font-size: 0.875rem; margin-top: 0.65rem; line-height: 1.6;">
                  Settlement diproses secara otomatis setiap hari (H+0 untuk paket Bisnis dan H+1 untuk paket reguler), langsung masuk ke rekening bank lokal di Indonesia.
                </p>
              </details>

              <details style="background: #F9FAFB; padding: 1.15rem; border-radius: 12px; border: 1px solid #E5E7EB;">
                <summary style="font-weight: 700; color: #111827; font-size: 0.95rem; cursor: pointer;">Bisakah KedaiPay mencetak struk kasir fisik?</summary>
                <p style="color: #4B5563; font-size: 0.875rem; margin-top: 0.65rem; line-height: 1.6;">
                  Bisa. KedaiPay mendukung printer thermal bluetooth dan USB 58mm/80mm standar, serta pengiriman struk digital melalui WhatsApp.
                </p>
              </details>
            </div>
          </div>
        </section>

        <!-- Footer -->
        <footer style="background: #111827; color: #9CA3AF; padding: 3.5rem 1.5rem 2rem; border-top: 1px solid #374151;">
          <div style="max-width: 1280px; margin: 0 auto;">
            <div class="landing-footer-grid">
              <div>
                <div style="display: flex; align-items: center; gap: 0.7rem; margin-bottom: 0.875rem;">
                  <div style="width: 36px; height: 36px; border-radius: 10px; background: #0F766E; display: flex; align-items: center; justify-content: center; color: #FFFFFF;">
                    ${window.Icons.coffee('w-5 h-5')}
                  </div>
                  <span style="font-size: 1.25rem; font-weight: 800; color: #FFFFFF;">Kedai<span style="color: #A3D977;">Pay</span></span>
                </div>
                <p style="font-size: 0.85rem; line-height: 1.6; max-width: 320px; margin-bottom: 1rem;">
                  Platform teknologi pembayaran digital, kasir POS, dan manajemen bisnis terintegrasi khusus untuk UMKM F&B Indonesia.
                </p>
                <div style="font-size: 0.78rem; color: #6B7280;">
                  PT Kedai Solusi Nusantara • Jakarta Pusat
                </div>
              </div>

              <div>
                <h4 style="color: white; font-size: 0.9rem; font-weight: 700; margin-bottom: 1rem;">Produk & Solusi</h4>
                <div style="display: flex; flex-direction: column; gap: 0.55rem; font-size: 0.85rem;">
                  <a href="#/pos" style="color: #9CA3AF; text-decoration: none;">Point of Sale (POS)</a>
                  <a href="#/dashboard" style="color: #9CA3AF; text-decoration: none;">Dashboard Analitik</a>
                  <a href="#/inventory" style="color: #9CA3AF; text-decoration: none;">Manajemen Stok</a>
                  <a href="#/customers" style="color: #9CA3AF; text-decoration: none;">Database Pelanggan</a>
                  <a href="#/reports" style="color: #9CA3AF; text-decoration: none;">Laporan Keuangan</a>
                </div>
              </div>

              <div>
                <h4 style="color: white; font-size: 0.9rem; font-weight: 700; margin-bottom: 1rem;">UMKM Hub</h4>
                <div style="display: flex; flex-direction: column; gap: 0.55rem; font-size: 0.85rem;">
                  <a href="#/login" style="color: #9CA3AF; text-decoration: none;">Portal Merchant</a>
                  <a href="#/products" style="color: #9CA3AF; text-decoration: none;">Katalog Menu</a>
                  <a href="#/settings" style="color: #9CA3AF; text-decoration: none;">Pengaturan QRIS</a>
                </div>
              </div>

              <div>
                <h4 style="color: white; font-size: 0.9rem; font-weight: 700; margin-bottom: 1rem;">Keamanan & Regulasi</h4>
                <div style="display: flex; flex-direction: column; gap: 0.55rem; font-size: 0.85rem;">
                  <span style="color: #A3D977; font-weight: 600;">🔒 Standar QRIS Bank Indonesia</span>
                  <span>ISO 27001 Certified</span>
                  <span>Enkripsi SSL 256-Bit</span>
                </div>
              </div>
            </div>

            <div style="padding-top: 1.5rem; border-top: 1px solid #1F2937; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; font-size: 0.8rem;">
              <div>© 2026 KedaiPay Inc. Seluruh hak cipta dilindungi undang-undang.</div>
              <div style="color: #10B981;">● Status Sistem: Normal (99.9%)</div>
            </div>
          </div>
        </footer>
      </div>
    `;
  }
};

window.LandingPage = LandingPage;
