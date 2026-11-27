// KedaiPay Product & Menu Management Component
const ProductsPage = {
  activeCategory: 'all',
  searchQuery: '',

  render(state) {
    let list = state.products;

    if (this.activeCategory !== 'all') {
      list = list.filter(p => p.category === this.activeCategory);
    }
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q));
    }

    const categories = window.InitialData.categories;

    return `
      <div class="page-wrapper">
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.5rem; flex-wrap: wrap; gap: 1rem;">
          <div>
            <h1 style="font-size: 1.75rem; font-weight: 800; color: #111827;">Manajemen Produk & Menu Cafe</h1>
            <p style="color: #6B7280; font-size: 0.875rem; margin-top: 0.25rem;">
              Atur harga jual, HPP, kategori, resep racikan, dan ketersediaan stok menu kasir.
            </p>
          </div>

          <button onclick="window.ProductsPage.openAddProductModal()" class="btn btn-primary" style="box-shadow: 0 4px 12px rgba(15, 118, 110, 0.25);">
            ${window.Icons.plus('w-4 h-4')}
            <span>Tambah Menu Baru</span>
          </button>
        </div>

        <!-- Toolbar & Filter -->
        <div class="card" style="padding: 1.25rem; margin-bottom: 1.5rem;">
          <div style="display: flex; gap: 1rem; flex-wrap: wrap; align-items: center; justify-content: space-between;">
            <!-- Search -->
            <div style="position: relative; min-width: 280px; flex: 1;">
              <input type="text" 
                     placeholder="Cari nama menu atau SKU produk..." 
                     value="${this.searchQuery}" 
                     oninput="window.ProductsPage.setSearch(this.value)" 
                     class="form-input" 
                     style="padding-left: 2.5rem;" />
              <span style="position: absolute; left: 0.85rem; top: 50%; transform: translateY(-50%); color: #9CA3AF;">
                ${window.Icons.search('w-4 h-4')}
              </span>
            </div>

            <!-- Categories Tabs -->
            <div style="display: flex; gap: 0.35rem; flex-wrap: wrap;">
              ${categories.map(cat => `
                <button onclick="window.ProductsPage.setCategory('${cat.id}')" 
                        class="btn btn-sm" 
                        style="font-weight: 600; ${this.activeCategory === cat.id ? 'background: #0F766E; color: white;' : 'background: #F3F4F6; color: #4B5563;'}">
                  ${cat.name}
                </button>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Products Table -->
        <div class="card" style="overflow: hidden;">
          <div class="table-responsive">
            <table class="table-custom">
              <thead>
                <tr>
                  <th>Produk</th>
                  <th>Kategori</th>
                  <th>Harga Jual (IDR)</th>
                  <th>HPP (Modal)</th>
                  <th>Margin Laba</th>
                  <th>Stok Kasir</th>
                  <th>Status</th>
                  <th style="text-align: right;">Aksi</th>
                </tr>
              </thead>
              <tbody>
                ${list.length === 0 ? `
                  <tr>
                    <td colspan="8" style="text-align: center; padding: 3rem; color: #9CA3AF;">
                      Tidak ada menu ditemukan.
                    </td>
                  </tr>
                ` : `
                  ${list.map(prod => {
                    const margin = prod.price - (prod.costPrice || 0);
                    const marginPct = prod.price > 0 ? Math.round((margin / prod.price) * 100) : 0;

                    return `
                      <tr>
                        <td>
                          <div style="display: flex; align-items: center; gap: 0.75rem;">
                            <img src="${prod.image}" alt="${prod.name}" style="width: 44px; height: 44px; border-radius: 8px; object-fit: cover;" />
                            <div>
                              <div style="font-weight: 700; color: #111827; font-size: 0.9375rem;">${prod.name}</div>
                              <div style="font-size: 0.75rem; color: #6B7280; font-family: monospace;">SKU: ${prod.sku}</div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span class="badge badge-info" style="text-transform: capitalize; font-size: 0.75rem;">
                            ${prod.category}
                          </span>
                        </td>
                        <td style="font-weight: 800; color: #0F766E; font-size: 0.9375rem;">
                          ${window.formatIDR(prod.price)}
                        </td>
                        <td style="color: #6B7280; font-size: 0.8125rem;">
                          ${window.formatIDR(prod.costPrice || 0)}
                        </td>
                        <td>
                          <span style="font-size: 0.8125rem; font-weight: 700; color: #16A34A;">
                            ${marginPct}% (${window.formatIDR(margin)})
                          </span>
                        </td>
                        <td>
                          <span style="font-weight: 700; font-size: 0.875rem;">
                            ${prod.stock} unit
                          </span>
                        </td>
                        <td>
                          <span class="badge ${prod.status === 'Tersedia' ? 'badge-success' : prod.status === 'Hampir Habis' ? 'badge-warning' : 'badge-danger'}" style="font-size: 0.75rem;">
                            ${prod.status}
                          </span>
                        </td>
                        <td style="text-align: right;">
                          <div style="display: inline-flex; gap: 0.35rem;">
                            <button onclick="window.ProductsPage.openEditProductModal('${prod.id}')" class="btn btn-secondary btn-sm" title="Edit Produk">
                              ${window.Icons.edit('w-3.5 h-3.5 text-gray-700')}
                            </button>
                            <button onclick="window.ProductsPage.confirmDeleteProduct('${prod.id}')" class="btn btn-danger btn-sm" title="Hapus Produk">
                              ${window.Icons.trash('w-3.5 h-3.5')}
                            </button>
                          </div>
                        </td>
                      </tr>
                    `;
                  }).join('')}
                `}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Product Modal Root -->
      <div id="product-modal-root"></div>
    `;
  },

  setCategory(cat) {
    this.activeCategory = cat;
    window.renderApp();
  },

  setSearch(q) {
    this.searchQuery = q;
    window.renderApp();
  },

  openAddProductModal() {
    const modalRoot = document.getElementById('product-modal-root');
    if (!modalRoot) return;

    modalRoot.innerHTML = `
      <div class="modal-overlay active" id="prod-modal-overlay">
        <div class="modal-dialog" style="max-width: 500px;">
          <div style="padding: 1.25rem 1.5rem; background: #0F766E; color: white; display: flex; justify-content: space-between; align-items: center;">
            <div style="font-weight: 800; font-size: 1.125rem;">Tambah Menu Cafe Baru</div>
            <button onclick="document.getElementById('prod-modal-overlay').remove()" style="background: none; border: none; color: white; cursor: pointer;">
              ${window.Icons.x('w-5 h-5')}
            </button>
          </div>

          <form onsubmit="event.preventDefault(); window.ProductsPage.saveNewProduct();" style="padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem;">
            <div>
              <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Nama Menu Produk *</label>
              <input type="text" id="add-prod-name" required placeholder="Contoh: Kopi Susu Pandan Aren" class="form-input" />
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div>
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Kategori *</label>
                <select id="add-prod-cat" class="form-select">
                  <option value="coffee">Coffee</option>
                  <option value="non-coffee">Non-Coffee</option>
                  <option value="food">Food</option>
                  <option value="snacks">Snacks</option>
                  <option value="desserts">Desserts</option>
                </select>
              </div>
              <div>
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">SKU / Kode Menu</label>
                <input type="text" id="add-prod-sku" placeholder="KOP-099" class="form-input" />
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div>
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Harga Jual (IDR) *</label>
                <input type="number" id="add-prod-price" required placeholder="20000" class="form-input" />
              </div>
              <div>
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">HPP / Modal (IDR)</label>
                <input type="number" id="add-prod-cost" placeholder="8500" class="form-input" />
              </div>
            </div>

            <div>
              <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Jumlah Stok Awal *</label>
              <input type="number" id="add-prod-stock" required value="30" class="form-input" />
            </div>

            <div>
              <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">URL Foto Produk</label>
              <input type="url" id="add-prod-image" placeholder="https://images.unsplash.com/..." value="https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&auto=format&fit=crop&q=80" class="form-input" />
            </div>

            <div style="display: flex; gap: 0.75rem; margin-top: 0.5rem;">
              <button type="button" onclick="document.getElementById('prod-modal-overlay').remove()" class="btn btn-secondary" style="flex: 1;">
                Batal
              </button>
              <button type="submit" class="btn btn-primary" style="flex: 2; font-weight: 700;">
                Simpan Menu Baru
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  },

  saveNewProduct() {
    const name = document.getElementById('add-prod-name').value;
    const category = document.getElementById('add-prod-cat').value;
    const sku = document.getElementById('add-prod-sku').value;
    const price = document.getElementById('add-prod-price').value;
    const costPrice = document.getElementById('add-prod-cost').value;
    const stock = document.getElementById('add-prod-stock').value;
    const image = document.getElementById('add-prod-image').value;

    window.store.addProduct({ name, category, sku, price, costPrice, stock, image });
    document.getElementById('prod-modal-overlay')?.remove();
    window.renderApp();
  },

  openEditProductModal(id) {
    const prod = window.store.state.products.find(p => p.id === id);
    if (!prod) return;

    const modalRoot = document.getElementById('product-modal-root');
    if (!modalRoot) return;

    modalRoot.innerHTML = `
      <div class="modal-overlay active" id="prod-edit-modal-overlay">
        <div class="modal-dialog" style="max-width: 500px;">
          <div style="padding: 1.25rem 1.5rem; background: #134E4A; color: white; display: flex; justify-content: space-between; align-items: center;">
            <div style="font-weight: 800; font-size: 1.125rem;">Edit Menu: ${prod.name}</div>
            <button onclick="document.getElementById('prod-edit-modal-overlay').remove()" style="background: none; border: none; color: white; cursor: pointer;">
              ${window.Icons.x('w-5 h-5')}
            </button>
          </div>

          <form onsubmit="event.preventDefault(); window.ProductsPage.saveEditProduct('${prod.id}');" style="padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem;">
            <div>
              <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Nama Menu</label>
              <input type="text" id="edit-prod-name" required value="${prod.name}" class="form-input" />
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div>
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Kategori</label>
                <select id="edit-prod-cat" class="form-select">
                  <option value="coffee" ${prod.category === 'coffee' ? 'selected' : ''}>Coffee</option>
                  <option value="non-coffee" ${prod.category === 'non-coffee' ? 'selected' : ''}>Non-Coffee</option>
                  <option value="food" ${prod.category === 'food' ? 'selected' : ''}>Food</option>
                  <option value="snacks" ${prod.category === 'snacks' ? 'selected' : ''}>Snacks</option>
                  <option value="desserts" ${prod.category === 'desserts' ? 'selected' : ''}>Desserts</option>
                </select>
              </div>
              <div>
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Stok Tersedia</label>
                <input type="number" id="edit-prod-stock" required value="${prod.stock}" class="form-input" />
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div>
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Harga Jual (IDR)</label>
                <input type="number" id="edit-prod-price" required value="${prod.price}" class="form-input" />
              </div>
              <div>
                <label style="font-size: 0.8125rem; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">HPP Modal (IDR)</label>
                <input type="number" id="edit-prod-cost" value="${prod.costPrice || 0}" class="form-input" />
              </div>
            </div>

            <div style="display: flex; gap: 0.75rem; margin-top: 0.5rem;">
              <button type="button" onclick="document.getElementById('prod-edit-modal-overlay').remove()" class="btn btn-secondary" style="flex: 1;">
                Batal
              </button>
              <button type="submit" class="btn btn-primary" style="flex: 2; font-weight: 700;">
                Simpan Perubahan
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  },

  saveEditProduct(id) {
    const name = document.getElementById('edit-prod-name').value;
    const category = document.getElementById('edit-prod-cat').value;
    const stock = document.getElementById('edit-prod-stock').value;
    const price = document.getElementById('edit-prod-price').value;
    const costPrice = document.getElementById('edit-prod-cost').value;

    window.store.updateProduct(id, { name, category, stock, price, costPrice });
    document.getElementById('prod-edit-modal-overlay')?.remove();
    window.renderApp();
  },

  confirmDeleteProduct(id) {
    const prod = window.store.state.products.find(p => p.id === id);
    if (!prod) return;

    if (confirm(`Apakah Anda yakin ingin menghapus "${prod.name}" dari katalog menu?`)) {
      window.store.deleteProduct(id);
      window.renderApp();
    }
  }
};

window.ProductsPage = ProductsPage;
