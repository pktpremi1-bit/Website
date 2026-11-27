// KedaiPay Transactions Management Page
const TransactionsPage = {
  searchQuery: '',
  filterMethod: 'all',
  filterStatus: 'all',
  currentPage: 1,
  perPage: 15,

  render(state) {
    let list = [...state.transactions];

    // Filter by search
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      list = list.filter(t =>
        t.id.toLowerCase().includes(q) ||
        t.customer.toLowerCase().includes(q) ||
        (t.paymentRef && t.paymentRef.toLowerCase().includes(q))
      );
    }

    // Filter by payment method
    if (this.filterMethod !== 'all') {
      list = list.filter(t => t.paymentMethod.toLowerCase().includes(this.filterMethod.toLowerCase()));
    }

    // Filter by status
    if (this.filterStatus !== 'all') {
      list = list.filter(t => t.status.toLowerCase().includes(this.filterStatus.toLowerCase()));
    }

    // Totals from filtered list (single source of truth)
    const totalVolume = list.reduce((sum, t) => sum + (t.status === 'Berhasil' ? t.total : 0), 0);
    const successCount = list.filter(t => t.status === 'Berhasil').length;
    const pendingCount = list.filter(t => t.status === 'Pending').length;
    const failedCount = list.filter(t => t.status !== 'Berhasil' && t.status !== 'Pending').length;

    // Pagination
    const totalPages = Math.ceil(list.length / this.perPage) || 1;
    const page = Math.min(this.currentPage, totalPages);
    const pageStart = (page - 1) * this.perPage;
    const pageItems = list.slice(pageStart, pageStart + this.perPage);

    const methodBadge = {
      QRIS: 'badge-primary',
      'E-Wallet': 'badge-info',
      Cash: 'badge-warning',
      'Bank Transfer': 'badge-info'
    };

    return `
      <div class="page-wrapper">
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.5rem; flex-wrap: wrap; gap: 1rem;">
          <div>
            <h1 style="font-size: 1.75rem; font-weight: 800; color: #111827; letter-spacing: -0.02em;">Riwayat & Manajemen Transaksi</h1>
            <p style="color: #6B7280; font-size: 0.875rem; margin-top: 0.25rem;">
              Seluruh transaksi kasir, QRIS, e-wallet, dan tunai secara real-time.
            </p>
          </div>

          <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
            <button onclick="window.TransactionsPage.exportCSV()" class="btn btn-secondary">
              ${window.Icons.download('w-4 h-4')}
              <span>Ekspor CSV</span>
            </button>
            <button onclick="window.store.setRoute('pos')" class="btn btn-primary">
              ${window.Icons.plus('w-4 h-4')}
              <span>Transaksi Baru</span>
            </button>
          </div>
        </div>

        <!-- Summary Stats Row -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 1rem; margin-bottom: 1.25rem;">
          <div class="card" style="padding: 1rem 1.25rem;">
            <div style="font-size: 0.75rem; font-weight: 700; color: #6B7280; text-transform: uppercase;">Total Omset (Filter)</div>
            <div style="font-size: 1.375rem; font-weight: 800; color: #0F766E; margin: 0.2rem 0;">${window.formatIDR(totalVolume)}</div>
            <div style="font-size: 0.7rem; color: #9CA3AF;">dari transaksi berhasil</div>
          </div>
          <div class="card" style="padding: 1rem 1.25rem;">
            <div style="font-size: 0.75rem; font-weight: 700; color: #15803D; text-transform: uppercase;">Berhasil</div>
            <div style="font-size: 1.375rem; font-weight: 800; color: #111827; margin: 0.2rem 0;">${successCount}</div>
            <div style="font-size: 0.7rem; color: #9CA3AF;">transaksi lunas</div>
          </div>
          <div class="card" style="padding: 1rem 1.25rem;">
            <div style="font-size: 0.75rem; font-weight: 700; color: #B45309; text-transform: uppercase;">Pending</div>
            <div style="font-size: 1.375rem; font-weight: 800; color: #111827; margin: 0.2rem 0;">${pendingCount}</div>
            <div style="font-size: 0.7rem; color: #9CA3AF;">menunggu konfirmasi</div>
          </div>
          <div class="card" style="padding: 1rem 1.25rem;">
            <div style="font-size: 0.75rem; font-weight: 700; color: #B91C1C; text-transform: uppercase;">Gagal / Batal</div>
            <div style="font-size: 1.375rem; font-weight: 800; color: #111827; margin: 0.2rem 0;">${failedCount}</div>
            <div style="font-size: 0.7rem; color: #9CA3AF;">dibatalkan atau gagal</div>
          </div>
        </div>

        <!-- Filter Toolbar -->
        <div class="card" style="padding: 1.25rem; margin-bottom: 1.25rem;">
          <div class="grid-trx-filters" style="gap: 1rem; align-items: center;">
            <!-- Search -->
            <div style="position: relative;">
              <input type="text"
                     id="trx-search-input"
                     placeholder="Cari ID, nama pelanggan, atau ref transaksi..."
                     value="${this.searchQuery}"
                     oninput="window.TransactionsPage.setSearch(this.value)"
                     class="form-input"
                     style="padding-left: 2.5rem;" />
              <span style="position: absolute; left: 0.85rem; top: 50%; transform: translateY(-50%); color: #9CA3AF;">
                ${window.Icons.search('w-4 h-4')}
              </span>
            </div>

            <!-- Method Filter -->
            <select class="form-select" onchange="window.TransactionsPage.setFilterMethod(this.value)">
              <option value="all" ${this.filterMethod === 'all' ? 'selected' : ''}>Semua Metode</option>
              <option value="qris" ${this.filterMethod === 'qris' ? 'selected' : ''}>QRIS</option>
              <option value="e-wallet" ${this.filterMethod === 'e-wallet' ? 'selected' : ''}>E-Wallet</option>
              <option value="cash" ${this.filterMethod === 'cash' ? 'selected' : ''}>Tunai (Cash)</option>
              <option value="bank transfer" ${this.filterMethod === 'bank transfer' ? 'selected' : ''}>Bank Transfer</option>
            </select>

            <!-- Status Filter -->
            <select class="form-select" onchange="window.TransactionsPage.setFilterStatus(this.value)">
              <option value="all" ${this.filterStatus === 'all' ? 'selected' : ''}>Semua Status</option>
              <option value="berhasil" ${this.filterStatus === 'berhasil' ? 'selected' : ''}>Berhasil (Lunas)</option>
              <option value="pending" ${this.filterStatus === 'pending' ? 'selected' : ''}>Pending</option>
              <option value="batal" ${this.filterStatus === 'batal' ? 'selected' : ''}>Dibatalkan</option>
              <option value="refunded" ${this.filterStatus === 'refunded' ? 'selected' : ''}>Refund</option>
            </select>
          </div>

          <!-- Result summary bar -->
          <div style="margin-top: 0.875rem; padding-top: 0.875rem; border-top: 1px solid #F3F4F6; display: flex; justify-content: space-between; align-items: center; font-size: 0.8125rem; color: #6B7280; flex-wrap: wrap; gap: 0.5rem;">
            <div>
              Menampilkan <strong style="color: #111827;">${pageItems.length}</strong> dari <strong style="color: #111827;">${list.length}</strong> transaksi
              ${this.searchQuery || this.filterMethod !== 'all' || this.filterStatus !== 'all' ? `(difilter dari ${state.transactions.length} total)` : ''}
            </div>
            <div style="font-weight: 700; color: #0F766E; font-size: 0.875rem;">
              Volume Berhasil: ${window.formatIDR(totalVolume)}
            </div>
          </div>
        </div>

        <!-- Transactions Table -->
        <div class="card" style="overflow: hidden; margin-bottom: 1rem;">
          <div class="table-responsive">
            <table class="table-custom">
              <thead>
                <tr>
                  <th>ID Transaksi</th>
                  <th>Waktu</th>
                  <th>Pelanggan / Meja</th>
                  <th>Item</th>
                  <th>Metode</th>
                  <th>Subtotal</th>
                  <th>PB1</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th style="text-align: center;">Aksi</th>
                </tr>
              </thead>
              <tbody>
                ${pageItems.length === 0 ? `
                  <tr>
                    <td colspan="10" style="text-align: center; padding: 3rem; color: #9CA3AF;">
                      <div style="font-size: 2rem; margin-bottom: 0.5rem;">🔍</div>
                      Tidak ada transaksi yang cocok dengan filter ini.
                    </td>
                  </tr>
                ` : pageItems.map(trx => `
                  <tr style="cursor: pointer;" onclick="window.TransactionsPage.openDetailModal('${trx.id}')">
                    <td>
                      <div style="font-weight: 700; color: #111827; font-size: 0.8125rem; font-family: monospace;">${trx.id}</div>
                      ${trx.paymentRef ? `<div style="font-size: 0.65rem; color: #9CA3AF; font-family: monospace;">${trx.paymentRef}</div>` : ''}
                    </td>
                    <td style="white-space: nowrap;">
                      <div style="font-size: 0.8125rem; color: #374151;">${trx.date ? trx.date.slice(0, 10) : '-'}</div>
                      <div style="font-size: 0.7rem; color: #6B7280;">${trx.date ? trx.date.slice(11, 16) : '--:--'} WIB</div>
                    </td>
                    <td>
                      <div style="font-weight: 600; font-size: 0.875rem; color: #374151;">${trx.customer}</div>
                    </td>
                    <td style="text-align: center;">
                      <span style="font-weight: 700; color: #374151;">${trx.items ? trx.items.length : 0}</span>
                      <span style="font-size: 0.75rem; color: #6B7280;"> item</span>
                    </td>
                    <td>
                      <span class="badge ${methodBadge[trx.paymentMethod] || 'badge-info'}" style="font-size: 0.7rem; white-space: nowrap;">
                        ${trx.paymentMethod}
                      </span>
                    </td>
                    <td style="font-size: 0.875rem; color: #374151;">${window.formatIDR(trx.subtotal || 0)}</td>
                    <td style="font-size: 0.875rem; color: #374151;">${window.formatIDR(trx.tax || 0)}</td>
                    <td>
                      <div style="font-weight: 700; color: #0F766E; font-size: 0.9375rem;">${window.formatIDR(trx.total)}</div>
                    </td>
                    <td>
                      <span class="badge ${trx.status === 'Berhasil' ? 'badge-success' : trx.status === 'Pending' ? 'badge-warning' : trx.status === 'Refunded' ? 'badge-info' : 'badge-danger'}" style="font-size: 0.7rem; white-space: nowrap;">
                        ${trx.status}
                      </span>
                    </td>
                    <td style="text-align: center;" onclick="event.stopPropagation()">
                      <div style="display: flex; gap: 0.4rem; justify-content: center;">
                        <button onclick="window.TransactionsPage.openDetailModal('${trx.id}')" class="btn btn-sm btn-secondary" style="padding: 0.3rem 0.6rem; font-size: 0.75rem;">
                          Detail
                        </button>
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Pagination -->
        ${totalPages > 1 ? `
          <div style="display: flex; justify-content: center; align-items: center; gap: 0.4rem; margin-top: 1rem; flex-wrap: wrap;">
            <button onclick="window.TransactionsPage.setPage(${page - 1})"
                    class="btn btn-secondary btn-sm" ${page <= 1 ? 'disabled' : ''}>← Prev</button>
            ${Array.from({length: Math.min(totalPages, 7)}, (_, i) => {
              const pg = i + 1;
              return `<button onclick="window.TransactionsPage.setPage(${pg})"
                              class="btn btn-sm"
                              style="font-weight: 600; ${pg === page ? 'background: #0F766E; color: white;' : 'background: #F3F4F6; color: #374151;'}">
                        ${pg}
                      </button>`;
            }).join('')}
            ${totalPages > 7 ? `<span style="color: #9CA3AF;">... ${totalPages}</span>` : ''}
            <button onclick="window.TransactionsPage.setPage(${page + 1})"
                    class="btn btn-secondary btn-sm" ${page >= totalPages ? 'disabled' : ''}>Next →</button>
          </div>
        ` : ''}

        <!-- Detail Modal Root -->
        <div id="trx-detail-modal-root"></div>
      </div>
    `;
  },

  setSearch(val) {
    this.searchQuery = val;
    this.currentPage = 1;
    window.renderApp();
    // renderApp replaces the DOM, so restore focus and caret for continuous typing.
    const input = document.getElementById('trx-search-input');
    if (input) {
      input.focus();
      const end = input.value.length;
      input.setSelectionRange(end, end);
    }
  },
  setFilterMethod(val) {
    this.filterMethod = val;
    this.currentPage = 1;
    window.renderApp();
  },
  setFilterStatus(val) {
    this.filterStatus = val;
    this.currentPage = 1;
    window.renderApp();
  },
  setPage(pg) {
    const list = this._filteredList(window.store.state);
    const totalPages = Math.ceil(list.length / this.perPage) || 1;
    this.currentPage = Math.max(1, Math.min(pg, totalPages));
    window.renderApp();
  },

  _filteredList(state) {
    let list = [...state.transactions];
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      list = list.filter(t =>
        t.id.toLowerCase().includes(q) ||
        t.customer.toLowerCase().includes(q) ||
        (t.paymentRef && t.paymentRef.toLowerCase().includes(q))
      );
    }
    if (this.filterMethod !== 'all') {
      list = list.filter(t => t.paymentMethod.toLowerCase().includes(this.filterMethod.toLowerCase()));
    }
    if (this.filterStatus !== 'all') {
      list = list.filter(t => t.status.toLowerCase().includes(this.filterStatus.toLowerCase()));
    }
    return list;
  },

  exportCSV() {
    const list = this._filteredList(window.store.state);
    const headers = ['ID Transaksi', 'Tanggal', 'Waktu', 'Pelanggan', 'Metode Pembayaran', 'Subtotal', 'Pajak PB1', 'Total', 'Status', 'Ref Pembayaran'];
    let csv = headers.join(',') + '\n';
    list.forEach(t => {
      csv += `"${t.id}","${t.date ? t.date.slice(0,10) : ''}","${t.date ? t.date.slice(11,16) : ''}","${t.customer}","${t.paymentMethod}",${t.subtotal || 0},${t.tax || 0},${t.total},"${t.status}","${t.paymentRef || ''}"\n`;
    });
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', `KedaiPay_Transaksi_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.store.showToast('Laporan transaksi berhasil diunduh dalam format CSV!', 'success');
  },

  openDetailModal(trxId) {
    const trx = window.store.state.transactions.find(t => t.id === trxId);
    if (!trx) return;

    const modalRoot = document.getElementById('trx-detail-modal-root');
    if (!modalRoot) return;

    const isRefundable = trx.status === 'Berhasil';

    modalRoot.innerHTML = `
      <div class="modal-overlay active" id="trx-modal-overlay" onclick="event.target === this && this.remove()">
        <div class="modal-dialog" style="max-width: 500px;">
          <!-- Modal Header -->
          <div style="padding: 1.25rem 1.5rem; background: linear-gradient(135deg, #134E4A, #0F766E); color: white; display: flex; justify-content: space-between; align-items: center; border-radius: 16px 16px 0 0;">
            <div>
              <div style="font-weight: 800; font-size: 1.1rem;">Detail Transaksi</div>
              <div style="font-size: 0.75rem; color: #A7F3D0; font-family: monospace;">${trx.id}</div>
            </div>
            <button onclick="document.getElementById('trx-modal-overlay').remove()" style="background: rgba(255,255,255,0.15); border: none; color: white; cursor: pointer; border-radius: 8px; padding: 0.4rem;">
              ${window.Icons.x('w-5 h-5')}
            </button>
          </div>

          <div style="padding: 1.5rem;">
            <!-- Meta Grid -->
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-bottom: 1.25rem; font-size: 0.8125rem;">
              <div style="background: #F9FAFB; border-radius: 8px; padding: 0.75rem;">
                <span style="color: #6B7280; display: block; font-size: 0.75rem; margin-bottom: 2px;">Waktu Transaksi</span>
                <strong style="color: #111827;">${trx.date || '-'} WIB</strong>
              </div>
              <div style="background: #F9FAFB; border-radius: 8px; padding: 0.75rem;">
                <span style="color: #6B7280; display: block; font-size: 0.75rem; margin-bottom: 2px;">Pelanggan / Meja</span>
                <strong style="color: #111827;">${trx.customer}</strong>
              </div>
              <div style="background: #F9FAFB; border-radius: 8px; padding: 0.75rem;">
                <span style="color: #6B7280; display: block; font-size: 0.75rem; margin-bottom: 2px;">Metode Pembayaran</span>
                <span class="badge badge-primary">${trx.paymentMethod}</span>
              </div>
              <div style="background: #F9FAFB; border-radius: 8px; padding: 0.75rem;">
                <span style="color: #6B7280; display: block; font-size: 0.75rem; margin-bottom: 2px;">Status Pembayaran</span>
                <span class="badge ${trx.status === 'Berhasil' ? 'badge-success' : trx.status === 'Pending' ? 'badge-warning' : 'badge-danger'}">${trx.status}</span>
              </div>
              ${trx.paymentRef ? `
                <div style="background: #F0FDF4; border-radius: 8px; padding: 0.75rem; grid-column: 1 / -1;">
                  <span style="color: #6B7280; display: block; font-size: 0.75rem; margin-bottom: 2px;">Referensi / Ref Pembayaran</span>
                  <strong style="font-family: monospace; color: #0F766E;">${trx.paymentRef}</strong>
                </div>
              ` : ''}
            </div>

            <!-- Order Items -->
            <div style="font-weight: 700; font-size: 0.875rem; margin-bottom: 0.5rem; color: #111827;">Rincian Pesanan:</div>
            <div style="background: #F9FAFB; border-radius: 10px; padding: 0.875rem; border: 1px solid #E5E7EB; margin-bottom: 1.25rem;">
              ${(trx.items || []).map(i => `
                <div style="display: flex; justify-content: space-between; font-size: 0.8125rem; padding: 4px 0; border-bottom: 1px dashed #E5E7EB;">
                  <span style="color: #374151;">${i.qty}× ${i.name}</span>
                  <span style="font-weight: 600; color: #111827;">${window.formatIDR(i.price * i.qty)}</span>
                </div>
              `).join('')}

              <div style="margin-top: 0.75rem; padding-top: 0.5rem; font-size: 0.8125rem;">
                <div style="display: flex; justify-content: space-between; color: #6B7280; margin-bottom: 3px;">
                  <span>Subtotal Harga:</span>
                  <span>${window.formatIDR(trx.subtotal || 0)}</span>
                </div>
                <div style="display: flex; justify-content: space-between; color: #6B7280; margin-bottom: 3px;">
                  <span>Pajak Restoran PB1:</span>
                  <span>${window.formatIDR(trx.tax || 0)}</span>
                </div>
                ${trx.serviceCharge ? `
                  <div style="display: flex; justify-content: space-between; color: #6B7280; margin-bottom: 3px;">
                    <span>Service Charge:</span>
                    <span>${window.formatIDR(trx.serviceCharge)}</span>
                  </div>
                ` : ''}
                <div style="display: flex; justify-content: space-between; font-weight: 800; font-size: 1rem; color: #0F766E; margin-top: 6px; padding-top: 6px; border-top: 2px solid #D1D5DB;">
                  <span>Total Tagihan:</span>
                  <span>${window.formatIDR(trx.total)}</span>
                </div>
                ${trx.cashTendered ? `
                  <div style="margin-top: 0.5rem; padding-top: 0.5rem; border-top: 1px dashed #E5E7EB;">
                    <div style="display: flex; justify-content: space-between; font-size: 0.8125rem; color: #374151;">
                      <span>Uang Diterima:</span>
                      <span>${window.formatIDR(trx.cashTendered)}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; font-size: 0.8125rem; color: #0F766E; font-weight: 700;">
                      <span>Kembalian:</span>
                      <span>${window.formatIDR(trx.change || 0)}</span>
                    </div>
                  </div>
                ` : ''}
              </div>
            </div>

            <!-- Actions -->
            <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
              <button onclick="window.TransactionsPage.printReceipt('${trx.id}'); document.getElementById('trx-modal-overlay').remove();"
                      class="btn btn-secondary btn-sm" style="flex: 1;">
                ${window.Icons.printer('w-4 h-4')}
                <span>Cetak Ulang Struk</span>
              </button>
              ${isRefundable ? `
                <button onclick="window.TransactionsPage.refundTransaction('${trx.id}')"
                        class="btn btn-sm" style="flex: 1; background: #FEE2E2; color: #B91C1C; border: 1px solid #FECACA; font-weight: 600;">
                  Proses Refund
                </button>
              ` : ''}
              <button onclick="document.getElementById('trx-modal-overlay').remove()" class="btn btn-primary btn-sm" style="flex: 1;">
                Tutup
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  printReceipt(trxId) {
    const trx = window.store.state.transactions.find(t => t.id === trxId);
    if (!trx) return;
    if (window.POSPage && window.POSPage.showSuccessReceipt) {
      window.POSPage.showSuccessReceipt(trx);
    } else {
      window.print();
    }
  },

  refundTransaction(trxId) {
    if (confirm('Konfirmasi proses refund untuk transaksi ' + trxId + '?\nTindakan ini tidak dapat dibatalkan.')) {
      window.store.refundTransaction(trxId);
      const overlay = document.getElementById('trx-modal-overlay');
      if (overlay) overlay.remove();
      window.store.showToast('Refund transaksi ' + trxId + ' berhasil diproses.', 'success');
    }
  }
};

window.TransactionsPage = TransactionsPage;
