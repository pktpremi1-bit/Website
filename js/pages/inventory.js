// KedaiPay Inventory Management Page
const InventoryPage = {
  searchQuery: '',
  filterStatus: 'all',

  render(state) {
    const products = state.products;
    const threshold = state.cafeInfo.lowStockThreshold || 15;

    const totalItems = products.length;
    const lowStockItems = products.filter(p => p.stock > 0 && p.stock < threshold);
    const outOfStockItems = products.filter(p => p.stock === 0);
    const totalValuation = products.reduce((sum, p) => sum + (p.stock * (p.costPrice || Math.round(p.price * 0.5))), 0);

    // Filter products list
    let list = [...products];
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q));
    }
    if (this.filterStatus === 'low') list = list.filter(p => p.stock > 0 && p.stock < threshold);
    else if (this.filterStatus === 'out') list = list.filter(p => p.stock === 0);
    else if (this.filterStatus === 'ok') list = list.filter(p => p.stock >= threshold);

    // Sort by stock ascending (lowest first)
    list.sort((a, b) => a.stock - b.stock);

    const logs = (state.inventoryLogs || []).slice(0, 20);

    return `
      <div class="page-wrapper">
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.5rem; flex-wrap: wrap; gap: 1rem;">
          <div>
            <h1 style="font-size: 1.75rem; font-weight: 800; color: #111827; letter-spacing: -0.02em;">Manajemen Stok & Inventaris</h1>
            <p style="color: #6B7280; font-size: 0.875rem; margin-top: 0.25rem;">
              Monitoring stok bahan baku, peringatan habis, dan riwayat mutasi barang masuk/keluar.
            </p>
          </div>

          <button onclick="window.InventoryPage.openAdjustModal()" class="btn btn-primary" style="box-shadow: 0 4px 12px rgba(15,118,110,0.25);">
            ${window.Icons.plus('w-4 h-4')}
            <span>Penyesuaian Stok (In / Out)</span>
          </button>
        </div>

        <!-- 4 KPI Cards -->
        <div class="grid-kpi" style="margin-bottom: 1.5rem;">
          <div class="card" style="padding: 1.25rem;">
            <div style="font-size: 0.75rem; font-weight: 700; color: #6B7280; text-transform: uppercase;">Total SKU Menu</div>
            <div style="font-size: 1.75rem; font-weight: 800; color: #0F766E; margin: 0.25rem 0;">${totalItems}</div>
            <div style="font-size: 0.75rem; color: #6B7280;">item terdaftar</div>
          </div>

          <div class="card" style="padding: 1.25rem; border-left: 4px solid #F59E0B;">
            <div style="font-size: 0.75rem; font-weight: 700; color: #B45309; text-transform: uppercase;">Stok Menipis (&lt; ${threshold})</div>
            <div style="font-size: 1.75rem; font-weight: 800; color: #B45309; margin: 0.25rem 0;">${lowStockItems.length}</div>
            <div style="font-size: 0.75rem; color: #B45309;">perlu restock segera</div>
          </div>

          <div class="card" style="padding: 1.25rem; border-left: 4px solid #DC2626;">
            <div style="font-size: 0.75rem; font-weight: 700; color: #B91C1C; text-transform: uppercase;">Stok Habis</div>
            <div style="font-size: 1.75rem; font-weight: 800; color: #DC2626; margin: 0.25rem 0;">${outOfStockItems.length}</div>
            <div style="font-size: 0.75rem; color: #DC2626;">tidak dapat dipesan</div>
          </div>

          <div class="card" style="padding: 1.25rem;">
            <div style="font-size: 0.75rem; font-weight: 700; color: #6B7280; text-transform: uppercase;">Nilai Inventaris (HPP)</div>
            <div style="font-size: 1.5rem; font-weight: 800; color: #111827; margin: 0.25rem 0; letter-spacing: -0.02em;">${window.formatIDR(totalValuation)}</div>
            <div style="font-size: 0.75rem; color: #6B7280;">estimasi modal stok</div>
          </div>
        </div>

        <!-- Critical Alert Banner -->
        ${(outOfStockItems.length > 0 || lowStockItems.length > 0) ? `
          <div style="background: linear-gradient(135deg, #FEF3C7, #FFFBEB); border: 1px solid #FCD34D; border-radius: 12px; padding: 1rem 1.25rem; margin-bottom: 1.5rem; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.75rem;">
            <div style="display: flex; align-items: center; gap: 0.75rem;">
              <span style="font-size: 1.5rem;">⚠️</span>
              <div>
                <div style="font-weight: 700; color: #92400E; font-size: 0.9375rem;">Peringatan Stok Kritis!</div>
                <div style="font-size: 0.8125rem; color: #B45309; margin-top: 2px;">
                  ${outOfStockItems.length > 0 ? `${outOfStockItems.length} menu habis (${outOfStockItems.slice(0, 2).map(p => p.name).join(', ')}${outOfStockItems.length > 2 ? '...' : ''})` : ''}
                  ${outOfStockItems.length > 0 && lowStockItems.length > 0 ? ' · ' : ''}
                  ${lowStockItems.length > 0 ? `${lowStockItems.length} menu hampir habis` : ''}
                </div>
              </div>
            </div>
            <button onclick="window.InventoryPage.openAdjustModal()" class="btn btn-sm" style="background: #D97706; color: white; font-weight: 700; padding: 0.5rem 1rem;">
              Restock Sekarang
            </button>
          </div>
        ` : `
          <div style="background: #F0FDF4; border: 1px solid #BBF7D0; border-radius: 12px; padding: 1rem 1.25rem; margin-bottom: 1.5rem; display: flex; align-items: center; gap: 0.75rem;">
            <span style="font-size: 1.25rem;">✅</span>
            <div style="font-size: 0.875rem; color: #15803D; font-weight: 600;">Semua stok dalam kondisi aman. Tidak ada peringatan kritis.</div>
          </div>
        `}

        <!-- Split Layout: Product Stock Table + Mutation Logs -->
        <div class="grid-inv-split" style="gap: 1.5rem;">
          <!-- Left: Stock Table -->
          <div>
            <!-- Filter Bar -->
            <div class="card" style="padding: 1rem 1.25rem; margin-bottom: 1rem;">
              <div style="display: flex; gap: 0.75rem; flex-wrap: wrap; align-items: center;">
                <div style="position: relative; flex: 1; min-width: 200px;">
                  <input type="text"
                         placeholder="Cari nama menu..."
                         value="${this.searchQuery}"
                         oninput="window.InventoryPage.setSearch(this.value)"
                         class="form-input"
                         style="padding-left: 2.5rem;" />
                  <span style="position: absolute; left: 0.85rem; top: 50%; transform: translateY(-50%); color: #9CA3AF;">
                    ${window.Icons.search('w-4 h-4')}
                  </span>
                </div>
                <div style="display: flex; gap: 0.3rem;">
                  ${[
                    ['all', 'Semua'],
                    ['out', '🔴 Habis'],
                    ['low', '🟡 Menipis'],
                    ['ok', '🟢 Aman']
                  ].map(([val, label]) => `
                    <button onclick="window.InventoryPage.setFilter('${val}')"
                            class="btn btn-sm"
                            style="font-size: 0.8rem; font-weight: 600;
                                   ${this.filterStatus === val ? 'background: #0F766E; color: white;' : 'background: #F3F4F6; color: #4B5563;'}">
                      ${label}
                    </button>
                  `).join('')}
                </div>
              </div>
            </div>

            <div class="card" style="overflow: hidden;">
              <div class="table-responsive">
                <table class="table-custom">
                  <thead>
                    <tr>
                      <th>Produk</th>
                      <th>Stok Saat Ini</th>
                      <th>Status</th>
                      <th>Nilai Stok (HPP)</th>
                      <th style="text-align:center;">Aksi Cepat</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${list.length === 0 ? `
                      <tr>
                        <td colspan="5" style="text-align: center; padding: 2.5rem; color: #9CA3AF;">
                          Tidak ada menu sesuai filter.
                        </td>
                      </tr>
                    ` : list.map(prod => {
                      const isOut = prod.stock === 0;
                      const isLow = prod.stock > 0 && prod.stock < threshold;
                      const stockValue = prod.stock * (prod.costPrice || Math.round(prod.price * 0.5));
                      const statusBadge = isOut
                        ? `<span class="badge badge-danger" style="font-size:0.7rem;">Habis</span>`
                        : isLow
                          ? `<span class="badge badge-warning" style="font-size:0.7rem;">Menipis</span>`
                          : `<span class="badge badge-success" style="font-size:0.7rem;">Aman</span>`;

                      const pct = threshold > 0 ? Math.min((prod.stock / (threshold * 3)) * 100, 100) : 0;

                      return `
                        <tr>
                          <td>
                            <div style="display: flex; align-items: center; gap: 0.6rem;">
                              <img src="${prod.image || ''}" alt="${prod.name}"
                                   style="width: 36px; height: 36px; border-radius: 6px; object-fit: cover; background: #F3F4F6;"
                                   onerror="this.style.display='none'" />
                              <div>
                                <div style="font-weight: 700; color: #111827; font-size: 0.875rem;">${prod.name}</div>
                                <div style="font-size: 0.7rem; color: #9CA3AF; font-family: monospace;">${prod.sku || '-'}</div>
                              </div>
                            </div>
                          </td>
                          <td>
                            <div style="display: flex; align-items: center; gap: 0.5rem;">
                              <span style="font-weight: 800; font-size: 1.125rem; color: ${isOut ? '#DC2626' : isLow ? '#D97706' : '#111827'};">
                                ${prod.stock}
                              </span>
                              <span style="font-size: 0.75rem; color: #6B7280;">${prod.unit || 'cup'}</span>
                            </div>
                            <div style="margin-top: 4px; width: 80px; height: 4px; background: #F3F4F6; border-radius: 999px; overflow: hidden;">
                              <div style="height: 100%; border-radius: 999px; width: ${pct}%;
                                          background: ${isOut ? '#DC2626' : isLow ? '#F59E0B' : '#16A34A'};"></div>
                            </div>
                          </td>
                          <td>${statusBadge}</td>
                          <td style="font-weight: 700; color: #374151; font-size: 0.875rem;">${window.formatIDR(stockValue)}</td>
                          <td style="text-align: center;">
                            <button onclick="window.InventoryPage.quickRestock('${prod.id}')"
                                    class="btn btn-sm btn-secondary"
                                    style="font-size: 0.75rem; padding: 0.3rem 0.75rem;">
                              + Restock
                            </button>
                          </td>
                        </tr>
                      `;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <!-- Right: Mutation Log -->
          <div class="card" style="padding: 1.5rem; display: flex; flex-direction: column;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem;">
              <h3 style="font-size: 1rem; font-weight: 700; color: #111827;">📋 Riwayat Mutasi Stok</h3>
              <span class="badge badge-info" style="font-size: 0.75rem;">${logs.length} entri</span>
            </div>

            <div style="flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 0.75rem; max-height: 580px;">
              ${logs.length === 0 ? `
                <div style="text-align: center; color: #9CA3AF; padding: 3rem 0; font-size: 0.875rem;">
                  Belum ada riwayat mutasi stok.<br>Tambahkan penyesuaian stok pertama Anda!
                </div>
              ` : logs.map(log => `
                <div style="background: #F9FAFB; border-radius: 10px; padding: 0.875rem; border: 1px solid #F3F4F6;">
                  <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 4px;">
                    <div style="font-weight: 700; font-size: 0.875rem; color: #111827;">${log.item}</div>
                    <span class="badge ${log.change && log.change.startsWith('+') ? 'badge-success' : 'badge-danger'}" style="font-size: 0.7rem;">
                      ${log.change || '-'}
                    </span>
                  </div>
                  <div style="font-size: 0.75rem; color: #374151; margin-bottom: 4px;">${log.note || '-'}</div>
                  <div style="display: flex; justify-content: space-between; font-size: 0.7rem; color: #6B7280; padding-top: 4px; border-top: 1px dashed #E5E7EB;">
                    <span>Oleh: <strong>${log.user || 'Sistem'}</strong></span>
                    <span>${log.date || '-'}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Adjust Modal Root -->
        <div id="inv-modal-root"></div>
      </div>
    `;
  },

  setSearch(val) { this.searchQuery = val; window.renderApp(); },
  setFilter(val) { this.filterStatus = val; window.renderApp(); },

  quickRestock(productId) {
    const prod = window.store.state.products.find(p => p.id === productId);
    if (!prod) return;
    // adjustStock() already persists, re-renders and reports success/failure.
    window.store.adjustStock(productId, 25, 'Restock Cepat', 'Penambahan stok batch reguler dari dapur / supplier');
  },

  openAdjustModal() {
    const modalRoot = document.getElementById('inv-modal-root');
    if (!modalRoot) return;

    const products = window.store.state.products;

    modalRoot.innerHTML = `
      <div class="modal-overlay active" id="inv-adjust-overlay" onclick="event.target===this&&this.remove()">
        <div class="modal-dialog" style="max-width: 480px;">
          <div style="padding: 1.25rem 1.5rem; background: linear-gradient(135deg, #134E4A, #0F766E); color: white; display: flex; justify-content: space-between; align-items: center; border-radius: 16px 16px 0 0;">
            <div style="font-weight: 800; font-size: 1.125rem;">Penyesuaian Stok Barang</div>
            <button onclick="document.getElementById('inv-adjust-overlay').remove()" style="background:rgba(255,255,255,0.15);border:none;color:white;cursor:pointer;border-radius:8px;padding:0.4rem;">
              ${window.Icons.x('w-5 h-5')}
            </button>
          </div>

          <form onsubmit="event.preventDefault(); window.InventoryPage.saveAdjustment();" style="padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem;">
            <div>
              <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Pilih Produk / Menu *</label>
              <select id="adj-prod-id" class="form-select">
                ${products.map(p => `
                  <option value="${p.id}">${p.name} — Stok: ${p.stock} ${p.unit || 'cup'}</option>
                `).join('')}
              </select>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div>
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Tipe Penyesuaian</label>
                <select id="adj-type" class="form-select">
                  <option value="Restock">Restock Masuk (+)</option>
                  <option value="Waste / Basi">Waste / Kadaluarsa (-)</option>
                  <option value="Koreksi Fisik">Opname / Koreksi Fisik</option>
                  <option value="Transfer Keluar">Transfer Keluar (-)</option>
                  <option value="Pembelian">Pembelian Bahan Baku (+)</option>
                </select>
              </div>

              <div>
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Jumlah Unit (+/-) *</label>
                <input type="number" id="adj-qty" required value="25" placeholder="Contoh: 20 atau -5" class="form-input" />
              </div>
            </div>

            <div>
              <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Supplier / Pemasok (opsional)</label>
              <input type="text" id="adj-supplier" placeholder="Contoh: CV. Roastery Nusantara" class="form-input" />
            </div>

            <div>
              <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Catatan Mutasi</label>
              <input type="text" id="adj-note" placeholder="Misal: Penerimaan kiriman kopi / bahan kadaluarsa" class="form-input" />
            </div>

            <div style="display: flex; gap: 0.75rem; margin-top: 0.25rem;">
              <button type="button" onclick="document.getElementById('inv-adjust-overlay').remove()" class="btn btn-secondary" style="flex: 1;">Batal</button>
              <button type="submit" class="btn btn-primary" style="flex: 2; font-weight: 700;">Simpan Penyesuaian</button>
            </div>
          </form>
        </div>
      </div>
    `;
  },

  saveAdjustment() {
    const prodId = document.getElementById('adj-prod-id').value;
    const type = document.getElementById('adj-type').value;
    let qty = Number(document.getElementById('adj-qty').value) || 0;
    const note = document.getElementById('adj-note').value.trim();
    const supplier = document.getElementById('adj-supplier').value.trim();

    if (type.includes('Waste') || type.includes('Transfer Keluar')) {
      if (qty > 0) qty = -qty;
    }

    const qtyInput = document.getElementById('adj-qty');
    if (qty === 0) {
      window.store.showToast('Jumlah penyesuaian tidak boleh 0!', 'danger');
      if (qtyInput) {
        qtyInput.setAttribute('aria-invalid', 'true');
        qtyInput.focus();
      }
      return;
    }

    const ok = window.store.adjustStock(prodId, qty, type, note, supplier);
    if (!ok) {
      // Keep the dialog open so the user can correct the amount.
      if (qtyInput) {
        qtyInput.setAttribute('aria-invalid', 'true');
        qtyInput.focus();
      }
      return;
    }
    document.getElementById('inv-adjust-overlay')?.remove();
  }
};

window.InventoryPage = InventoryPage;
