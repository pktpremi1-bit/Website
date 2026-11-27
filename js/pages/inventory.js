// KedaiPay Inventory Management Component
const InventoryPage = {
  render(state) {
    const products = state.products;
    const totalItems = products.length;
    const lowStockItems = products.filter(p => p.stock > 0 && p.stock < 15);
    const outOfStockItems = products.filter(p => p.stock === 0);
    const totalValuation = products.reduce((sum, p) => sum + (p.stock * (p.costPrice || p.price * 0.5)), 0);

    const logs = state.inventoryLogs;

    return `
      <div class="page-wrapper">
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.5rem; flex-wrap: wrap; gap: 1rem;">
          <div>
            <h1 style="font-size: 1.75rem; font-weight: 800; color: #111827;">Manajemen Stok & Bahan Baku</h1>
            <p style="color: #6B7280; font-size: 0.875rem; margin-top: 0.25rem;">
              Monitoring ketersediaan bahan, peringatan stok menipis, dan riwayat mutasi barang masuk/keluar.
            </p>
          </div>

          <button onclick="window.InventoryPage.openAdjustModal()" class="btn btn-primary" style="box-shadow: 0 4px 12px rgba(15, 118, 110, 0.25);">
            ${window.Icons.plus('w-4 h-4')}
            <span>Penyesuaian Stok (Stock In/Out)</span>
          </button>
        </div>

        <!-- 4 Inventory Metrics -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.25rem; margin-bottom: 1.5rem;">
          <div class="card" style="padding: 1.25rem;">
            <span style="font-size: 0.75rem; font-weight: 700; color: #6B7280; text-transform: uppercase;">Total Menu & Produk</span>
            <div style="font-size: 1.75rem; font-weight: 800; color: #111827; margin: 0.25rem 0;">
              ${totalItems} <span style="font-size: 0.875rem; font-weight: 600; color: #6B7280;">Item Terdaftar</span>
            </div>
            <div style="font-size: 0.75rem; color: #16A34A; font-weight: 600;">Semua kategori aktif</div>
          </div>

          <div class="card" style="padding: 1.25rem; border-left: 4px solid #F59E0B;">
            <span style="font-size: 0.75rem; font-weight: 700; color: #B45309; text-transform: uppercase;">Stok Menipis (< 15)</span>
            <div style="font-size: 1.75rem; font-weight: 800; color: #B45309; margin: 0.25rem 0;">
              ${lowStockItems.length} <span style="font-size: 0.875rem; font-weight: 600; color: #6B7280;">Menu</span>
            </div>
            <div style="font-size: 0.75rem; color: #B45309;">Perlu restock segera</div>
          </div>

          <div class="card" style="padding: 1.25rem; border-left: 4px solid #DC2626;">
            <span style="font-size: 0.75rem; font-weight: 700; color: #B91C1C; text-transform: uppercase;">Stok Habis (0)</span>
            <div style="font-size: 1.75rem; font-weight: 800; color: #DC2626; margin: 0.25rem 0;">
              ${outOfStockItems.length} <span style="font-size: 0.875rem; font-weight: 600; color: #6B7280;">Menu</span>
            </div>
            <div style="font-size: 0.75rem; color: #DC2626;">Tidak dapat dipesan kasir</div>
          </div>

          <div class="card" style="padding: 1.25rem;">
            <span style="font-size: 0.75rem; font-weight: 700; color: #6B7280; text-transform: uppercase;">Estimasi Nilai Inventaris</span>
            <div style="font-size: 1.75rem; font-weight: 800; color: #0F766E; margin: 0.25rem 0;">
              ${window.formatIDR(totalValuation)}
            </div>
            <div style="font-size: 0.75rem; color: #6B7280;">Berdasarkan total HPP</div>
          </div>
        </div>

        <!-- Low Stock Alert Banner if any -->
        ${lowStockItems.length > 0 || outOfStockItems.length > 0 ? `
          <div style="background: #FEF3C7; border: 1px solid #F59E0B; border-radius: 12px; padding: 1rem 1.25rem; margin-bottom: 1.5rem; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.75rem;">
            <div style="display: flex; align-items: center; gap: 0.75rem;">
              <span style="font-size: 1.5rem;">⚠️</span>
              <div>
                <div style="font-weight: 700; color: #92400E; font-size: 0.9375rem;">Perhatian Stok Kritis!</div>
                <div style="font-size: 0.8125rem; color: #B45309;">
                  Terdapat ${outOfStockItems.length} menu habis (${outOfStockItems.map(p => p.name).join(', ') || '-'}) dan ${lowStockItems.length} menu hampir habis.
                </div>
              </div>
            </div>
            <button onclick="window.InventoryPage.openAdjustModal()" class="btn btn-warning btn-sm" style="font-weight: 700; background: #D97706; color: white;">
              Restock Sekarang
            </button>
          </div>
        ` : ''}

        <!-- Two Columns: Current Stock Levels & Movement Logs -->
        <div style="display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 1.5rem;">
          <!-- Left: Stock Levels Table -->
          <div class="card" style="padding: 1.5rem;">
            <h3 style="font-size: 1.125rem; font-weight: 700; color: #111827; margin-bottom: 1rem;">Status Stok Menu Saat Ini</h3>
            <div class="table-responsive">
              <table class="table-custom">
                <thead>
                  <tr>
                    <th>Menu Produk</th>
                    <th>Stok</th>
                    <th>Status</th>
                    <th style="text-align: right;">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  ${products.map(p => `
                    <tr>
                      <td>
                        <div style="font-weight: 700; color: #111827; font-size: 0.875rem;">${p.name}</div>
                        <div style="font-size: 0.75rem; color: #6B7280;">${p.category}</div>
                      </td>
                      <td style="font-weight: 800; font-size: 0.9375rem;">
                        ${p.stock} unit
                      </td>
                      <td>
                        <span class="badge ${p.status === 'Tersedia' ? 'badge-success' : p.status === 'Hampir Habis' ? 'badge-warning' : 'badge-danger'}" style="font-size: 0.7rem;">
                          ${p.status}
                        </span>
                      </td>
                      <td style="text-align: right;">
                        <button onclick="window.InventoryPage.quickRestock('${p.id}')" class="btn btn-secondary btn-sm" style="font-size: 0.75rem; padding: 0.25rem 0.6rem;">
                          + Restock 20
                        </button>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <!-- Right: Stock Movement Logs -->
          <div class="card" style="padding: 1.5rem;">
            <h3 style="font-size: 1.125rem; font-weight: 700; color: #111827; margin-bottom: 1rem;">Riwayat Mutasi & Pergerakan Stok</h3>
            
            <div style="display: flex; flex-direction: column; gap: 0.85rem; max-height: 520px; overflow-y: auto;">
              ${logs.map(log => `
                <div style="padding: 0.85rem; background: #F9FAFB; border-radius: 10px; border: 1px solid #E5E7EB;">
                  <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 4px;">
                    <div style="font-weight: 700; font-size: 0.875rem; color: #111827;">${log.item}</div>
                    <span class="badge ${log.change.startsWith('+') ? 'badge-success' : 'badge-danger'}" style="font-size: 0.75rem;">
                      ${log.change}
                    </span>
                  </div>
                  <div style="font-size: 0.75rem; color: #4B5563;">
                    ${log.note}
                  </div>
                  <div style="display: flex; justify-content: space-between; font-size: 0.7rem; color: #6B7280; margin-top: 6px; padding-top: 4px; border-top: 1px dashed #E5E7EB;">
                    <span>Oleh: <strong>${log.user}</strong></span>
                    <span>${log.date}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>

      <!-- Inventory Adjust Modal Root -->
      <div id="inv-modal-root"></div>
    `;
  },

  quickRestock(productId) {
    window.store.adjustStock(productId, 20, "Restock Cepat", "Penambahan stok batch reguler");
    window.renderApp();
  },

  openAdjustModal() {
    const modalRoot = document.getElementById('inv-modal-root');
    if (!modalRoot) return;

    modalRoot.innerHTML = `
      <div class="modal-overlay active" id="inv-adjust-overlay">
        <div class="modal-dialog" style="max-width: 480px;">
          <div style="padding: 1.25rem 1.5rem; background: #0F766E; color: white; display: flex; justify-content: space-between; align-items: center;">
            <div style="font-weight: 800; font-size: 1.1rem;">Penyesuaian Stok Barang</div>
            <button onclick="document.getElementById('inv-adjust-overlay').remove()" style="background: none; border: none; color: white; cursor: pointer;">
              ${window.Icons.x('w-5 h-5')}
            </button>
          </div>

          <form onsubmit="event.preventDefault(); window.InventoryPage.saveAdjustment();" style="padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem;">
            <div>
              <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Pilih Menu Produk *</label>
              <select id="adj-prod-id" class="form-select">
                ${window.store.state.products.map(p => `
                  <option value="${p.id}">${p.name} (Stok Saat Ini: ${p.stock})</option>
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
                </select>
              </div>

              <div>
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Jumlah Unit (+ / -)</label>
                <input type="number" id="adj-qty" required value="25" placeholder="Contoh: 20 atau -5" class="form-input" />
              </div>
            </div>

            <div>
              <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Catatan / Keterangan Mutasi</label>
              <input type="text" id="adj-note" placeholder="Misal: Penerimaan kiriman roastery / tumpah" class="form-input" />
            </div>

            <div style="display: flex; gap: 0.75rem; margin-top: 0.5rem;">
              <button type="button" onclick="document.getElementById('inv-adjust-overlay').remove()" class="btn btn-secondary" style="flex: 1;">
                Batal
              </button>
              <button type="submit" class="btn btn-primary" style="flex: 2; font-weight: 700;">
                Simpan Penyesuaian
              </button>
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
    const note = document.getElementById('adj-note').value;

    if (type.includes('Waste') && qty > 0) {
      qty = -qty;
    }

    window.store.adjustStock(prodId, qty, type, note);
    document.getElementById('inv-adjust-overlay')?.remove();
    window.renderApp();
  }
};

window.InventoryPage = InventoryPage;
