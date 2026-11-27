// KedaiPay Product & Menu Management Page
const ProductsPage = {
  activeCategory: 'all',
  searchQuery: '',
  sortBy: 'name',
  sortDir: 'asc',
  currentPage: 1,
  perPage: 12,

  render(state) {
    let list = [...state.products];

    if (this.activeCategory !== 'all') {
      list = list.filter(p => p.category === this.activeCategory);
    }
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        (p.sku && p.sku.toLowerCase().includes(q))
      );
    }

    // Sort
    list.sort((a, b) => {
      let va, vb;
      if (this.sortBy === 'name') { va = a.name; vb = b.name; return this.sortDir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va); }
      if (this.sortBy === 'price') { va = a.price; vb = b.price; }
      else if (this.sortBy === 'margin') {
        va = a.price > 0 ? ((a.price - (a.costPrice||0)) / a.price) : 0;
        vb = b.price > 0 ? ((b.price - (b.costPrice||0)) / b.price) : 0;
      }
      else if (this.sortBy === 'stock') { va = a.stock; vb = b.stock; }
      else { va = 0; vb = 0; }
      return this.sortDir === 'asc' ? va - vb : vb - va;
    });

    const categories = window.InitialData.categories || [
      { id: 'all', name: 'Semua' },
      { id: 'coffee', name: 'Coffee' },
      { id: 'non-coffee', name: 'Non-Coffee' },
      { id: 'food', name: 'Food' },
      { id: 'snacks', name: 'Snacks' },
      { id: 'desserts', name: 'Desserts' }
    ];

    // Pagination
    const totalPages = Math.ceil(list.length / this.perPage) || 1;
    const page = Math.min(this.currentPage, totalPages);
    const pageStart = (page - 1) * this.perPage;
    const pageItems = list.slice(pageStart, pageStart + this.perPage);

    // Stats
    const activeCount = state.products.filter(p => p.active !== false).length;
    const lowStockCount = state.products.filter(p => p.stock > 0 && p.stock < (state.cafeInfo.lowStockThreshold || 15)).length;
    const totalValue = state.products.reduce((s, p) => s + (p.stock * (p.costPrice || p.price * 0.5)), 0);

    const sortArrow = (col) => {
      if (this.sortBy !== col) return '<span style="color:#D1D5DB;">↕</span>';
      return this.sortDir === 'asc' ? '<span style="color:#0F766E;">↑</span>' : '<span style="color:#0F766E;">↓</span>';
    };

    return `
      <div class="page-wrapper">
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.5rem; flex-wrap: wrap; gap: 1rem;">
          <div>
            <h1 style="font-size: 1.75rem; font-weight: 800; color: #111827; letter-spacing: -0.02em;">Manajemen Produk & Menu Cafe</h1>
            <p style="color: #6B7280; font-size: 0.875rem; margin-top: 0.25rem;">
              Atur harga jual, HPP, margin laba, kategori, dan ketersediaan stok menu.
            </p>
          </div>

          <button onclick="window.ProductsPage.openAddProductModal()" class="btn btn-primary" style="box-shadow: 0 4px 12px rgba(15,118,110,0.25);">
            ${window.Icons.plus('w-4 h-4')}
            <span>Tambah Menu Baru</span>
          </button>
        </div>

        <!-- Summary Stats -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1rem; margin-bottom: 1.25rem;">
          <div class="card" style="padding: 1rem 1.25rem;">
            <div style="font-size: 0.75rem; font-weight: 700; color: #6B7280; text-transform: uppercase;">Total Menu</div>
            <div style="font-size: 1.5rem; font-weight: 800; color: #0F766E; margin: 0.2rem 0;">${state.products.length}</div>
            <div style="font-size: 0.7rem; color: #9CA3AF;">${activeCount} aktif di kasir</div>
          </div>
          <div class="card" style="padding: 1rem 1.25rem;">
            <div style="font-size: 0.75rem; font-weight: 700; color: #B45309; text-transform: uppercase;">Stok Menipis</div>
            <div style="font-size: 1.5rem; font-weight: 800; color: #B45309; margin: 0.2rem 0;">${lowStockCount}</div>
            <div style="font-size: 0.7rem; color: #9CA3AF;">di bawah ambang stok</div>
          </div>
          <div class="card" style="padding: 1rem 1.25rem;">
            <div style="font-size: 0.75rem; font-weight: 700; color: #6B7280; text-transform: uppercase;">Nilai Inventaris</div>
            <div style="font-size: 1.25rem; font-weight: 800; color: #111827; margin: 0.2rem 0; letter-spacing: -0.02em;">${window.formatIDR(totalValue)}</div>
            <div style="font-size: 0.7rem; color: #9CA3AF;">berdasarkan HPP modal</div>
          </div>
          <div class="card" style="padding: 1rem 1.25rem;">
            <div style="font-size: 0.75rem; font-weight: 700; color: #6B7280; text-transform: uppercase;">Ditampilkan</div>
            <div style="font-size: 1.5rem; font-weight: 800; color: #111827; margin: 0.2rem 0;">${list.length}</div>
            <div style="font-size: 0.7rem; color: #9CA3AF;">hasil filter aktif</div>
          </div>
        </div>

        <!-- Toolbar & Filter -->
        <div class="card" style="padding: 1.25rem; margin-bottom: 1.25rem;">
          <div style="display: flex; gap: 1rem; flex-wrap: wrap; align-items: center; justify-content: space-between;">
            <!-- Search -->
            <div style="position: relative; min-width: 260px; flex: 1;">
              <input type="text"
                     placeholder="Cari nama menu atau SKU..."
                     value="${this.searchQuery}"
                     oninput="window.ProductsPage.setSearch(this.value)"
                     class="form-input"
                     style="padding-left: 2.5rem;" />
              <span style="position: absolute; left: 0.85rem; top: 50%; transform: translateY(-50%); color: #9CA3AF;">
                ${window.Icons.search('w-4 h-4')}
              </span>
            </div>

            <!-- Category Tabs -->
            <div style="display: flex; gap: 0.3rem; flex-wrap: wrap;">
              ${categories.map(cat => `
                <button onclick="window.ProductsPage.setCategory('${cat.id}')"
                        class="btn btn-sm"
                        style="font-weight: 600; font-size: 0.8125rem;
                               ${this.activeCategory === cat.id ? 'background: #0F766E; color: white;' : 'background: #F3F4F6; color: #4B5563;'}">
                  ${cat.name}
                </button>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Products Table -->
        <div class="card" style="overflow: hidden; margin-bottom: 1rem;">
          <div class="table-responsive">
            <table class="table-custom">
              <thead>
                <tr>
                  <th>Produk / SKU</th>
                  <th>Kategori</th>
                  <th>
                    <button onclick="window.ProductsPage.setSort('price')" style="background:none;border:none;cursor:pointer;font-weight:700;color:inherit;padding:0;display:flex;align-items:center;gap:4px;">
                      Harga Jual ${sortArrow('price')}
                    </button>
                  </th>
                  <th>
                    <button onclick="window.ProductsPage.setSort('margin')" style="background:none;border:none;cursor:pointer;font-weight:700;color:inherit;padding:0;display:flex;align-items:center;gap:4px;">
                      Margin Laba ${sortArrow('margin')}
                    </button>
                  </th>
                  <th>
                    <button onclick="window.ProductsPage.setSort('stock')" style="background:none;border:none;cursor:pointer;font-weight:700;color:inherit;padding:0;display:flex;align-items:center;gap:4px;">
                      Stok ${sortArrow('stock')}
                    </button>
                  </th>
                  <th>Aktif di Kasir</th>
                  <th style="text-align: right;">Aksi</th>
                </tr>
              </thead>
              <tbody>
                ${pageItems.length === 0 ? `
                  <tr>
                    <td colspan="7" style="text-align: center; padding: 3rem; color: #9CA3AF;">
                      <div style="font-size: 2rem; margin-bottom: 0.5rem;">📦</div>
                      Tidak ada menu ditemukan. <button onclick="window.ProductsPage.openAddProductModal()" style="background:none;border:none;color:#0F766E;cursor:pointer;font-weight:700;">Tambah menu baru?</button>
                    </td>
                  </tr>
                ` : pageItems.map(prod => {
                  const margin = prod.price - (prod.costPrice || 0);
                  const marginPct = prod.price > 0 ? Math.round((margin / prod.price) * 100) : 0;
                  const isLowStock = prod.stock > 0 && prod.stock < (state.cafeInfo.lowStockThreshold || 15);
                  const isOutOfStock = prod.stock === 0;
                  const isActive = prod.active !== false;

                  return `
                    <tr>
                      <td>
                        <div style="display: flex; align-items: center; gap: 0.75rem;">
                          <img src="${prod.image || 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=60&auto=format&fit=crop&q=80'}"
                               alt="${prod.name}"
                               style="width: 44px; height: 44px; border-radius: 8px; object-fit: cover; flex-shrink: 0;"
                               onerror="this.src='https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=60&auto=format&fit=crop&q=80'" />
                          <div>
                            <div style="font-weight: 700; color: #111827; font-size: 0.9375rem;">${prod.name}</div>
                            <div style="font-size: 0.75rem; color: #9CA3AF; font-family: monospace;">SKU: ${prod.sku || '-'}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span class="badge badge-info" style="text-transform: capitalize; font-size: 0.75rem;">${prod.category}</span>
                      </td>
                      <td>
                        <div style="font-weight: 700; color: #111827; font-size: 0.9375rem;">${window.formatIDR(prod.price)}</div>
                        ${prod.costPrice ? `<div style="font-size: 0.75rem; color: #6B7280;">HPP: ${window.formatIDR(prod.costPrice)}</div>` : ''}
                      </td>
                      <td>
                        <div style="font-weight: 700; color: ${marginPct >= 60 ? '#16A34A' : marginPct >= 40 ? '#D97706' : '#DC2626'}; font-size: 0.9375rem;">
                          ${marginPct}%
                        </div>
                        <div style="font-size: 0.75rem; color: #6B7280;">${window.formatIDR(margin)}/item</div>
                      </td>
                      <td>
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                          <div style="font-weight: 700; color: ${isOutOfStock ? '#DC2626' : isLowStock ? '#D97706' : '#111827'}; font-size: 0.9375rem;">
                            ${prod.stock}
                          </div>
                          <span style="font-size: 0.7rem; color: #6B7280;">${prod.unit || 'cup'}</span>
                        </div>
                        ${isOutOfStock ? `<span class="badge badge-danger" style="font-size: 0.65rem;">Habis</span>` :
                          isLowStock ? `<span class="badge badge-warning" style="font-size: 0.65rem;">Menipis</span>` : ''}
                      </td>
                      <td>
                        <label class="toggle-switch" style="cursor: pointer;">
                          <input type="checkbox" ${isActive ? 'checked' : ''}
                                 onchange="window.ProductsPage.toggleActive('${prod.id}')" />
                          <span class="toggle-track"></span>
                        </label>
                      </td>
                      <td style="text-align: right;">
                        <div style="display: flex; gap: 0.4rem; justify-content: flex-end;">
                          <button onclick="window.ProductsPage.openEditProductModal('${prod.id}')"
                                  class="btn btn-secondary btn-sm"
                                  title="Edit menu">
                            ${window.Icons.edit('w-3.5 h-3.5')}
                          </button>
                          <button onclick="window.ProductsPage.confirmDeleteProduct('${prod.id}')"
                                  class="btn btn-sm"
                                  style="background: #FEE2E2; color: #B91C1C; border: 1px solid #FECACA;"
                                  title="Hapus menu">
                            ${window.Icons.trash('w-3.5 h-3.5')}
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
          <div style="display: flex; justify-content: center; align-items: center; gap: 0.4rem; margin-top: 0.5rem; flex-wrap: wrap;">
            <button onclick="window.ProductsPage.setPage(${page - 1})" class="btn btn-secondary btn-sm" ${page <= 1 ? 'disabled' : ''}>← Prev</button>
            ${Array.from({length: Math.min(totalPages, 7)}, (_, i) => {
              const pg = i + 1;
              return `<button onclick="window.ProductsPage.setPage(${pg})"
                              class="btn btn-sm"
                              style="${pg === page ? 'background:#0F766E;color:white;' : 'background:#F3F4F6;color:#374151;'} font-weight:600;">
                        ${pg}
                      </button>`;
            }).join('')}
            <button onclick="window.ProductsPage.setPage(${page + 1})" class="btn btn-secondary btn-sm" ${page >= totalPages ? 'disabled' : ''}>Next →</button>
          </div>
        ` : ''}

        <!-- Product Modal Root -->
        <div id="product-modal-root"></div>
      </div>
    `;
  },

  setCategory(cat) { this.activeCategory = cat; this.currentPage = 1; window.renderApp(); },
  setSearch(val) { this.searchQuery = val; this.currentPage = 1; window.renderApp(); },
  setSort(col) {
    if (this.sortBy === col) this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
    else { this.sortBy = col; this.sortDir = 'desc'; }
    window.renderApp();
  },
  setPage(pg) {
    let list = window.store.state.products;
    if (this.activeCategory !== 'all') list = list.filter(p => p.category === this.activeCategory);
    const totalPages = Math.ceil(list.length / this.perPage) || 1;
    this.currentPage = Math.max(1, Math.min(pg, totalPages));
    window.renderApp();
  },
  toggleActive(id) {
    window.store.toggleProductActive(id);
  },

  _categoryOptions(selected) {
    const cats = ['coffee', 'non-coffee', 'food', 'snacks', 'desserts'];
    return cats.map(c => `<option value="${c}" ${selected === c ? 'selected' : ''}>${c.charAt(0).toUpperCase() + c.slice(1)}</option>`).join('');
  },

  openAddProductModal() {
    const modalRoot = document.getElementById('product-modal-root');
    if (!modalRoot) return;

    modalRoot.innerHTML = `
      <div class="modal-overlay active" id="prod-modal-overlay" onclick="event.target===this&&this.remove()">
        <div class="modal-dialog" style="max-width: 520px;">
          <div style="padding: 1.25rem 1.5rem; background: linear-gradient(135deg, #134E4A, #0F766E); color: white; display: flex; justify-content: space-between; align-items: center; border-radius: 16px 16px 0 0;">
            <div style="font-weight: 800; font-size: 1.125rem;">Tambah Menu Baru</div>
            <button onclick="document.getElementById('prod-modal-overlay').remove()" style="background:rgba(255,255,255,0.15);border:none;color:white;cursor:pointer;border-radius:8px;padding:0.4rem;">
              ${window.Icons.x('w-5 h-5')}
            </button>
          </div>

          <form onsubmit="event.preventDefault(); window.ProductsPage.saveNewProduct();" style="padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem;">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div style="grid-column: 1 / -1;">
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Nama Menu *</label>
                <input type="text" id="add-prod-name" required placeholder="Contoh: Kopi Susu Gula Aren" class="form-input" />
              </div>

              <div>
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Kategori</label>
                <select id="add-prod-cat" class="form-select">
                  ${this._categoryOptions('coffee')}
                </select>
              </div>

              <div>
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">SKU / Kode Produk</label>
                <input type="text" id="add-prod-sku" placeholder="Contoh: KP-001" class="form-input" />
              </div>

              <div>
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Harga Jual (IDR) *</label>
                <input type="number" id="add-prod-price" required min="0" placeholder="25000" class="form-input" />
              </div>

              <div>
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">HPP Modal (IDR)</label>
                <input type="number" id="add-prod-cost" min="0" placeholder="10000" class="form-input" />
              </div>

              <div>
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Stok Awal</label>
                <input type="number" id="add-prod-stock" min="0" value="50" class="form-input" />
              </div>

              <div>
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Satuan Unit</label>
                <select id="add-prod-unit" class="form-select">
                  <option value="cup">cup</option>
                  <option value="porsi">porsi</option>
                  <option value="pcs">pcs</option>
                  <option value="botol">botol</option>
                  <option value="pak">pak</option>
                </select>
              </div>

              <div style="grid-column: 1 / -1;">
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">URL Foto Produk (opsional)</label>
                <input type="text" id="add-prod-image" placeholder="https://..." class="form-input" />
              </div>
            </div>

            <div style="display: flex; gap: 0.75rem; margin-top: 0.25rem;">
              <button type="button" onclick="document.getElementById('prod-modal-overlay').remove()" class="btn btn-secondary" style="flex: 1;">Batal</button>
              <button type="submit" class="btn btn-primary" style="flex: 2; font-weight: 700;">Simpan Menu Baru</button>
            </div>
          </form>
        </div>
      </div>
    `;
  },

  saveNewProduct() {
    const name = document.getElementById('add-prod-name').value.trim();
    const category = document.getElementById('add-prod-cat').value;
    const sku = document.getElementById('add-prod-sku').value.trim();
    const price = Number(document.getElementById('add-prod-price').value) || 0;
    const costPrice = Number(document.getElementById('add-prod-cost').value) || 0;
    const stock = Number(document.getElementById('add-prod-stock').value) || 0;
    const unit = document.getElementById('add-prod-unit').value;
    const image = document.getElementById('add-prod-image').value.trim();

    if (!name || price <= 0) {
      window.store.showToast('Nama menu dan harga jual wajib diisi!', 'error');
      return;
    }

    window.store.addProduct({ name, category, sku, price, costPrice, stock, unit, image: image || '' });
    document.getElementById('prod-modal-overlay')?.remove();
    window.store.showToast(`Menu "${name}" berhasil ditambahkan!`, 'success');
    window.renderApp();
  },

  openEditProductModal(id) {
    const prod = window.store.state.products.find(p => p.id === id);
    if (!prod) return;

    const modalRoot = document.getElementById('product-modal-root');
    if (!modalRoot) return;

    modalRoot.innerHTML = `
      <div class="modal-overlay active" id="prod-edit-modal-overlay" onclick="event.target===this&&this.remove()">
        <div class="modal-dialog" style="max-width: 520px;">
          <div style="padding: 1.25rem 1.5rem; background: linear-gradient(135deg, #134E4A, #0F766E); color: white; display: flex; justify-content: space-between; align-items: center; border-radius: 16px 16px 0 0;">
            <div style="font-weight: 800; font-size: 1.125rem;">Edit Menu: ${prod.name}</div>
            <button onclick="document.getElementById('prod-edit-modal-overlay').remove()" style="background:rgba(255,255,255,0.15);border:none;color:white;cursor:pointer;border-radius:8px;padding:0.4rem;">
              ${window.Icons.x('w-5 h-5')}
            </button>
          </div>

          <form onsubmit="event.preventDefault(); window.ProductsPage.saveEditProduct('${prod.id}');" style="padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem;">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div style="grid-column: 1 / -1;">
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Nama Menu *</label>
                <input type="text" id="edit-prod-name" required value="${prod.name}" class="form-input" />
              </div>

              <div>
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Kategori</label>
                <select id="edit-prod-cat" class="form-select">
                  ${this._categoryOptions(prod.category)}
                </select>
              </div>

              <div>
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Stok Tersedia</label>
                <input type="number" id="edit-prod-stock" required value="${prod.stock}" min="0" class="form-input" />
              </div>

              <div>
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Harga Jual (IDR) *</label>
                <input type="number" id="edit-prod-price" required value="${prod.price}" min="0" class="form-input" />
              </div>

              <div>
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">HPP Modal (IDR)</label>
                <input type="number" id="edit-prod-cost" value="${prod.costPrice || 0}" min="0" class="form-input" />
              </div>

              <div>
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Satuan Unit</label>
                <select id="edit-prod-unit" class="form-select">
                  <option value="cup" ${(prod.unit||'cup')==='cup'?'selected':''}>cup</option>
                  <option value="porsi" ${prod.unit==='porsi'?'selected':''}>porsi</option>
                  <option value="pcs" ${prod.unit==='pcs'?'selected':''}>pcs</option>
                  <option value="botol" ${prod.unit==='botol'?'selected':''}>botol</option>
                  <option value="pak" ${prod.unit==='pak'?'selected':''}>pak</option>
                </select>
              </div>
            </div>

            <div style="display: flex; gap: 0.75rem; margin-top: 0.25rem;">
              <button type="button" onclick="document.getElementById('prod-edit-modal-overlay').remove()" class="btn btn-secondary" style="flex: 1;">Batal</button>
              <button type="submit" class="btn btn-primary" style="flex: 2; font-weight: 700;">Simpan Perubahan</button>
            </div>
          </form>
        </div>
      </div>
    `;
  },

  saveEditProduct(id) {
    const name = document.getElementById('edit-prod-name').value.trim();
    const category = document.getElementById('edit-prod-cat').value;
    const stock = Number(document.getElementById('edit-prod-stock').value) || 0;
    const price = Number(document.getElementById('edit-prod-price').value) || 0;
    const costPrice = Number(document.getElementById('edit-prod-cost').value) || 0;
    const unit = document.getElementById('edit-prod-unit').value;

    window.store.updateProduct(id, { name, category, stock, price, costPrice, unit });
    document.getElementById('prod-edit-modal-overlay')?.remove();
    window.store.showToast(`Menu "${name}" berhasil diperbarui!`, 'success');
    window.renderApp();
  },

  confirmDeleteProduct(id) {
    const prod = window.store.state.products.find(p => p.id === id);
    if (!prod) return;
    if (confirm(`Hapus "${prod.name}" dari katalog menu?\nTindakan ini tidak dapat dibatalkan.`)) {
      window.store.deleteProduct(id);
      window.store.showToast(`Menu "${prod.name}" berhasil dihapus.`, 'success');
      window.renderApp();
    }
  }
};

window.ProductsPage = ProductsPage;
