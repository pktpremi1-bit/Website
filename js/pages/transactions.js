// KedaiPay Transactions Management Component
const TransactionsPage = {
  searchQuery: '',
  filterMethod: 'all',
  filterStatus: 'all',

  render(state) {
    let list = state.transactions;

    // Filter by search
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      list = list.filter(t => t.id.toLowerCase().includes(q) || t.customer.toLowerCase().includes(q));
    }

    // Filter by method
    if (this.filterMethod !== 'all') {
      list = list.filter(t => t.paymentMethod.toLowerCase().includes(this.filterMethod.toLowerCase()));
    }

    // Filter by status
    if (this.filterStatus !== 'all') {
      list = list.filter(t => t.status.toLowerCase() === this.filterStatus.toLowerCase());
    }

    const totalVolume = list.reduce((sum, t) => sum + (t.status === 'Berhasil' ? t.total : 0), 0);

    return `
      <div class="page-wrapper">
        <!-- Header & Action Row -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.5rem; flex-wrap: wrap; gap: 1rem;">
          <div>
            <h1 style="font-size: 1.75rem; font-weight: 800; color: #111827;">Riwayat & Manajemen Transaksi</h1>
            <p style="color: #6B7280; font-size: 0.875rem; margin-top: 0.25rem;">
              Daftar seluruh transaksi kasir, pembayaran QRIS, e-wallet dan tunai secara real-time.
            </p>
          </div>

          <div style="display: flex; gap: 0.75rem;">
            <!-- Export CSV Button -->
            <button onclick="window.TransactionsPage.exportCSV()" class="btn btn-secondary">
              ${window.Icons.download('w-4 h-4')}
              <span>Ekspor Laporan (CSV)</span>
            </button>
            <button onclick="window.store.setRoute('pos')" class="btn btn-primary">
              ${window.Icons.plus('w-4 h-4')}
              <span>Transaksi Baru</span>
            </button>
          </div>
        </div>

        <!-- Filter & Search Toolbar -->
        <div class="card" style="padding: 1.25rem; margin-bottom: 1.5rem;">
          <div style="display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 1rem; align-items: center;">
            <!-- Search by ID or Customer -->
            <div style="position: relative;">
              <input type="text" 
                     placeholder="Cari ID transaksi atau nama pelanggan / meja..." 
                     value="${this.searchQuery}" 
                     oninput="window.TransactionsPage.setSearch(this.value)" 
                     class="form-input" 
                     style="padding-left: 2.5rem;" />
              <span style="position: absolute; left: 0.85rem; top: 50%; transform: translateY(-50%); color: #9CA3AF;">
                ${window.Icons.search('w-4 h-4')}
              </span>
            </div>

            <!-- Filter Payment Method -->
            <div>
              <select class="form-select" onchange="window.TransactionsPage.setFilterMethod(this.value)">
                <option value="all" ${this.filterMethod === 'all' ? 'selected' : ''}>Semua Metode Pembayaran</option>
                <option value="qris" ${this.filterMethod === 'qris' ? 'selected' : ''}>QRIS</option>
                <option value="e-wallet" ${this.filterMethod === 'e-wallet' ? 'selected' : ''}>E-Wallet</option>
                <option value="cash" ${this.filterMethod === 'cash' ? 'selected' : ''}>Cash / Tunai</option>
                <option value="transfer" ${this.filterMethod === 'transfer' ? 'selected' : ''}>Bank Transfer</option>
              </select>
            </div>

            <!-- Filter Status -->
            <div>
              <select class="form-select" onchange="window.TransactionsPage.setFilterStatus(this.value)">
                <option value="all" ${this.filterStatus === 'all' ? 'selected' : ''}>Semua Status</option>
                <option value="berhasil" ${this.filterStatus === 'berhasil' ? 'selected' : ''}>Berhasil (Lunas)</option>
                <option value="pending" ${this.filterStatus === 'pending' ? 'selected' : ''}>Pending</option>
                <option value="batal" ${this.filterStatus === 'batal' ? 'selected' : ''}>Dibatalkan</option>
              </select>
            </div>
          </div>

          <!-- Active Filter Stats Bar -->
          <div style="margin-top: 1rem; padding-top: 0.85rem; border-top: 1px solid #F3F4F6; display: flex; justify-content: space-between; align-items: center; font-size: 0.8125rem; color: #6B7280;">
            <div>
              Menampilkan <strong>${list.length}</strong> transaksi dari total ${state.transactions.length}
            </div>
            <div style="font-weight: 700; color: #111827;">
              Total Nilai Terfilter: <span style="color: #0F766E;">${window.formatIDR(totalVolume)}</span>
            </div>
          </div>
        </div>

        <!-- Transactions Table -->
        <div class="card" style="overflow: hidden;">
          <div class="table-responsive">
            <table class="table-custom">
              <thead>
                <tr>
                  <th>ID Transaksi</th>
                  <th>Tanggal & Waktu</th>
                  <th>Pelanggan / Meja</th>
                  <th>Metode Pembayaran</th>
                  <th>Total Transaksi</th>
                  <th>Status</th>
                  <th style="text-align: right;">Aksi</th>
                </tr>
              </thead>
              <tbody>
                ${list.length === 0 ? `
                  <tr>
                    <td colspan="7" style="text-align: center; padding: 3rem; color: #9CA3AF;">
                      <div style="font-size: 2rem; margin-bottom: 0.5rem;">🔍</div>
                      Tidak ada transaksi yang cocok dengan kriteria pencarian Anda.
                    </td>
                  </tr>
                ` : `
                  ${list.map(trx => `
                    <tr>
                      <td style="font-weight: 700; color: #111827;">
                        <span style="font-family: monospace; font-size: 0.875rem;">${trx.id}</span>
                      </td>
                      <td style="color: #4B5563; font-size: 0.8125rem;">
                        ${trx.date} WIB
                      </td>
                      <td>
                        <div style="font-weight: 600; color: #111827;">${trx.customer}</div>
                        <div style="font-size: 0.75rem; color: #6B7280;">${trx.items.length} jenis item</div>
                      </td>
                      <td>
                        <span class="badge ${trx.paymentMethod === 'QRIS' ? 'badge-primary' : trx.paymentMethod === 'Cash' ? 'badge-success' : 'badge-info'}" style="font-size: 0.75rem;">
                          ${trx.paymentMethod}
                        </span>
                      </td>
                      <td style="font-weight: 800; color: #0F766E; font-size: 0.9375rem;">
                        ${window.formatIDR(trx.total)}
                      </td>
                      <td>
                        <span class="badge ${trx.status === 'Berhasil' ? 'badge-success' : trx.status === 'Pending' ? 'badge-warning' : 'badge-danger'}" style="font-size: 0.75rem;">
                          ${trx.status}
                        </span>
                      </td>
                      <td style="text-align: right;">
                        <button onclick="window.TransactionsPage.openDetailModal('${trx.id}')" class="btn btn-secondary btn-sm" style="font-size: 0.75rem;">
                          ${window.Icons.eye('w-3.5 h-3.5')}
                          <span>Detail</span>
                        </button>
                      </td>
                    </tr>
                  `).join('')}
                `}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Transaction Detail Modal Root -->
      <div id="trx-detail-modal-root"></div>
    `;
  },

  setSearch(q) {
    this.searchQuery = q;
    window.renderApp();
  },

  setFilterMethod(m) {
    this.filterMethod = m;
    window.renderApp();
  },

  setFilterStatus(s) {
    this.filterStatus = s;
    window.renderApp();
  },

  exportCSV() {
    const list = window.store.state.transactions;
    let csv = "ID Transaksi,Tanggal,Pelanggan,Metode,Subtotal,Pajak,Total,Status\n";
    list.forEach(t => {
      csv += `"${t.id}","${t.date}","${t.customer}","${t.paymentMethod}",${t.subtotal},${t.tax},${t.total},"${t.status}"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.setAttribute("download", `KedaiPay_Laporan_Transaksi_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.store.showToast("Laporan transaksi berhasil diunduh dalam format CSV!", "success");
  },

  openDetailModal(trxId) {
    const trx = window.store.state.transactions.find(t => t.id === trxId);
    if (!trx) return;

    const modalRoot = document.getElementById('trx-detail-modal-root');
    if (!modalRoot) return;

    modalRoot.innerHTML = `
      <div class="modal-overlay active" id="trx-modal-overlay">
        <div class="modal-dialog" style="max-width: 480px;">
          <div style="padding: 1.25rem 1.5rem; background: #134E4A; color: white; display: flex; justify-content: space-between; align-items: center;">
            <div>
              <div style="font-weight: 800; font-size: 1.1rem;">Detail Transaksi</div>
              <div style="font-size: 0.75rem; color: #A7F3D0;">${trx.id}</div>
            </div>
            <button onclick="document.getElementById('trx-modal-overlay').remove()" style="background: none; border: none; color: white; cursor: pointer;">
              ${window.Icons.x('w-5 h-5')}
            </button>
          </div>

          <div style="padding: 1.5rem;">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-bottom: 1.25rem; font-size: 0.8125rem;">
              <div>
                <span style="color: #6B7280; display: block;">Waktu Transaksi</span>
                <strong>${trx.date} WIB</strong>
              </div>
              <div>
                <span style="color: #6B7280; display: block;">Pelanggan / Meja</span>
                <strong>${trx.customer}</strong>
              </div>
              <div>
                <span style="color: #6B7280; display: block;">Metode Pembayaran</span>
                <span class="badge badge-primary" style="margin-top: 2px;">${trx.paymentMethod}</span>
              </div>
              <div>
                <span style="color: #6B7280; display: block;">Status Pembayaran</span>
                <span class="badge ${trx.status === 'Berhasil' ? 'badge-success' : 'badge-warning'}" style="margin-top: 2px;">${trx.status}</span>
              </div>
            </div>

            <div style="font-weight: 700; font-size: 0.875rem; margin-bottom: 0.5rem; color: #111827;">Rincian Menu Dipesan:</div>
            <div style="background: #F9FAFB; border-radius: 10px; padding: 0.85rem; border: 1px solid #E5E7EB; margin-bottom: 1.25rem;">
              ${trx.items.map(i => `
                <div style="display: flex; justify-content: space-between; font-size: 0.8125rem; padding: 4px 0; border-bottom: 1px dashed #E5E7EB;">
                  <span>${i.qty}x ${i.name}</span>
                  <span style="font-weight: 600;">${window.formatIDR(i.price * i.qty)}</span>
                </div>
              `).join('')}

              <div style="margin-top: 0.5rem; padding-top: 0.5rem; font-size: 0.8125rem;">
                <div style="display: flex; justify-content: space-between; color: #6B7280;">
                  <span>Subtotal:</span>
                  <span>${window.formatIDR(trx.subtotal)}</span>
                </div>
                <div style="display: flex; justify-content: space-between; color: #6B7280; margin-top: 2px;">
                  <span>Pajak Restoran PB1 (10%):</span>
                  <span>${window.formatIDR(trx.tax)}</span>
                </div>
                <div style="display: flex; justify-content: space-between; font-weight: 800; font-size: 1rem; color: #0F766E; margin-top: 6px; padding-top: 4px; border-top: 1px solid #D1D5DB;">
                  <span>Total Tagihan:</span>
                  <span>${window.formatIDR(trx.total)}</span>
                </div>
              </div>
            </div>

            <div style="display: flex; gap: 0.5rem;">
              <button onclick="window.POSPage.showSuccessReceipt(${JSON.stringify(trx).replace(/"/g, '&quot;')}); document.getElementById('trx-modal-overlay').remove();" class="btn btn-secondary btn-sm" style="flex: 1;">
                ${window.Icons.printer('w-4 h-4')}
                <span>Cetak Ulang Struk</span>
              </button>
              <button onclick="document.getElementById('trx-modal-overlay').remove()" class="btn btn-primary btn-sm" style="flex: 1;">
                Tutup
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }
};

window.TransactionsPage = TransactionsPage;
