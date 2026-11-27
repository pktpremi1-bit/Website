// KedaiPay Settings & Configuration Page
const SettingsPage = {
  activeTab: 'business',

  render(state) {
    const cafe = state.cafeInfo;
    const user = state.user;
    const paymentCfg = state.paymentConfig || {};
    const notifCfg = state.notificationConfig || {};

    const tabs = [
      { id: 'business', icon: '🏪', label: 'Profil Bisnis' },
      { id: 'cafe-ops', icon: '⚙️', label: 'Operasional & Pajak' },
      { id: 'account', icon: '👤', label: 'Akun & Staf' },
      { id: 'payments', icon: '💳', label: 'Pembayaran' },
      { id: 'notifications', icon: '🔔', label: 'Notifikasi' }
    ];

    return `
      <div class="page-wrapper">
        <!-- Header -->
        <div style="margin-bottom: 1.5rem;">
          <h1 style="font-size: 1.75rem; font-weight: 800; color: #111827; letter-spacing: -0.02em;">Pengaturan Sistem & Cafe</h1>
          <p style="color: #6B7280; font-size: 0.875rem; margin-top: 0.25rem;">
            Konfigurasi profil usaha, pajak PB1, integrasi QRIS, dan preferensi sistem KedaiPay.
          </p>
        </div>

        <!-- Navigation Tabs -->
        <div style="display: flex; gap: 0; border-bottom: 2px solid #E5E7EB; margin-bottom: 1.5rem; overflow-x: auto;">
          ${tabs.map(tab => `
            <button onclick="window.SettingsPage.setTab('${tab.id}')"
                    style="padding: 0.75rem 1.1rem; border: none; cursor: pointer; font-weight: 600; font-size: 0.875rem;
                           white-space: nowrap; display: flex; align-items: center; gap: 0.4rem; background: transparent;
                           color: ${this.activeTab === tab.id ? '#0F766E' : '#6B7280'};
                           border-bottom: 2px solid ${this.activeTab === tab.id ? '#0F766E' : 'transparent'};
                           margin-bottom: -2px; transition: all 0.15s;">
              <span>${tab.icon}</span>
              <span>${tab.label}</span>
            </button>
          `).join('')}
        </div>

        <!-- Tab: Profil Bisnis -->
        ${this.activeTab === 'business' ? `
          <div class="card" style="padding: 1.75rem; max-width: 800px;">
            <h3 style="font-size: 1.125rem; font-weight: 700; color: #111827; margin-bottom: 1.25rem;">🏪 Identitas Usaha UMKM</h3>

            <form onsubmit="event.preventDefault(); window.SettingsPage.saveBusinessProfile();" style="display: flex; flex-direction: column; gap: 1.25rem;">
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <div>
                  <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Nama Usaha / Brand *</label>
                  <input type="text" id="set-cafe-name" value="${cafe.name}" required class="form-input" />
                </div>
                <div>
                  <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Cabang / Lokasi</label>
                  <input type="text" id="set-cafe-branch" value="${cafe.branch || ''}" class="form-input" />
                </div>
                <div>
                  <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Nomor WhatsApp Cafe</label>
                  <input type="tel" id="set-cafe-phone" value="${cafe.phone || ''}" class="form-input" />
                </div>
                <div>
                  <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Email Usaha</label>
                  <input type="email" id="set-cafe-email" value="${cafe.email || ''}" class="form-input" />
                </div>
              </div>

              <div>
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Alamat Lengkap Cafe</label>
                <textarea id="set-cafe-address" rows="3" class="form-input">${cafe.address || ''}</textarea>
              </div>

              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <div>
                  <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">NPWP Usaha (opsional)</label>
                  <input type="text" id="set-cafe-npwp" value="${cafe.npwp || ''}" placeholder="XX.XXX.XXX.X-XXX.000" class="form-input" />
                </div>
                <div>
                  <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Mata Uang Default</label>
                  <input type="text" value="IDR (Rupiah Indonesia)" disabled class="form-input" style="background: #F9FAFB; color: #9CA3AF;" />
                </div>
              </div>

              <div style="margin-top: 0.25rem;">
                <button type="submit" class="btn btn-primary" style="font-weight: 700; padding: 0.75rem 2rem;">
                  💾 Simpan Profil Bisnis
                </button>
              </div>
            </form>
          </div>
        ` : ''}

        <!-- Tab: Operasional & Pajak -->
        ${this.activeTab === 'cafe-ops' ? `
          <div class="card" style="padding: 1.75rem; max-width: 800px;">
            <h3 style="font-size: 1.125rem; font-weight: 700; color: #111827; margin-bottom: 1.25rem;">⚙️ Konfigurasi Operasional & Pajak</h3>

            <form onsubmit="event.preventDefault(); window.SettingsPage.saveOpsSettings();" style="display: flex; flex-direction: column; gap: 1.25rem;">
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <div>
                  <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">
                    Tarif Pajak PB1 / Restoran (%)
                  </label>
                  <input type="number" id="set-tax-rate" value="${Math.round((cafe.taxRate || 0.1) * 100)}" min="0" max="30" step="1" class="form-input" />
                  <div style="font-size: 0.75rem; color: #6B7280; margin-top: 4px;">Pajak restoran daerah (default: 10%)</div>
                </div>

                <div>
                  <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">
                    Service Charge (%)
                  </label>
                  <input type="number" id="set-service-rate" value="${Math.round((cafe.serviceRate || 0) * 100)}" min="0" max="20" step="1" class="form-input" />
                  <div style="font-size: 0.75rem; color: #6B7280; margin-top: 4px;">Biaya layanan (0% = dinonaktifkan)</div>
                </div>

                <div>
                  <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">
                    Kapasitas Meja Cafe
                  </label>
                  <input type="number" id="set-table-count" value="${cafe.tableCount || 24}" min="1" max="200" class="form-input" />
                </div>

                <div>
                  <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">
                    Ambang Stok Menipis (unit)
                  </label>
                  <input type="number" id="set-low-stock" value="${cafe.lowStockThreshold || 15}" min="1" max="100" class="form-input" />
                  <div style="font-size: 0.75rem; color: #6B7280; margin-top: 4px;">Peringatan muncul di bawah nilai ini</div>
                </div>

                <div>
                  <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">
                    Target Stamp Loyalty
                  </label>
                  <input type="number" id="set-loyalty-target" value="${cafe.loyaltyTarget || 10}" min="3" max="50" class="form-input" />
                  <div style="font-size: 0.75rem; color: #6B7280; margin-top: 4px;">Beli N kopi → gratis 1 (default: 10)</div>
                </div>

                <div>
                  <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">
                    Est. Biaya Operasional/Bulan (IDR)
                  </label>
                  <input type="number" id="set-monthly-opex" value="${cafe.monthlyOpex || 15000000}" min="0" class="form-input" />
                  <div style="font-size: 0.75rem; color: #6B7280; margin-top: 4px;">Digunakan untuk estimasi laba bersih</div>
                </div>
              </div>

              <div style="background: #F0FDF4; border-radius: 10px; padding: 1rem; border: 1px solid #BBF7D0; font-size: 0.8125rem; color: #15803D;">
                💡 Tarif pajak PB1 yang diatur di sini berlaku untuk semua perhitungan di kasir POS, laporan keuangan, dan rekonsiliasi pajak.
              </div>

              <div>
                <button type="submit" class="btn btn-primary" style="font-weight: 700; padding: 0.75rem 2rem;">
                  💾 Simpan Pengaturan Operasional
                </button>
              </div>
            </form>
          </div>
        ` : ''}

        <!-- Tab: Akun & Staf -->
        ${this.activeTab === 'account' ? `
          <div class="card" style="padding: 1.75rem; max-width: 800px;">
            <h3 style="font-size: 1.125rem; font-weight: 700; color: #111827; margin-bottom: 1.25rem;">👤 Akun Pemilik & Manajemen Kasir</h3>

            <form onsubmit="event.preventDefault(); window.SettingsPage.saveAccountSettings();" style="display: flex; flex-direction: column; gap: 1.25rem;">
              <!-- Current Account Info -->
              <div style="background: #F0FDF4; border-radius: 12px; padding: 1.25rem; border: 1px solid #BBF7D0; display: flex; align-items: center; gap: 1rem;">
                <div style="width: 52px; height: 52px; border-radius: 50%; background: linear-gradient(135deg, #0F766E, #14B8A6); display: flex; align-items: center; justify-content: center; color: white; font-weight: 800; font-size: 1.25rem; flex-shrink: 0;">
                  ${(user.name || 'A').charAt(0).toUpperCase()}
                </div>
                <div>
                  <div style="font-weight: 700; color: #111827;">${user.name || 'Admin KedaiPay'}</div>
                  <div style="font-size: 0.8125rem; color: #0F766E;">📧 ${user.email || 'admin@kedaipay.id'}</div>
                  <div style="font-size: 0.75rem; color: #6B7280;">Role: ${user.role || 'Pemilik / Admin Utama'}</div>
                </div>
              </div>

              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <div>
                  <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Nama Pemilik *</label>
                  <input type="text" id="set-user-name" value="${user.name || ''}" required class="form-input" />
                </div>
                <div>
                  <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Email Login *</label>
                  <input type="email" id="set-user-email" value="${user.email || ''}" required class="form-input" />
                </div>
              </div>

              <div style="border: 1px solid #E5E7EB; border-radius: 12px; padding: 1.25rem;">
                <div style="font-weight: 700; color: #374151; margin-bottom: 0.75rem; font-size: 0.9375rem;">🔐 Ganti Password</div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                  <div>
                    <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Password Baru</label>
                    <input type="password" id="set-new-password" placeholder="Minimal 8 karakter" class="form-input" />
                  </div>
                  <div>
                    <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Konfirmasi Password</label>
                    <input type="password" id="set-confirm-password" placeholder="Ulangi password baru" class="form-input" />
                  </div>
                </div>
              </div>

              <!-- Staff Table -->
              <div style="border: 1px solid #E5E7EB; border-radius: 12px; overflow: hidden;">
                <div style="padding: 1rem 1.25rem; background: #F9FAFB; border-bottom: 1px solid #E5E7EB; display: flex; justify-content: space-between; align-items: center;">
                  <div style="font-weight: 700; color: #374151; font-size: 0.9375rem;">👥 Staf Kasir Terdaftar</div>
                  <button type="button" onclick="window.store.showToast('Fitur manajemen staf multi-akun segera hadir!', 'info')" class="btn btn-secondary btn-sm">
                    + Tambah Staf
                  </button>
                </div>
                <div class="table-responsive">
                  <table class="table-custom">
                    <thead>
                      <tr>
                        <th>Nama Staf</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th>Terakhir Login</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><div style="font-weight: 700; color: #111827;">${user.name || 'Admin KedaiPay'}</div>
                            <div style="font-size: 0.75rem; color: #6B7280;">${user.email || 'admin@kedaipay.id'}</div></td>
                        <td><span class="badge badge-success">Pemilik / Admin</span></td>
                        <td><span class="badge badge-primary">🟢 Aktif</span></td>
                        <td style="font-size: 0.8125rem; color: #6B7280;">Sekarang</td>
                      </tr>
                      <tr>
                        <td><div style="font-weight: 700; color: #111827;">Sari Dewi</div>
                            <div style="font-size: 0.75rem; color: #6B7280;">sari@kedaipay.id</div></td>
                        <td><span class="badge badge-info">Kasir</span></td>
                        <td><span class="badge badge-warning">🟡 Offline</span></td>
                        <td style="font-size: 0.8125rem; color: #6B7280;">1 jam lalu</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <button type="submit" class="btn btn-primary" style="font-weight: 700; padding: 0.75rem 2rem;">
                  💾 Simpan Pengaturan Akun
                </button>
              </div>
            </form>
          </div>
        ` : ''}

        <!-- Tab: Preferensi Pembayaran -->
        ${this.activeTab === 'payments' ? `
          <div class="card" style="padding: 1.75rem; max-width: 800px;">
            <h3 style="font-size: 1.125rem; font-weight: 700; color: #111827; margin-bottom: 1.25rem;">💳 Integrasi Pembayaran Digital</h3>

            <!-- QRIS Status Card -->
            <div style="background: ${paymentCfg.qrisVerified ? 'linear-gradient(135deg, #F0FDF4, #DCFCE7)' : '#FFF7ED'}; border: 1px solid ${paymentCfg.qrisVerified ? '#BBF7D0' : '#FED7AA'}; border-radius: 14px; padding: 1.25rem; margin-bottom: 1.5rem;">
              <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem;">
                <div style="display: flex; align-items: center; gap: 1rem;">
                  <div style="width: 52px; height: 52px; border-radius: 12px; background: ${paymentCfg.qrisVerified ? '#0F766E' : '#D97706'}; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">
                    📱
                  </div>
                  <div>
                    <div style="font-weight: 800; font-size: 1rem; color: #111827;">QRIS KedaiPay</div>
                    <div style="font-size: 0.8125rem; color: #6B7280; margin-top: 2px;">
                      NMID: ${cafe.qrisNMID || paymentCfg.qrisNMID || 'ID102401120000011'}
                    </div>
                    ${paymentCfg.qrisMerchantName ? `<div style="font-size: 0.75rem; color: #6B7280;">${paymentCfg.qrisMerchantName}</div>` : ''}
                  </div>
                </div>
                <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem;">
                  ${paymentCfg.qrisVerified
                    ? `<span class="badge badge-success" style="font-size: 0.8125rem;">✅ Terverifikasi</span>
                       <span style="font-size: 0.75rem; color: #6B7280;">Siap menerima pembayaran</span>`
                    : `<span class="badge badge-warning" style="font-size: 0.8125rem;">⏳ Belum Verifikasi</span>
                       <span style="font-size: 0.75rem; color: #9CA3AF;">Hubungi tim KedaiPay untuk aktivasi</span>`
                  }
                </div>
              </div>
            </div>

            <!-- Bank Account -->
            <div style="border: 1px solid #E5E7EB; border-radius: 12px; padding: 1.25rem; margin-bottom: 1.25rem;">
              <div style="font-weight: 700; color: #374151; margin-bottom: 0.875rem;">🏦 Rekening Penerima Settlement</div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; font-size: 0.8125rem;">
                <div>
                  <span style="color: #6B7280; display: block; margin-bottom: 2px;">Nama Bank</span>
                  <strong>${paymentCfg.bankName || 'Bank BCA'}</strong>
                </div>
                <div>
                  <span style="color: #6B7280; display: block; margin-bottom: 2px;">Nomor Rekening</span>
                  <strong style="font-family: monospace;">${paymentCfg.bankAccount || '1234567890'}</strong>
                </div>
                <div>
                  <span style="color: #6B7280; display: block; margin-bottom: 2px;">Atas Nama</span>
                  <strong>${paymentCfg.bankOwner || cafe.name}</strong>
                </div>
                <div>
                  <span style="color: #6B7280; display: block; margin-bottom: 2px;">Jadwal Settlement</span>
                  <select class="form-select" style="margin-top: 2px;" onchange="window.SettingsPage.setSettlement(this.value)">
                    <option ${(paymentCfg.settlementSchedule || 'daily') === 'daily' ? 'selected' : ''}>Harian (H+0 pukul 23:59)</option>
                    <option ${paymentCfg.settlementSchedule === 'morning' ? 'selected' : ''}>Setiap Pagi (07:00)</option>
                    <option ${paymentCfg.settlementSchedule === 'weekly' ? 'selected' : ''}>Mingguan (Senin pagi)</option>
                  </select>
                </div>
              </div>
            </div>

            <!-- Toggle Features -->
            <div style="display: flex; flex-direction: column; gap: 0.875rem; margin-bottom: 1.25rem;">
              ${[
                { key: 'qrisDynamic', label: 'QRIS Dinamis Otomatis', desc: 'Hasilkan kode QRIS unik dengan nominal tagihan instan setiap struk kasir.' },
                { key: 'cashDrawer', label: 'Buka Laci Kasir Otomatis (Cash Drawer)', desc: 'Kirim trigger ke laci kasir saat pembayaran tunai berhasil.' },
                { key: 'ewalletGopay', label: 'GoPay / OVO / Dana (via QRIS)', desc: 'Terima pembayaran e-wallet via scan QRIS universal.' },
                { key: 'bankTransfer', label: 'Virtual Account Transfer Bank', desc: 'Aktifkan VA BCA, Mandiri, BRI, BNI untuk pembayaran non-tunai.' }
              ].map(item => `
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.875rem; border: 1px solid #E5E7EB; border-radius: 10px;">
                  <div>
                    <div style="font-weight: 700; color: #111827; font-size: 0.875rem;">${item.label}</div>
                    <div style="font-size: 0.75rem; color: #6B7280;">${item.desc}</div>
                  </div>
                  <label class="toggle-switch" style="cursor: pointer; margin-left: 1rem; flex-shrink: 0;">
                    <input type="checkbox" ${paymentCfg[item.key] !== false ? 'checked' : ''}
                           onchange="window.SettingsPage.togglePayment('${item.key}', this.checked)" />
                    <span class="toggle-track"></span>
                  </label>
                </div>
              `).join('')}
            </div>

            <button onclick="window.SettingsPage.savePaymentPreferences()" class="btn btn-primary" style="font-weight: 700; padding: 0.75rem 2rem;">
              💾 Simpan Preferensi Pembayaran
            </button>
          </div>
        ` : ''}

        <!-- Tab: Notifikasi -->
        ${this.activeTab === 'notifications' ? `
          <div class="card" style="padding: 1.75rem; max-width: 800px;">
            <h3 style="font-size: 1.125rem; font-weight: 700; color: #111827; margin-bottom: 1.25rem;">🔔 Notifikasi & WhatsApp Struk</h3>

            <div style="display: flex; flex-direction: column; gap: 0.875rem; margin-bottom: 1.5rem;">
              ${[
                {
                  key: 'dailySummary',
                  icon: '📊',
                  label: 'Ringkasan Omset Harian via WhatsApp',
                  desc: 'Kirim ringkasan pendapatan harian ke nomor pemilik setiap tutup kasir malam (23:00 WIB).'
                },
                {
                  key: 'lowStockAlert',
                  icon: '⚠️',
                  label: 'Peringatan Stok Menipis',
                  desc: `Notifikasi otomatis jika stok menu utama di bawah ${cafe.lowStockThreshold || 15} unit.`
                },
                {
                  key: 'ereceipt',
                  icon: '🧾',
                  label: 'E-Receipt WhatsApp ke Pelanggan',
                  desc: 'Kirim struk digital otomatis ke nomor WhatsApp pelanggan yang memberikan consent.'
                },
                {
                  key: 'transactionAlert',
                  icon: '💳',
                  label: 'Alert Transaksi Besar',
                  desc: 'Notifikasi jika ada transaksi tunggal di atas Rp 500.000.'
                },
                {
                  key: 'weeklyReport',
                  icon: '📈',
                  label: 'Laporan Mingguan Otomatis',
                  desc: 'Kirim ringkasan kinerja 7 hari terakhir setiap Senin pagi ke email & WhatsApp pemilik.'
                },
                {
                  key: 'loyaltyReward',
                  icon: '🎉',
                  label: 'Notifikasi Reward Loyalty',
                  desc: 'Kirim pesan selamat dan kode reward ke pelanggan yang mencapai target stamp.'
                }
              ].map(item => `
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 1rem; border: 1px solid #E5E7EB; border-radius: 12px;">
                  <div style="display: flex; align-items: flex-start; gap: 0.75rem;">
                    <span style="font-size: 1.25rem; margin-top: 2px;">${item.icon}</span>
                    <div>
                      <div style="font-weight: 700; color: #111827; font-size: 0.875rem;">${item.label}</div>
                      <div style="font-size: 0.75rem; color: #6B7280; margin-top: 2px;">${item.desc}</div>
                    </div>
                  </div>
                  <label class="toggle-switch" style="cursor: pointer; margin-left: 1rem; flex-shrink: 0;">
                    <input type="checkbox" ${notifCfg[item.key] !== false ? 'checked' : ''}
                           onchange="window.SettingsPage.toggleNotif('${item.key}', this.checked)" />
                    <span class="toggle-track"></span>
                  </label>
                </div>
              `).join('')}
            </div>

            <!-- WhatsApp Business Number -->
            <div style="border: 1px solid #E5E7EB; border-radius: 12px; padding: 1.25rem; margin-bottom: 1.25rem;">
              <div style="font-weight: 700; color: #374151; margin-bottom: 0.75rem; font-size: 0.9375rem;">📱 Konfigurasi WhatsApp Business</div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <div>
                  <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Nomor WA Pemilik (penerima notif)</label>
                  <input type="tel" value="${cafe.phone || ''}" placeholder="08xx-xxxx-xxxx" class="form-input" id="set-notif-phone" />
                </div>
                <div>
                  <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Status Integrasi WA Business API</label>
                  <div style="padding: 0.5rem 0.875rem; border-radius: 8px; background: #FEF3C7; border: 1px solid #FCD34D; font-size: 0.8125rem; color: #92400E; font-weight: 600;">
                    ⏳ Dalam Proses Koneksi
                  </div>
                </div>
              </div>
            </div>

            <button onclick="window.SettingsPage.saveNotificationPreferences()" class="btn btn-primary" style="font-weight: 700; padding: 0.75rem 2rem;">
              💾 Simpan Pengaturan Notifikasi
            </button>
          </div>
        ` : ''}
      </div>
    `;
  },

  setTab(tabId) {
    this.activeTab = tabId;
    window.renderApp();
  },

  saveBusinessProfile() {
    const name = document.getElementById('set-cafe-name').value.trim();
    const branch = document.getElementById('set-cafe-branch').value.trim();
    const phone = document.getElementById('set-cafe-phone').value.trim();
    const email = document.getElementById('set-cafe-email').value.trim();
    const address = document.getElementById('set-cafe-address').value.trim();

    if (!name) { window.store.showToast('Nama usaha wajib diisi!', 'error'); return; }
    window.store.updateSettings({ name, branch, phone, email, address });
  },

  saveOpsSettings() {
    const taxRate = (Number(document.getElementById('set-tax-rate').value) || 10) / 100;
    const serviceRate = (Number(document.getElementById('set-service-rate').value) || 0) / 100;
    const tableCount = Number(document.getElementById('set-table-count').value) || 24;
    const lowStockThreshold = Number(document.getElementById('set-low-stock').value) || 15;
    const loyaltyTarget = Number(document.getElementById('set-loyalty-target').value) || 10;
    const monthlyOpex = Number(document.getElementById('set-monthly-opex').value) || 0;

    window.store.updateSettings({ tableCount, lowStockThreshold, loyaltyTarget, monthlyOpex }, taxRate, serviceRate);
  },

  saveAccountSettings() {
    const name = document.getElementById('set-user-name').value.trim();
    const email = document.getElementById('set-user-email').value.trim();
    const newPwd = document.getElementById('set-new-password').value;
    const confirmPwd = document.getElementById('set-confirm-password').value;

    if (!name || !email) { window.store.showToast('Nama dan email wajib diisi!', 'error'); return; }
    if (newPwd && newPwd !== confirmPwd) {
      window.store.showToast('Konfirmasi password tidak cocok!', 'error');
      return;
    }
    if (newPwd && newPwd.length < 8) {
      window.store.showToast('Password minimal 8 karakter!', 'error');
      return;
    }

    window.store.state.user.name = name;
    window.store.state.user.email = email;
    // Demo app has no backend; acknowledge the password change without
    // persisting a plaintext secret to localStorage.
    window.store.notify();
    window.store.showToast(
      newPwd ? 'Profil dan kata sandi akun berhasil diperbarui!' : 'Pengaturan akun berhasil disimpan!',
      'success'
    );
    ['set-current-password', 'set-new-password', 'set-confirm-password'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
  },

  savePaymentPreferences() {
    const select = document.querySelector('select[onchange="window.SettingsPage.setSettlement(this.value)"]');
    const cfg = { ...(window.store.state.paymentConfig || {}) };
    if (select) cfg.settlementSchedule = window.SettingsPage.settlementValue(select.value);
    window.store.updatePaymentConfig(cfg);
  },

  settlementValue(label) {
    if (String(label).includes('Pagi')) return 'morning';
    if (String(label).includes('Mingguan')) return 'weekly';
    return 'daily';
  },

  saveNotificationPreferences() {
    const phoneInput = document.getElementById('set-notif-phone');
    const phone = phoneInput ? phoneInput.value.trim() : (window.store.state.cafeInfo.phone || '');
    if (!phone) {
      window.store.showToast('Nomor WhatsApp pemilik wajib diisi!', 'danger');
      if (phoneInput) {
        phoneInput.setAttribute('aria-invalid', 'true');
        phoneInput.focus();
      }
      return;
    }
    window.store.updateNotificationConfig({ phone });
  },

  setSettlement(val) {
    if (window.store.updatePaymentConfig) {
      window.store.updatePaymentConfig({ settlementSchedule: window.SettingsPage.settlementValue(val) });
    }
  },

  togglePayment(key, val) {
    if (window.store.updatePaymentConfig) {
      window.store.updatePaymentConfig({ [key]: val });
    }
  },

  toggleNotif(key, val) {
    if (window.store.updateNotificationConfig) {
      window.store.updateNotificationConfig({ [key]: val });
    }
  }
};

window.SettingsPage = SettingsPage;
