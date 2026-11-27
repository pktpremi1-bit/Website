// KedaiPay Settings Component
const SettingsPage = {
  activeTab: 'business',

  render(state) {
    const cafe = state.cafeInfo;
    const user = state.user;

    const tabs = [
      { id: 'business', label: 'Profil Bisnis & Cafe' },
      { id: 'cafe-ops', label: 'Operasional & Pajak' },
      { id: 'account', label: 'Akun & Barista Kasir' },
      { id: 'payments', label: 'Preferensi Pembayaran' },
      { id: 'notifications', label: 'Notifikasi & WhatsApp' }
    ];

    return `
      <div class="page-wrapper">
        <!-- Header -->
        <div style="margin-bottom: 1.5rem;">
          <h1 style="font-size: 1.75rem; font-weight: 800; color: #111827;">Pengaturan Sistem & Cafe</h1>
          <p style="color: #6B7280; font-size: 0.875rem; margin-top: 0.25rem;">
            Konfigurasi profil usaha, tarif pajak PB1, integrasi QRIS, dan akun staf kasir.
          </p>
        </div>

        <!-- Navigation Tabs -->
        <div style="display: flex; gap: 0.5rem; border-bottom: 1px solid #E5E7EB; margin-bottom: 1.5rem; overflow-x: auto; padding-bottom: 2px;">
          ${tabs.map(tab => `
            <button onclick="window.SettingsPage.setTab('${tab.id}')" 
                    class="btn btn-sm" 
                    style="font-size: 0.875rem; font-weight: 600; padding: 0.6rem 1rem; border-radius: 8px 8px 0 0; border-bottom: 2px solid ${this.activeTab === tab.id ? '#0F766E' : 'transparent'}; background: ${this.activeTab === tab.id ? 'white' : 'transparent'}; color: ${this.activeTab === tab.id ? '#0F766E' : '#6B7280'};">
              ${tab.label}
            </button>
          `).join('')}
        </div>

        <!-- Tab 1: Business Profile -->
        ${this.activeTab === 'business' ? `
          <div class="card" style="padding: 1.75rem; max-width: 800px;">
            <h3 style="font-size: 1.125rem; font-weight: 700; color: #111827; margin-bottom: 1.25rem;">Identitas Usaha UMKM</h3>
            
            <form onsubmit="event.preventDefault(); window.SettingsPage.saveBusinessProfile();" style="display: flex; flex-direction: column; gap: 1.25rem;">
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <div>
                  <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Nama Usaha / Brand *</label>
                  <input type="text" id="set-cafe-name" value="${cafe.name}" required class="form-input" />
                </div>
                <div>
                  <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Cabang / Lokasi</label>
                  <input type="text" id="set-cafe-branch" value="${cafe.branch}" class="form-input" />
                </div>
              </div>

              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <div>
                  <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Nomor Telepon / WhatsApp Cafe</label>
                  <input type="text" id="set-cafe-phone" value="${cafe.phone}" class="form-input" />
                </div>
                <div>
                  <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Email Usaha</label>
                  <input type="email" id="set-cafe-email" value="${cafe.email}" class="form-input" />
                </div>
              </div>

              <div>
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Alamat Lengkap Cafe</label>
                <textarea id="set-cafe-address" rows="3" class="form-input">${cafe.address}</textarea>
              </div>

              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <div>
                  <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">NPWP Usaha (Opsional)</label>
                  <input type="text" value="31.829.492.1-012.000" class="form-input" />
                </div>
                <div>
                  <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Mata Uang Default</label>
                  <input type="text" value="IDR (Rupiah Indonesia)" disabled class="form-input" style="background: #F3F4F6;" />
                </div>
              </div>

              <div style="margin-top: 0.5rem;">
                <button type="submit" class="btn btn-primary" style="font-weight: 700; padding: 0.75rem 1.5rem;">
                  Simpan Perubahan Profil
                </button>
              </div>
            </form>
          </div>
        ` : ''}

        <!-- Tab 2: Cafe Operations & Tax -->
        ${this.activeTab === 'cafe-ops' ? `
          <div class="card" style="padding: 1.75rem; max-width: 800px;">
            <h3 style="font-size: 1.125rem; font-weight: 700; color: #111827; margin-bottom: 1.25rem;">Konfigurasi Kasir & Pajak Daerah</h3>

            <form onsubmit="event.preventDefault(); window.SettingsPage.saveOpsSettings();" style="display: flex; flex-direction: column; gap: 1.25rem;">
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <div>
                  <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Pajak Restoran PB1 (%)</label>
                  <input type="number" id="set-tax-rate" step="1" value="${(cafe.taxRate * 100) || 10}" class="form-input" />
                  <span style="font-size: 0.7rem; color: #6B7280; margin-top: 2px; display: block;">Standar pajak makanan & minuman daerah adalah 10%.</span>
                </div>
                <div>
                  <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Service Charge (%)</label>
                  <input type="number" id="set-service-rate" step="1" value="${(cafe.serviceRate * 100) || 5}" class="form-input" />
                  <span style="font-size: 0.7rem; color: #6B7280; margin-top: 2px; display: block;">Biaya layanan tambahan jika ada.</span>
                </div>
              </div>

              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                <div>
                  <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Jumlah Total Meja Cafe</label>
                  <input type="number" id="set-table-count" value="${cafe.tableCount || 24}" class="form-input" />
                </div>
                <div>
                  <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Jam Operasional</label>
                  <input type="text" value="08:00 - 23:00 WIB" class="form-input" />
                </div>
              </div>

              <div style="margin-top: 0.5rem;">
                <button type="submit" class="btn btn-primary" style="font-weight: 700; padding: 0.75rem 1.5rem;">
                  Simpan Pengaturan Kasir
                </button>
              </div>
            </form>
          </div>
        ` : ''}

        <!-- Tab 3: Account & Staff -->
        ${this.activeTab === 'account' ? `
          <div class="card" style="padding: 1.75rem; max-width: 800px;">
            <h3 style="font-size: 1.125rem; font-weight: 700; color: #111827; margin-bottom: 1.25rem;">Akun Pemilik & Staf Kasir</h3>

            <div style="display: flex; align-items: center; gap: 1rem; padding-bottom: 1.25rem; border-bottom: 1px solid #E5E7EB; margin-bottom: 1.25rem;">
              <img src="${user.avatar}" alt="${user.name}" style="width: 56px; height: 56px; border-radius: 50%; object-fit: cover;" />
              <div>
                <div style="font-weight: 700; font-size: 1rem; color: #111827;">${user.name}</div>
                <div style="font-size: 0.8125rem; color: #0F766E; font-weight: 600;">${user.role} • ${user.email}</div>
              </div>
            </div>

            <div style="font-size: 0.875rem; font-weight: 700; color: #111827; margin-bottom: 0.75rem;">Daftar Akun Kasir Aktif:</div>
            <div style="display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 1.5rem;">
              <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem; background: #F9FAFB; border-radius: 8px;">
                <div>
                  <strong>Jodi Pramana</strong>
                  <div style="font-size: 0.75rem; color: #6B7280;">Barista Shift Pagi (08:00 - 16:00)</div>
                </div>
                <span class="badge badge-success">Aktif</span>
              </div>
              <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem; background: #F9FAFB; border-radius: 8px;">
                <div>
                  <strong>Maya Anggraini</strong>
                  <div style="font-size: 0.75rem; color: #6B7280;">Kasir Shift Malam (16:00 - 23:00)</div>
                </div>
                <span class="badge badge-success">Aktif</span>
              </div>
            </div>

            <button onclick="window.store.showToast('Fitur penambahan staf multi-kasir aktif pada paket Bisnis!', 'success')" class="btn btn-secondary btn-sm">
              + Tambah Staf Barista Baru
            </button>
          </div>
        ` : ''}

        <!-- Tab 4: Payments -->
        ${this.activeTab === 'payments' ? `
          <div class="card" style="padding: 1.75rem; max-width: 800px;">
            <h3 style="font-size: 1.125rem; font-weight: 700; color: #111827; margin-bottom: 1.25rem;">Preferensi Pembayaran Digital</h3>

            <div style="display: flex; flex-direction: column; gap: 1.25rem;">
              <div style="display: flex; justify-content: space-between; align-items: center; padding: 1rem; border: 1px solid #E5E7EB; border-radius: 12px;">
                <div>
                  <div style="font-weight: 700; color: #111827;">QRIS Dinamis Otomatis</div>
                  <div style="font-size: 0.75rem; color: #6B7280;">Hasilkan kode QRIS unik dengan nominal tagihan instan untuk setiap struk kasir.</div>
                </div>
                <input type="checkbox" checked style="width: 20px; height: 20px; accent-color: #0F766E;" />
              </div>

              <div style="display: flex; justify-content: space-between; align-items: center; padding: 1rem; border: 1px solid #E5E7EB; border-radius: 12px;">
                <div>
                  <div style="font-weight: 700; color: #111827;">Buka Laci Kasir (Cash Drawer) Otomatis</div>
                  <div style="font-size: 0.75rem; color: #6B7280;">Kirim sinyal trigger ke laci uang kasir saat pembayaran tunai berhasil.</div>
                </div>
                <input type="checkbox" checked style="width: 20px; height: 20px; accent-color: #0F766E;" />
              </div>

              <div style="display: flex; justify-content: space-between; align-items: center; padding: 1rem; border: 1px solid #E5E7EB; border-radius: 12px;">
                <div>
                  <div style="font-weight: 700; color: #111827;">Jadwal Settlement Penarikan Dana</div>
                  <div style="font-size: 0.75rem; color: #6B7280;">Pencairan otomatis ke rekening BCA / Mandiri / BRI / BNI Anda.</div>
                </div>
                <select class="form-select" style="width: auto;">
                  <option selected>Harian Setiap Pukul 23:59 (H+0)</option>
                  <option>Setiap Pagi Pukul 07:00</option>
                  <option>Mingguan (Setiap Hari Senin)</option>
                </select>
              </div>
            </div>

            <div style="margin-top: 1.5rem;">
              <button onclick="window.store.showToast('Preferensi pembayaran digital berhasil disimpan!', 'success')" class="btn btn-primary" style="font-weight: 700;">
                Simpan Preferensi
              </button>
            </div>
          </div>
        ` : ''}

        <!-- Tab 5: Notifications -->
        ${this.activeTab === 'notifications' ? `
          <div class="card" style="padding: 1.75rem; max-width: 800px;">
            <h3 style="font-size: 1.125rem; font-weight: 700; color: #111827; margin-bottom: 1.25rem;">Pengaturan Notifikasi & WhatsApp Struk</h3>

            <div style="display: flex; flex-direction: column; gap: 1rem;">
              <label style="display: flex; align-items: center; gap: 0.75rem; font-size: 0.875rem; cursor: pointer;">
                <input type="checkbox" checked style="width: 18px; height: 18px; accent-color: #0F766E;" />
                <span>Kirim ringkasan omset harian ke WhatsApp pemilik cafe setiap tutup kasir malam (23:00)</span>
              </label>

              <label style="display: flex; align-items: center; gap: 0.75rem; font-size: 0.875rem; cursor: pointer;">
                <input type="checkbox" checked style="width: 18px; height: 18px; accent-color: #0F766E;" />
                <span>Peringatan instan jika stok biji kopi, susu, atau menu utama di bawah 15 unit</span>
              </label>

              <label style="display: flex; align-items: center; gap: 0.75rem; font-size: 0.875rem; cursor: pointer;">
                <input type="checkbox" checked style="width: 18px; height: 18px; accent-color: #0F766E;" />
                <span>Kirim e-receipt (struk digital) otomatis via WhatsApp ke nomor pelanggan yang meminta</span>
              </label>
            </div>

            <div style="margin-top: 1.5rem;">
              <button onclick="window.store.showToast('Pengaturan notifikasi berhasil diperbarui!', 'success')" class="btn btn-primary" style="font-weight: 700;">
                Simpan Pengaturan Notifikasi
              </button>
            </div>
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
    const name = document.getElementById('set-cafe-name').value;
    const branch = document.getElementById('set-cafe-branch').value;
    const phone = document.getElementById('set-cafe-phone').value;
    const email = document.getElementById('set-cafe-email').value;
    const address = document.getElementById('set-cafe-address').value;

    window.store.updateSettings({ name, branch, phone, email, address });
  },

  saveOpsSettings() {
    const taxRate = (Number(document.getElementById('set-tax-rate').value) || 10) / 100;
    const serviceRate = (Number(document.getElementById('set-service-rate').value) || 5) / 100;
    const tableCount = Number(document.getElementById('set-table-count').value) || 24;

    window.store.updateSettings({ tableCount }, taxRate, serviceRate);
  }
};

window.SettingsPage = SettingsPage;
