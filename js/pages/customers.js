// KedaiPay Customer CRM Page — Full CRM with loyalty, segments, and stats
const CustomersPage = {
  searchQuery: '',
  filterSegment: 'all',
  currentPage: 1,
  perPage: 10,

  render(state) {
    const customers = state.customers || [];
    const today = window.KedaiDateHelpers.formatLocalDate(new Date());
    const thirtyDaysAgo = window.KedaiDateHelpers.daysAgo(29);

    // Filter
    let list = [...customers];
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      list = list.filter(c =>
        c.name.toLowerCase().includes(q) ||
        (c.email && c.email.toLowerCase().includes(q)) ||
        (c.phone && c.phone.includes(q))
      );
    }
    if (this.filterSegment !== 'all') {
      list = list.filter(c => (c.segment || 'baru') === this.filterSegment);
    }

    // KPI aggregates. lastVisit comes from successful transactions, not from a
    // customer field, so active counts stay in sync with the POS/CRM records.
    const totalCustomers = customers.length;
    const newToday = customers.filter(c => c.joinedDate === today).length;
    const statsByCustomer = {};
    customers.forEach(c => {
      statsByCustomer[c.id] = window.store.getCustomerStats
        ? window.store.getCustomerStats(c.id)
        : { totalSpent: c.totalSpent || 0, lastVisit: c.lastVisit || '' };
    });
    const activeCustomers = customers.filter(c => {
      const lastVisit = statsByCustomer[c.id].lastVisit;
      return lastVisit && lastVisit !== '-' && lastVisit >= thirtyDaysAgo;
    }).length;
    const totalSpend = customers.reduce((s, c) => s + (statsByCustomer[c.id].totalSpent || 0), 0);
    const avgSpend = totalCustomers > 0 ? Math.round(totalSpend / totalCustomers) : 0;
    const loyaltyTarget = state.cafeInfo.loyaltyTarget || 10;

    // Pagination
    const totalPages = Math.ceil(list.length / this.perPage) || 1;
    const page = Math.min(this.currentPage, totalPages);
    const pageStart = (page - 1) * this.perPage;
    const pageItems = list.slice(pageStart, pageStart + this.perPage);

    const segmentBadge = {
      vip: { class: 'badge-warning', label: '⭐ VIP' },
      reguler: { class: 'badge-primary', label: '🔵 Reguler' },
      baru: { class: 'badge-info', label: '🆕 Baru' },
      lapsed: { class: 'badge-danger', label: '😴 Lapsed' }
    };

    return `
      <div class="page-wrapper">
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.5rem; flex-wrap: wrap; gap: 1rem;">
          <div>
            <h1 style="font-size: 1.75rem; font-weight: 800; color: #111827; letter-spacing: -0.02em;">Data Pelanggan & CRM Cafe</h1>
            <p style="color: #6B7280; font-size: 0.875rem; margin-top: 0.25rem;">
              Kelola membership, loyalty stamp, segmentasi pelanggan, dan riwayat kunjungan.
            </p>
          </div>

          <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
            <button onclick="window.CustomersPage.exportCSV()" class="btn btn-secondary">
              ${window.Icons.download('w-4 h-4')}
              <span>Ekspor CSV</span>
            </button>
            <button onclick="window.CustomersPage.openAddModal()" class="btn btn-primary" style="box-shadow: 0 4px 12px rgba(15,118,110,0.25);">
              ${window.Icons.plus('w-4 h-4')}
              <span>Tambah Pelanggan</span>
            </button>
          </div>
        </div>

        <!-- KPI Cards -->
        <div class="grid-kpi" style="margin-bottom: 1.5rem;">
          <div class="card" style="padding: 1.25rem;">
            <div style="font-size: 0.75rem; font-weight: 700; color: #6B7280; text-transform: uppercase;">Total Pelanggan</div>
            <div style="font-size: 1.75rem; font-weight: 800; color: #0F766E; margin: 0.25rem 0;">${totalCustomers.toLocaleString('id-ID')}</div>
            <div style="font-size: 0.75rem; color: #6B7280;">anggota terdaftar</div>
          </div>
          <div class="card" style="padding: 1.25rem; border-left: 4px solid #10B981;">
            <div style="font-size: 0.75rem; font-weight: 700; color: #15803D; text-transform: uppercase;">Pelanggan Baru Hari Ini</div>
            <div style="font-size: 1.75rem; font-weight: 800; color: #15803D; margin: 0.25rem 0;">${newToday}</div>
            <div style="font-size: 0.75rem; color: #6B7280;">registrasi hari ini</div>
          </div>
          <div class="card" style="padding: 1.25rem; border-left: 4px solid #3B82F6;">
            <div style="font-size: 0.75rem; font-weight: 700; color: #1D4ED8; text-transform: uppercase;">Pelanggan Aktif (30 hari)</div>
            <div style="font-size: 1.75rem; font-weight: 800; color: #1D4ED8; margin: 0.25rem 0;">${activeCustomers}</div>
            <div style="font-size: 0.75rem; color: #6B7280;">kunjungan dalam 30 hari</div>
          </div>
          <div class="card" style="padding: 1.25rem;">
            <div style="font-size: 0.75rem; font-weight: 700; color: #6B7280; text-transform: uppercase;">Rata-rata Belanja</div>
            <div style="font-size: 1.5rem; font-weight: 800; color: #111827; margin: 0.25rem 0; letter-spacing: -0.02em;">${window.formatIDR(avgSpend)}</div>
            <div style="font-size: 0.75rem; color: #6B7280;">per pelanggan</div>
          </div>
        </div>

        <!-- Loyalty Program Banner -->
        <div style="background: linear-gradient(135deg, #134E4A 0%, #0F766E 60%, #0D9488 100%); border-radius: 16px; padding: 1.25rem 1.5rem; margin-bottom: 1.5rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
          <div style="color: white;">
            <div style="font-weight: 800; font-size: 1.0625rem; margin-bottom: 4px;">
              ☕ Program Loyalty Stamp — Beli ${loyaltyTarget - 1} Gratis 1!
            </div>
            <div style="font-size: 0.8125rem; opacity: 0.85;">
              Terhubung otomatis dengan nomor WhatsApp pelanggan saat scan QRIS di kasir.
              Stamp ter-rekam real-time setiap transaksi berhasil.
            </div>
          </div>
          <div style="display: flex; gap: 0.5rem;">
            <button onclick="window.store.showToast('Program loyalty sudah aktif dan berjalan!', 'success')" class="btn btn-sm" style="background: rgba(255,255,255,0.15); color: white; border: 1px solid rgba(255,255,255,0.3); font-weight: 600; white-space: nowrap;">
              ✅ Program Aktif
            </button>
            <button onclick="window.store.setRoute('settings')" class="btn btn-sm" style="background: white; color: #0F766E; font-weight: 700; white-space: nowrap;">
              Konfigurasi →
            </button>
          </div>
        </div>

        <!-- Filter Toolbar -->
        <div class="card" style="padding: 1.25rem; margin-bottom: 1.25rem;">
          <div style="display: flex; gap: 1rem; flex-wrap: wrap; align-items: center;">
            <div style="position: relative; flex: 1; min-width: 240px;">
              <input type="text"
                     placeholder="Cari nama, email, atau nomor telepon..."
                     value="${this.searchQuery}"
                     oninput="window.CustomersPage.setSearch(this.value)"
                     class="form-input"
                     style="padding-left: 2.5rem;" />
              <span style="position: absolute; left: 0.85rem; top: 50%; transform: translateY(-50%); color: #9CA3AF;">
                ${window.Icons.search('w-4 h-4')}
              </span>
            </div>

            <div style="display: flex; gap: 0.3rem; flex-wrap: wrap;">
              ${[
                ['all', 'Semua'],
                ['vip', '⭐ VIP'],
                ['reguler', '🔵 Reguler'],
                ['baru', '🆕 Baru'],
                ['lapsed', '😴 Lapsed']
              ].map(([val, label]) => `
                <button onclick="window.CustomersPage.setSegment('${val}')"
                        class="btn btn-sm"
                        style="font-weight: 600; font-size: 0.8125rem;
                               ${this.filterSegment === val ? 'background: #0F766E; color: white;' : 'background: #F3F4F6; color: #4B5563;'}">
                  ${label}
                </button>
              `).join('')}
            </div>
          </div>

          <div style="margin-top: 0.875rem; padding-top: 0.75rem; border-top: 1px solid #F3F4F6; font-size: 0.8125rem; color: #6B7280;">
            Menampilkan <strong style="color: #111827;">${pageItems.length}</strong> dari <strong style="color: #111827;">${list.length}</strong> pelanggan
          </div>
        </div>

        <!-- Customers Table -->
        <div class="card" style="overflow: hidden; margin-bottom: 1rem;">
          <div class="table-responsive">
            <table class="table-custom">
              <thead>
                <tr>
                  <th>Pelanggan</th>
                  <th>Kontak</th>
                  <th>Segmen</th>
                  <th>Loyalty Stamp</th>
                  <th>Total Belanja</th>
                  <th>Kunjungan</th>
                  <th>Bergabung</th>
                  <th style="text-align:center;">Aksi</th>
                </tr>
              </thead>
              <tbody>
                ${pageItems.length === 0 ? `
                  <tr>
                    <td colspan="8" style="text-align: center; padding: 3rem; color: #9CA3AF;">
                      <div style="font-size: 2.5rem; margin-bottom: 0.75rem;">👥</div>
                      ${customers.length === 0
                        ? `<div style="font-weight: 700; color: #374151; margin-bottom: 0.5rem;">Belum ada pelanggan terdaftar.</div>
                           <div style="margin-bottom: 1rem; font-size: 0.875rem;">Tambahkan pelanggan pertama Anda atau daftarkan mereka saat transaksi di kasir POS.</div>
                           <button onclick="window.CustomersPage.openAddModal()" class="btn btn-primary">+ Tambah Pelanggan Pertama</button>`
                        : 'Tidak ada pelanggan yang cocok dengan filter ini.'
                      }
                    </td>
                  </tr>
                ` : pageItems.map(cust => {
                  const stats = window.store.getCustomerStats ? window.store.getCustomerStats(cust.id) : { totalSpent: cust.totalSpent || 0, visitCount: cust.visitCount || 0 };
                  const stamps = cust.stamps || 0;
                  const stampPct = Math.min((stamps / loyaltyTarget) * 100, 100);
                  const seg = segmentBadge[cust.segment || 'baru'] || segmentBadge.baru;
                  const maskedPhone = cust.waConsent
                    ? cust.phone
                    : (cust.phone ? cust.phone.slice(0, 4) + '****' + cust.phone.slice(-2) : '-');

                  return `
                    <tr style="cursor: pointer;" onclick="window.CustomersPage.openDetailModal('${cust.id}')">
                      <td>
                        <div style="display: flex; align-items: center; gap: 0.75rem;">
                          <div style="width: 38px; height: 38px; border-radius: 50%; background: linear-gradient(135deg, #0F766E, #14B8A6); display: flex; align-items: center; justify-content: center; color: white; font-weight: 800; font-size: 1rem; flex-shrink: 0;">
                            ${cust.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div style="font-weight: 700; color: #111827; font-size: 0.875rem;">${cust.name}</div>
                            ${cust.notes ? `<div style="font-size: 0.7rem; color: #9CA3AF; max-width: 140px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${cust.notes}</div>` : ''}
                          </div>
                        </div>
                      </td>
                      <td>
                        <div style="font-size: 0.8125rem; color: #374151;">${maskedPhone}</div>
                        ${cust.email ? `<div style="font-size: 0.75rem; color: #6B7280;">${cust.email}</div>` : ''}
                        ${cust.waConsent ? `<span style="font-size: 0.65rem; color: #16A34A; font-weight: 600;">✅ WhatsApp OK</span>` : `<span style="font-size: 0.65rem; color: #9CA3AF;">No WA consent</span>`}
                      </td>
                      <td>
                        <span class="badge ${seg.class}" style="font-size: 0.75rem;">${seg.label}</span>
                      </td>
                      <td>
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                          <div style="flex: 1; height: 6px; background: #F3F4F6; border-radius: 999px; overflow: hidden; min-width: 60px;">
                            <div style="height: 100%; background: ${stampPct >= 100 ? '#16A34A' : '#0F766E'}; border-radius: 999px; width: ${stampPct}%;"></div>
                          </div>
                          <span style="font-size: 0.75rem; font-weight: 700; color: ${stamps >= loyaltyTarget ? '#16A34A' : '#374151'}; white-space: nowrap;">
                            ${stamps}/${loyaltyTarget}
                            ${stamps >= loyaltyTarget ? '🎉' : ''}
                          </span>
                        </div>
                      </td>
                      <td>
                        <div style="font-weight: 700; color: #0F766E; font-size: 0.875rem;">${window.formatIDR(stats.totalSpent || 0)}</div>
                      </td>
                      <td style="text-align: center;">
                        <span style="font-weight: 700; color: #374151;">${stats.visitCount || 0}</span>
                        <span style="font-size: 0.75rem; color: #6B7280;"> kali</span>
                      </td>
                      <td style="font-size: 0.8125rem; color: #6B7280; white-space: nowrap;">${cust.joinedDate || '-'}</td>
                      <td style="text-align: center;" onclick="event.stopPropagation()">
                        <div style="display: flex; gap: 0.3rem; justify-content: center;">
                          <button onclick="window.CustomersPage.openDetailModal('${cust.id}')" class="btn btn-sm btn-secondary" style="padding: 0.3rem 0.6rem; font-size: 0.75rem;">
                            Detail
                          </button>
                          <button onclick="window.CustomersPage.addStamp('${cust.id}')" class="btn btn-sm" style="background: #D1FAE5; color: #065F46; border: 1px solid #A7F3D0; padding: 0.3rem 0.6rem; font-size: 0.75rem;" title="Tambah 1 stamp">
                            +☕
                          </button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Pagination -->
        ${totalPages > 1 ? `
          <div style="display: flex; justify-content: center; align-items: center; gap: 0.4rem; flex-wrap: wrap;">
            <button onclick="window.CustomersPage.setPage(${page - 1})" class="btn btn-secondary btn-sm" ${page <= 1 ? 'disabled' : ''}>← Prev</button>
            ${Array.from({length: Math.min(totalPages, 7)}, (_, i) => {
              const pg = i + 1;
              return `<button onclick="window.CustomersPage.setPage(${pg})"
                              class="btn btn-sm"
                              style="${pg === page ? 'background:#0F766E;color:white;' : 'background:#F3F4F6;color:#374151;'} font-weight:600;">
                        ${pg}
                      </button>`;
            }).join('')}
            <button onclick="window.CustomersPage.setPage(${page + 1})" class="btn btn-secondary btn-sm" ${page >= totalPages ? 'disabled' : ''}>Next →</button>
          </div>
        ` : ''}

        <!-- Modal Root -->
        <div id="customer-modal-root"></div>
      </div>
    `;
  },

  setSearch(val) { this.searchQuery = val; this.currentPage = 1; window.renderApp(); },
  setSegment(val) { this.filterSegment = val; this.currentPage = 1; window.renderApp(); },
  setPage(pg) {
    const list = window.store.state.customers || [];
    const totalPages = Math.ceil(list.length / this.perPage) || 1;
    this.currentPage = Math.max(1, Math.min(pg, totalPages));
    window.renderApp();
  },

  addStamp(custId) {
    const cust = (window.store.state.customers || []).find(c => c.id === custId);
    if (!cust) return;
    const result = window.store.addLoyaltyStamp(custId);
    if (!result) return;
    if (result.reachedReward) {
      window.store.showToast(`🎉 ${cust.name} mencapai reward! Berikan 1 kopi gratis.`, 'success');
    } else {
      window.store.showToast(`☕ Stamp ditambahkan untuk ${cust.name} (${result.stamps}/${result.target})`, 'success');
    }
  },

  exportCSV() {
    const list = window.store.state.customers || [];
    const headers = ['ID', 'Nama', 'Telepon', 'Email', 'Segmen', 'Loyalty Stamp', 'WhatsApp Consent', 'Bergabung', 'Terakhir Kunjungan'];
    let csv = headers.join(',') + '\n';
    list.forEach(c => {
      csv += `"${c.id}","${c.name}","${c.waConsent ? c.phone : '(masked)'}","${c.email || ''}","${c.segment || 'baru'}",${c.stamps || 0},${c.waConsent ? 'Ya' : 'Tidak'},"${c.joinedDate || ''}","${c.lastVisit || ''}"\n`;
    });
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', `KedaiPay_Pelanggan_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.store.showToast('Data pelanggan berhasil diunduh dalam format CSV!', 'success');
  },

  openAddModal() {
    const modalRoot = document.getElementById('customer-modal-root');
    if (!modalRoot) return;

    modalRoot.innerHTML = `
      <div class="modal-overlay active" id="cust-add-overlay" onclick="event.target===this&&this.remove()">
        <div class="modal-dialog" style="max-width: 500px;">
          <div style="padding: 1.25rem 1.5rem; background: linear-gradient(135deg, #134E4A, #0F766E); color: white; display: flex; justify-content: space-between; align-items: center; border-radius: 16px 16px 0 0;">
            <div style="font-weight: 800; font-size: 1.125rem;">Tambah Pelanggan Baru</div>
            <button onclick="document.getElementById('cust-add-overlay').remove()" style="background:rgba(255,255,255,0.15);border:none;color:white;cursor:pointer;border-radius:8px;padding:0.4rem;">
              ${window.Icons.x('w-5 h-5')}
            </button>
          </div>

          <form onsubmit="event.preventDefault(); window.CustomersPage.saveNewCustomer();" style="padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem;">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div style="grid-column: 1 / -1;">
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Nama Pelanggan *</label>
                <input type="text" id="cust-name" required placeholder="Nama lengkap" class="form-input" />
              </div>

              <div>
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Nomor WhatsApp *</label>
                <input type="tel" id="cust-phone" required placeholder="08xx-xxxx-xxxx" class="form-input" />
              </div>

              <div>
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Email (opsional)</label>
                <input type="email" id="cust-email" placeholder="email@contoh.com" class="form-input" />
              </div>

              <div>
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Segmen Pelanggan</label>
                <select id="cust-segment" class="form-select">
                  <option value="baru">🆕 Baru</option>
                  <option value="reguler">🔵 Reguler</option>
                  <option value="vip">⭐ VIP</option>
                </select>
              </div>

              <div style="display: flex; align-items: center; gap: 0.75rem; padding: 0.875rem; background: #F0FDF4; border-radius: 10px; border: 1px solid #BBF7D0;">
                <input type="checkbox" id="cust-wa-consent" checked style="width: 18px; height: 18px; accent-color: #0F766E; flex-shrink: 0;" />
                <label for="cust-wa-consent" style="font-size: 0.8125rem; font-weight: 600; color: #374151; cursor: pointer;">
                  Setuju dikirim notifikasi WhatsApp (struk, promo, loyalty)
                </label>
              </div>

              <div style="grid-column: 1 / -1;">
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Catatan (opsional)</label>
                <input type="text" id="cust-notes" placeholder="Misal: Alergi susu, suka black coffee" class="form-input" />
              </div>
            </div>

            <div style="display: flex; gap: 0.75rem; margin-top: 0.25rem;">
              <button type="button" onclick="document.getElementById('cust-add-overlay').remove()" class="btn btn-secondary" style="flex: 1;">Batal</button>
              <button type="submit" class="btn btn-primary" style="flex: 2; font-weight: 700;">Daftarkan Pelanggan</button>
            </div>
          </form>
        </div>
      </div>
    `;
  },

  saveNewCustomer() {
    const name = document.getElementById('cust-name').value.trim();
    const phone = document.getElementById('cust-phone').value.trim();
    const email = document.getElementById('cust-email').value.trim();
    const segment = document.getElementById('cust-segment').value;
    const waConsent = document.getElementById('cust-wa-consent').checked;
    const notes = document.getElementById('cust-notes').value.trim();

    if (!name || !phone) {
      window.store.showToast('Nama dan nomor WhatsApp wajib diisi!', 'error');
      return;
    }

    if (window.store.addCustomer) {
      window.store.addCustomer({ name, phone, email, segment, waConsent, notes });
    }

    document.getElementById('cust-add-overlay')?.remove();
    window.store.showToast(`Pelanggan "${name}" berhasil didaftarkan! 🎉`, 'success');
    window.renderApp();
  },

  openDetailModal(custId) {
    const cust = (window.store.state.customers || []).find(c => c.id === custId);
    if (!cust) return;

    const modalRoot = document.getElementById('customer-modal-root');
    if (!modalRoot) return;

    const stats = window.store.getCustomerStats ? window.store.getCustomerStats(custId) : { totalSpent: 0, visitCount: 0, transactions: [] };
    const loyaltyTarget = window.store.state.cafeInfo.loyaltyTarget || 10;
    const stamps = cust.stamps || 0;
    const seg = { vip: '⭐ VIP', reguler: '🔵 Reguler', baru: '🆕 Baru', lapsed: '😴 Lapsed' };

    // Render loyalty stamps grid
    const stampsGrid = Array.from({ length: loyaltyTarget }, (_, i) => `
      <div style="width: 32px; height: 32px; border-radius: 50%; border: 2px solid ${i < stamps ? '#0F766E' : '#E5E7EB'};
                  background: ${i < stamps ? '#D1FAE5' : 'white'}; display: flex; align-items: center; justify-content: center;
                  font-size: ${i < stamps ? '1.1rem' : '0.75rem'}; color: ${i < stamps ? '#0F766E' : '#D1D5DB'}; flex-shrink: 0;">
        ${i < stamps ? '☕' : '·'}
      </div>
    `).join('');

    // Recent transactions by customer
    const custTrx = (stats.transactions || []).slice(0, 5);

    modalRoot.innerHTML = `
      <div class="modal-overlay active" id="cust-detail-overlay" onclick="event.target===this&&this.remove()">
        <div class="modal-dialog" style="max-width: 540px;">
          <div style="padding: 1.25rem 1.5rem; background: linear-gradient(135deg, #134E4A, #0F766E); color: white; display: flex; justify-content: space-between; align-items: center; border-radius: 16px 16px 0 0;">
            <div style="display: flex; align-items: center; gap: 0.875rem;">
              <div style="width: 44px; height: 44px; border-radius: 50%; background: rgba(255,255,255,0.2); display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 1.25rem;">
                ${cust.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <div style="font-weight: 800; font-size: 1.125rem;">${cust.name}</div>
                <div style="font-size: 0.75rem; color: #A7F3D0;">${seg[cust.segment || 'baru'] || cust.segment}</div>
              </div>
            </div>
            <button onclick="document.getElementById('cust-detail-overlay').remove()" style="background:rgba(255,255,255,0.15);border:none;color:white;cursor:pointer;border-radius:8px;padding:0.4rem;">
              ${window.Icons.x('w-5 h-5')}
            </button>
          </div>

          <div style="padding: 1.5rem; overflow-y: auto; max-height: 70vh;">
            <!-- Contact Info -->
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-bottom: 1.25rem; font-size: 0.8125rem;">
              <div style="background: #F9FAFB; border-radius: 8px; padding: 0.75rem;">
                <span style="color: #6B7280; display: block; font-size: 0.75rem; margin-bottom: 2px;">Nomor WhatsApp</span>
                <strong>${cust.waConsent ? cust.phone : '(tersembunyi — no consent)'}</strong>
                ${cust.waConsent ? '<div style="font-size:0.65rem;color:#16A34A;margin-top:2px;">✅ Consent aktif</div>' : ''}
              </div>
              <div style="background: #F9FAFB; border-radius: 8px; padding: 0.75rem;">
                <span style="color: #6B7280; display: block; font-size: 0.75rem; margin-bottom: 2px;">Email</span>
                <strong>${cust.email || '(tidak diisi)'}</strong>
              </div>
              <div style="background: #F9FAFB; border-radius: 8px; padding: 0.75rem;">
                <span style="color: #6B7280; display: block; font-size: 0.75rem; margin-bottom: 2px;">Total Belanja</span>
                <strong style="color: #0F766E;">${window.formatIDR(stats.totalSpent || 0)}</strong>
              </div>
              <div style="background: #F9FAFB; border-radius: 8px; padding: 0.75rem;">
                <span style="color: #6B7280; display: block; font-size: 0.75rem; margin-bottom: 2px;">Total Kunjungan</span>
                <strong>${stats.visitCount || 0} kali</strong>
              </div>
              <div style="background: #F9FAFB; border-radius: 8px; padding: 0.75rem;">
                <span style="color: #6B7280; display: block; font-size: 0.75rem; margin-bottom: 2px;">Bergabung Sejak</span>
                <strong>${cust.joinedDate || '-'}</strong>
              </div>
              <div style="background: #F9FAFB; border-radius: 8px; padding: 0.75rem;">
                <span style="color: #6B7280; display: block; font-size: 0.75rem; margin-bottom: 2px;">Kunjungan Terakhir</span>
                <strong>${cust.lastVisit || '-'}</strong>
              </div>
            </div>
            ${cust.notes ? `<div style="background: #FFFBEB; border: 1px solid #FCD34D; border-radius: 8px; padding: 0.75rem; font-size: 0.8125rem; color: #92400E; margin-bottom: 1.25rem;">📝 ${cust.notes}</div>` : ''}

            <!-- Loyalty Stamps -->
            <div style="margin-bottom: 1.25rem;">
              <div style="font-weight: 700; font-size: 0.875rem; color: #111827; margin-bottom: 0.75rem;">
                ☕ Program Loyalty — ${stamps}/${loyaltyTarget} Stamp
                ${stamps >= loyaltyTarget ? '<span style="color:#16A34A;"> 🎉 Reward Tersedia!</span>' : ''}
              </div>
              <div style="display: flex; flex-wrap: wrap; gap: 6px;">
                ${stampsGrid}
              </div>
              <div style="font-size: 0.75rem; color: #6B7280; margin-top: 6px;">
                ${stamps >= loyaltyTarget
                  ? '🎉 Pelanggan berhak mendapat 1 kopi gratis!'
                  : `Butuh ${loyaltyTarget - stamps} stamp lagi untuk reward.`
                }
              </div>
            </div>

            <!-- Recent Transactions -->
            ${custTrx.length > 0 ? `
              <div>
                <div style="font-weight: 700; font-size: 0.875rem; color: #111827; margin-bottom: 0.75rem;">🧾 Transaksi Terakhir</div>
                <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                  ${custTrx.map(trx => `
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.625rem; background: #F9FAFB; border-radius: 8px; font-size: 0.8125rem;">
                      <div>
                        <div style="font-weight: 700; font-family: monospace; color: #374151;">${trx.id}</div>
                        <div style="font-size: 0.7rem; color: #6B7280;">${trx.date ? trx.date.slice(0, 16) : ''} · ${trx.paymentMethod}</div>
                      </div>
                      <div style="font-weight: 700; color: #0F766E;">${window.formatIDR(trx.total)}</div>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : `
              <div style="text-align: center; color: #9CA3AF; padding: 1rem; font-size: 0.875rem;">
                Belum ada riwayat transaksi tercatat untuk pelanggan ini.
              </div>
            `}

            <!-- Actions -->
            <div style="display: flex; gap: 0.5rem; margin-top: 1.25rem; padding-top: 1rem; border-top: 1px solid #F3F4F6; flex-wrap: wrap;">
              <button onclick="window.CustomersPage.addStamp('${cust.id}'); document.getElementById('cust-detail-overlay').remove();"
                      class="btn btn-sm" style="background: #D1FAE5; color: #065F46; border: 1px solid #A7F3D0; flex: 1; font-weight: 700;">
                ☕ Tambah 1 Stamp
              </button>
              ${cust.waConsent ? `
                <button onclick="window.store.showToast('Pesan WhatsApp dikirim ke ${cust.name}!', 'success')"
                        class="btn btn-sm" style="background: #DCFCE7; color: #15803D; border: 1px solid #BBF7D0; flex: 1; font-weight: 700;">
                  📱 Kirim WhatsApp
                </button>
              ` : ''}
              <button onclick="document.getElementById('cust-detail-overlay').remove()" class="btn btn-primary btn-sm" style="flex: 1;">
                Tutup
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }
};

window.CustomersPage = CustomersPage;
